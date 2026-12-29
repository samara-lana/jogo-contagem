// Everything that grows, drawn by hand on one page and planted as cards: crowns made of overlapping clumps,
// bushes, tufts, flowers, and the stones of the lake. The page is painted once; no leaf is ever redrawn.
import { BufferAttribute, BufferGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, Sphere, Vector3 } from 'three'
import { blot, C, canvas, dim, ink, line, on, pop, push, random, within } from './ink.js'
import { cardMaterial, cardShadow, drawn, sheet } from './paint.js'

const { sin, cos, PI } = Math
const TAU = PI * 2
/** dark, middle, light, sun */
const GREENS = {
  fig: ['#0b4f50', '#127257', '#3c9a4a', '#9ccb3f'],
  round: ['#136a55', '#2c9a52', '#7cc443', '#cfe64f'],
  flower: ['#5b2368', '#a53d9d', '#e272bd', '#ffbcd8'],
  bush: ['#0f6554', '#218a56', '#6fbf4a', '#d3e34c'],
  gold: ['#7a5a1c', '#c08a24', '#f0b832', '#ffe36a'],
}
const OUTLINES = [
  'M-67 11Q-77 7 -74 -6L-69 -3Q-77 -20 -55 -25L-57 -29Q-46 -42 -28 -40L-30 -44Q-16 -53 -2 -44Q15 -57 39 -40L36 -38Q60 -37 65 -22L59 -21Q81 -15 72 3L66 1Q72 16 51 20Q50 31 31 28Q15 42 -6 31Q-25 40 -33 29Q-50 35 -57 17Q-69 24 -79 12Z',
  'M-72 6Q-84 -8 -66 -18Q-70 -36 -46 -34Q-40 -54 -18 -45Q-4 -60 16 -46Q36 -56 48 -37Q70 -36 66 -17Q84 -6 70 10Q72 26 50 26Q40 41 20 32Q2 45 -14 33Q-36 43 -46 27Q-70 28 -72 6Z',
  'M-76 -2L-66 -6Q-72 -26 -50 -28L-54 -36Q-34 -50 -20 -42L-16 -52Q8 -58 20 -44L30 -50Q52 -44 52 -30L64 -32Q78 -18 68 -4L78 6Q66 22 52 18Q48 34 28 29L20 38Q2 40 -6 31L-18 38Q-38 36 -40 24L-56 26Q-74 16 -76 -2Z',
  // low and wide with a notch in the top; and one that climbs to a side
  'M-78 4L-68 -2Q-76 -16 -58 -22Q-52 -38 -34 -34L-28 -42Q-12 -46 -8 -32L0 -26L6 -36Q22 -50 38 -38Q58 -40 62 -22L74 -20Q82 -6 70 4L74 14Q60 28 44 20Q34 34 16 27L6 36Q-12 38 -18 27Q-36 38 -46 26L-62 26Q-80 18 -78 4Z',
  'M-74 12Q-84 0 -68 -8L-72 -14Q-58 -26 -44 -20L-42 -28Q-26 -36 -14 -28Q-10 -50 12 -50L18 -56Q42 -56 46 -40Q66 -40 66 -22L76 -16Q82 0 68 8Q66 26 48 24L42 34Q22 38 14 28Q0 42 -16 32L-26 36Q-46 36 -48 24Q-66 28 -74 12Z',
]

const leafMark = 'M-5 3Q-4 -7 7 -5Q6 2 -5 3M-4 3Q-13 1 -11 -7Q-7 -6 -4 3'
const petals = 'M0 -5C-7 -21 -19 -7 -8 0C-27 8 -7 19 -4 9C0 27 11 11 7 6C26 8 19 -8 7 -4C14 -23 0 -23 0 -5Z'

