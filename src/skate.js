// The skaters. They stand sideways on the board and look where it goes; board and body are worked out in the round.
import { C, dim, dot, ink, line, pop, push, within } from './ink.js'
import { cloth, hand, jersey, SKIN, skinned } from './figures.js'
import { head } from './heads.js'

const { sin, cos, PI, max, hypot, atan2 } = Math
const TAU = PI * 2
const n1 = (v) => Math.round(v * 10) / 10
const PITCH = [0.14, 0.13, 0.08, 0.24, 0.28]

export const SKATERS = [
  { tone: SKIN[0], top: C.yellow, print: C.orange, bottom: C.plum, shoes: C.ink, board: C.teal, hair: 'curly', hairColor: C.ink, phones: true, gum: true, eyes: 'half', mouth: 'flat', skull: 1, nose: 0 },
  { tone: SKIN[2], top: C.red, print: C.paper, bottom: '#244366', shoes: C.paper, board: C.yellow, hair: 'mop', hairColor: '#f2b53c', cap: C.deep, eyes: 'half', mouth: 'grin', id: 1 },
  { tone: SKIN[4], top: C.paper, print: C.pink, bottom: C.deep, shoes: C.red, board: C.red, hair: 'long', hairColor: '#b8431f', helmet: C.plum, helmetStripe: C.pink, mouth: 'smirk', id: 2 },
  { tone: SKIN[3], top: C.orange, print: C.wine, bottom: C.jeans, shoes: C.yellow, board: C.leaf, hair: 'short', cap: C.red, mouth: 'gap', eyes: 'uneven', id: 3 },
  { tone: SKIN[1], top: C.leaf, print: C.paper, bottom: C.jeans, shoes: C.ink, board: C.pink, hair: 'pony', phones: true, mouth: 'flat', eyes: 'half', id: 4 },
]

function ride(look, side, t) {
  const yaw = (side * PI) / 4
  const [s, c] = [sin(yaw), cos(yaw)]
  const at = ([x, y, z]) => { const near = x * s + z * c; return { x: x * c - z * s, y: -y + near * PITCH[side], near } }
  const to = (p) => { const q = at(p); return `${n1(q.x)} ${n1(q.y)}` }
  const parts = []
  const put = (near, draw) => parts.push([near, draw])
  // leaning into the curve, low in the middle of it and up between two
  const lean = sin(t * TAU)
  const low = 7 + 7 * cos(t * TAU * 2 - 0.5)

  // ---- the board, nose and tail turned up
  put(-60, () => {
    for (const z of [-26, 26]) for (const x of [-8, 8]) { const q = at([x + lean * 1.5, 5, z]); dot(q.x, q.y, 3.4 + 2 * Math.abs(s), 5, C.yellow, 2.2) }
    const tip = lean * 3
    ink(`M${to([-10, 11 - tip, -30])}L${to([-10, 11 - tip, 30])}Q${to([-9, 15 - tip, 43])} ${to([0, 17, 44])}Q${to([9, 15 + tip, 43])} ${to([10, 11 + tip, 30])}L${to([10, 11 + tip, -30])}Q${to([9, 15 + tip, -43])} ${to([0, 17, -44])}Q${to([-9, 15 - tip, -43])} ${to([-10, 11 - tip, -30])}Z`, look.board, 3.2)
    line(`M${to([-10, 9 - tip, -30])}L${to([-10, 9 - tip, 30])}M${to([10, 9 + tip, -30])}L${to([10, 9 + tip, 30])}`, 2.2)
  })

  const hip = [-5 + lean * 5, 68 - low, -3]
  const neck = [1 + lean * 13, 111 - low * 1.35, 4]
  for (const i of [-1, 1]) {
    const top = [hip[0], hip[1], hip[2] + i * 7]
    const end = [-1, 17, i * 23]
    const [dx, dy, dz] = end.map((v, k) => v - top[k])
    const d = hypot(dx, dy, dz)
    const out = Math.sqrt(max(0, 29 ** 2 - (d / 2) ** 2))
    const bend = [top[0] + dx / 2 + out * 0.75, top[1] + dy / 2 + out * 0.15, top[2] + dz / 2 + i * out * 0.6]
    const leg = { top: at(top), bend: at(bend), end: at(end) }
    const far = i * c < -0.3
    put((leg.bend.near + leg.end.near) / 2, () => {
      const { x, y } = leg.end
      // shoes across the board, toes to the side he faces
      const toe = Math.abs(c) > 0.4 ? Math.sign(c) : 0
      if (toe) { push(x, y, toe, 1); ink('M-10 -8Q-2 -11 4 -7Q19 -6 16 5L-10 5Z', look.shoes, 2.6); line('M-10 5L15 5', 2.6, C.paper); pop() } else within(x, y, 1, 1, 0, () => { ink('M-9 -8Q0 -12 9 -8Q12 1 10 6L-10 6Q-12 1 -9 -8Z', look.shoes, 2.6); line('M-9 5L9 5', 2.6, C.paper) })
      const cuff = { x: x * 0.94 + leg.bend.x * 0.06, y: y - 6 }
      ink(cloth([{ x: leg.top.x, y: leg.top.y - 4 }, leg.bend, cuff], [11, 11.5, 10.5]), far ? dim(look.bottom, 0.32) : look.bottom, 2.9, C.ink, 'cloth')
    })
  }

  const [h, n] = [at(hip), at(neck)]
  const tilt = atan2(n.x - h.x, h.y - n.y)
  const T = max(34, hypot(n.x - h.x, n.y - h.y))
  // chest to the side: widest in profile
  const w = hypot(13 * c, 17.5 * s)
  put(13, () => jersey(h, tilt, w, T, look))

  for (const i of [-1, 1]) {
    const top = [neck[0], neck[1] - 6, neck[2] + i * 14]
    const wave = lean * i * 5
    const end = i > 0 ? [14 - lean * 6, neck[1] - 29 + wave, neck[2] + 24] : [-15 - lean * 5, neck[1] - 26 + wave, neck[2] - 24]
    const bend = [(top[0] + end[0]) / 2 + 4, (top[1] + end[1]) / 2 - 7, (top[2] + end[2]) / 2]
    const arm = { top: at(top), bend: at(bend), end: at(end) }
    const front = i * c > -0.3
    put(front ? 14 : -10, () => {
      const tone = front ? look.tone : dim(look.tone, 0.2)
      skinned(arm, 8, tone)
      ink(cloth([arm.top, { x: arm.top.x + (arm.bend.x - arm.top.x) * 0.85, y: arm.top.y + (arm.bend.y - arm.top.y) * 0.85 }], [8.5, 11]), front ? look.top : dim(look.top, 0.3), 2.6)
      hand(arm.end.x, arm.end.y, 0.72, tone, atan2(arm.end.y - arm.bend.y, arm.end.x - arm.bend.x), true)
    })
  }

  const m = at([neck[0] * 1.1, neck[1] + 20, neck[2] + 5])
  put(13.5, () => within(m.x, m.y, 0.88, 0.88, tilt * 0.45, () => head(look.gum ? { ...look, gum: 0.4 + 0.9 * sin(t * TAU) } : look, side)))
  parts.sort((p, q) => p[0] - q[0]).forEach(([, draw]) => draw())
}

export const skater = {
  clips: { ride: 16 },
  side: (side) => side,
  reach: () => [66, 178, 66, 20],
  draw: (look, name, side, t) => { push(0, 0, 0.92); ride(look, side, t); pop() },
  treads: () => [[0, 0, 0.58, 0.245, 0.52]],
}
