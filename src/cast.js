// The ones with a drawing of their own: Contagito, the skaters, the kids on bicycles and the dogs. Below them,
// how everybody else in the square looks. `CAST[name]` is all the studio needs to draw somebody.
import { blot, C, clip, dot, ink, line, pop, push, within } from './ink.js'
import { cyclist, CYCLISTS } from './bike.js'
import { CLIPS, figure, reach, SKIN, treads as steps, UNIT } from './figures.js'
import { kid } from './kid.js'
import { skater, SKATERS } from './skate.js'
import { FOOD_KIND, FOODS } from './snacks.js'

const { sin, cos, PI, floor, max } = Math
const TAU = PI * 2
const turned = (n) => +n.toFixed(2)
/** Between two key drawings, so a pose can fall on any beat. */
function between(keys, t) {
  const u = (((t % 1) + 1) % 1) * keys.length
  const i = floor(u)
  return keys[i].map((n, k) => turned(n + (keys[(i + 1) % keys.length][k] - n) * (u - i)))
}

// ---- dogs, always seen from the side: a dog coming at you head on is only a muzzle

const GALLOP = [
  // height, tilt, then foot and bend for the back and front pairs
  [32, -0.05, -52, -9, -42, -12, 0, -22, 54, 0, 36, 24, -8, 19], [26, 0.16, -29, -5, -30, 4, 0, -17, 36, 0, 40, 15, -3, 27],
  [32, 0.07, -7, 0, -11, -8, -9, -15, 13, 0, 31, 46, -13, 44], [37, -0.17, -22, 0, -19, -39, -8, -31, 11, -6, 28, 62, -4, 52],
  [39, -0.15, -39, 0, -27, -58, -12, -44, 36, -10, 41, 55, 0, 42], [34, -0.08, -66, -6, -47, -37, 0, -31, 62, -4, 46, 36, 0, 31],
]
const SAT = [33, -0.5, -20, 0, -50, -6, 0, -44, 26, 0, 31, 36, 0, 40]
const DOGS = [{ coat: C.orange, muzzle: C.yellow, shade: C.rust, ear: C.ink }, { coat: C.paper, muzzle: '#f6ddb0', shade: '#c79aa0', ear: C.brick, spots: true }]

function dogDrawing(look, name, t) {
  const wag = sin(t * TAU)
  const trotting = name === 'trot'
  const scratch = name === 'scratch'
  const [h, r, ...feet] = trotting ? between(GALLOP, t) : SAT
  within(0, -h, 1, 1, r, () => within(-43, -19, 1, 1, (trotting ? 0 : -0.5) + 0.52 * sin(t * TAU * (trotting ? 1 : 2) - 0.67), () => ink('M-2 8Q-41 0 -30 -25Q-25 -31 -23 -21Q-20 -9 2 -5Z', look.coat, 3)))
  for (const j of [1, 3, 0, 2]) {
    const [i, far, k] = [j < 2 ? -1 : 1, j % 2, j * 3]
    const lifted = scratch && j === 0
    const ax = i * 34
    const x = lifted ? 22 + wag * 5 : feet[k]
    const y = lifted ? -46 - wag * 8 : feet[k + 1]
    const bend = lifted ? 14 : feet[k + 2]
    const root = -h + ax * sin(r)
    const s = `M${turned(ax * 0.94)} ${turned(root - 8)}L${turned(bend)} ${turned(lifted ? -14 : (root - 8 + y) * 0.5)}L${turned(x)} ${turned(y - 6)}`
    line(s, 15); line(s, 9, far ? look.shade : look.coat)
    within(x, y, 1, 1, lifted ? -0.9 : 0, () => { ink('M-6 -9Q-11 1 -1 0L12 0Q18 -9 3 -8', far ? look.shade : look.muzzle, 2.6); line('M5 -1l-1 -4M10 -1l-2 -4', 1.5) })
  }
  within(0, -h, 1, 1, r, () => {
    ink('M-46 7L-50 10Q-62 -30 -27 -26Q-6 -20 25 -33L42 -17L41 9Q32 14 23 4Q-6 12 -26 1L-29 10', look.coat, 3.5, C.ink, 'comb')
    blot('M-24 -3Q6 4 28 -11L30 5Q-3 12 -26 1L-16 -2', C.paper); blot('M-43 -19Q-28 -31 -12 -22Q-18 -6 -35 -11Z', look.shade)
    if (look.spots) blot('M2 -22Q14 -30 22 -22Q22 -12 10 -12Z', look.ear)
  })
  push(31 * cos(r) + (trotting ? 0 : 6), -h - 25 + 31 * sin(r) + (trotting ? 0 : 4), 1, 1, (trotting ? -0.18 + 0.11 * wag : 0.05 + 0.06 * wag) + (scratch ? 0.3 : 0))
  ink('M-10 4Q-13 -30 19 -21L26 -4Q51 -13 47 4Q45 22 22 18Q-4 32 -13 14', look.muzzle, 3.4)
  ink('M-13 12Q2 22 20 15L19 23Q0 30 -13 19Z', C.red, 2.4); dot(17, 26, 4, 5, C.yellow, 2)
  within(0, 0, 1, 1, trotting ? 0.18 * sin(t * TAU - 1) : 0, () => ink('M3 3Q2 -20 -18 -20C-39 -25 -49 -4 -34 -6C-42 10 -29 8 -13 0Z', look.ear))
  if (scratch) line('M4 -11q6 -8 13 0', 3)
  else { dot(9, -11, 6.4, 8, C.paper, 2.2); dot(11, -10.5, 2.8, 4.4) }
  line('M1 -23l8 -3', 2.6); blot('M42 11Q29 21 6 4Q12 24 32 19')
  within(18, 13, 1, 1, 0.33 * wag, () => { ink('M0 0Q-1 20 9 18Q18 18 12 4Z', C.red, 2.1); line('M6 5l2 7', 1.25) })
  ink('M36 -5Q41 -14 53 -9Q56 -1 44 5Z', C.ink); dot(28, 2, 1.4); dot(33, 1, 1); dot(32, 5, 1.3)
  pop()
}