/** One clump: a cut-out of dark leaves, two lighter passes that never reach the rim, and dabs of the brush. */
function clump([deep, middle, light, sun], shape, seed, bloom) {
  const r = random(seed)
  const n = OUTLINES.length
  // a few leaves that stick out; none comes off, or from afar it is a speck in the sky
  for (let i = 0; i < 9; i++) { const a = TAU * r(); within(cos(a) * (61 + r() * 8), sin(a) * (33 + r() * 5) - 3, 0.62 + r() * 0.4, 0.62 + r() * 0.4, a, () => ink(bloom ? petals : leafMark, i % 2 ? middle : deep, 2.6)) }
  ink(OUTLINES[shape], deep, 3.4)
  push(1, -5, 0.93, 0.83); blot(OUTLINES[(shape + 1) % n], middle); pop()
  push(-4 + 5 * r(), -13, 0.74, 0.56); blot(OUTLINES[(shape + 2) % n], light); pop()
  push(-14 + 12 * r(), -21, 0.4, 0.28); blot(OUTLINES[(shape + 3) % n], sun); pop()
  for (let i = 0; i < (bloom ? 44 : 70); i++) {
    const a = TAU * r()
    const far = 0.35 + r() * (bloom ? 0.62 : 0.74)
    const [x, y] = [cos(a) * 64 * far, sin(a) * 38 * far - 6]
    const up = -y / 38 + (r() - 0.5) * 0.5
    const tone = up > 0.62 ? sun : up > 0.18 ? light : up > -0.3 ? middle : deep
    const s = 0.4 + r() * 0.7
    if (bloom) within(x, y, s * 0.62, s * 0.62, r() * 6, () => blot(petals, tone))
    else within(x, y, s + 0.25, s, -0.75 + cos(a) * 1.15 + r(), () => blot(leafMark, tone))
  }
  // sprigs in ink, two or three strokes each, all the way round
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + r() * 0.5; within(cos(a) * 42, sin(a) * 23 - 2, 1, 1, a * 0.5 + r() - 0.5, () => line(i % 2 ? 'M-6 4Q-3 -2 1 -4M-1 6Q2 1 6 -1' : 'M-7 2Q-4 -4 0 -5M-3 5Q1 0 4 -2M3 7L8 3', 1.8)) }
}

function bush([deep, middle, light, sun], seed) {
  const r = random(seed)
  ink('M-70 34Q-86 14 -66 2Q-70 -22 -44 -22Q-36 -44 -12 -34Q6 -52 26 -34Q50 -42 56 -18Q80 -16 72 8Q84 24 68 35Q30 42 0 38Q-40 42 -70 34Z', deep, 3.6)
  blot('M-66 16Q-62 -8 -44 -16Q-30 -36 -10 -28Q8 -44 26 -27Q46 -34 52 -12Q70 -8 66 10Q40 2 20 14Q-6 4 -26 18Q-46 8 -66 16Z', middle)
  blot('M-52 -2Q-44 -16 -28 -18Q-10 -30 4 -26Q22 -36 34 -20Q46 -18 48 -8Q26 -14 12 -4Q-8 -12 -24 0Q-40 -6 -52 -2Z', light)
  for (let i = 0; i < 30; i++) { const [x, y] = [r() * 120 - 60, r() * 56 - 30]; within(x, y, 0.5 + r() * 0.7, 0.5 + r() * 0.5, r() * 3 - 1.5, () => blot(leafMark, y < -14 ? sun : y < 4 ? light : y < 16 ? middle : deep)) }
  line('M-40 24q8 -6 16 0M2 22q9 -6 17 1M34 18q8 -4 14 1', 2)
}

function tuft(i) {
  const [deep, light, sun] = [['#14614a', '#4c9c3c', '#b9d843'], ['#1a6b45', '#63a83e', '#d2e24d']][i % 2]
  const blades = ['M-6 40Q-20 10 -52 -14Q-30 -12 -10 14L-4 40Z', 'M-2 40Q-14 -8 -26 -36Q-6 -14 6 16L8 40Z', 'M2 40Q4 -14 14 -46Q22 -14 16 40Z', 'M8 40Q20 6 46 -26Q36 6 22 40Z', 'M14 40Q30 16 62 4Q42 24 26 40Z']
  blades.slice(i % 3 === 2 ? 1 : 0).forEach((b, k) => ink(b, [deep, light, sun, light, deep][k], 2.6))
}

const FLOWERS = [[C.paper, C.yellow], [C.pink, C.yellow], [C.yellow, C.orange]]
function flower([petal, heart]) {
  line('M0 42Q-6 14 2 -10', 5); line('M0 42Q-6 14 2 -10', 2.4, C.leaf)
  ink('M-2 26Q-22 24 -28 8Q-8 8 -2 26Z', C.leaf, 2.4)
  within(2, -20, 1.5, 1.35, 0.2, () => ink(petals, petal, 2.2)); within(2, -20, 1, 1, 0, () => ink('M-6 0Q-5 -7 1 -6Q8 -5 6 2Q3 8 -3 6Q-7 5 -6 0Z', heart, 2))
}

