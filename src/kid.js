// Contagito. The head is a pumpkin; everything under it is a fair-skinned boy who is pleased to see you. He is worked
// out in the round like everybody else, so he can be seen from any side, with a face of his own.
import { blot, C, clip, dot, ink, line, mix, pop, push, within } from './ink.js'
import { cloth, dash, hand, joints, shoe, skinned, UNIT } from './figures.js'

const { sin, cos, PI, min, max, abs, atan2, hypot } = Math
const TAU = PI * 2
const n1 = (v) => Math.round(v * 10) / 10

const SKIN = '#ffd2b0'
const BODY = { leg: 50, torso: 49, half: 17.5, arm: 19.5, limb: 10.6 }
const LOOK = { shoes: C.jeans, sock: C.paper }

// ---- the pumpkin, 79 by 58 around (0, 0)

const RIND = 'M-12 -26Q-23 -30 -31 -22Q-41 -12 -39 3Q-37 18 -28 24Q-20 29 -12 25Q-4 30 5 26Q14 30 22 25Q36 20 39 3Q41 -13 31 -22Q23 -30 13 -26Q0 -31 -12 -26Z'
const RIND_SHADE = '#e9671c'
const RIND_LIGHT = '#ffb43a'
const RIB = '#d4541a'

/** `side` goes from 0, face on, to 4, the nape. */
function pumpkin(side, t, mood, drag = 0, loose = 1) {
  const turn = side * 9
  ink(RIND, C.pumpkin, 3.3)
  clip(RIND, () => {
    blot('M-42 6Q-32 22 -14 20Q4 26 20 19Q34 14 42 -4L44 34L-44 34Z', RIND_SHADE)
    blot('M-37 -4Q-34 -20 -21 -23Q-26 -14 -27 -2Q-33 -6 -37 -4ZM-14 -24Q-4 -29 7 -25Q-2 -21 -5 -12Q-10 -19 -14 -24Z', RIND_LIGHT)
    blot('M16 -24Q24 -26 30 -18Q23 -18 19 -12Q19 -19 16 -24Z', RIND_LIGHT)
    // Ribs all round; where the face is they only show at the top and at the chin.
    for (let i = 0; i < 9; i++) {
      const a = ((i - 4) * 40 + turn) * (PI / 180)
      if (abs(a) > 1.45) continue
      const x = n1(sin(a) * 33)
      const [top, foot] = [`M${n1(x * 0.34)} -29Q${n1(x * 0.8)} -24 `, `${n1(x * 0.62)} 28`]
      const onFace = side < 3 && abs(x + [0, 11, 27][side]) < 27
      if (onFace) line(`${top}${n1(x * 0.92)} -17M${n1(x * 0.94)} 21Q${n1(x * 0.84)} 25 ${foot}`, 2, RIB)
      else line(`M${n1(x * 0.34)} -29Q${n1(x * 1.42)} -2 ${foot}`, 2.3, RIB)
    }
  })
  if (side < 3) face(side, mood)
  // stalk, leaf and curl: each a beat later than the head
  within(-1, -26, 1, 1, 0.12 * loose * sin(t * TAU * 2 - 1.5) - drag * 0.3, () => {
    ink('M-6 2L-3 -6Q-4 -12 -11 -13L-9 -20Q3 -20 4 -7L8 2Q0 5 -6 2Z', C.stem, 2.6)
    line('M-7 -16Q-1 -15 0 -8', 1.5, C.leaf)
    within(3, -3, 1, 1, 0.16 * loose * sin(t * TAU * 2 - 2.3) - drag * (drag > 0 ? 0.75 : 0.35), () => {
      ink('M0 0Q6 -15 22 -13Q34 -11 37 -3Q30 -3 28 2Q12 6 0 0Z', C.leaf, 2.5)
      line('M5 -2Q15 -8 28 -6', 1.6, C.stem)
    })
    line('M-6 -2C-15 -8 -22 -4 -20 1C-18 5 -13 1 -17 -4C-20 -8 -27 -8 -29 -4', 1.9, C.stem)
  })
}