const [LONG, HIGH] = [0.79, 1.12]
const dog = {
  clips: { trot: 8, scratch: 4, sit: 4 },
  side: () => 2,
  reach: () => [80, 128, 80, 13],
  draw(look, name, side, t) { push(0, 0, -LONG, HIGH); dogDrawing(look, name, t); pop() },
  treads(look, name, t) {
    const [, , ...feet] = name === 'trot' ? between(GALLOP, t) : SAT
    return [0, 1, 2, 3].filter((j) => !(name === 'scratch' && j === 0)).map((j) => [j % 2 ? -0.08 : 0.08, (feet[j * 3] * LONG) / UNIT, max(0, 1 + feet[j * 3 + 1] / 9), 0.07, 0.1]).concat([[0, 0, 0.35, 0.14, 0.42]])
  },
}

const BALLS = [[C.red, C.yellow], [C.teal, C.paper], [C.plum, C.pink]]
const ball = {
  clips: { roll: 6 },
  side: () => 0,
  reach: () => [24, 24, 24, 24],
  treads: () => [[0, 0, 1, 0.13, 0.13]],
  draw([one, two], name, side, t) {
    within(0, 0, 1, 1, t * TAU, () => { dot(0, 0, 18, 18, two, 3); clip('M-17 0A17 17 0 0 1 17 0A17 17 0 0 1 -17 0Z', () => { blot('M-20 -7Q0 5 20 -7L20 6Q0 17 -20 6Z', one) }); line('M-17 -6Q0 4 17 -6M-17 6Q0 15 16 7M0 -17Q6 -10 3 -1', 1.9) })
  },
}

const figureKind = {
  clips: Object.fromEntries(Object.entries(CLIPS).map(([name, { n }]) => [name, n])),
  side: (side) => side,
  reach,
  draw: (look, name, side, t) => figure(look, name, side, t),
  treads: steps,
}

// ---- everybody else

