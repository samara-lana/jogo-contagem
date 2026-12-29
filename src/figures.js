// Ordinary people of the square, drawn from a pose. The pose is worked out in the round, so a drawing keeps the
// height and reach of the person it stands for, and then every piece is inked flat.
import { blot, C, clip, dim, dot, ink, line, pop, push, rod, within } from './ink.js'
import { head } from './heads.js'

/** Drawing units in a metre. */
export const UNIT = 110
export const SKIN = ['#ad5036', '#e09a63', '#ffaf68', '#7f3d36', '#ffc890']
const { sin, cos, PI, min, max, abs, hypot, atan2 } = Math
const TAU = PI * 2
const n1 = (v) => Math.round(v * 10) / 10
const swing = (t, i) => sin(t * TAU + i * PI)

// ---- poses: angles in radians, as a joint turns. Legs are [hip, out, knee], arms are [shoulder, out, elbow], left first.

/** Value of a looping list of [when, ...numbers] at `t`. */
function along(keys, t) {
  const at = ((t % 1) + 1) % 1
  let i = keys.length - 1
  while (keys[i][0] > at) i--
  const [a, b] = [keys[i], keys[i + 1] ?? [1 + keys[0][0], ...keys[0].slice(1)]]
  const f = (at - a[0]) / (b[0] - a[0])
  return a.slice(1).map((v, k) => v + (b[k + 1] - v) * f)
}
// Where one foot goes in a whole stride, in leg lengths: ahead, off the ground, and how far the toes point down.
// While it is on the ground it goes back at an even pace, as the ground does.
const STEP = [[0, 0.36, 0, -0.3], [0.1, 0.24, 0, 0], [0.42, -0.144, 0, 0.12], [0.6, -0.36, 0.05, 0.75], [0.7, -0.27, 0.15, 0.95], [0.8, 0.06, 0.12, 0.4], [0.9, 0.31, 0.08, -0.12]]
const DASH = [[0, 0.4, 0, -0.2], [0.2, 0, 0, 0], [0.38, -0.4, 0.07, 0.75], [0.5, -0.66, 0.36, 1.35], [0.62, -0.46, 0.58, 1.65], [0.75, 0.04, 0.46, 1.1], [0.87, 0.42, 0.3, 0.25], [0.95, 0.47, 0.1, -0.2]]
const HOP = [[0, 0.93], [0.2, 0.86], [0.5, 0.92], [0.76, 0.98], [0.9, 1.03]]

/** Walking. `reach` stretches the stride, `bend` folds the elbows. */
export const gait = (t, reach, bend, out = 0.12) => {
  const k = reach / 0.45
  return {
    pitch: true, tall: 0.965 - 0.022 * cos(t * TAU * 2) * k, twist: cos(t * TAU) * 0.2 * k, drop: sin(t * TAU) * 1.6,
    feet: [0, 1].map((i) => { const [z, y, toe] = along(STEP, t + i / 2); return [z * k, y * k, toe * min(1, k)] }),
    arms: [0, 1].map((i) => [cos(t * TAU + i * PI) * reach * 0.95 - bend * 0.15, out, -bend - max(0, -cos(t * TAU + i * PI)) * 0.3]),
  }
}
/** Running: a stretch of every stride is spent off the ground. */
export const dash = (t, k = 1) => ({
  pitch: true, tall: along(HOP, t * 2)[0], twist: cos(t * TAU) * 0.34, drop: sin(t * TAU) * 2.4, narrow: 0.35,
  feet: [0, 1].map((i) => { const [z, y, toe] = along(DASH, t + i / 2); return [z * k, y * k, toe] }),
  arms: [0, 1].map((i) => [cos(t * TAU + i * PI) * 0.8 - 0.1, 0.24, -1.55 + cos(t * TAU + i * PI) * 0.25]),
})
const seat = { anchor: 'hip', legs: [[-1.42, 0.14, 1.35], [-1.42, 0.14, 1.35]] }

