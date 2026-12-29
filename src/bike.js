// The kids on bicycles. Bicycle and rider are worked out in the round and drawn from the furthest piece to the
// nearest, so the same ride can be seen from any side.
import { blot, C, clip, dim, dot, ink, line, mix, pop, push, rod, within } from './ink.js'
import { cloth, hand, jersey, SKIN, skinned, UNIT } from './figures.js'
import { head } from './heads.js'

const { sin, cos, PI, max, min, hypot, atan2 } = Math
const TAU = PI * 2
const n1 = (v) => Math.round(v * 10) / 10

const [R, AXLE] = [29, 41]
const HIP = [0, 82, -17]
const NECK = [0, 122, -3]
const BAR = [21, 101, 24]
const CRANK = [0, 32, -3]
/** From how high up each side is usually seen. */
const PITCH = [0.12, 0.12, 0.05, 0.24, 0.28]

const LOOKS = [
  { tone: SKIN[1], frame: C.red, top: C.paper, print: C.red, bottom: C.jeans, shoes: C.teal, bag: C.plum, helmet: C.teal, helmetStripe: C.yellow, hair: 'curly', hairColor: '#6d2f2c', eyes: 'dots', mouth: 'grin', skull: 1, nose: 0, freckles: true, hen: true, scroll: true, ribbons: true },
  { tone: SKIN[3], frame: C.yellow, top: C.pink, print: C.paper, bottom: C.plum, shoes: C.yellow, bag: C.red, helmet: C.orange, helmetStripe: C.paper, hair: 'long', hairColor: C.ink, eyes: 'wide', mouth: 'gap', skull: 0, nose: 2, ribbons: true },
  { tone: SKIN[4], frame: C.teal, top: C.red, print: C.yellow, bottom: '#244366', shoes: C.ink, bag: C.leaf, helmet: C.plum, helmetStripe: C.pink, hair: 'long', hairColor: '#b8431f', eyes: 'wide', mouth: 'grin', skull: 0, nose: 4, freckles: true },
  { tone: SKIN[0], frame: C.orange, top: C.leaf, print: C.paper, bottom: C.ink, shoes: C.red, bag: C.deep, helmet: C.yellow, helmetStripe: C.red, hair: 'pigtails', hairColor: C.ink, eyes: 'wide', mouth: 'grin', skull: 2, nose: 1, ribbons: true },
  { tone: SKIN[2], frame: C.plum, top: C.yellow, print: C.deep, bottom: C.deep, shoes: C.paper, bag: C.pink, helmet: C.red, helmetStripe: C.paper, hair: 'mop', hairColor: '#8a3a22', eyes: 'dots', mouth: 'open', skull: 1, nose: 3, scroll: true },
]