/** Bright eyes, round cheeks and a wide smile. */
function face(side, mood) {
  const shift = [0, -11, -26][side]
  const narrow = [1, 0.9, 0.62][side]
  const eyes = side === 2 ? [[-0.4, 0.72]] : side === 1 ? [[-1, 0.84], [1, 1]] : [[-1, 1], [1, 1]]
  const at = (x) => x * 13.6 * narrow + shift
  if (side === 2) ink('M-37 -1Q-44 0 -43 5Q-41 8 -36 7Z', C.pumpkin, 2.4)
  // cheeks
  for (const [o, w] of side === 2 ? [[0.75, 1]] : eyes) dot(o * 22.5 * narrow + shift, 7.5, 6.2 * w, 4.4, '#ff5f4a')
  for (const [o, w] of eyes) {
    const x = at(o)
    if (mood === 'laugh') line(`M${n1(x - 6 * w)} -2Q${n1(x)} -12 ${n1(x + 6 * w)} -2`, 3.6)
    else if (mood === 'dizzy') within(x, -4, w, 1, 0, () => { dot(0, 0, 8, 8.6, C.paper, 2.2); line('M0 0q2.4 -2.8 3.6 0q0 4.2 -4.4 3.6q-5.6 -2 -3.6 -7.4q4.4 -5 9.4 -.6', 1.8) })
    else if (mood === 'scared') { dot(x, -5, 7.6 * w, 9.4, C.paper, 2.3); dot(x, -4, 3, 3.8); dot(x - 1, -5.4, 1, 1.2, C.paper) } else within(x, -4, w, 1, 0, () => {
      dot(0, 0, 5.9, 8, C.ink)
      dot(0.6, 3.4, 3.7, 3.2, '#8c3b1f')
      dot(-1.7, -3.3, 2.3, 2.7, C.paper); dot(2.3, 2.6, 1.1, 1.3, C.paper)
    })
    const lift = (mood === 'scared' ? -21 : mood === 'laugh' ? -17 : -17) - (o > 0 && !mood ? 2.5 : 0)
    line(`M${n1(x - 5.5 * w)} ${lift + (o < 0 ? 2 : 0)}Q${n1(x)} ${lift - 3.5} ${n1(x + 5.5 * w)} ${lift + (o < 0 ? 0 : 2)}`, 2.7, '#8c2f16')
  }
  if (side < 2) dot(shift * 1.15, 3.2, 3.4, 2.7, '#f26a1f', 0)
  push(shift * (side === 2 ? 1.05 : 1.12), 0, narrow, 1)
  if (mood === 'scared') { ink('M-7 14Q-7 7 0 7Q8 7 8 14Q8 21 0 21Q-7 21 -7 14Z', '#5c1430', 2.2); blot('M-4 18Q0 14 5 18Q1 21 -4 18Z', C.red) } else if (mood === 'dizzy') {
    ink('M-11 10Q-5 7 0 10T11 9Q10 19 0 19Q-10 19 -11 10Z', '#5c1430', 2.2); blot('M-5 16Q1 11 7 15Q2 20 -5 16Z', C.red)
  } else {
    const deep = mood === 'laugh' ? 24 : 21.5
    ink(`M-13 8.500Q0 12.500 13 8Q12.500 ${deep} 0.500 ${deep}Q-12 ${deep} -13 8.500Z`, '#5c1430', 2.3)
    blot('M-10.500 10Q0 13.500 10.800 9.600L9.800 13Q0 16.500 -9.600 13.300Z', C.paper)
    // a gap where a milk tooth was
    blot('M2.500 11L6 10.600L5.600 14.600L2.800 14.900Z', '#5c1430')
    blot(`M-6 ${deep - 3.200}Q1 ${deep - 8} 7.500 ${deep - 3.600}Q1 ${deep + 0.400} -6 ${deep - 3.200}Z`, '#ff5a63')
    line('M-15 7l2.600 2.200M15 6.600l-2.600 2', 1.8, '#a5381a')
  }
  pop()
}

// ---- the boy