/** Every clip is { n: drawings in the loop, wide, pose(t, look) }. */
export const CLIPS = {
  walk: { n: 12, pose: (t, look) => { const g = look.gait ?? {}; return { ...gait(t, (g.reach ?? 0.52) * 0.9, g.bend ?? 0.5), lean: g.lean ?? 0.03, roll: sin(t * TAU) * 0.035, nod: cos(t * TAU * 2 - 0.9) * 0.035 } } },
  // An arm round somebody's shoulders.
  hug: { n: 12, wide: 1.2, pose: (t, look) => { const p = CLIPS.walk.pose(t, look); p.arms[look.hug] = [-0.35, 1.05, -0.5]; return p } },
  push: { n: 12, pose: (t) => ({ ...gait(t, 0.34, 0.3), lean: 0.1, arms: [[-0.95, 0.14, -0.35], [-0.95, 0.14, -0.35]] }) },
  run: { n: 12, wide: 1.2, pose: (t) => ({ ...dash(t, 0.92), lean: 0.2, mood: 'laugh' }) },
  toddle: { n: 10, wide: 1.3, pose: (t) => ({ ...gait(t, 0.46, 0.5), arms: [0, 1].map((i) => [swing(t, i) * 0.3, 1.4 + 0.25 * swing(t, i), -0.4]), roll: sin(t * TAU) * 0.13, mood: 'laugh' }) },
  dither: { n: 8, wide: 1.3, pose: (t) => ({ ...gait(t, 0.2, 0.6), arms: [0, 1].map((i) => [-0.3, 1.2 + 0.35 * swing(t, i), -0.6]), roll: sin(t * TAU) * 0.09 }) },
  firstSteps: { n: 10, wide: 1.4, pose: (t) => ({ ...gait(t, 0.32, 0.2), arms: [[-0.5, 1.9, -0.4], [-0.5, 1.9, -0.4]], roll: sin(t * TAU) * 0.17 }) },
  plop: { n: 2, wide: 1.4, pose: (t) => ({ hip: 9, legs: [[-1.5, 0.42, 0.3], [-1.5, 0.42, 0.3]], arms: [[-0.5, 0.9 + t * 0.5, -0.4], [-0.5, 1.1 - t * 0.3, -0.4]], mood: 'laugh' }) },
  openArms: { n: 2, wide: 1.2, pose: (t) => ({ sink: 0.5, lean: 0.3, legs: [[-0.45, 0, 1.75], [-1.65, 0, 1.6]], arms: [[-1.25, 0.45 + t * 0.2, -0.15], [-1.3, 0.55 - t * 0.2, -0.15]], mood: 'laugh' }) },
  stand: { n: 1, pose: (t, look) => { const i = look.id ?? 0; return { roll: 0.05 * sin(i * 2.3), legs: [[0.05, 0.04, 0.06], [-0.1, 0.08, 0.1]], arms: [0, 1].map((s) => [-0.15 - ((i + s) % 3) * 0.24, 0.16, -((i * 2 + s) % 3) * 0.75]), nod: 0.06 * cos(i * 3) } } },
  cook: { n: 6, wide: 1.5, pose: (t) => ({ legs: [[0, 0.06, 0], [0, 0.06, 0]], arms: [0, 1].map((i) => [-0.85 - sin(t * TAU + i * 2.4) * 0.3, 0.3, -0.85]), roll: 0.05 * sin(t * TAU) }) },
  crank: { n: 6, wide: 1.2, pose: (t) => ({ legs: [[0.06, 0.1, 0.1], [-0.1, 0.1, 0.1]], arms: [0, 1].map((i) => { const a = t * TAU + i * PI; return [-1.35 + sin(a) * 0.38, 0.04 + cos(a) * 0.2, -0.45 - cos(a) * 0.3] }) }) },
  airWalk: { n: 6, pose: (t) => { const a = sin(t * TAU) * 0.46; return { legs: [[a, 0, 0.05], [-a, 0, 0.05]], arms: [[-0.75, 0.1, -0.5], [-0.75, 0.1, -0.5]] } } },
  wave: { n: 4, wide: 1.2, pose: (t) => ({ legs: [[0.04, 0.05, 0.05], [-0.06, 0.06, 0.05]], arms: [[-0.2, 0.3, -0.9], [0, 2.55 + sin(t * TAU) * 0.35, -0.3]], mood: 'laugh' }) },
  climb: { n: 4, pose: (t) => ({ legs: [0, 1].map((i) => [-0.75 - swing(t, i) * 0.55, 0.05, 1 + swing(t, i) * 0.4]), arms: [0, 1].map((i) => [-1.75 + swing(t, i) * 0.45, 0.25, -0.3]) }) },
  hang: { n: 4, anchor: 'hands', pose: (t) => ({ legs: [0, 1].map((i) => [-0.3 + sin(t * TAU + i) * 0.4, 0.06, 0.6]), arms: [[-3.08, 0.1, -0.1], [-3.08, 0.1, -0.1]], mood: 'laugh' }) },
  slide: { n: 1, wide: 1.4, pose: () => ({ ...seat, legs: [[-1.4, 0.2, 0.25], [-1.4, 0.2, 0.25]], arms: [[-0.4, 2.3, -0.2], [-0.4, 2.2, -0.2]], mood: 'laugh' }) },
  swing: { n: 4, wide: 1.2, pose: (t) => ({ ...seat, lean: -0.2 * cos(t * TAU), legs: [0, 1].map(() => [-1.45, 0.08, 0.75 + cos(t * TAU) * 0.7]), arms: [[-0.4, 0.55, -1.7], [-0.4, 0.55, -1.7]], mood: 'laugh' }) },
  ride: { n: 1, wide: 1.2, pose: () => ({ ...seat, legs: [[-1.1, 0.5, 1.1], [-1.1, 0.5, 1.1]], arms: [[-1.05, 0.1, -0.3], [-1.05, 0.1, -0.3]], mood: 'laugh' }) },
  spin: { n: 1, wide: 1.3, pose: () => ({ ...seat, legs: [[-1.5, 0.3, 0.9], [-1.5, 0.3, 0.9]], arms: [[-0.5, 0.95, -0.4], [-0.5, 0.95, -0.4]], mood: 'laugh' }) },
  // On a bench.
  phone: { n: 1, wide: 1.2, pose: () => ({ ...seat, lean: 0.16, legs: [[-1.42, 0.1, 1.35], [-1.66, -0.24, 1.3]], arms: [[-0.75, 0, -1.3], [-0.75, 0, -1.3]], nod: 0.2 }) },
  chat: { n: 1, wide: 1.2, pose: () => ({ ...seat, legs: [[-1.42, 0.12, 1.35], [-1.7, -0.24, 1.2]], arms: [[-0.4, 0.18, -0.8], [-0.7, 0.8, -1.5]], mood: 'laugh' }) },
  rest: { n: 1, wide: 1.2, pose: () => ({ ...seat, lean: -0.06, arms: [[-0.4, 0.16, -0.75], [-0.4, 0.16, -0.75]] }) },
  cuddle: { n: 1, wide: 1.2, pose: () => ({ ...seat, lean: -0.05, arms: [[-0.5, 0.12, -0.6], [-0.3, 1.25, -0.4]], mood: 'laugh' }) },
  // On the grass.
  picnic: { n: 4, wide: 1.4, pose: (t) => ({ hip: 9, legs: [[-1.45, 0.5, 0.7], [-1.45, 0.5, 0.7]], arms: [0, 1].map((i) => [-0.7 - max(0, sin(t * TAU + i)) * 0.8, 0.25, -1]), mood: t > 0.4 ? 'laugh' : null }) },
}

