// The side of Rua Antônio José Costinha that looks at the square, front by front, as it stands: measured on the map
// and copied from street photographs. Signs carry today's names, larger than life so that they read from the track.
import { BufferAttribute, BufferGeometry, Group, Mesh } from 'three'
import { heightAt } from './ground.js'
import { blot, C, canvas, dot, ink, letters, line, mix, on, pop, push, rod } from './ink.js'
import { drawn, sheet } from './paint.js'
import { ROADS, metres, toWorld } from './plan.js'

const COSTINHA = ROADS.find(({ name }) => name.includes('Costinha')).points
/** Metres from the middle of the street to the fronts. */
const OFF = 5.8
const TILE = '#f3e9da'
const DARK = '#4a3d5a'
const WOOD = '#a5482d'
const ROOF = '#a8483a'
const STEEL = '#8fa3c0'
const INSIDE = '#5a3550'
const GLASS = '#1f6f86'

/** A front on the far side of the street: `z` is where along the map, `wide` and `deep` its size in metres.
 * From there x runs south along the street, which is to the right of whoever looks from the square, and z to the square. */
const front = (at, wide, deep) => {
  const i = COSTINHA.findIndex(([, z], k) => k && z >= at)
  const [[ax, az], [bx, bz]] = [COSTINHA[i - 1], COSTINHA[i]]
  const long = Math.hypot(bx - ax, bz - az)
  const [ux, uz] = [(bx - ax) / long, (bz - az) / long]
  const [x, z] = toWorld([ax + ((bx - ax) * (at - az)) / (bz - az), at])
  const place = { x: x + uz * OFF, z: z - ux * OFF, ux, uz, wide, deep, turn: Math.atan2(-uz, ux) }
  place.y = heightAt(x + uz * 4.6, z - ux * 4.6)
  return place
}
const CORNER = front(2763, 21.6, 12)
export const FRUTO = front(2522, 14, 11)
const GARDEN = front(2313, 16.6, 13)
const PAINTED = front(2060, 18.4, 13)
const GROVE = front(1625, 27, 12)
const CELTBEER = front(1331, 13, 9)
const ALL = [CORNER, FRUTO, GARDEN, PAINTED, GROVE, CELTBEER]

/** Whether something standing within `margin` metres of here would run into these fronts. */
export const taken = (x, z, margin) => ALL.some((o) => {
  const [dx, dz] = [x - o.x, z - o.z]
  const [along, back] = [dx * o.ux + dz * o.uz, dx * o.uz - dz * o.ux]
  return Math.abs(along) < o.wide / 2 + margin && back > -OFF && back < o.deep + margin
})

// ---- the painter's sheet: every sign and the painted wall, in one go

/** Left, top, width and height on the sheet. */
const ART = { fruto: [0, 0, 560, 208], hot: [560, 0, 304, 208], espeto: [0, 208, 560, 160], celt: [560, 208, 400, 160], wall: [0, 368, 1024, 192] }
const SIZE = [1024, 560]