const [BLACK, BROWN, RUSSET, SAND, GREY] = [C.ink, '#6d2f2c', '#b8431f', '#f2b53c', '#d9cfe0']
const NAVY = '#244366'
const PEOPLE = {
  // walking round and round
  grandpa: { h: 1.66, tone: SKIN[2], hair: 'tufts', hairColor: C.paper, glasses: true, moustache: C.paper, skull: 0, nose: 0, mouth: 'flat', top: C.yellow, print: 'zig', printColor: C.red, bottom: NAVY, shoes: C.ink, belly: 1.3, gait: { reach: 0.34, lean: 0.1 } },
  grandma: { h: 1.56, tone: SKIN[0], hair: 'curls', hairColor: C.paper, shades: true, skull: 2, nose: 2, mouth: 'lips', earring: C.yellow, wear: 'dress', print: 'dots', top: C.teal, shoes: C.red, belly: 1.2, sleeve: false, gait: { reach: 0.34, lean: 0.08 } },
  trainer: { h: 1.6, tone: SKIN[3], hair: 'pony', phones: true, top: C.red, print: 'band', printColor: C.yellow, bottom: C.ink, shoes: C.leaf, mouth: 'flat', eyes: 'half', sleeve: false, gait: { reach: 0.6, bend: 1.35, lean: 0.12 } },
  gossip: { h: 1.58, tone: SKIN[0], hair: 'curly', earring: C.yellow, skull: 1, mouth: 'open', top: C.yellow, print: 'flowers', printColor: C.red, bottom: C.plum, shoes: C.teal, gait: { reach: 0.44 } },
  listener: { h: 1.64, tone: SKIN[4], hair: 'long', hairColor: RUSSET, skull: 3, nose: 3, mouth: 'open', top: C.plum, wear: 'skirt', bottom: C.red, shoes: C.yellow, gait: { reach: 0.44 } },
  uncle: { h: 1.74, tone: SKIN[2], hair: 'short', cap: C.orange, moustache: BROWN, skull: 2, top: C.deep, print: 'band', printColor: C.paper, bottom: C.yellow, trousers: false, shoes: C.paper, belly: 1.25, gait: { reach: 0.52, bend: 1.2 } },
  sweetheart: { h: 1.64, tone: SKIN[1], hair: 'long', hairColor: BLACK, skull: 0, top: C.red, wear: 'dress', print: 'flowers', printColor: C.paper, shoes: C.ink, gait: { reach: 0.34 } },
  lover: { h: 1.78, tone: SKIN[0], hair: 'short', skull: 3, top: C.paper, print: 'stripes', printColor: C.teal, bottom: C.jeans, shoes: C.rust, gait: { reach: 0.34 }, hug: 0 },

  // after a ball, or after nothing
  ball0: { h: 1.12, tone: SKIN[1], hair: 'pigtails', hairColor: BROWN, top: C.plum, print: 'star', printColor: C.yellow, bottom: C.yellow, trousers: false, shoes: C.red, freckles: true },
  ball1: { h: 1.12, tone: SKIN[3], hair: 'curly', top: C.leaf, bottom: C.ink, trousers: false, shoes: C.orange },
  ball2: { h: 1.12, tone: SKIN[4], hair: 'bowl', hairColor: RUSSET, top: C.orange, print: 'stripes', printColor: C.yellow, bottom: C.jeans, trousers: false, shoes: C.teal },
  tot0: { h: 0.92, tone: SKIN[4], hair: 'pigtails', hairColor: RUSSET, top: C.orange, wear: 'dress', print: 'dots', shoes: C.teal, toddler: true },
  tot1: { h: 0.92, tone: SKIN[0], hair: 'curly', top: C.teal, print: 'star', printColor: C.yellow, bottom: C.red, trousers: false, shoes: C.yellow, eyes: 'uneven', mouth: 'grin' },
  tot2: { h: 0.92, tone: SKIN[2], hair: 'mop', hairColor: SAND, top: C.yellow, bottom: C.plum, trousers: false, shoes: C.red, eyes: 'dots', mouth: 'grin' },
  baby: { h: 0.74, tone: SKIN[2], infant: true, hairColor: BROWN, top: C.yellow, print: 'dots', printColor: C.orange, bottom: C.paper, trousers: false, shoes: C.pink, belly: 1.25 },
  mother: { h: 1.68, tone: SKIN[2], hair: 'bun', hairColor: BROWN, skull: 0, top: C.teal, bottom: C.plum, shoes: C.red, earring: C.yellow },

  // on the benches
  her0: { h: 1.66, tone: SKIN[0], hair: 'curly', top: C.red, print: 'stripes', printColor: C.yellow, bottom: C.jeans, shoes: C.teal, earring: C.yellow, mouth: 'open' },
  her1: { h: 1.62, tone: SKIN[1], hair: 'long', hairColor: BROWN, top: C.pink, wear: 'skirt', bottom: C.plum, shoes: C.ink },
  her2: { h: 1.6, tone: SKIN[4], hair: 'bun', hairColor: RUSSET, glasses: true, top: C.teal, print: 'dots', bottom: C.ink, shoes: C.yellow },
  her3: { h: 1.68, tone: SKIN[3], hair: 'curly', hairColor: '#5c2b3f', top: C.paper, print: 'flowers', printColor: C.teal, wear: 'dress', shoes: C.orange },
  her4: { h: 1.66, tone: SKIN[2], hair: 'pony', top: C.plum, print: 'star', printColor: C.yellow, bottom: C.teal, trousers: false, shoes: C.paper },
  him0: { h: 1.76, tone: SKIN[2], hair: 'mop', hairColor: SAND, phones: true, top: C.paper, print: 'stripes', printColor: C.red, bottom: C.jeans, shoes: C.red, eyes: 'half' },
  him1: { h: 1.78, tone: SKIN[0], hair: 'short', beard: BLACK, top: C.orange, bottom: C.ink, shoes: C.yellow },
  him2: { h: 1.7, tone: SKIN[2], hair: 'tufts', hairColor: GREY, glasses: true, moustache: GREY, top: C.leaf, print: 'zig', printColor: C.stem, bottom: C.brick, shoes: C.ink, belly: 1.25 },
  him3: { h: 1.75, tone: SKIN[3], hair: 'short', cap: C.deep, top: C.yellow, print: 'band', printColor: C.deep, bottom: C.plum, trousers: false, shoes: C.paper },

  // the playground and the gym
  play0: { h: 1.14, tone: SKIN[1], hair: 'pigtails', hairColor: BROWN, top: C.yellow, bottom: C.red, trousers: false, shoes: C.teal },
  play1: { h: 1.14, tone: SKIN[3], hair: 'curly', top: C.teal, bottom: C.jeans, trousers: false, shoes: C.yellow },
  play2: { h: 1.1, tone: SKIN[0], hair: 'short', top: C.leaf, print: 'star', printColor: C.paper, bottom: C.ink, trousers: false, shoes: C.red },
  play3: { h: 1.24, tone: SKIN[2], hair: 'long', hairColor: BROWN, top: C.plum, bottom: C.pink, trousers: false, shoes: C.yellow },
  play4: { h: 0.96, tone: SKIN[4], hair: 'bowl', hairColor: RUSSET, top: C.red, bottom: C.jeans, trousers: false, shoes: C.paper },
  play5: { h: 1.1, tone: SKIN[1], hair: 'mop', hairColor: BLACK, top: C.teal, print: 'stripes', bottom: C.orange, trousers: false, shoes: C.ink },
  gym0: { h: 1.68, tone: SKIN[2], hair: 'tufts', hairColor: GREY, moustache: GREY, top: C.paper, bottom: C.jeans, shoes: C.teal, belly: 1.3 },
  gym1: { h: 1.62, tone: SKIN[0], hair: 'bun', hairColor: GREY, glasses: true, top: C.plum, print: 'dots', bottom: C.ink, shoes: C.red },
  gym2: { h: 1.62, tone: SKIN[1], hair: 'curls', hairColor: C.paper, top: C.orange, bottom: C.deep, shoes: C.yellow, belly: 1.2 },
  gym3: { h: 1.68, tone: SKIN[3], hair: 'curly', top: C.pink, print: 'band', printColor: C.red, bottom: C.ink, shoes: C.leaf },
  gym4: { h: 1.62, tone: SKIN[1], hair: 'short', cap: C.paper, moustache: BLACK, top: C.deep, bottom: C.plum, shoes: C.orange, belly: 1.2 },
  gym5: { h: 1.62, tone: SKIN[4], hair: 'long', hairColor: RUSSET, top: C.teal, bottom: C.ink, shoes: C.pink },
  gym6: { h: 1.62, tone: SKIN[3], hair: 'pony', top: C.red, print: 'star', printColor: C.yellow, bottom: C.jeans, shoes: C.paper },

  // around Toninho
  toninho: { h: 1.72, tone: '#e8824c', hair: 'tufts', hairColor: BLACK, moustache: BLACK, skull: 1, nose: 0, noseColor: '#f0392f', eyes: 'uneven', mouth: 'open', brow: 0.3, spatula: true, top: C.paper, apron: C.red, bottom: C.brick, belly: 1.35 },
  helper: { h: 1.68, tone: SKIN[0], hair: 'short', cap: C.paper, top: C.paper, apron: C.red, bottom: C.ink },
  line0: { h: 1.74, tone: SKIN[1], hair: 'short', top: C.paper, print: 'band', printColor: C.red, bottom: C.jeans, shoes: C.ink, held: true },
  line1: { h: 1.62, tone: SKIN[0], hair: 'pony', skull: 3, top: C.plum, wear: 'dress', print: 'flowers', printColor: C.pink, shoes: C.yellow, earring: C.yellow },
  line2: { h: 1.12, tone: SKIN[2], hair: 'curly', hairColor: RUSSET, freckles: true, eyes: 'dots', mouth: 'grin', top: C.yellow, bottom: C.deep, trousers: false, shoes: C.teal },
  line3: { h: 1.78, tone: SKIN[3], hair: 'short', cap: C.red, beard: BLACK, top: C.red, bottom: C.ink, shoes: C.paper },
  line4: { h: 1.66, tone: SKIN[4], hair: 'bun', hairColor: BROWN, glasses: true, top: C.teal, bottom: C.plum, shoes: C.red },
  line5: { h: 1.7, tone: SKIN[0], hair: 'curly', top: C.orange, print: 'stripes', printColor: C.ink, bottom: C.jeans, shoes: C.yellow },
  line6: { h: 1.76, tone: SKIN[2], hair: 'tufts', hairColor: GREY, skull: 3, nose: 3, moustache: GREY, top: C.leaf, bottom: C.brick, shoes: C.ink, belly: 1.3 },
  line7: { h: 1.6, tone: SKIN[1], hair: 'long', top: C.pink, wear: 'skirt', bottom: C.ink, shoes: C.pink },
  line8: { h: 1.2, tone: SKIN[3], hair: 'pigtails', top: C.paper, print: 'dots', printColor: C.red, wear: 'dress', shoes: C.red },
  line9: { h: 1.8, tone: SKIN[0], hair: 'none', skull: 3, beard: BLACK, top: C.teal, print: 'zig', bottom: C.yellow, trousers: false, shoes: C.ink },
  line10: { h: 1.68, tone: SKIN[4], hair: 'mop', hairColor: SAND, top: C.plum, bottom: C.deep, shoes: C.orange },
  line11: { h: 1.64, tone: SKIN[1], hair: 'curls', hairColor: C.paper, shades: true, top: C.red, print: 'dots', wear: 'dress', shoes: C.teal, belly: 1.2 },

  seller: { h: 1.66, tone: SKIN[0], hair: 'short', cap: C.paper, paper: true, moustache: BLACK, top: C.paper, print: 'stripes', printColor: C.red, bottom: C.jeans, shoes: C.ink, belly: 1.2, apron: C.red },

  // the picnic
  mate0: { h: 1.3, tone: SKIN[3], hair: 'curly', top: C.paper, print: 'band', printColor: C.jeans, bottom: C.jeans, trousers: false, mouth: 'open' },
  mate1: { h: 1.34, tone: SKIN[2], hair: 'pigtails', hairColor: BROWN, top: C.paper, print: 'band', printColor: C.jeans, bottom: C.jeans, trousers: false, freckles: true },
  mate2: { h: 1.28, tone: SKIN[0], hair: 'short', top: C.paper, print: 'band', printColor: C.jeans, bottom: C.jeans, trousers: false, glasses: true },
  mate3: { h: 1.36, tone: SKIN[4], hair: 'long', hairColor: RUSSET, top: C.paper, print: 'band', printColor: C.jeans, bottom: C.jeans, trousers: false },
  teacher: { h: 1.7, tone: SKIN[1], hair: 'bun', hairColor: BROWN, cap: C.yellow, glasses: true, top: C.teal, bottom: C.plum, shoes: C.red },
}