const STONES = [
  ['M-76 40Q-90 8 -66 -14Q-52 -44 -16 -46Q22 -56 46 -32Q80 -18 78 12Q88 34 70 42Q10 50 -76 40Z', 'M-66 6Q-50 -34 -14 -38Q20 -46 42 -26Q20 -26 6 -14Q-22 -16 -34 2Q-52 -2 -66 6Z', 'M-8 -8L4 8L-4 24M4 8L22 14M44 -18l8 14'],
  ['M-80 40Q-84 4 -52 -14Q-30 -50 10 -44Q58 -46 70 -8Q90 20 76 40Q0 50 -80 40Z', 'M-60 -2Q-34 -42 8 -36Q44 -38 58 -12Q32 -20 16 -6Q-14 -18 -28 2Q-46 -6 -60 -2Z', 'M20 -2L10 14L18 28M-40 8l12 10M56 0l4 16'],
  ['M-72 41Q-92 20 -72 -6Q-60 -30 -24 -30Q-4 -52 34 -42Q72 -34 74 0Q92 26 72 41Q10 48 -72 41Z', 'M-64 -4Q-48 -24 -20 -23Q0 -44 32 -35Q54 -30 62 -14Q34 -22 16 -8Q-10 -14 -30 0Q-50 -8 -64 -4Z', 'M-18 2L-6 16M34 -2L28 18L38 30M-50 14l10 8'],
]
const ROCK = [['#b0704f', '#e0a472'], ['#a4644f', '#d79468'], ['#96605c', '#cc8f74']]
function stone(i) {
  const [outline, top, cracks] = STONES[i]
  const [dark, light] = ROCK[i]
  ink(outline, dark, 3.8, C.ink, 'plaster')
  blot(top, light)
  blot('M-74 30Q-30 22 0 32Q40 20 78 28L72 41Q0 48 -76 40Z', dim(dark, 0.55))
  line(cracks, 2.4)
  if (i !== 1) blot('M-44 -20Q-30 -36 -10 -36Q2 -42 10 -36Q-2 -28 -14 -28Q-26 -20 -44 -20Z', '#86ad3d')
}

/** Along the spine from the stem (left) to the tip. */
function frond(i) {
  const [deep, light, sun] = [['#176b4a', '#6db53f', '#cbe04a'], ['#125c4c', '#4d9f45', '#a5cf44']][i]
  const top = ['M-90 -2']
  const low = []
  for (let k = 0; k < 13; k++) {
    const f = (k + 0.5) / 13
    const long = 13 + 28 * sin(PI * (0.14 + f * 0.8))
    const x = -86 + f * 172
    top.push(`L${(x + long * 0.62).toFixed(1)} ${(-long).toFixed(1)}L${(x + 11).toFixed(1)} -3`)
    low.unshift(`L${(x + 11).toFixed(1)} 3L${(x + long * 0.62).toFixed(1)} ${(long * 0.96).toFixed(1)}L${x.toFixed(1)} 3`)
  }
  ink(`${top.join('')}L92 0${low.join('')}Z`, deep, 2.4)
  for (let k = 0; k < 13; k++) { const x = -84 + ((k + 0.5) / 13) * 172; const long = 11 + 25 * sin(PI * (0.14 + ((k + 0.5) / 13) * 0.8)); blot(`M${x.toFixed(1)} -3L${(x + long * 0.6).toFixed(1)} ${(-long * 0.94).toFixed(1)}L${(x + 9).toFixed(1)} -3Z`, k % 3 ? light : sun); if (k % 2) blot(`M${x.toFixed(1)} 3L${(x + long * 0.56).toFixed(1)} ${(long * 0.7).toFixed(1)}L${(x + 6).toFixed(1)} 3Z`, light) }
  line('M-94 0Q0 -3 90 0', 5.4); line('M-94 0Q0 -3 90 0', 2.4, sun)
}

// ---- the page