function paint() {
  const c = canvas(...SIZE)
  const each = {
    fruto() {
      ink('M-136 -48L135 -50L137 47L-135 49Z', WOOD, 3)
      for (const y of [-30, -11, 8, 27]) line(`M-130 ${y}L130 ${y - 1}`, 1.3, '#7c2c25')
      letters('FRUTO', -20, -17, 190, 46, C.paper, 2.3, { edge: 1.1, lean: 0.05 })
      // the berry that closes the name
      push(104, -18, 1.02)
      ink('M-20 2C-21 -22 20 -24 21 0C22 24 -19 24 -20 2Z', '#6b2f8f', 2.8)
      dot(0, 0, 8.5, 9, C.paper); blot('M-14 -5Q-11 -15 -2 -15L-4 -11Q-10 -10 -11 -4Z', '#b98ae0')
      ink('M1 -18Q5 -33 21 -31Q17 -17 1 -18Z', C.leaf, 2.2)
      pop()
      letters('AÇAÍ', 0, 30, 150, 25, C.yellow, 2.2)
    },
    hot() {
      ink('M-73 -48L73 -49L72 48L-72 49Z', C.paper, 3.2)
      letters('HOT', 0, -16, 118, 42, C.red, 2.9, { lean: 0.25, pitch: 8.6 })
      line('M58 -38Q70 -44 62 -34M-58 8Q-64 18 -54 18', 3, C.red)
      letters('SUNDAY', 0, 26, 112, 20, C.red, 2.4)
      line('M-50 42L50 41', 1.6, '#8a6f9c')
    },
    espeto() {
      ink('M-136 -36L136 -37L135 36L-135 37Z', '#143f3a', 3)
      letters('ESPETO', 18, -13, 190, 30, C.yellow, 2.4, { lean: 0.05 })
      letters('CARIOCA', 18, 20, 160, 20, C.paper, 2.3)
      // a skewer straight off the grill
      push(-108, 0, 1, 1, 0.5)
      rod('M0 -34V34', 3.4, C.ink); rod('M0 -34V34', 1.8, '#e8c48a')
      for (const [y, tone] of [[-17, '#b5482f'], [-1, '#e0823a'], [15, '#b5482f']]) ink(`M-9 ${y - 6}Q0 ${y - 10} 9 ${y - 6}L9 ${y + 6}Q0 ${y + 9} -9 ${y + 6}Z`, tone, 2.4)
      pop()
    },
    celt() {
      ink('M-97 -36L97 -37L96 36L-96 37Z', '#3a1d33', 3)
      letters('CELTBEER', -16, 0, 142, 40, C.yellow, 2.3, { lean: 0.08, pitch: 8.8 })
      push(76, 4)
      ink('M9 -8Q21 -9 20 4Q19 14 9 13', null, 3.4, C.paper)
      ink('M-12 -14L11 -14L9 21L-10 21Z', C.yellow, 2.6)
      ink('M-15 -12Q-17 -22 -7 -21Q0 -28 7 -21Q17 -21 14 -12Q8 -7 0 -11Q-8 -6 -15 -12Z', C.paper, 2.4)
      pop()
    },
    wall() {
      // our own mural, where the real one is: shapes, faces and crowns, nobody's signature
      const loud = [C.red, C.orange, C.yellow, C.teal, C.jeans, C.plum, C.pink]
      for (let i = 0; i < 9; i++) {
        push(-150 + i * 27, 2 + (i % 2) * 5, 1, 1, ((i * 5) % 7) * 0.06 - 0.18)
        ink(['M-15 -26L12 -30L16 -4L6 26L-18 20L-8 0Z', 'M-14 -20Q6 -40 16 -14Q20 14 0 26Q-20 18 -14 -20Z', 'M-18 -22L-2 -10L10 -30L17 24L2 10L-12 26Z'][i % 3], loud[(i * 3) % 7], 3)
        line('M-8 -12L6 -16M-7 2L8 -2', 2.6, C.paper)
        pop()
      }
      push(112, 4)
      ink('M-20 -14C-20 -36 20 -36 20 -12C20 16 -18 18 -20 -14Z', '#b06a4a', 3)
      ink('M-23 -10Q-26 -40 2 -38Q28 -36 23 -8Q14 -24 -2 -22Q-16 -22 -23 -10Z', C.ink, 2)
      line('M-11 -5Q-7 -9 -3 -5M5 -5Q9 -9 13 -5M-5 6Q2 13 9 5', 2.4)
      pop()
      push(158, 0); ink('M-15 16L-18 -14L-7 -2L0 -20L7 -2L18 -14L15 16Z', C.yellow, 3); pop()
    },
  }
  for (const [name, [x, y, w, h]] of Object.entries(ART)) on(c.getContext('2d'), (p) => {
    p.beginPath(); p.rect(x, y, w, h); p.clip()
    p.translate(x + w / 2, y + h / 2); p.scale(name === 'wall' ? 2.85 : 2, name === 'wall' ? 2.4 : 2)
    each[name]()
  })
  return drawn(c)
}