const named = (prefix, kind, looks) => looks.map((look, i) => [`${prefix}${i}`, { kind, look }])
/** Name to { kind, look }. */
export const CAST = Object.fromEntries([
  ['kid', { kind: kid, look: {} }],
  ...named('skater', skater, SKATERS), ...named('cyclist', cyclist, CYCLISTS), ...named('dog', dog, DOGS), ...named('ball-', ball, BALLS),
  ...FOODS.map((kind) => [`food-${kind}`, { kind: FOOD_KIND, look: kind }]),
  ...Object.entries(PEOPLE).map(([name, look], i) => [name, { kind: figureKind, look: { id: i, ...look } }]),
])

/** The cell a drawing needs, in metres from its anchor: [left, up, right, down]. */
export const cell = (name, clipName, side) => CAST[name].kind.reach(CAST[name].look, clipName, side).map((v) => v / UNIT)
export const frames = (name, clipName) => CAST[name].kind.clips[clipName]
export const drawnSide = (name, side) => CAST[name].kind.side(side)
export function draw(name, clipName, side, k) {
  const { kind, look } = CAST[name]
  kind.draw(look, clipName, side, k / kind.clips[clipName], k)
}

const known = new Map()
/** What bears on the ground in a drawing: [right, ahead, weight 0 to 1, half width, half length] of each, in metres. */
export function treads(name, clipName, k) {
  const key = `${name}|${clipName}|${k}`
  if (!known.has(key)) { const { kind, look } = CAST[name]; known.set(key, kind.treads?.(look, clipName, k / kind.clips[clipName]) ?? []) }
  return known.get(key)
}
