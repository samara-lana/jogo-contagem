import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Matrix4, Quaternion, SRGBColorSpace, Vector3 } from 'three'
import { toon } from './batch.js'

/** Seconds, shared by everything that sways. */
export const wind = { value: 0 }

const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** A sprig of leaves in greys, so the geometry's own colours tint it. */
function sprig() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const c = canvas.getContext('2d')
  const next = random(5)
  for (let i = 0; i < 104; i++) {
    const a = i * 2.39996
    const d = Math.sqrt(i / 104) * 108
    const long = 13 + next() * 9
    c.save()
    c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d)
    c.rotate(a + (next() - 0.5) * 1.7)
    const tone = Math.round(150 + next() * 105)
    c.fillStyle = `rgb(${tone},${tone},${tone})`
    c.beginPath()
    c.moveTo(-long * 0.8, 0)
    c.quadraticCurveTo(0, -long * 0.62, long, 0)
    c.quadraticCurveTo(0, long * 0.62, -long * 0.8, 0)
    c.fill()
    c.strokeStyle = 'rgba(70,70,70,.45)'
    c.lineWidth = 1.2
    c.beginPath()
    c.moveTo(-long * 0.8, 0)
    c.lineTo(long * 0.8, 0)
    c.stroke()
    c.restore()
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

/** Moves whatever is above `from` metres, in the object's own space. */
export function swaying(material, strength, from = 0) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.wind = wind
    shader.vertexShader = `uniform float wind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 foot = instanceMatrix[3].xz;
      #else
        vec2 foot = modelMatrix[3].xz;
      #endif
      float sway = max(0.0, position.y - ${from.toFixed(2)}) * ${strength.toFixed(3)};
      transformed.x += sin(wind * 1.7 + foot.x * 0.35 + position.z * 1.3 + position.y) * sway;
      transformed.z += cos(wind * 1.3 + foot.y * 0.35 + position.x * 1.3) * sway;`)
    // Both faces of a leaf take the light of the crown they belong to.
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;')
  }
  material.customProgramCacheKey = () => `sway${strength}/${from}`
  return material
}

export const leaves = swaying(toon({ map: sprig(), vertexColors: true, side: DoubleSide, alphaTest: 0.42 }), 0.012, 2)

/**
 * Crown made of leaf cards over `lobes` of [x, y, z, radius]. `palette` goes from the shaded inside to the sunlit top.
 */
export function crown(lobes, palette, { cards = 34, size = 1.15, seed = 3 } = {}) {
  const next = random(seed * 977 + 13)
  const tones = palette.map((hex) => new Color(hex))
  const low = Math.min(...lobes.map(([, y, , r]) => y - r))
  const high = Math.max(...lobes.map(([, y, , r]) => y + r))
  const middle = lobes.reduce((sum, [x, y, z]) => sum.add(new Vector3(x, y, z)), new Vector3()).divideScalar(lobes.length)
  const position = []
  const normal = []
  const uv = []
  const color = []
  const turn = new Quaternion()
  const spin = new Quaternion()
  const front = new Vector3(0, 0, 1)
  const tone = new Color()
  for (const [x, y, z, r] of lobes) {
    const count = Math.round(cards * r * r * 0.55)
    for (let i = 0; i < count; i++) {
      const up = 1 - (2 * (i + 0.5)) / count
      const a = i * 2.39996 + next()
      const flat = Math.sqrt(1 - up * up)
      const out = new Vector3(Math.cos(a) * flat, up, Math.sin(a) * flat)
      const depth = 0.78 + next() * 0.3
      const at = new Vector3(x, y, z).addScaledVector(out, r * depth)
      if (lobes.some(([u, v, w, q]) => (u !== x || v !== y || w !== z) && Math.hypot(at.x - u, at.y - v, at.z - w) < q * 0.72)) continue
      const facing = out.clone().add(new Vector3(next() - 0.5, next() - 0.2, next() - 0.5).multiplyScalar(0.9)).normalize()
      turn.setFromUnitVectors(front, facing).multiply(spin.setFromAxisAngle(front, next() * 6.283))
      const half = size * (0.72 + next() * 0.55) * 0.5 * (0.6 + r * 0.22)
      const lit = at.clone().sub(middle).normalize().lerp(out, 0.45).normalize()
      const height = Math.min(1, Math.max(0, (at.y - low) / (high - low) + (next() - 0.5) * 0.34)) * (tones.length - 1)
      const step = Math.min(tones.length - 2, Math.floor(height))
      tone.lerpColors(tones[step], tones[step + 1], height - step).multiplyScalar(0.86 + next() * 0.28)
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [new Vector3(u * half, v * half, 0).applyQuaternion(turn).add(at), (u + 1) / 2, (v + 1) / 2])
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const [p, u, v] = corners[k]
        position.push(p.x, p.y, p.z)
        normal.push(lit.x, lit.y, lit.z)
        uv.push(u, v)
        color.push(tone.r, tone.g, tone.b)
      }
    }
  }
  const geometry = new BufferGeometry()
  for (const [name, list, items] of [['position', position, 3], ['normal', normal, 3], ['uv', uv, 2], ['color', color, 3]]) geometry.setAttribute(name, new BufferAttribute(new Float32Array(list), items))
  return geometry
}

/** Merges crowns placed at [x, y, z, scale]. */
export function crowns(list) {
  const parts = list.map(([geometry, x, y, z, turn, scale]) => geometry.clone().applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), turn), new Vector3(scale, scale, scale))))
  const merged = new BufferGeometry()
  for (const name of ['position', 'normal', 'uv', 'color']) {
    const arrays = parts.map((p) => p.getAttribute(name).array)
    const all = new Float32Array(arrays.reduce((n, a) => n + a.length, 0))
    let at = 0
    for (const a of arrays) { all.set(a, at); at += a.length }
    merged.setAttribute(name, new BufferAttribute(all, parts[0].getAttribute(name).itemSize))
  }
  return merged
}