/** One piece of the sheet on a wall: its front, the middle of it, and how wide it is in metres. */
function hang(name, { x, y, z, turn }, [u, v, w], wide) {
  const [left, top, across, down] = ART[name]
  const tall = (wide * down) / across
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)]
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  return {
    position: corners.flatMap(([i, j]) => { const a = u + (i * wide) / 2; return [x + a * cos + w * sin, y + v + (j * tall) / 2, z - a * sin + w * cos] }),
    uv: corners.flatMap(([i, j]) => [(left + ((i + 1) / 2) * across) / SIZE[0], 1 - (top + ((1 - j) / 2) * down) / SIZE[1]]),
  }
}
function hung(list, map, options) {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(list.flatMap((o) => o.position)), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(list.flatMap((o) => o.uv)), 2))
  g.setIndex(list.flatMap((_, i) => [0, 1, 2, 0, 2, 3].map((k) => k + i * 4)))
  return new Mesh(g, sheet(map, options))
}

// ---- the buildings

/** Two slopes of tiles over `w` by `d`, with the ridge along the street. */
function gable(b, w, d, rise, [x, y, z], wall, tiles = ROOF) {
  const half = d / 2 + 0.5
  const slope = Math.atan2(rise, half)
  for (const s of [-1, 1]) {
    b.box(w + 0.9, 0.18, Math.hypot(half, rise) + 0.1, tiles, [x, y + rise / 2 + 0.05, z + (s * half) / 2], [s * slope, 0, 0])
    if (s > 0) for (let i = 0; i <= w / 1.7; i++) b.box(0.1, 0.07, Math.hypot(half, rise), mix(tiles, C.wine, 0.45), [x - w / 2 + 0.1 + i * 1.7, y + rise / 2 + 0.17, z + half / 2], [slope, 0, 0])
  }
  b.box(w + 0.9, 0.2, 0.3, mix(tiles, C.paper, 0.2), [x, y + rise + 0.12, z])
  for (const s of [-1, 1]) {
    const [p, q, r] = [[x + (s * w) / 2, y, z + (s * d) / 2], [x + (s * w) / 2, y, z - (s * d) / 2], [x + (s * w) / 2, y + rise - 0.1, z]]
    b.panel(p, q, r, wall)
  }
}

/** Something open to the street, warm inside. */
const opening = (b, wide, tall, x, z = 0.12) => { b.lit = 0.92; b.box(wide, tall, 0.1, INSIDE, [x, tall / 2, z]); b.lit = 0 }
const table = (b, x, z, tone) => {
  b.box(0.9, 0.06, 0.8, tone, [x, 0.74, z]).box(0.1, 0.72, 0.1, tone, [x, 0.36, z])
  for (const o of [-0.78, 0.78]) b.box(0.42, 0.06, 0.42, tone, [x + o, 0.45, z]).box(0.05, 0.5, 0.42, tone, [x + o * 1.24, 0.7, z]).box(0.34, 0.44, 0.34, mix(tone, C.ink, 0.3), [x + o, 0.22, z])
}

