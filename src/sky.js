// The hour of the day: the bands of the sky, the sun and the moon with their faces, the hills, the clouds, and
// what all of it does to the paint.
import {
  AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Points,
  PointsMaterial, SphereGeometry, Sprite, SpriteMaterial,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { heightAt } from './ground.js'
import { blot, C, canvas, dot, ink, line, on, pop, push, random, within } from './ink.js'
import { air, custom, drawn, GLSL, sheet } from './paint.js'

// Laps already run, and how the square looks by then. `bands` go from the top of the sky down to the hills.
const day = { bands: ['#28aeda', '#3dbfe2', '#59cfe5', '#91e8e5', '#d0f3dc'], light: [1.08, 1.03, 0.93], shade: [0.6, 0.5, 0.78], haze: '#a5e2dc', cloud: [1, 1, 1], dark: 0, from: [34, 52, -30], height: 30 }
const HOURS = [
  [0, day],
  [1.3, day],
  [2.8, { bands: ['#b3529c', '#ec6286', '#ff8a5c', '#ffb45a', '#ffe08c'], light: [1.2, 0.88, 0.62], shade: [0.62, 0.38, 0.62], haze: '#ffbf7a', cloud: [1.05, 0.72, 0.6], dark: 0.08, from: [50, 27, -30], height: 15 }],
  [4, { bands: ['#2d2b70', '#4a398d', '#84489b', '#d4608f', '#ff9a6b'], light: [0.68, 0.52, 0.82], shade: [0.38, 0.31, 0.64], haze: '#9a5f9c', cloud: [0.6, 0.4, 0.7], dark: 0.7, from: [46, 30, -10], height: -6 }],
  [5.2, { bands: ['#161846', '#1f2158', '#2a2c6c', '#393886', '#5a4fa0'], light: [0.27, 0.33, 0.74], shade: [0.14, 0.17, 0.46], haze: '#34357c', cloud: [0.32, 0.3, 0.62], dark: 1, from: [26, 50, 24], height: -20 }],
].map(([lap, look]) => [lap, { ...look, bands: look.bands.map((b) => new Color(b)), haze: new Color(look.haze), light: new Color(...look.light), shade: new Color(...look.shade), cloud: new Color(...look.cloud) }])

const { sin, cos, PI } = Math

/** Light laid with a brush: three washes with a ragged rim instead of a soft glow. */
export function halo() {
  const c = canvas(256, 256)
  on(c.getContext('2d'), (p) => {
    const r = random(5)
    for (const [far, alpha] of [[120, 0.24], [84, 0.3], [46, 0.5]]) {
      p.beginPath()
      for (let i = 0; i <= 44; i++) { const a = (i / 44) * PI * 2; const d = far * (0.93 + r() * 0.1); p[i ? 'lineTo' : 'moveTo'](128 + cos(a) * d, 128 + sin(a) * d) }
      p.fillStyle = `rgba(255,255,255,${alpha})`
      p.fill()
    }
  })
  return drawn(c)
}

function face(night) {
  const c = canvas(256, 256)
  on(c.getContext('2d'), (p) => {
    p.translate(128, 128); p.scale(1.32, 1.32); p.rotate(-0.17)
    const [shade, deep] = night ? ['#ffdb86', '#bf8580'] : ['#ffb726', '#ea6638']
    if (!night) { const r = random(8); for (let i = 0; i < 15; i++) { const a = (i * PI * 2) / 15 + 0.12 * r(); const [q, m] = [58 + 5 * r(), 11 + 15 * r()]; line(`M${(cos(a) * q).toFixed(1)} ${(sin(a) * q).toFixed(1)}L${(cos(a + 0.05) * (q + m)).toFixed(1)} ${(sin(a + 0.05) * (q + m)).toFixed(1)}`, 6, '#ffdd45') } }
    ink('M-46 7C-54 -13 -35 -40 -17 -43Q6 -51 24 -39C54 -23 55 9 35 31Q13 55 -17 43C-35 39 -42 22 -46 7Z', night ? '#fff5c2' : '#ffdd45', 3.5, night ? C.yellow : C.paper)
    blot('M-46 -5Q-35 34 -2 27Q21 34 38 11L34 21L44 11Q30 43 7 44L13 42Q-30 52 -46 6Z', shade)
    if (night) { blot('M-27 -18Q-34 -25 -25 -29Q-17 -32 -16 -22Q-18 -15 -27 -18', '#f3b268'); line('M-24 -6q6 6 13 0M8 -9q6 6 13 0', 3.4, deep); line('M-12 12Q0 20 14 9', 3.4, deep); dot(-26, 5, 5, 3, '#f3a07a'); dot(26, 1, 5, 3, '#f3a07a') } else {
      dot(-16, -8, 8, 9, C.paper, 2.4, 0, deep); dot(13, -11, 9, 10, C.paper, 2.4, 0, deep); dot(-13, -7, 3, 4, deep); dot(15, -9, 3, 4, deep)
      ink('M-20 10Q0 16 20 6Q18 26 1 26Q-14 26 -20 10Z', deep, 2.2, deep); blot('M-8 20Q2 14 12 18Q8 26 1 26Q-5 26 -8 20Z', C.red)
    }
  })
  return new Sprite(new SpriteMaterial({ map: drawn(c), fog: false, transparent: true, depthWrite: false }))
}

const CLOUDS = [
  ['M-150 34Q-156 14 -128 12C-126 -14 -86 -24 -74 -2C-60 -40 -4 -46 12 -14C28 -30 66 -26 70 0Q92 -14 108 6Q144 0 148 22Q160 36 134 40Q60 50 0 42Q-70 52 -150 34Z', 'M-146 32Q-110 24 -96 34Q-70 18 -44 30Q-10 16 14 30Q44 14 76 30Q110 18 142 26Q156 38 134 40Q60 50 0 42Q-70 52 -146 32Z', 'M-118 10Q-108 -6 -92 0M-60 -8Q-40 -32 -14 -22M24 -10Q38 -20 52 -10M88 6q10 -6 18 -1'],
  ['M-130 30Q-140 8 -108 8Q-98 -20 -66 -10Q-44 -44 -4 -26Q30 -48 58 -18Q92 -26 98 4Q134 2 132 26Q120 44 60 38Q-10 48 -70 38Q-120 44 -130 30Z', 'M-126 28Q-96 18 -74 30Q-50 14 -20 28Q10 14 40 28Q76 16 128 24Q124 42 60 38Q-10 48 -70 38Q-116 44 -126 28Z', 'M-90 4Q-80 -10 -66 -4M-28 -14Q-8 -30 14 -18M48 -4Q62 -14 78 -4'],
]
function clouds() {
  const c = canvas(1024, 512)
  CLOUDS.forEach(([shape, shade, marks], i) => on(c.getContext('2d'), (p) => { p.translate(512, 128 + i * 256); p.scale(3.1, 2.4); ink(shape, C.paper, 3.4, '#6fb3bd'); blot(shade, '#a9e0dc'); line(marks, 2.6, '#8fcfd0') }))
  const paint = sheet(drawn(c), { clear: true, uniforms: { uCloud: { value: new Color(1, 1, 1) } }, extra: 'c = p.rgb * uCloud;', declare: 'uniform vec3 uCloud;' })
  const position = []
  const uv = []
  const index = []
  for (let i = 0; i < 13; i++) {
    const a = i * 0.483 * 2.1
    const y = 74 + ((i * 13) % 5) * 13
    const [w, h] = [34 + ((i * 7) % 4) * 4, 13 + ((i * 5) % 3) * 2]
    const o = position.length / 3
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { position.push(sin(a) * 260 + cos(a) * s * w, y + t * h, cos(a) * 260 - sin(a) * s * w); uv.push(s * (i % 4 > 1 ? -0.5 : 0.5) + 0.5, 0.75 - (i % 2) * 0.5 + t * 0.25) }
    index.push(o, o + 1, o + 2, o, o + 2, o + 3)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  return new Mesh(g, paint)
}

/** Hills with the rest of the town on them, all round. */
function horizon() {
  const [w, h] = [2048, 256]
  const c = canvas(w, h)
  on(c.getContext('2d'), () => {
    const r = random(112)
    // `ends` meet: the strip is laid four times round the square
    const ridge = (base, tall, seed) => { const q = random(seed); const n = 14; const y = Array.from({ length: n }, () => base - tall * (0.3 + q() * 0.7)); let s = `M-20 ${h + 20}L0 ${y[0].toFixed(1)}`; for (let i = 0; i < n; i++) { const [a, b] = [y[i], y[(i + 1) % n]]; const x = (i / n) * w; s += `C${(x + 60).toFixed(1)} ${(a - 8).toFixed(1)} ${(x + 90).toFixed(1)} ${(b + 4).toFixed(1)} ${(((i + 1) / n) * w).toFixed(1)} ${b.toFixed(1)}` } return `${s}L${w + 20} ${h + 20}Z` }
    ink(ridge(118, 74, 3), '#4fa6a6', 2.6, '#2b6c7c'); blot(ridge(150, 60, 3), '#66bcae')
    ink(ridge(168, 60, 9), '#3f938c', 2.8, '#245f6e'); blot(ridge(196, 52, 9), '#58ad8c')
    const walls = ['#fee0aa', '#e89475', '#ffbf62', '#fff0cf', '#8fcdbf']
    for (let i = 0; i < 74; i++) {
      const [x, y, a, t] = [30 + r() * (w - 90), 150 + r() * 62, 13 + r() * 17, 12 + r() * 26]
      const [x0, y0] = [x.toFixed(1), y.toFixed(1)]
      ink(`M${x0} ${y0}v${-t.toFixed(1)}h${a.toFixed(1)}v${t.toFixed(1)}Z`, walls[i % 5], 1.8, '#326677')
      if (t < 24) ink(`M${(x - 3).toFixed(1)} ${(y - t).toFixed(1)}L${(x + a * 0.5).toFixed(1)} ${(y - t - 8).toFixed(1)}L${(x + a + 3).toFixed(1)} ${(y - t).toFixed(1)}Z`, '#d9563f', 1.7, '#326677')
      for (let k = 0; k < 3; k++) blot(`M${(x + 3 + k * 5).toFixed(1)} ${(y - t + 5).toFixed(1)}h2.6v4h-2.6Z`, '#326677')
    }
    for (let i = 0; i < 90; i++) { const [x, y, s] = [40 + r() * (w - 80), 176 + r() * 58, 0.5 + r() * 0.7]; within(x, y, s, s, 0, () => { ink('M-26 12Q-36 -2 -20 -8Q-16 -22 0 -18Q16 -24 21 -8Q36 -2 26 12Q0 17 -26 12Z', '#23765f', 2, '#1d4d55'); blot('M-22 -2Q-14 -17 0 -14Q14 -18 19 -4Q4 -8 -4 0Q-14 -4 -22 -2Z', '#7cbd49') }) }
    push(0, 226); blot(`M-10 0Q512 -9 1024 0T${w + 10} 0V40H-10Z`, '#8dbf44'); pop()
  })
  const map = drawn(c, { repeat: true })
  // Only sideways: upwards the last row of the drawing would come round again as a dotted line in the sky.
  map.wrapT = ClampToEdgeWrapping
  const g = new CylinderGeometry(336, 336, 62, 64, 1, true)
  const uv = g.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * -4)
  const ring = new Mesh(g, sheet(map, { side: BackSide, clear: true, extra: 'c = mix(c, uHaze, .34);' }))
  ring.position.y = 16
  return ring
}

/** Everything overhead, and the light under every lamp. `lamps` are [x, ground, z, turn]. */
export function evening(scene, lamps) {
  const dome = new Mesh(new SphereGeometry(1, 32, 24), custom({
    shadow: false, side: BackSide, depthTest: false, depthWrite: false, uniforms: { uBands: { value: day.bands.map((b) => new Color(b)) } },
    vertex: 'varying vec3 vWorld; varying float vDeep; void main() { vWorld = position; vDeep = 0.; gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * 400., 1.); }',
    fragment: /* glsl */`
      uniform vec3 uBands[5];
      ${GLSL.COMMON}
      void main() {
        vec3 d = normalize(vWorld);
        float turn = atan(d.z, d.x) / 6.2832;
        // Five coats laid with a wide brush: each has its own ragged lower edge.
        float up = asin(clamp(d.y, -1., 1.));
        vec3 c = uBands[4];
        for (int i = 0; i < 4; i++) {
          float f = float(i);
          float wave = texture2D(uBrush, vec2(turn * (3. + f), f * .23 + up * .25)).r * .7 + texture2D(uBrush, vec2(turn * 9., f * .41 + up * 1.6)).b * .3;
          float edge = .05 + f * .085 + f * f * .022 + (wave - .5) * .11;
          c = mix(c, i == 0 ? uBands[3] : i == 1 ? uBands[2] : i == 2 ? uBands[1] : uBands[0], smoothstep(edge - .004, edge + .004, up));
        }
        c *= 1. + (texture2D(uBrush, vec2(turn * 5., up * 1.3)).b - .5) * .06;
        gl_FragColor = vec4(c, 1.);
        ${GLSL.END}
      }`,
  }))
  dome.frustumCulled = false
  dome.renderOrder = -10
  const sunFace = face(false)
  sunFace.scale.setScalar(74)
  sunFace.renderOrder = -8
  const sky = clouds()
  scene.add(dome, sunFace, sky, horizon())

  const night = new Group()
  night.visible = false
  const soft = halo()
  const specks = (points, options) => {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(points.flat()), 3))
    const mesh = new Points(geometry, new PointsMaterial({ transparent: true, depthWrite: false, fog: false, ...options }))
    mesh.frustumCulled = false
    night.add(mesh)
    return mesh.material
  }
  const star = canvas(64, 64)
  on(star.getContext('2d'), (p) => { p.translate(32, 32); p.scale(3.4, 3.4); blot('M0 -8L1.4 -1.6L7 0L1.4 1.6L0 8L-1.6 1.4L-7 0L-1.4 -1.5Z', '#fff') })
  const stars = specks(Array.from({ length: 260 }, (_, i) => {
    const a = i * 2.39996
    const up = 0.12 + (Math.abs(sin(i * 12.9898) * 43758.5453) % 1) * 0.85
    return [sin(a) * 420 * Math.sqrt(1 - up * up), up * 420, cos(a) * 420 * Math.sqrt(1 - up * up)]
  }), { color: 0xfff6d9, size: 7, sizeAttenuation: false, map: drawn(star) })
  const bulbs = specks(lamps.flatMap(([x, y, z, turn]) => [-1, 1].map((o) => [x + cos(turn) * o, y + 6.2, z - sin(turn) * o])), { color: 0xffdc6e, map: soft, size: 1.9 })
  const moon = face(true)
  moon.position.set(150, 175, 330)
  moon.scale.setScalar(58)
  const pool = new MeshBasicMaterial({ color: 0xffa63d, map: soft, transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 })
  // Each pool of light lies on the ground, down the stairs and banks too.
  const pools = new Mesh(mergeGeometries(lamps.map(([x, , z], i) => {
    const plane = new PlaneGeometry(12, 12, 12, 12).rotateX(-PI / 2).rotateY(i * 1.7).translate(x, 0, z)
    const p = plane.getAttribute('position')
    for (let k = 0; k < p.count; k++) p.setY(k, heightAt(p.getX(k), p.getZ(k)) + 0.09)
    return plane
  })), pool)
  pools.frustumCulled = false
  night.add(moon, pools)
  scene.add(night)

  const now = { dark: 0, from: [...day.from] }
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
      dome.material.uniforms.uBands.value.forEach((band, i) => band.lerpColors(a.bands[i], b.bands[i], t))
      air.uLight.value.lerpColors(a.light, b.light, t)
      air.uShade.value.lerpColors(a.shade, b.shade, t)
      air.uHaze.value.lerpColors(a.haze, b.haze, t)
      sky.material.uniforms.uCloud.value.lerpColors(a.cloud, b.cloud, t)
      now.dark = air.uDark.value = number('dark')
      now.from = a.from.map((v, i) => v + (b.from[i] - v) * t)
      air.uSun.value.set(...now.from).normalize()
      // The sun goes down behind the hills on the side the shadows run away from.
      const up = (number('height') * PI) / 180
      const flat = Math.hypot(now.from[0], now.from[2])
      sunFace.position.set((now.from[0] / flat) * cos(up) * 325, sin(up) * 325 + 6, (now.from[2] / flat) * cos(up) * 325)
      sunFace.visible = up > -0.25
      night.visible = now.dark > 0.02
      stars.opacity = moon.material.opacity = Math.max(0, now.dark * 1.6 - 0.6)
      bulbs.opacity = now.dark
      pool.opacity = now.dark * 0.5
    },
  }
}