const CELL = 320
const COLS = 6
const cells = {}
const SHAPES = OUTLINES.length
const page = (() => {
  const list = []
  const put = (name, draw, w = 176, h = 116) => { cells[name] = list.length; list.push([draw, w, h]) }
  for (const kind of ['fig', 'round', 'flower']) for (let i = 0; i < SHAPES; i++) put(`${kind}${i}`, () => clump(GREENS[kind], i, 40 + i * 7 + kind.length, kind === 'flower'))
  for (let i = 0; i < 2; i++) put(`bush${i}`, () => bush(GREENS.bush, 9 + i))
  put('bush2', () => bush(GREENS.gold, 31))
  for (let i = 0; i < 3; i++) put(`stone${i}`, () => stone(i))
  for (let i = 0; i < 3; i++) put(`tuft${i}`, () => tuft(i), 136, 96)
  FLOWERS.forEach((look, i) => put(`flower-${i}`, () => flower(look), 100, 100))
  const rows = Math.ceil(list.length / COLS)
  const c = canvas(COLS * CELL, rows * CELL)
  const pen = c.getContext('2d')
  list.forEach(([draw, w, h], i) => on(pen, (p) => {
    p.translate((i % COLS + 0.5) * CELL, (Math.floor(i / COLS) + 0.5) * CELL)
    p.scale((CELL - 12) / w, (CELL - 12) / h)
    draw()
  }))
  return { map: drawn(c, { anisotropy: 4 }), rows }
})()
/** Texture rectangle of a drawing: origin at its lower left. */
const frame = (name) => { const i = cells[name]; return [(i % COLS) / COLS, 1 - (Math.floor(i / COLS) + 1) / page.rows, 1 / COLS, 1 / page.rows] }

// ---- planting

/** A card that swells towards the eye in the middle, so two clumps grow into each other instead of swapping. */
function card() {
  const g = new BufferGeometry()
  const p = [0, 0, 0.8]
  const index = []
  const N = 8
  // The outer ring is a square seen through eight points, so no leaf is cut.
  for (const [k, z] of [[0.55, 0.62], [1, 0]]) for (let i = 0; i < N; i++) { const a = (i / N) * TAU; const [x, y] = [cos(a), sin(a)]; const m = k === 1 ? 1 / Math.max(Math.abs(x), Math.abs(y)) : k; p.push(x * m, y * m, z) }
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; index.push(0, 1 + i, 1 + j, 1 + i, 1 + N + i, 1 + N + j, 1 + i, 1 + N + j, 1 + j) }
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.setIndex(index)
  return g
}
const swollen = card()
const flat = (() => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g })()

/** Gathers cards; `mesh` plants them all in one draw. */
export class Garden {
  list = []
  /** `at` is the middle of the card, or its foot when `upright`. `w` and `h` are half sizes. */
  put(name, at, w, h, { upright = 0, flip = false, swell = 1, tone = 1 } = {}) { this.list.push([at, w, h, frame(name), upright, flip ? -1 : 1, swell, tone]); return this }
  mesh({ cast = true, round = true } = {}) {
    const from = round ? swollen : flat
    const g = new InstancedBufferGeometry()
    g.setAttribute('position', from.getAttribute('position'))
    g.setIndex(from.getIndex())
    g.instanceCount = this.list.length
    const fill = (name, size, value) => { const a = new Float32Array(this.list.length * size); this.list.forEach((one, i) => a.set(value(one), i * size)); g.setAttribute(name, new InstancedBufferAttribute(a, size)) }
    fill('spot', 3, (o) => o[0]); fill('size', 2, (o) => [o[1], o[2]]); fill('frame', 4, (o) => o[3]); fill('trait', 4, (o) => o.slice(4))
    g.boundingSphere = new Sphere().setFromPoints(this.list.map((o) => new Vector3(...o[0])))
    g.boundingSphere.radius += Math.max(...this.list.map((o) => o[1] + o[2]))
    const mesh = new Mesh(g, cards)
    mesh.customDepthMaterial = shadows
    mesh.castShadow = cast
    mesh.receiveShadow = true
    return mesh
  }
}
const cards = cardMaterial(page.map)
const shadows = cardShadow(page.map)

const fronds = (() => {
  const c = canvas(1024, 512)
  for (let i = 0; i < 2; i++) on(c.getContext('2d'), (p) => { p.translate(512, 128 + i * 256); p.scale(5.2, 2.75); frond(i) })
  return drawn(c)
})()
const frondPaint = sheet(fronds, { shaded: false })