function corner(b) {
  const { x, y, z, turn, wide } = CORNER
  b.from(x, y, z, turn)
  b.box(wide + 0.6, 0.6, 3.2, '#cdb3a4', [0, -0.29, 1.3])
  b.lit = 0.2
  b.box(wide, 6.5, 12, TILE, [0, 0.25, -6])
  b.lit = 0
  b.box(12.4, 0.8, 0.1, DARK, [4.5, 0.4, 0.05])
  // a garage, then the ice cream place in its bricks, then the corner
  b.box(2.2, 2.7, 0.12, '#b4bfd0', [-9.5, 1.35, 0.06])
  for (let i = 1; i < 5; i++) b.box(2.1, 0.05, 0.05, STEEL, [-9.5, i * 0.54, 0.14])
  b.lit = 0.3
  b.box(6.6, 3.45, 0.24, '#e0926a', [-5, 1.72, 0.08])
  opening(b, 2.5, 2.5, -6.5, 0.24)
  opening(b, 2.5, 2.5, -3.5, 0.24)
  b.box(2, 0.95, 0.3, C.paper, [-3.5, 0.48, 0.34])
  for (let i = 0; i < 4; i++) b.box(0.4, 0.16, 0.2, [C.pink, C.mint, C.yellow, C.brick][i], [-4.25 + i * 0.5, 1.02, 0.36])
  opening(b, 2.9, 2.8, 4.4)
  opening(b, 2.9, 2.8, 8.4)
  b.box(12, 2.8, 0.1, INSIDE, [wide / 2 + 0.05, 1.4, -6], [0, Math.PI / 2, 0])
  for (const u of [3.6, 7.4]) table(b, u, 1.7, '#d99a52')
  // the veranda upstairs
  b.box(wide + 1.6, 0.34, 14, '#e8dccb', [0, 3.62, -5.4])
  b.box(wide + 1.4, 0.14, 0.22, DARK, [0, 4.78, 1.35]).box(0.22, 0.14, 13.4, DARK, [wide / 2 + 0.6, 4.78, -5.4])
  for (let i = 0; i < 34; i++) b.box(0.17, 0.95, 0.15, DARK, [-11 + i * 0.667, 4.26, 1.35], undefined, 0)
  for (let i = 0; i < 14; i++) b.box(0.15, 0.95, 0.17, DARK, [wide / 2 + 0.6, 4.26, 0.7 - i * 0.9], undefined, 0)
  b.lit = 0.15
  b.box(wide - 0.6, 3.1, 10.2, DARK, [0, 5.3, -6.9])
  b.lit = 0.8
  for (const u of [-8, -4.6, 0.4, 4.4]) b.box(1.4, 1.9, 0.1, '#8a5a3c', [u, 5, -1.76])
  b.lit = 0
  for (const u of [-10.9, -5.4, 0, 5.4, 10.9]) b.box(0.2, 2.3, 0.2, '#7a4a35', [u, 5.7, 1.3])
  gable(b, wide + 0.8, 13.6, 2.1, [0, 6.85, -5.4], DARK)
  b.box(8.6, 2.6, 6.4, DARK, [5.4, 8.5, -6.4]).box(7.4, 1.2, 0.1, GLASS, [5.4, 8.75, -3.16])
  gable(b, 9.2, 7.6, 1.4, [5.4, 9.8, -6.4], DARK)
}

function fruto(b) {
  const { x, y, z, turn, wide } = FRUTO
  b.from(x, y, z, turn)
  b.box(wide + 0.4, 0.6, 3.4, '#cdb3a4', [0, -0.29, 1.4])
  b.box(wide, 13.2, 11, '#f6f3ec', [0, 3.6, -5.5]).box(wide + 0.3, 0.25, 11.3, STEEL, [0, 10.25, -5.5])
  b.lit = 0.4
  b.box(3.6, 9, 0.12, '#3f8f96', [4.9, 4.7, 0.06])
  b.lit = 0
  for (const v of [1.8, 3.6, 5.4, 7.2]) b.box(3.6, 0.09, 0.1, C.paper, [4.9, v, 0.13])
  b.box(0.09, 9, 0.1, C.paper, [4.9, 4.7, 0.13])
  b.lit = 0.5
  b.box(7.6, 1.6, 0.1, GLASS, [-2.3, 5.9, 0.06]).box(7.6, 1.3, 0.1, GLASS, [-2.3, 8.6, 0.06])
  b.lit = 0.35
  b.box(9.4, 3.7, 0.3, WOOD, [-2.2, 1.85, 0.12])
  b.lit = 0
  b.box(9.8, 0.3, 1.9, C.paper, [-2.2, 3.85, 0.85])
  opening(b, 3.6, 2.3, -4.4, 0.3)
  opening(b, 3.6, 2.3, 0, 0.3)
  // plants at the door, tables and the big parasol on the pavement
  for (const u of [-6.6, 2.6]) b.box(0.8, 0.7, 0.8, WOOD, [u, 0.35, 0.9]).ball(0.62, C.stem, [u, 1.25, 0.9], [1, 1.2, 1], 8).ball(0.42, C.leaf, [u + 0.2, 1.75, 1], undefined, 8)
  for (const u of [-4.4, -0.2]) table(b, u, 1.8, '#9a5233')
  b.tube(0.05, 0.05, 2.5, STEEL, [-2.3, 1.25, 1.8], undefined, 7).cone(2, 0.6, '#f1dfb8', [-2.3, 2.6, 1.8], undefined, 8)
}