// ---- working out where the joints are

const turnX = ([x, y, z], a) => [x, y * cos(a) - z * sin(a), y * sin(a) + z * cos(a)]
const turnZ = ([x, y, z], a) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a), z]
const plus = (a, b) => a.map((v, i) => v + b[i])

/** Lengths for a person of height `h` metres: heads are large, larger still on the small ones. */
export function build({ h = 1.7, wide = 1 }) {
  // Hair stands up over the skull, so the skull starts a little lower than the height asked for.
  const tall = h * UNIT * 0.94
  const crown = tall * (0.31 + 0.13 * min(1, max(0, (1.62 - h) / 0.7)))
  const rest = tall - crown * 0.93
  return { tall, crown, leg: rest * 0.53, torso: rest * 0.47, half: (9 + tall * 0.062) * wide, arm: rest * 0.47 * 0.52, limb: 5.4 + tall * 0.017, scale: crown / 60 }
}

/** Seen from a little above, a foot nearer to us comes lower on the page. */
const PITCH = [0.14, 0.14, 0.1, 0.24, 0.28]

export function joints(b, pose, yaw, pitch = 0) {
  const project = ([x, y, z]) => { const near = x * sin(yaw) + z * cos(yaw); return { x: x * cos(yaw) - z * sin(yaw), y: -y + near * pitch, near } }
  const hip = pose.anchor === 'hip' ? 0 : pose.tall ? b.leg * pose.tall : pose.hip ?? b.leg * (1 - (pose.sink ?? 0))
  const lean = (p) => turnX(turnZ(p, -(pose.roll ?? 0)), pose.lean ?? 0)
  const at = (p) => plus(lean(p), [0, hip, 0])
  const spun = ([x, y, z], a) => [x * cos(a) + z * sin(a), y, z * cos(a) - x * sin(a)]
  const twist = pose.twist ?? 0
  const legs = pose.feet ? pose.feet.map(([z, y, toe], i) => {
    const side = i ? 1 : -1
    const top = plus(spun([side * b.half * 0.5, 0, 0], twist), [0, hip + side * (pose.drop ?? 0), 0])
    const [thigh, shin] = [b.leg * 0.5, b.leg * 0.48]
    let end = [side * b.half * (pose.narrow ?? 0.42) + (pose.slide ?? 0), b.leg * (0.03 + y), z * b.leg]
    const far = Math.hypot(...end.map((v, k) => v - top[k]))
    if (far > (thigh + shin) * 0.995) end = end.map((v, k) => top[k] + ((v - top[k]) * (thigh + shin) * 0.995) / far)
    // the knee folds forward
    const d = min(far, (thigh + shin) * 0.995)
    const a = (thigh * thigh - shin * shin + d * d) / (2 * d)
    const out = Math.sqrt(max(0, thigh * thigh - a * a))
    const [dy, dz] = [(end[1] - top[1]) / d, (end[2] - top[2]) / d]
    const bend = [top[0] + ((end[0] - top[0]) * a) / d + side * out * 0.1, top[1] + dy * a + dz * out, top[2] + dz * a - dy * out]
    return { top: project(top), bend: project(bend), end: project(end), ahead: project([0, -sin(toe), cos(toe)]), folded: toe, foot: end }
  }) : pose.legs.map(([a, out, knee], i) => {
    const side = i ? 1 : -1
    const top = [side * b.half * 0.5, hip, 0]
    const bend = plus(top, turnX(turnZ([0, -b.leg * 0.5, 0], side * out), a))
    const foot = plus(bend, turnX(turnZ([0, -b.leg * 0.46, 0], side * out * 0.4), a + knee))
    return { top: project(top), bend: project(bend), end: project(foot), ahead: project(turnX([0, 0, 1], a + knee)), folded: a + knee, foot }
  })
  const arms = pose.arms.map(([a, out, elbow], i) => {
    const side = i ? 1 : -1
    const top = at(spun([side * b.half * 0.92, b.torso * 0.86, 0], -twist * 1.4))
    const bend = plus(top, turnX(turnZ([0, -b.arm, 0], side * out), a))
    const end = plus(bend, turnX(turnZ([0, -b.arm, 0], side * out), a + elbow))
    return { top: project(top), bend: project(bend), end: project(end) }
  })
  return { legs, arms, hip: project([0, hip, 0]), neck: project(at([0, b.torso, 0])) }
}

