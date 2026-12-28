import {
  BoxGeometry, BufferAttribute, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, DataTexture, Euler, IcosahedronGeometry, LatheGeometry,
  LinearFilter, Matrix4, Mesh, MeshToonMaterial, Quaternion, RedFormat, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'

const ramp = new DataTexture(new Uint8Array([112, 132, 172, 214, 240, 255]), 6, 1, RedFormat)
ramp.minFilter = ramp.magFilter = LinearFilter
ramp.needsUpdate = true

export const toon = (options = {}) => new MeshToonMaterial({ gradientMap: ramp, ...options })
/** A thin edge of light round everything, so people and things stand out from what is behind them. */
function rimmed(material) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `float rim = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
      outgoingLight *= 1.0 + rim * 0.55 * clamp(normal.y + 0.6, 0.0, 1.0);
      #include <opaque_fragment>`)
  }
  return material
}
export const painted = rimmed(toon({ vertexColors: true }))

const euler = new Euler()
const quaternion = new Quaternion()
const color = new Color()

/** Collects coloured primitives and merges them into a single mesh. */
export class Batch {
  /** Set while building crowds seen from afar: about a third of the triangles. */
  static coarse = false
  parts = []
  base = new Matrix4()

  /** Everything added next is placed relative to this spot. */
  from(x = 0, y = 0, z = 0, turn = 0) {
    this.base = new Matrix4().makeRotationY(turn).setPosition(x, y, z)
    return this
  }

  add(geometry, hex, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1]) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    part.deleteAttribute('uv')
    part.applyMatrix4(
      new Matrix4().compose(new Vector3(x, y, z), quaternion.setFromEuler(euler.set(rx, ry, rz)), new Vector3(sx, sy, sz)).premultiply(this.base),
    )
    if (!part.getAttribute('color')) {
      color.set(hex)
      const colors = new Float32Array(part.getAttribute('position').count * 3)
      for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i)
      part.setAttribute('color', new BufferAttribute(colors, 3))
    }
    this.parts.push(part)
    return this
  }

  box(w, h, d, hex, at, turn, scale) { return this.add(new BoxGeometry(w, h, d), hex, at, turn, scale) }
  tube(top, bottom, h, hex, at, turn, sides = 10) { return this.add(new CylinderGeometry(top, bottom, h, sides), hex, at, turn) }
  cone(r, h, hex, at, turn, sides = 10) { return this.add(new ConeGeometry(r, h, sides), hex, at, turn) }
  ball(r, hex, at, scale, detail = 12) { return this.add(new SphereGeometry(r, Batch.coarse ? Math.max(5, Math.round(detail * 0.5)) : detail, Math.ceil(detail * (Batch.coarse ? 0.36 : 0.7))), hex, at, [0, 0, 0], scale) }
  pill(r, h, hex, at, turn, scale) { return this.add(new CapsuleGeometry(r, h, Batch.coarse ? 2 : 5, Batch.coarse ? 7 : 14), hex, at, turn, scale) }
  ring(r, thick, hex, at, turn, arc = Math.PI * 2) { return this.add(new TorusGeometry(r, thick, 6, 20, arc), hex, at, turn) }

  /** A sphere from the top down to `reach` radians, leaned back by `lean`: hair, caps, helmets. */
  dome(r, hex, at, reach, lean = 0, scale) { return this.add(new SphereGeometry(r, Batch.coarse ? 10 : 20, Batch.coarse ? 5 : 12, 0, Math.PI * 2, 0, reach), hex, at, [-lean, 0, 0], scale) }

  /** Spun profile, [radius, height] pairs from the bottom up. */
  spun(profile, hex, at, turn, scale) { return this.add(new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), Batch.coarse ? 9 : 16), hex, at, turn, scale) }

  /** A weathered boulder with moss where it faces up. */
  rock(r, hex, at, scale, turn = [0, 0, 0]) {
    const g = mergeVertices(new IcosahedronGeometry(r, 3).deleteAttribute('uv').deleteAttribute('normal'))
    const p = g.getAttribute('position')
    const seed = at[0] * 3.1 + at[2] * 5.7 + r * 11
    const v = new Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).divideScalar(r)
      const bump = 0.13 * Math.sin(v.x * 2.7 + seed) * Math.cos(v.z * 3.1 - seed) + 0.09 * Math.sin(v.y * 5.3 + v.x * 3.7 + seed * 2) + 0.035 * Math.sin(v.z * 11 + v.x * 9 + seed)
      v.multiplyScalar(r * Math.min(1, 0.9 + bump))
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.applyMatrix4(new Matrix4().makeRotationFromEuler(euler.set(...turn)))
    g.computeVertexNormals()
    const n = g.getAttribute('normal')
    const colors = new Float32Array(p.count * 3)
    const stone = new Color(hex)
    const moss = new Color(0x6f8a48)
    for (let i = 0; i < p.count; i++) {
      const patch = Math.sin(p.getX(i) * 4.1 + seed) * Math.sin(p.getZ(i) * 4.7 - seed)
      color.copy(stone).multiplyScalar(0.9 + 0.2 * Math.sin(p.getY(i) * 7 + p.getX(i) * 3 + seed) * 0.5 + 0.08).lerp(moss, n.getY(i) > 0.55 && patch > -0.05 ? 0.6 : 0).toArray(colors, i * 3)
    }
    g.setAttribute('color', new BufferAttribute(colors, 3))
    return this.add(g, 0, at, [0, 0, 0], scale)
  }

  /** Straight bar between two points. */
  bar(a, b, r, hex, sides = 6) {
    const from = new Vector3(...a)
    const to = new Vector3(...b)
    const along = to.clone().sub(from)
    const geometry = new CylinderGeometry(r, r, along.length(), sides)
    geometry.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), along.normalize()))
    return this.add(geometry, hex, from.add(to).multiplyScalar(0.5).toArray())
  }

  geometry() {
    const merged = mergeGeometries(this.parts)
    this.parts = []
    return merged
  }

  mesh({ cast = true, receive = false, material = painted } = {}) {
    const mesh = new Mesh(this.geometry(), material)
    mesh.castShadow = cast
    mesh.receiveShadow = receive
    return mesh
  }
}