/** Palm leaves are the one thing bent in space: a drawn strip along each spine. `list` is [x, y, z, scale, turn]. */
export function palms(list) {
  const position = []
  const uv = []
  const index = []
  const N = 7
  const LEAVES = 12
  for (const [x, y, z, scale, turn] of list) {
    for (let i = 0; i < LEAVES; i++) {
      const a = i * 2.4 + turn
      const up = 0.95 - (i / LEAVES) * 1.05
      const start = position.length / 3
      for (let j = 0; j <= N; j++) {
        const f = j / N
        const [sx, sy, sz] = [sin(a) * f * 3, 6.05 + f * (1.3 * up + 0.55) - f * f * (1.7 + (1 - up) * 0.5), cos(a) * f * 3]
        // the blade droops to both sides of the spine
        for (const side of [-1, 0, 1]) {
          const w = 0.74 * side
          position.push(x + (sx + cos(a) * w) * scale, y + (sy - Math.abs(side) * 0.3) * scale, z + (sz - sin(a) * w) * scale)
          uv.push(0.02 + f * 0.96, 0.75 - (i % 2) * 0.5 + side * 0.235)
        }
        if (j < N) for (const k of [0, 1]) { const o = start + j * 3 + k; index.push(o, o + 1, o + 3, o + 1, o + 4, o + 3) }
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  const mesh = new Mesh(g, frondPaint)
  mesh.castShadow = true
  return mesh
}

// Crowns: [x, y, z, radius] of each clump, on the same limbs; three ways to grow for each kind.
const CROWNS = {
  fig: [
    [[0, 8.6, 0, 3.1], [2.6, 7.8, 0.5, 2.3], [-2.4, 7.9, 1, 2.4], [0.4, 7.7, 2.7, 2.3], [-0.4, 7.8, -2.6, 2.4], [1.6, 9.6, -1, 2], [-1.5, 9.5, 0.6, 1.9]],
    [[0, 8.3, 0, 2.6], [3.3, 7.5, 0.4, 2.1], [-3.2, 7.7, 0.8, 2.2], [0.9, 7.6, 3, 2.1], [-0.6, 7.7, -3, 2.2], [1.9, 9, -0.9, 1.8], [-1.9, 9.1, 0.5, 1.8]],
    [[0.5, 9, 0, 2.7], [2.8, 7.6, 0.5, 2.2], [-2.1, 7.3, 1, 2], [0.4, 7.4, 2.7, 2.1], [-0.4, 7.6, -2.7, 2.2], [1.3, 10.4, -0.5, 1.7], [-2.8, 8.7, -0.4, 1.5]],
  ],
  round: [
    [[0, 6.2, 0, 2.2], [1.5, 5.4, 0.4, 1.5], [-1.4, 5.5, -0.5, 1.6], [0.1, 5.3, 1.5, 1.4], [0.2, 5.4, -1.5, 1.4]],
    [[0, 6.7, 0, 1.8], [1, 5.5, 0.5, 1.6], [-1.1, 5.3, -0.4, 1.5], [0.2, 5, 1.3, 1.3], [0.2, 5.2, -1.3, 1.3], [-0.4, 7.8, 0.1, 1.2]],
    [[1.2, 6, 0.3, 1.7], [-1.4, 5.8, -0.4, 1.5], [-0.1, 5.1, 1.3, 1.2], [0.1, 5.2, -1.4, 1.3], [0.2, 6.9, 0, 1.4], [2.3, 5, 0.3, 1]],
  ],
  // an ipê flowers in bunches at the ends of its twigs, with air between them
  flower: [
    [[0, 4.6, 0, 0.95], [1, 4.1, 0.3, 0.8], [-1, 4.2, -0.2, 0.85], [0.1, 3.7, 1.1, 0.75], [-0.1, 3.8, -1, 0.75], [1.6, 3.3, 0.2, 0.6], [-1.7, 3.4, 0.1, 0.65]],
    [[0.5, 4.8, 0, 0.85], [1.4, 4, 0.2, 0.85], [-0.6, 4.1, 0.1, 0.8], [-1.6, 3.8, -0.3, 0.7], [0.3, 3.5, 1.1, 0.7], [0.4, 3.6, -1, 0.7], [-0.9, 3.1, 0.7, 0.5]],
    [[-0.4, 4.4, 0, 0.9], [0.7, 4.5, -0.2, 0.75], [1.5, 3.6, 0.3, 0.75], [-1.5, 3.7, 0.2, 0.8], [0, 3.6, 1, 0.75], [-0.2, 3.7, -1.1, 0.7], [0.8, 3.1, 0.8, 0.5]],
  ],
}
const [BARK, DARK] = ['#8b4f45', '#7a4450']
const LIMBS = {
  fig(b) {
    b.pipe([[0, -0.2, 0], [0.12, 1.1, 0.05], [-0.06, 2.6, 0]], 0.72, DARK, 0.44)
    for (let i = 0; i < 5; i++) b.pipe([[0, 2.3, 0], [sin(i * 1.26) * 1.1, 4.2 + (i % 2) * 0.3, cos(i * 1.26) * 1.1], [sin(i * 1.26) * 2.3, 6.8, cos(i * 1.26) * 2.3]], 0.3, DARK, 0.12)
    // roots that hold the ground
    for (let i = 0; i < 5; i++) b.bar([sin(i * 1.3) * 0.4, 0.45, cos(i * 1.3) * 0.4], [sin(i * 1.3) * 1.1, -0.08, cos(i * 1.3) * 1.1], 0.2, DARK, 7, 0.06)
  },
  round(b, girth) {
    b.pipe([[0, -0.1, 0], [0.07, 1.2, 0], [-0.05, 2.5, 0], [0, 3.6, 0], [0.04, 5, 0]], 0.27 * girth, BARK, 0.1 * girth)
    b.pipe([[-0.04, 2.5, 0], [0.7, 3.4, 0.2], [1.2, 4.7, 0.3]], 0.12, BARK, 0.05).pipe([[-0.04, 2.7, 0], [-0.5, 3.6, -0.3], [-1, 4.8, -0.5]], 0.12, BARK, 0.05)
  },
  flower(b) {
    b.pipe([[0, -0.1, 0], [0.18, 1.3, 0.1], [0.5, 2.8, 0.2]], 0.15, BARK, 0.08).pipe([[0, -0.1, 0], [-0.4, 1.4, -0.05], [-0.6, 2.8, -0.2]], 0.14, BARK, 0.07).pipe([[0, -0.1, 0], [0.05, 1.5, 0.4], [0, 2.8, 0.6]], 0.11, BARK, 0.05)
    for (const [x, y, z] of [[1.5, 3.7, 0.2], [0.2, 4.3, 0], [0.2, 3.6, -0.9]]) b.bar([0.5, 2.75, 0.2], [x, y, z], 0.06, BARK, 7, 0.03)
    b.bar([-0.6, 2.75, -0.2], [-1.5, 3.6, 0], 0.06, BARK, 7, 0.03).bar([-0.6, 2.75, -0.2], [-0.5, 4.1, 0], 0.055, BARK, 7, 0.03).bar([0, 2.75, 0.6], [0.1, 3.6, 1.1], 0.05, BARK, 7, 0.03)
  },
  palm(b) {
    b.pipe(Array.from({ length: 7 }, (_, i) => [sin(i * 0.35) * 0.1, i, 0]), 0.21, '#a06a4c', 0.15)
    for (let i = 1; i < 12; i++) b.ring(0.19 - i * 0.004, 0.022, '#70413f', [sin(i * 0.19) * 0.1, i * 0.52, 0], [PI / 2 + 0.1, 0, 0])
  },
}

/** Plants the trees: `list` is [kind, x, y, z, scale, squash, turn, girth]. Limbs go into `b`, leaves into `garden`. */
export function plant(list, b, garden) {
  const heads = []
  list.forEach(([kind, x, y, z, scale, squash, turn, girth = 1], n) => {
    const before = b.base
    b.from(x, y, z, turn)
    b.base.scale(new Vector3(scale, scale * squash, scale))
    b.lit = -1
    LIMBS[kind](b, girth)
    b.lit = 0
    b.base = before
    if (kind === 'palm') { heads.push([x, y, z, scale, turn]); return }
    CROWNS[kind][n % 3].forEach(([cx, cy, cz, r], i) => {
      const [c, s] = [cos(turn), sin(turn)]
      const at = [x + (cx * c + cz * s) * scale, y + cy * scale * squash, z + (cz * c - cx * s) * scale]
      garden.put(`${kind}${(n * 2 + i) % SHAPES}`, at, r * scale * 1.3, r * scale * 1.06, { flip: (n * 3 + i) % 2 === 0, swell: 0.48, tone: 0.92 + ((n * 5 + i * 3) % 5) * 0.04 })
    })
  })
  return palms(heads)
}