/** Leaning into it, elbows wide, the weight going over whichever foot is down. */
const runs = (extra = () => ({})) => (t) => {
  const p = dash(t, 1.06)
  const beat = sin(t * TAU)
  return {
    ...p, lean: 0.27, roll: beat * 0.1, twist: p.twist * 1.35, drop: beat * 3.4, tip: beat * -0.05, fist: true, drag: 0,
    arms: [0, 1].map((i) => { const a = cos(t * TAU + i * PI); return [a * 0.92 + 0.12, 0.66 + 0.2 * max(0, a), -1.4 + a * 0.42] }),
    ...extra(t, p),
  }
}
/** The same stride thrown sideways: `way` is -1 to his left and 1 to his right, `far` how much of him goes. The arm
 *  on that side reaches, the other is left behind, and so are the feet. */
const thrown = (way, far) => runs((t) => {
  const beat = sin(t * TAU)
  const arms = []
  arms[way > 0 ? 0 : 1] = [-0.55 * far + 0.12 * beat, 0.55 + 0.85 * far, -0.75 + 0.4 * far]
  arms[way > 0 ? 1 : 0] = [0.35 + 0.15 * beat, 0.6 + 0.42 * far + 0.08 * beat, -0.95 + 0.35 * far]
  return { arms, roll: -way * 0.34 * far + beat * 0.05, slide: way * 15 * far, tip: way * 0.13 * far - beat * 0.03, drag: way * far, twist: -way * 0.3 * far + cos(t * TAU) * 0.3 }
})
const breath = (t) => sin(t * TAU)
const CLIPS = {
  run: { n: 12, pose: runs() },
  // Two drawings of every beat on the way over and back, so the legs never stop.
  left1: { n: 12, pose: thrown(-1, 0.45) },
  left2: { n: 12, pose: thrown(-1, 1) },
  right1: { n: 12, pose: thrown(1, 0.45) },
  right2: { n: 12, pose: thrown(1, 1) },
  stand: { n: 1, pose: () => ({ legs: [[0.03, 0.05, 0.03], [-0.05, 0.07, 0.05]], arms: [[-0.12, 0.22, -0.3], [0, 2.4, -0.45]] }) },
  flung: { n: 2, mood: 'scared', pose: (t) => ({ hip: 47, lean: -0.22, legs: [[-0.9, 0.3, 0.5 + t * 0.3], [-0.35, 0.45, 0.9]], arms: [[-0.4, 2.1 + t * 0.4, -0.3], [-0.2, 2.35 - t * 0.4, -0.3]] }) },
  dazed: { n: 8, mood: 'dizzy', sits: true, pose: (t) => ({ hip: 9, lean: 0.03 * breath(t), legs: [[-1.42, 0.42, 0.12], [-1.42, 0.42, 0.12]], arms: [[0.12, 0.62, -0.1], [0.12, 0.62, -0.1]] }) },
  cheer: { n: 8, mood: 'laugh', sits: true, pose: (t) => ({ hip: 9 + 1.6 * abs(breath(t)), legs: [[-1.42, 0.5, 0.5], [-1.42, 0.5, 0.5]], arms: [[-0.15, 2.35 + 0.3 * breath(t), -0.3], [-0.15, 2.35 - 0.3 * breath(t), -0.3]] }) },
}
const PITCH = [0.12, 0.14, 0.1, 0.28, 0.32]