function ride(look, side, t) {
  const yaw = (side * PI) / 4
  const [s, c] = [sin(yaw), cos(yaw)]
  const sway = 0.07 * sin(t * TAU)
  // the whole ride rocks a little from side to side over the wheels
  const at = ([x, y, z]) => { const u = x * cos(sway) + y * sin(sway); const v = y * cos(sway) - x * sin(sway); const near = u * s + z * c; return { x: u * c - z * s, y: -v + near * PITCH[side], near } }
  const parts = []
  const put = (near, draw) => parts.push([near, draw])
  const path = (points) => `M${points.map((p) => { const q = at(p); return `${n1(q.x)} ${n1(q.y)}` }).join('L')}`
  const pipe = (points, w = 6) => { const d = path(points); rod(d, w + 4.4); rod(d, w, look.frame) }

  // ---- wheels: a closed dark tyre, and light only inside it
  for (const z of [-AXLE, AXLE]) {
    const m = at([0, R + 1, z])
    put(z * c * 1.1 - 2 * s, () => within(m.x, m.y, 1, 1, sway * c, () => {
      const flat = Math.abs(s)
      const [w, h] = [R * flat + 5.4 * (1 - flat * 0.55), R + 1.4]
      dot(0, 0, w + 1.4, h + 1.4)
      if (flat < 0.2) {
        // seen along its edge there is only tyre: the tread catches some light
        rod(`M0 ${-h + 5}L0 ${h - 5}`, 10.5)
        ink(`M-2.200 ${-h + 7}Q-3.200 0 -2.200 ${h - 7}M2.600 ${-h + 9}Q3.400 0 2.600 ${h - 9}`, null, 1.5, C.plum)
        return
      }
      const [iw, ih] = [w - 7.4 + 1.8 * (1 - flat), R - 6.6]
      dot(0, 0, iw, ih, '#d8c7c9')
      clip(`M${n1(-iw)} 0Q${n1(-iw)} ${-ih} 0 ${-ih}Q${n1(iw)} ${-ih} ${n1(iw)} 0Q${n1(iw)} ${ih} 0 ${ih}Q${n1(-iw)} ${ih} ${n1(-iw)} 0Z`, () => {
        blot(`M${n1(-iw)} ${n1(-ih)}L${n1(iw)} ${n1(-ih)}L${n1(iw)} ${n1(-ih * 0.2)}Q0 ${n1(-ih * 0.7)} ${n1(-iw)} ${n1(ih * 0.3)}Z`, C.paper)
        for (let j = 0; j < 3; j++) { const a = (j * PI) / 3 + t * PI * (10 / 3); rod(`M${n1(cos(a) * iw)} ${n1(sin(a) * ih)}L${n1(-cos(a) * iw)} ${n1(-sin(a) * ih)}`, 1.5, C.brick) }
      })
      dot(0, 0, 5 * flat + 1, 5, look.frame, 0); c && dot(0, 0, 1.6, 1.8)
    }))
  }

  // ---- frame
  put(0, () => {
    pipe([[0, R, -AXLE], [0, 70, -19], CRANK, [0, R, -AXLE]], 4)
    pipe([[0, 66, -17], [0, 80, 26]])
    pipe([CRANK, [0, 78, 27]])
    const d = path([[0, 70, -19], [0, 78, -21]]); rod(d, 9)
    const q = at([0, 80, -20]); ink(`M${n1(q.x - 11)} ${n1(q.y)}Q${n1(q.x)} ${n1(q.y - 6)} ${n1(q.x + 11)} ${n1(q.y)}L${n1(q.x + 6)} ${n1(q.y + 5)}L${n1(q.x - 7)} ${n1(q.y + 5)}Z`, C.ink, 2)
  })
  const fork = (z, y) => () => { for (const i of s ** 2 > 0.9 ? [1] : [-1, 1]) pipe([[5 * i, R, z], [5 * i, y, z * 0.7], [0, y + 8, z * 0.64]], 3.4) }
  put(AXLE * c + 3 * (c > 0 ? 1 : -1) + s, fork(AXLE, 64))
  if (c < 0) put(-AXLE * c + 3, fork(-AXLE, 62))
  // stem and handlebar, with whatever flies from its ends
  put(BAR[2] * c + 0.5, () => {
    pipe([[0, 78, 27], [0, 98, 22]])
    const d = path([[-BAR[0], BAR[1], BAR[2] - 5], [-14, 99, 24], [14, 99, 24], [BAR[0], BAR[1], BAR[2] - 5]])
    rod(d, 8); rod(d, 3.8, C.mint)
  })
  if (look.ribbons) for (const i of [-1, 1]) put(BAR[2] * c + i * BAR[0] * s + 1, () => {
    const q = at([i * (BAR[0] + 4), BAR[1] - 2, BAR[2] - 6])
    for (let k = 0; k < 3; k++) {
      const lag = sin(t * TAU * 2 - 0.6 - k * 0.8)
      const tail = at([i * (BAR[0] + 7 + k * 4), BAR[1] - 13 - k * 3 + lag * 3, BAR[2] - 24 - k * 4])
      line(`M${n1(q.x)} ${n1(q.y)}Q${n1((q.x + tail.x) / 2)} ${n1((q.y + tail.y) / 2 - 4)} ${n1(tail.x)} ${n1(tail.y)}`, 3.2, [C.red, C.yellow, C.pink][k])
    }
  })
  if (look.hen) put((AXLE + 4) * c + 1, () => {
    const q = at([0, 82, AXLE - 2])
    within(q.x, q.y, 0.62, 0.62, 0, () => {
      within(3, -30 - 4 * sin(2 * t * TAU - 1.3), 0.95, 0.95, 0.3 * sin(t * TAU - 1.1), () => {
        ink('M-22 4Q-32 -14 -22 -20Q-14 -12 -6 -14Q-8 -36 5 -36Q18 -35 15 -20Q24 -6 17 4Z', C.paper, 3.4)
        ink('M-1 -34Q-8 -46 1 -44Q4 -54 8 -44Q16 -48 13 -34Z', C.red, 2.6); ink('M15 -29L27 -24L15 -20Z', C.orange, 2.4); dot(8, -28, 2.4)
      })
      ink('M-29 -32L30 -33L22 6L-21 7Z', '#d99a4e', 3.8); line('M-25 -20L26 -21M-23 -8L23 -8M-10 -31l3 36M10 -31l-3 36', 2.4, C.wine)
    })
  })

  // ---- the rider
  const bob = 1.8 * cos(t * TAU * 2)
  const hip = [3 * sin(t * TAU), HIP[1] + bob * 0.6, HIP[2]]
  const neck = [4.5 * sin(t * TAU), NECK[1] + bob, NECK[2]]
  const legs = [-1, 1].map((i) => {
    const a = t * TAU + (i > 0 ? PI : 0)
    const top = [hip[0] + i * 7, hip[1], hip[2]]
    const end = [i * 9, CRANK[1] + 13 * cos(a) + 4, CRANK[2] + 13 * sin(a)]
    const [dy, dz] = [end[1] - top[1], end[2] - top[2]]
    const d = hypot(dy, dz)
    const out = Math.sqrt(max(0, 33.5 ** 2 - (d / 2) ** 2))
    const bend = [i * 11, top[1] + dy / 2 + (dz / d) * out, top[2] + dz / 2 - (dy / d) * out]
    return { i, a, top: at(top), bend: at(bend), end: at(end), pedal: at([i * 9, CRANK[1] + 13 * cos(a), CRANK[2] + 13 * sin(a)]) }
  })
  for (const leg of legs) {
    const near = (leg.bend.near + leg.end.near) / 2 + (c > 0.3 ? 4 : 0) + leg.i * s * 3
    const far = leg.i * s < -0.3
    put(near, () => {
      const m = at(CRANK)
      rod(`M${n1(m.x)} ${n1(m.y)}L${n1(leg.pedal.x)} ${n1(leg.pedal.y)}`, 5)
      const tone = far ? dim(look.tone, 0.25) : look.tone
      skinned(leg, 8, tone)
      const { x, y } = leg.end
      if (side === 2 || side % 2) { push(x, y, side === 2 ? 1 : 0.9, 1); ink('M9 -9Q4 -6 -2 -8Q-19 -6 -14 5L8 5Z', look.shoes, 2.5); line('M-13 5L9 5', 2.4, C.paper); pop() } else within(x, y, 1, 1, 0, () => { ink('M-8 -8Q0 -12 8 -8Q11 1 9 6L-9 6Q-11 1 -8 -8Z', look.shoes, 2.5); line('M-8 5L8 5', 2.4, C.paper) })
      const knee = { x: leg.top.x + (leg.bend.x - leg.top.x) * 0.86, y: leg.top.y + (leg.bend.y - leg.top.y) * 0.86 }
      ink(cloth([{ x: leg.top.x, y: leg.top.y - 3 }, knee], [9.5, 10.5]), far ? dim(look.bottom, 0.34) : look.bottom, 2.7)
    })
  }

  const [h, n] = [at(hip), at(neck)]
  const tilt = atan2(n.x - h.x, h.y - n.y)
  const T = max(34, hypot(n.x - h.x, n.y - h.y))
  const w = hypot(16.5 * c, 13 * s)
  const trunk = -6 * c + 7 * Math.abs(s) + 0.2
  put(trunk, () => {
    jersey(h, tilt, w, T, look)
  })
  // the bag, with its own swing
  const b = at([neck[0] * 0.8, 106 + bob, -20])
  put(-22 * c + 1, () => within(b.x, b.y, 1, 1, tilt - 0.08 * sin(t * TAU - 0.8), () => {
    const wide = hypot(17 * c, 9 * s)
    if (look.scroll) within(4 * c, -14, 0.62, 0.62, 0.3 * (c || 1), () => { ink('M-8 4L-7 -52L9 -53L9 4Z', C.paper, 3.4); blot('M2 0L3 -50L9 -51L8 1Z', C.pink); line('M-6 -44Q1 -40 8 -45', 2) })
    ink(`M${n1(-wide)} 15Q${n1(-wide * 1.25)} -16 ${n1(-wide * 0.6)} -20Q0 -24 ${n1(wide * 0.65)} -19Q${n1(wide * 1.25)} -14 ${n1(wide)} 16Q0 21 ${n1(-wide)} 15Z`, look.bag, 3, C.ink, 'cloth')
    if (c < -0.3) { ink(`M${n1(-wide * 0.6)} 2Q0 -1 ${n1(wide * 0.6)} 2L${n1(wide * 0.55)} 13Q0 16 ${n1(-wide * 0.6)} 13Z`, mix(look.bag, C.paper, 0.24), 2.2); line(`M${n1(-wide * 0.7)} -9Q0 -13 ${n1(wide * 0.7)} -9`, 2); dot(wide * 0.5, -10, 3, 3, C.yellow, 0) }
  }))
  if (c > 0.3) put(trunk + 0.1, () => { for (const i of [-1, 1]) { const [p, q] = [at([neck[0] + i * 9, 120, 6]), at([neck[0] + i * 11, 98, 6])]; line(`M${n1(p.x)} ${n1(p.y)}L${n1(q.x)} ${n1(q.y)}`, 4, look.bag) } })

  for (const i of [-1, 1]) {
    const top = at([neck[0] + i * 14, neck[1] - 6, neck[2]])
    const end = at([i * (BAR[0] - 1), BAR[1] + 1, BAR[2] - 4])
    const bend = at([i * 25, 98, 2])
    const far = i * s < -0.3
    put(c > -0.3 ? max(BAR[2] * c, trunk) + 1 + i * s * 24 : -9 + i * s * 24, () => {
      const tone = far ? dim(look.tone, 0.25) : look.tone
      skinned({ top, bend, end }, 7.4, tone)
      ink(cloth([top, { x: top.x + (bend.x - top.x) * 0.75, y: top.y + (bend.y - top.y) * 0.75 }], [7.4, 9]), far ? dim(look.top, 0.3) : look.top, 2.5)
      hand(end.x, end.y, 0.62, tone, 0)
    })
  }

  const m = at([neck[0] * 1.15, neck[1] + 20, neck[2] + 6])
  put(max(trunk, ...(c > 0 ? [trunk] : [])) + 0.6, () => within(m.x, m.y, 0.86, 0.86, tilt * 0.4 - 0.05 * sin(t * TAU - 0.9), () => head(look, side)))

  parts.sort((p, q) => p[0] - q[0]).forEach(([, draw]) => draw())
}

/** They are children. */
const SIZE = 0.87
export const CYCLISTS = LOOKS
export const cyclist = {
  clips: { ride: 8 },
  side: (side) => side,
  reach: (look, name, side) => [[42, 178, 42, 14], [62, 178, 62, 16], [80, 174, 80, 12], [66, 178, 62, 20], [42, 178, 42, 22]][side],
  draw: (look, name, side, t) => { push(0, 0, SIZE); ride(look, side, t); pop() },
  treads: () => [[0, (AXLE * SIZE) / UNIT, 0.9, 0.12, 0.2], [0, (-AXLE * SIZE) / UNIT, 0.9, 0.12, 0.2], [0, 0, 0.4, 0.2, 0.52]],
}