/** Where `look` touches the ground: [right, ahead, weight] of each foot, in metres. */
export function treads(look, name, t) {
  const spec = CLIPS[name]
  const pose = spec.pose(t, look)
  if (spec.anchor || pose.anchor === 'hip' || pose.hip) return []
  const b = build(look)
  const size = 0.35 + 0.65 * min(1, b.tall / 170)
  return [...joints(b, pose, 0).legs.map(({ foot: [x, y, z] }) => [x / UNIT, z / UNIT, max(0, 1 - max(0, y - b.leg * 0.05) / (b.leg * 0.16)), 0.1 * size, 0.16 * size]), [0, 0, 0.32, 0.2 * size, 0.24 * size]]
}

// ---- pieces

/** A tube of cloth round a bent limb. `r` are the half widths at each point. */
export function cloth(points, r) {
  const [left, right] = [[], []]
  points.forEach((p, i) => {
    const [a, b] = [points[max(0, i - 1)], points[min(points.length - 1, i + 1)]]
    const m = hypot(b.x - a.x, b.y - a.y) || 1
    const [u, v] = [(-(b.y - a.y) / m) * r[i], ((b.x - a.x) / m) * r[i]]
    left.push(`${n1(p.x + u)} ${n1(p.y + v)}`)
    right.unshift(`${n1(p.x - u)} ${n1(p.y - v)}`)
  })
  return `M${[...left, ...right].join('L')}Z`
}