function garden(b) {
  const { x, y, z, turn, wide } = GARDEN
  b.from(x, y, z, turn)
  b.box(8.4, 5.8, 7, '#ecd3a8', [-3.4, 0.1, -7.4])
  gable(b, 8.4, 7, 1.6, [-3.4, 3, -7.4], '#ecd3a8', '#d9563f')
  b.box(1.6, 1.1, 0.1, GLASS, [-5, 1.6, -3.85]).box(1, 2, 0.1, C.jeans, [-2.4, 1, -3.85])
  // a low wall with irons on top, rusty like the real one
  b.box(wide, 2.6, 0.24, '#a596ab', [0, -0.6, 0])
  for (const v of [0.85, 1.9]) b.box(wide, 0.07, 0.07, C.brick, [0, v, 0])
  for (let i = 0; i <= 33; i++) b.box(0.06, 1.4, 0.06, C.brick, [-wide / 2 + 0.05 + i * 0.5, 1.35, 0], undefined, 0)
}

function painted(b) {
  const { x, y, z, turn, wide } = PAINTED
  b.from(x, y, z, turn)
  b.box(wide, 5.2, 0.3, '#9c95ae', [0, 0.1, 0]).box(wide + 0.1, 0.14, 0.44, '#6f6680', [0, 2.75, 0])
  b.box(12, 6.8, 8, '#f3dcb6', [2, 0.4, -7])
  gable(b, 12, 8, 1.8, [2, 3.8, -7], '#f3dcb6', '#d9563f')
}

function grove(b) {
  const { x, y, z, turn, wide } = GROVE
  b.from(x, y, z, turn)
  b.box(wide, 4.6, 0.3, '#c3bccd', [0, -0.1, 0]).box(wide + 0.1, 0.14, 0.44, '#8d84a0', [0, 2.25, 0])
}

function celtbeer(b) {
  const { x, y, z, turn, wide } = CELTBEER
  b.from(x, y, z, turn)
  b.box(wide + 0.4, 0.5, 2.4, '#cdb3a4', [0, -0.24, 1])
  b.lit = 0.35
  b.box(wide, 6.2, 8.6, '#f4bb35', [0, 0.1, -4.3])
  b.lit = 0
  b.box(wide + 0.04, 1.1, 0.1, '#5e1f38', [0, 0.55, 0.05])
  opening(b, 1.9, 2.3, -4.2)
  b.lit = 0.8
  for (const u of [-0.6, 2.6]) b.box(1.9, 1.2, 0.1, INSIDE, [u, 1.8, 0.08])
  b.lit = 0
  gable(b, wide, 10, 1.7, [0, 3.15, -4.1], '#f4bb35', '#8e3b35')
}

/** The whole side of the street. The buildings go into `b`; what comes back is what the sign painter did. */
export function shops(b) {
  for (const build of [corner, fruto, garden, painted, grove, celtbeer]) build(b)
  b.from()
  const map = paint()
  return new Group().add(
    hung([
      hang('fruto', FRUTO, [-2.2, 5.7, 1.9], 9.2),
      hang('hot', CORNER, [-5, 5.7, 1.75], 5),
      hang('espeto', CORNER, [5.9, 5.75, 1.75], 9.8),
      hang('celt', CELTBEER, [0.6, 4.3, 1.5], 7),
    ], map, { lit: 0.98 }),
    hung([hang('wall', PAINTED, [0, 1.3, 0.19], 14.4)], map, {}),
  )
}