function boy(name, side, t) {
  const spec = CLIPS[name]
  const pose = spec.pose(t)
  const b = BODY
  const yaw = (side * PI) / 4
  const p = joints(b, pose, yaw, spec.sits ? 0.24 : pose.feet ? PITCH[side] : 0.1)
  const tilt = atan2(p.neck.x - p.hip.x, p.hip.y - p.neck.y)
  const T = max(38, hypot(p.neck.x - p.hip.x, p.neck.y - p.hip.y))
  const w = hypot(b.half * cos(yaw), b.half * 0.76 * sin(yaw)) * 1.02
  const legs = [...p.legs].sort((a, z) => a.bend.near + a.end.near - z.bend.near - z.end.near)

  const drawLeg = (leg, i) => {
    const other = legs[1 - i]
    const back = min(1, max(0, (other.bend.near + other.end.near - leg.bend.near - leg.end.near) / 34))
    skinned(leg, b.limb, mix(SKIN, '#d98f7d', 0.55 * back))
    if (spec.sits && side < 2) within(leg.end.x, leg.end.y - 3, 1, 1, Math.sign(leg.end.x) * 0.25, () => {
      ink('M-10 4Q-13 -13 0 -15Q13 -13 10 4Q8 12 0 12Q-8 12 -10 4Z', C.paper, 2.6)
      for (const y of [-7, -1, 5]) line(`M-6 ${y}Q0 ${y - 2} 6 ${y}`, 2.3, C.yellow)
    })
    else shoe(leg, 0.86, LOOK)
    const knee = { x: leg.top.x + (leg.bend.x - leg.top.x) * 0.82, y: leg.top.y + (leg.bend.y - leg.top.y) * 0.82 }
    ink(cloth([{ x: leg.top.x, y: leg.top.y - 5 }, knee], [9.5, 11.5]), mix(C.red, C.wine, 0.8 * back), 2.8)
  }
  const drawArm = (a, i) => {
    const near = a.end.near + a.bend.near + a.top.near >= -2
    const tone = near ? SKIN : mix(SKIN, '#d98f7d', 0.2)
    skinned(a, b.limb * 0.84, tone)
    const cuff = { x: a.top.x + (a.bend.x - a.top.x) * 0.78, y: a.top.y + (a.bend.y - a.top.y) * 0.78 }
    ink(cloth([a.top, cuff], [8.4, 10.4]), near ? C.teal : C.deep, 2.7)
    hand(a.end.x, a.end.y, pose.fist ? 0.76 : 0.84, tone, atan2(a.end.y - a.bend.y, a.end.x - a.bend.x) - (abs(pose.arms[i][1]) > 1.2 ? 0 : PI / 2), abs(pose.arms[i][1]) > 1.2)
  }
  const arms = p.arms.map((a, i) => ({ ...a, i, near: a.end.near + a.bend.near + a.top.near }))
  if (!spec.sits) legs.forEach(drawLeg)
  arms.filter((a) => a.near < -2).forEach((a) => drawArm(a, a.i))

  push(p.hip.x, p.hip.y, 1, 1, tilt)
  ink(`M${n1(-w * 0.94)} ${n1(-T * 0.3)}L${n1(w * 0.94)} ${n1(-T * 0.3)}L${n1(w * 1.02)} 6Q0 11 ${n1(-w * 1.02)} 6Z`, C.red, 2.7)
  const shirt = `M${n1(-w * 0.55)} ${n1(-T * 1.03)}Q${n1(-w * 1.1)} ${n1(-T)} ${n1(-w * 1.02)} ${n1(-T * 0.7)}L${n1(-w * 1.12)} ${n1(-T * 0.06)}Q0 4 ${n1(w * 1.12)} ${n1(-T * 0.08)}L${n1(w * 1.02)} ${n1(-T * 0.7)}Q${n1(w * 1.1)} ${n1(-T)} ${n1(w * 0.55)} ${n1(-T * 1.03)}Z`
  ink(shirt, C.teal, 3, C.ink, 'cloth')
  clip(shirt, () => {
    blot(`M${n1(w * 0.4)} ${n1(-T * 1.1)}Q${n1(w * 0.72)} ${n1(-T * 0.5)} ${n1(w * 0.3)} 6L${n1(w * 1.5)} 6L${n1(w * 1.5)} ${n1(-T * 1.1)}Z`, C.deep)
    line(`M${n1(-w * 1.3)} ${n1(-T * 0.2)}Q0 ${n1(-T * 0.1)} ${n1(w * 1.3)} ${n1(-T * 0.22)}`, 4, C.paper)
  })
  pop()
  if (spec.sits) legs.forEach(drawLeg)

  // the neckerchief, its tails a beat behind him
  const flap = sin(t * TAU * 2 - 1)
  const drag = pose.drag ?? 0
  const kerchief = () => within(p.neck.x, p.neck.y + 4, 1, 1, tilt, () => {
    if (side > 2) {
      ink('M-15 -5Q0 -9 15 -5Q9 8 1 16Q-9 8 -15 -5Z', C.red, 2.6)
      line('M-9 -1Q0 2 9 -1', 1.8, C.yellow)
      // two long ends that fly out behind him, each bend a beat later than the one before
      // going left they swing down his back and over to the other side
      if (pose.feet) within(-11 - 9 * min(0, drag) * 2.4, -2, 1, 1, min(0, drag) * PI * 0.96, () => {
        for (const [k, long] of [[1, 0.8], [0, 1]]) {
          const wave = (late) => sin(t * TAU * 2 - 1 - k * 1.1 - late)
          const [y, pull] = [5 * k - 1, abs(drag)]
          const p = [-5 - (15 + pull * 5) * long, y - 6 + 5 * wave(0.5)]
          const q = [-5 - (31 + pull * 9) * long, y - 4 + 10 * wave(1.5) + 5 * k]
          const at = (u, v) => `${n1(u)} ${n1(v)}`
          ink(`M3 ${n1(y - 5)}Q${at(p[0] + 3, p[1] - 4)} ${at(q[0], q[1] - 5)}L${at(q[0] + 5, q[1] + 1)}L${at(q[0] - 1, q[1] + 7)}Q${at(p[0], p[1] + 8)} 4 ${n1(y + 5)}Z`, k ? C.wine : C.red, 2.3)
          if (!k) line(`M-2 ${n1(y - 1)}Q${at(p[0], p[1] + 1)} ${at(q[0] + 8, q[1])}`, 1.6, C.yellow)
        }
      })
    } else {
      ink(['M-14 -5Q0 1 14 -5Q11 5 0 7Q-11 5 -14 -5Z', 'M-14 -5Q-2 1 12 -5Q8 5 -4 7Q-13 4 -14 -5Z', 'M-12 -4Q0 -1 12 -5Q8 5 -5 6Q-12 3 -12 -4Z'][side], C.red, 2.4)
      within([0, -5, -9][side], 4, 1, 1, 0.12 * flap, () => { ink('M-1 -1Q-9 6 -7 13L-1 9L4 14Q8 6 2 -1Z', C.red, 2.2); dot(0, 0, 3.2, 3, C.wine) })
    }
  })
  const crowned = () => within(p.neck.x + sin(tilt) * 26 + (pose.tip ?? 0) * 30, p.neck.y - 25 + (pose.feet ? 1.8 * sin(t * TAU * 2 - 2.2) : 0), 0.91, 0.97, tilt * 0.5 + (pose.tip ?? 0) + (pose.feet ? 0.045 * sin(t * TAU - 0.7) : spec.sits ? 0.08 * sin(t * TAU) : 0), () => pumpkin(side, t, spec.mood ?? null, pose.drag ?? 0, pose.feet ? 1.9 : 1))
  const near = arms.filter((a) => a.near >= -2)
  if (side > 2) { near.forEach((a) => drawArm(a, a.i)); kerchief(); crowned() } else { kerchief(); crowned(); near.forEach((a) => drawArm(a, a.i)) }
  if (spec.mood === 'dizzy') for (let j = 0; j < 3; j++) { const a = t * TAU + j * 2.1; spark(p.neck.x + cos(a) * 46, p.neck.y - 62 + sin(a) * 8, 0.75, t * TAU + j) }
}
const spark = (x, y, s, r) => within(x, y, s, s, r, () => ink('M0 -11L3 -3L11 -2L5 3L6 11L-1 6L-9 10L-6 1L-12 -4L-4 -4Z', C.yellow, 1.8))

export const kid = {
  clips: Object.fromEntries(Object.entries(CLIPS).map(([name, { n }]) => [name, n])),
  side: (side) => side,
  reach: (look, name) => (CLIPS[name].sits ? [66, 124, 66, 22] : name === 'run' ? [58, 190, 58, 26] : [84, 192, 84, 28]),
  // seen from above, a foot planted ahead of him would come out below the ground
  draw: (look, name, side, t) => { push(0, CLIPS[name].pose(t).feet ? -5 : 0); boy(name, side, t); pop() },
  treads(look, name, t) {
    const pose = CLIPS[name].pose(t)
    if (!pose.feet) return name === 'flung' ? [] : [[0, 0.1, 0.8, 0.28, 0.3]]
    return [...joints(BODY, pose, 0).legs.map(({ foot: [x, y, z] }) => [x / UNIT, z / UNIT, max(0, 1 - max(0, y - 3) / 9), 0.1, 0.16]), [0, 0, 0.3, 0.2, 0.22]]
  },
}