export function skinned({ top, bend, end }, w, tone) {
  const s = `M${n1(top.x)} ${n1(top.y)}Q${n1(bend.x)} ${n1(bend.y)} ${n1((bend.x + end.x) / 2)} ${n1((bend.y + end.y) / 2)}L${n1(end.x)} ${n1(end.y)}`
  rod(s, w + 5)
  line(s, w + 6.6)
  rod(s, w, tone)
}

export function hand(x, y, s, tone, turn, open) {
  within(x, y, s, s, turn, () => {
    if (open) { ink('M-6 -5L2 -10Q6 -19 10 -13L8 -7Q21 -13 21 -8L12 -2Q25 -3 23 2L12 4Q20 9 14 11L4 8Q-5 9 -7 4Z', tone, 2.5); return }
    ink('M-8 -5Q-10 -13 -3 -12Q3 -16 9 -10Q14 -5 10 4Q6 12 -3 10Q-12 7 -8 -5Z', tone, 2.6)
    line('M-2 9l1 -5M4 8l0 -5', 1.6)
  })
}

/** A shoe on the end of a leg, from any side. Seen along the foot, the sole shows as much as the toes point down. */
export function shoe(leg, s, look) {
  const { end, ahead } = leg
  const color = look.shoes ?? C.jeans
  const sideways = abs(ahead.x) > 0.42
  const away = ahead.near < 0
  const down = max(0, sin(min(1.57, leg.folded)))
  push(end.x, end.y, s, s, sideways ? max(-0.9, min(1.5, leg.folded)) * Math.sign(ahead.x) : 0)
  if (look.sock !== null) ink('M-6 -9L6 -9L6 0L-6 0Z', look.sock ?? C.paper, 2)
  if (sideways) {
    push(0, 0, Math.sign(ahead.x), 1)
    ink('M-9 -5L2 -4L8 -9L13 -4Q26 -3 24 6L22 9L-9 9Z', color, 2.6)
    ink('M-10 5L23 5L23 10L-10 10Z', C.paper, 1.8)
    line('M6 -5L11 -1', 1.6, C.paper)
    pop()
  } else if (away) {
    const long = n1(8 + down * 13)
    ink('M-9 -8Q0 -12 9 -8L10 6L-10 6Z', color, 2.6)
    if (down < 0.3) { ink(`M-10 4L10 4L10 ${n1(9 + down * 8)}Q0 ${n1(11 + down * 9)} -10 ${n1(9 + down * 8)}Z`, C.paper, 2); line('M-5 -3L5 -3', 1.6, C.paper) } else {
      const top = n1(3 - down * 7)
      ink(`M-9 ${top}Q0 ${n1(top - 4)} 9 ${top}Q12 ${n1(long * 0.6)} 9 ${long}Q0 ${long + 5} -9 ${long}Q-12 ${n1(long * 0.6)} -9 ${top}Z`, C.paper, 2.5)
      const mid = (f) => n1(top + (long - top) * f)
      for (const f of down > 0.7 ? [0.16, 0.42, 0.68, 0.92] : [0.3, 0.75]) line(`M-6 ${mid(f)}Q0 ${mid(f) - 1.6} 6 ${mid(f)}`, 2.3, C.yellow)
    }
  } else { ink('M-9 -6Q0 -10 9 -6Q13 4 10 10L-10 10Q-13 4 -9 -6Z', color, 2.6); line('M-10 7L10 7', 3, C.paper); line('M-4 -3L4 0M4 -3L-4 0', 1.5, C.paper) }
  pop()
}

/** Shirt over a pair of shorts, `w` half wide and `T` tall from the hip up: for those who draw their own body. */
export function jersey(hip, tilt, w, T, look) {
  push(hip.x, hip.y, 1, 1, tilt)
  ink(`M${n1(-w * 0.95)} ${n1(-T * 0.25)}L${n1(w * 0.95)} ${n1(-T * 0.25)}L${n1(w)} 5Q0 10 ${n1(-w)} 5Z`, look.bottom, 2.6)
  const shirt = `M${n1(-w * 0.55)} ${n1(-T * 1.03)}Q${n1(-w * 1.1)} ${n1(-T)} ${n1(-w * 1.02)} ${n1(-T * 0.7)}L${n1(-w * 1.08)} ${n1(-T * 0.06)}Q0 4 ${n1(w * 1.08)} ${n1(-T * 0.08)}L${n1(w * 1.02)} ${n1(-T * 0.7)}Q${n1(w * 1.1)} ${n1(-T)} ${n1(w * 0.55)} ${n1(-T * 1.03)}Z`
  ink(shirt, look.top, 3, C.ink, 'cloth')
  clip(shirt, () => {
    line(`M${n1(-w * 1.4)} ${n1(-T * 0.5)}Q0 ${n1(-T * 0.4)} ${n1(w * 1.4)} ${n1(-T * 0.52)}`, 6, look.print)
    blot(`M${n1(w * 0.45)} ${n1(-T * 1.1)}Q${n1(w * 0.8)} ${n1(-T * 0.5)} ${n1(w * 0.3)} 6L${n1(w * 1.5)} 6L${n1(w * 1.5)} ${n1(-T * 1.1)}Z`, '#5b235844')
  })
  pop()
}

