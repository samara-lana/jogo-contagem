import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  PlaneGeometry, Points, PointsMaterial, ShaderMaterial, SphereGeometry, BackSide, Vector3,
} from 'three'

// Laps already run, and how the square looks by then.
const day = { sky: 0x3f97dc, fog: 0xc4e0ec, above: 0xc3d9ff, below: 0xa39a78, fill: 1.5, sun: 0xfff0d2, beam: 2.95, tint: 0xffffff, dark: 0, from: [40, 44, -30] }
const HOURS = [
  [0, day],
  [1.3, day],
  [2.8, { sky: 0x7f9fc4, fog: 0xffc98c, above: 0xd9c8e6, below: 0xb08d74, fill: 1.4, sun: 0xffa64f, beam: 2.8, tint: 0xffdcb6, dark: 0.08, from: [50, 27, -30] }],
  [4, { sky: 0x6d5fa6, fog: 0xb288aa, above: 0xbdaae6, below: 0x75647e, fill: 1.35, sun: 0xff9a80, beam: 0.9, tint: 0xa893c8, dark: 0.7, from: [46, 30, -10] }],
  [5.2, { sky: 0x131f49, fog: 0x24366e, above: 0x8aa2f0, below: 0x3d4a72, fill: 1.25, sun: 0xb4c8ff, beam: 0.8, tint: 0x5768a6, dark: 1, from: [26, 50, 24] }],
].map(([lap, look]) => [lap, Object.fromEntries(Object.entries(look).map(([k, v]) => [k, ['sky', 'fog', 'above', 'below', 'sun', 'tint'].includes(k) ? new Color(v) : v]))])

const tinted = []
const glowing = []

/** An unlit material that darkens with the evening. */
export function tint(material) {
  tinted.push([material, material.color.clone()])
  return material
}

/** An unlit material that is `off` by day and `on` at night. */
export function glow(off, on, options = {}) {
  const material = new MeshBasicMaterial({ color: off, ...options })
  glowing.push([material, new Color(off), new Color(on)])
  return material
}

export function halo() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d')
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,.5)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}

/** The sky deepens overhead and pales into the haze that swallows the far hills. */
function dome(scene, from) {
  const material = new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { high: { value: scene.background }, low: { value: scene.fog.color }, sun: { value: from }, blaze: { value: new Color() } },
    vertexShader: 'varying vec3 way; void main() { way = position; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0)).xyww; }',
    fragmentShader: `varying vec3 way; uniform vec3 high, low, sun, blaze;
      void main() {
        vec3 d = normalize(way);
        float up = max(0.0, d.y);
        vec3 c = mix(low, high, smoothstep(0.0, 0.34, up));
        c = mix(c, high * high * 1.12, smoothstep(0.3, 0.95, up) * 0.75);
        c += blaze * (pow(max(0.0, dot(d, normalize(sun))), 7.0) * 0.32 + pow(max(0.0, dot(d, normalize(sun))), 260.0));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new Mesh(new SphereGeometry(1, 24, 16), material)
  mesh.frustumCulled = false
  // After everything solid, so only the sky that shows is painted.
  mesh.renderOrder = 10
  scene.add(mesh)
  return material.uniforms
}

/** Stars, moon, and the light under every lamp. `lamps` are [x, ground, z, turn]. */
export function evening(scene, hemisphere, sun, lamps) {
  const group = new Group()
  group.visible = false
  const soft = halo()
  const cloud = (points, options) => {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(points.flat()), 3))
    const mesh = new Points(geometry, new PointsMaterial({ transparent: true, depthWrite: false, fog: false, ...options }))
    mesh.frustumCulled = false
    group.add(mesh)
    return mesh.material
  }
  const stars = cloud(Array.from({ length: 320 }, (_, i) => {
    const a = i * 2.39996
    const up = 0.12 + (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.85
    return [Math.sin(a) * 420 * Math.sqrt(1 - up * up), up * 420, Math.cos(a) * 420 * Math.sqrt(1 - up * up)]
  }), { color: 0xf4f0ff, size: 2.4, sizeAttenuation: false })
  const bulbs = cloud(lamps.flatMap(([x, y, z, turn]) => [-1, 1].map((o) => [x + Math.cos(turn) * o, y + 6.2, z - Math.sin(turn) * o])),
    { color: 0xffc772, map: soft, size: 3, blending: AdditiveBlending })

  const moon = new Mesh(new SphereGeometry(13, 20, 14), new MeshBasicMaterial({ color: 0xfff3d2, fog: false, transparent: true }))
  moon.position.set(150, 175, 330)
  group.add(moon)

  const pool = new MeshBasicMaterial({ color: 0xffb85c, map: soft, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const pools = new InstancedMesh(new PlaneGeometry(13, 13).rotateX(-Math.PI / 2), pool, lamps.length)
  lamps.forEach(([x, y, z], i) => pools.setMatrixAt(i, new Matrix4().setPosition(x, y + 0.08, z)))
  pools.frustumCulled = false
  group.add(pools)
  scene.add(group)

  const now = { dark: 0, from: [...day.from] }
  const above = dome(scene, new Vector3(...day.from))
  const mix = new Color()
  return {
    get dark() { return now.dark },
    get from() { return now.from },
    /** `laps` run so far, fractions included. */
    set(laps) {
      const next = HOURS.findIndex(([lap]) => lap > laps)
      const [startsAt, a] = HOURS.at(next < 0 ? -1 : next - 1)
      const [endsAt, b] = HOURS.at(next)
      const t = next < 0 ? 1 : (laps - startsAt) / (endsAt - startsAt)
      const number = (k) => a[k] + (b[k] - a[k]) * t
      scene.background.lerpColors(a.sky, b.sky, t)
      scene.fog.color.lerpColors(a.fog, b.fog, t)
      hemisphere.color.lerpColors(a.above, b.above, t)
      hemisphere.groundColor.lerpColors(a.below, b.below, t)
      hemisphere.intensity = number('fill')
      sun.color.lerpColors(a.sun, b.sun, t)
      sun.intensity = number('beam')
      now.dark = number('dark')
      now.from = a.from.map((v, i) => v + (b.from[i] - v) * t)
      above.sun.value.set(...now.from)
      above.blaze.value.copy(sun.color).multiplyScalar(1 - now.dark)
      mix.lerpColors(a.tint, b.tint, t)
      for (const [material, own] of tinted) material.color.copy(own).multiply(mix)
      for (const [material, off, on] of glowing) material.color.lerpColors(off, on, now.dark)
      group.visible = now.dark > 0.02
      stars.opacity = moon.material.opacity = Math.max(0, now.dark * 1.6 - 0.6)
      bulbs.opacity = now.dark
      pool.opacity = now.dark * 0.42
    },
  }
}