const STAR = 'M0 -9L3 -3L9 -2L4 3L6 9L0 6L-6 9L-4 3L-9 -2L-3 -3Z'
/** What is printed on the cloth, inside its outline. */
function print(shape, kind, color, w, t) {
  if (!kind) return
  clip(shape, () => {
    if (kind === 'dots') for (let y = -t - 6, k = 0; y < 60; y += 13, k++) for (let x = -w * 2 + (k % 2) * 7; x < w * 2; x += 14) dot(x, y, 3.4, 4.6, color, 0, -0.4)
    if (kind === 'stripes') for (let y = -t + 9; y < 10; y += 12) line(`M${-w * 1.6} ${n1(y)}Q0 ${n1(y + 6)} ${w * 1.6} ${n1(y - 1)}`, 4.2, color)
    if (kind === 'band') line(`M${-w * 1.6} ${n1(-t * 0.5)}Q0 ${n1(-t * 0.5 + 5)} ${w * 1.6} ${n1(-t * 0.5 - 1)}`, 8, color)
    if (kind === 'zig') for (const y of [-0.8, -0.42]) blot(`M${-w * 1.5} ${n1(t * y - 5)}L${n1(-w * 0.5)} ${n1(t * y + 6)}L${n1(w * 0.45)} ${n1(t * y - 7)}L${w * 1.5} ${n1(t * y + 5)}L${w * 1.5} ${n1(t * y + 13)}L${n1(w * 0.45)} ${n1(t * y + 1)}L${n1(-w * 0.5)} ${n1(t * y + 15)}L${-w * 1.5} ${n1(t * y + 4)}Z`, color)
    if (kind === 'flowers') for (let i = 0; i < 11; i++) dot(((i * 17) % 50) - 25, -t + ((i * 23) % (t + 40)), 3.6, 3.6, color)
    if (kind === 'star') within(0, -t * 0.55, 1, 1, -0.1, () => blot(STAR, color))
  })
}

/** Draws `look` at `t` of the way through a clip, seen from `side` (0 front to 4 back). */
export function figure(look, name, side, t) {
  const spec = CLIPS[name]
  const pose = spec.pose(t, look)
  const b = build(look)
  const yaw = (side * PI) / 4
  const p = joints(b, pose, yaw, pose.pitch ? PITCH[side] : 0)
  const tone = look.tone
  const s = b.scale
  const small = min(1, b.tall / 170)
  if (spec.anchor === 'hands') { const h = p.arms[0].end; push(0, -h.y) } else push()

  const limb = b.limb
  const [skirt, dress] = [look.wear === 'skirt', look.wear === 'dress']
  const trousers = look.trousers !== false && !skirt && !dress
  const bottom = look.bottom ?? C.jeans
  const legs = [...p.legs].sort((a, z) => a.bend.near + a.end.near - z.bend.near - z.end.near)
  const flank = hypot(b.half * cos(yaw), b.half * 0.74 * (look.belly ?? 1) * sin(yaw))
  const tilt = atan2(p.neck.x - p.hip.x, p.hip.y - p.neck.y)
  const long = max(b.torso * 0.72, hypot(p.neck.x - p.hip.x, p.neck.y - p.hip.y))

  const armed = p.arms.map((a, i) => ({ ...a, i, near: a.end.near + a.bend.near + a.top.near }))
  const arm = (a, front) => {
    skinned(a, limb * 0.86, front ? tone : dim(tone, 0.2))
    if (look.sleeve !== false) {
      const cuff = { x: a.top.x + (a.bend.x - a.top.x) * 0.72, y: a.top.y + (a.bend.y - a.top.y) * 0.72 }
      if (look.toddler) {
        const color = front ? look.top : dim(look.top, 0.24)
        const d = `M${a.top.x} ${a.top.y}L${cuff.x} ${cuff.y}`
        rod(d, limb * 1.84 + 4.2); rod(d, limb * 1.84, color)
      } else ink(cloth([a.top, cuff], [limb * 0.95, limb * 1.25]), front ? look.top : dim(look.top, 0.34), 2.7)
    }
    const turn = atan2(a.end.y - a.bend.y, a.end.x - a.bend.x)
    hand(a.end.x, a.end.y, small * 0.92, front ? tone : dim(tone, 0.2), turn - (pose.mood || name === 'wave' ? 0 : PI / 2), abs(pose.arms[a.i][1]) > 0.9 && name !== 'hug')
  }
  const far = armed.filter((a) => a.near < -1 || look.toddler)
  const near = armed.filter((a) => a.near >= -1 && !look.toddler)
  far.forEach((a) => arm(a, a.near >= -1))

  legs.forEach((leg, i) => {
    // the leg further from us darkens by as much as it is further, so it never blinks as they pass each other
    const other = legs[1 - i]
    const back = min(1, max(0, (other.bend.near + other.end.near - leg.bend.near - leg.end.near) / (b.half * 1.6)))
    const color = dim(bottom, 0.34 * back)
    if (!trousers) skinned(leg, limb, dim(tone, 0.2 * back))
    shoe(leg, small * 0.86, look)
    if (trousers) ink(cloth([{ x: leg.top.x, y: leg.top.y - 4 }, leg.bend, { x: leg.end.x, y: leg.end.y - 5 }], [limb * 1.3, limb * 1.12, limb * 1.02]), color, 2.9)
    else if (!skirt && !dress) ink(cloth([{ x: leg.top.x, y: leg.top.y - 4 }, { x: leg.top.x + (leg.bend.x - leg.top.x) * 0.86, y: leg.top.y + (leg.bend.y - leg.top.y) * 0.86 }], [limb * 1.3, limb * 1.6]), color, 2.9)
  })

  push(p.hip.x, p.hip.y, 1, 1, tilt)
  const [w, T] = [flank, long]
  const front = look.belly > 1 && side > 0 && side < 4 ? (look.belly - 1) * 26 * sin(yaw) : 0
  if (!dress && !skirt) ink(`M${n1(-w * 0.96)} ${n1(-T * 0.3)}L${n1(w * 0.96)} ${n1(-T * 0.3)}L${n1(w * 0.98)} 5Q0 10 ${n1(-w * 0.98)} 5Z`, bottom, 2.8)
  if (look.toddler) {
    const hem = w * 1.48
    const shape = `M0 ${-T}Q${-w} ${-T - 3} ${-w} ${-T * 0.66}Q${-w} -4 ${-hem} 16Q0 24 ${hem} 15Q${w} -4 ${w} ${-T * 0.66}Q${w} ${-T - 3} 0 ${-T}Z`
    ink(shape, look.top, 2.9, C.ink, 'cloth')
    print(shape, look.print, C.paper, w, T)
    clip(shape, () => blot(`M${w * 0.65} ${-T}Q${w * 0.4} 3 ${w} 20H${hem}V${-T}Z`, '#9c204538'))
  } else if (skirt || dress) {
    const knees = legs.map((l) => l.bend.x - p.hip.x)
    const [l, r, drop] = [min(-w * 1.25, ...knees.map((x) => x - 8)), max(w * 1.25, ...knees.map((x) => x + 8)), max(12, (legs[0].bend.y + legs[1].bend.y) / 2 - p.hip.y + 5)]
    const shape = `M${n1(-w * 0.8)} ${n1(-T * 0.4)}L${n1(w * 0.8)} ${n1(-T * 0.4)}L${n1(r)} ${n1(drop - 3)}Q${n1((l + r) / 2)} ${n1(drop + 7)} ${n1(l)} ${n1(drop)}Z`
    ink(shape, dress ? look.top : bottom, 3)
    print(shape, dress && look.print, look.printColor ?? C.paper, w * 1.6, T)
  }
  if (!look.toddler) {
    const shirt = `M${n1(-w * 0.55)} ${n1(-T * 1.03)}Q${n1(-w * 1.12)} ${n1(-T)} ${n1(-w * 1.02)} ${n1(-T * 0.72)}Q${n1(-w * 0.95 - front)} ${n1(-T * 0.4)} ${n1(-w * 1.06 - front * 0.8)} ${n1(-T * 0.08)}Q0 ${n1(3)} ${n1(w * 1.08)} ${n1(-T * 0.1)}Q${n1(w * 0.93)} ${n1(-T * 0.45)} ${n1(w * 1.02)} ${n1(-T * 0.72)}Q${n1(w * 1.1)} ${n1(-T)} ${n1(w * 0.55)} ${n1(-T * 1.03)}Z`
    ink(shirt, look.top, 3.1, C.ink, 'cloth')
    print(shirt, look.print, look.printColor ?? C.paper, w, T)
    clip(shirt, () => blot(`M${n1(w * 0.45)} ${n1(-T * 1.1)}Q${n1(w * 0.8)} ${n1(-T * 0.5)} ${n1(w * 0.3)} 6L${n1(w * 1.5)} 6L${n1(w * 1.5)} ${n1(-T * 1.1)}Z`, '#5b235844'))
  }
  if (look.apron && side < 2) { ink(`M${n1(-w * 0.62)} ${n1(-T * 0.78)}L${n1(w * 0.62)} ${n1(-T * 0.78)}L${n1(w * 0.8)} 12L${n1(-w * 0.8)} 12Z`, look.apron, 2.6) }
  if (look.apron && side > 2) { line(`M${n1(-w)} ${n1(-T * 0.34)}L${n1(w)} ${n1(-T * 0.34)}`, 5.4, look.apron); ink(`M0 ${n1(-T * 0.34)}q-14 -10 -14 0q4 8 14 0q12 -9 15 0q-4 8 -15 0l-9 17M0 ${n1(-T * 0.34)}l8 16`, null, 3.6, look.apron) }
  if (look.scarf && side < 3) ink(`M${n1(-w * 0.55)} ${n1(-T * 1.02)}Q0 ${n1(-T * 0.9)} ${n1(w * 0.55)} ${n1(-T * 1.02)}L2 ${n1(-T * 0.66)}Z`, look.scarf, 2.2)
  pop()

  const crowned = () => within(p.neck.x + sin(tilt) * 24 * s, p.neck.y - 23 * s, s, s, tilt * 0.6 + (pose.nod ?? 0) + (look.tilt ?? 0), () => head(look, side, pose.mood))
  if (side > 2 && !pose.mood) { near.forEach((a) => arm(a, true)); crowned() } else { crowned(); near.forEach((a) => arm(a, true)) }
  if (name === 'phone' && side < 3) { const h = p.arms[1].end; within(h.x, h.y - 8, small, small, -0.3 * sin(yaw), () => { ink('M-8 -13L8 -14L9 11L-7 12Z', C.ink, 2); if (side) blot('M-5 -10L5 -11L6 8L-4 9Z', C.mint) }) }
  if (look.spatula && side < 4) { const h = p.arms[1].end; within(h.x, h.y, 1, 1, 0.5 + 0.25 * sin(t * TAU), () => { line('M0 6L0 -20', 6.4); line('M0 6L0 -20', 3, C.brick); ink('M-3 -18L3 -18L9 -26L8 -44L-8 -44L-9 -26Z', '#dfe6ec', 2.6); line('M-3 -28L-3 -40M3 -28L3 -40', 1.8) }) }
  if (look.held && side < 4) { const h = p.arms[1].end; within(h.x, h.y - 6, small, small, 0, () => { ink('M-19 -4Q-18 -12 -8 -11L12 -11Q20 -9 18 0Q10 7 -14 5Z', C.yellow, 2.4); line('M-20 -4L19 -4', 6); line('M-20 -4L19 -4', 3.4, C.rust) }) }
  pop()
}

/** How far a drawing reaches from its anchor, in units: [left, up, right, down]. */
export function reach(look, name) {
  const { tall, crown } = build(look)
  const spec = CLIPS[name]
  const side = tall * 0.3 * (spec.wide ?? 1) + 24
  if (spec.anchor === 'hands') return [side, 24, side, tall * 1.36]
  if (spec.pose(0, look).anchor === 'hip') return [side + 14, tall * 0.68 + crown * 0.4, side + 14, tall * 0.4 + 12]
  return [side, tall + crown * 0.42 + 8, side, 16]
}
