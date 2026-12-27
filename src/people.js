import { Group } from 'three'
import { Batch } from './batch.js'

const SKIN = [0x8a5638, 0xc68a5e, 0xe3ad82, 0x6b4129, 0xf0c39c]
const pick = (list, i) => list[i % list.length]

function hair(b, style, color, r, y) {
  if (style === 'none') return
  b.ball(r * 1.07, color, [0, y + r * 0.12, -r * 0.12], [1, 1, 1])
  if (style === 'bun') b.ball(r * 0.5, color, [0, y + r * 1.0, -r * 0.65])
  if (style === 'curly') {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 1.3 + Math.PI * 0.85
      b.ball(r * 0.46, color, [Math.cos(a) * r * 0.95, y + r * (0.45 + 0.35 * Math.sin(i * 2.1)), Math.sin(a) * r * 0.75 - r * 0.15], undefined, 8)
    }
    b.ball(r * 0.6, color, [0, y + r * 0.85, -r * 0.1], undefined, 8)
  }
  if (style === 'long') b.pill(r * 0.8, r * 1.2, color, [0, y - r * 0.6, -r * 0.45], undefined, [1.1, 1, 0.55])
  if (style === 'pigtails') for (const side of [-1, 1]) b.ball(r * 0.42, color, [side * r * 1.15, y + r * 0.1, -r * 0.2], [0.8, 1.35, 0.8], 8)
}

function limb(sections) {
  const b = new Batch()
  sections(b)
  const pivot = new Group()
  pivot.add(b.mesh())
  return pivot
}

/** A jointed cartoon person facing +z. `h` is the height, `head` the head radius. */
export function person({
  h = 1.7, head = 0.2, skin = 1, hairStyle = 'short', hairColor = 0x2a1a14, top = 0x3b6ea5, bottom = 0x2e3440, shoes = 0xf4f1ea,
  sleeve = true, trousers = true, cap = null, helmet = null, stripe = null, belly = 1,
} = {}) {
  const tone = pick(SKIN, skin)
  const leg = (h - head * 2) * 0.47
  const torso = (h - head * 2) * 0.46
  const thick = h * 0.052 + 0.012
  const width = h * 0.105
  const root = new Group()
  const body = new Group()
  body.position.y = leg
  root.add(body)

  const b = new Batch()
  b.pill(width, torso * 0.55, top, [0, torso * 0.56, 0], undefined, [1.12, 1, 0.82 * belly])
  b.pill(width * 0.98, torso * 0.08, bottom, [0, torso * 0.12, 0], undefined, [1.1, 1, 0.85 * belly])
  if (stripe) b.tube(width * 1.14, width * 1.14, torso * 0.12, stripe, [0, torso * 0.62, 0], undefined, 14)
  b.tube(thick * 0.8, thick * 0.9, torso * 0.2, tone, [0, torso * 1.0, 0])
  const y = torso * 1.02 + head * 0.95
  b.ball(head, tone, [0, y, 0], [1, 1.04, 0.98], 16)
  for (const side of [-1, 1]) {
    b.ball(head * 0.12, 0x1d1512, [side * head * 0.36, y + head * 0.02, head * 0.9], [1, 1.35, 0.6], 8)
    b.ball(head * 0.17, tone, [side * head * 0.98, y - head * 0.05, 0], undefined, 8)
  }
  b.ball(head * 0.11, tone, [0, y - head * 0.16, head * 0.98], undefined, 8)
  b.ring(head * 0.26, head * 0.045, 0x7a2d26, [0, y - head * 0.3, head * 0.86], [0.25, 0, Math.PI], Math.PI)
  hair(b, hairStyle, hairColor, head, y)
  if (cap ?? helmet) {
    b.ball(head * 1.16, cap ?? helmet, [0, y + head * 0.24, -head * 0.06], [1, helmet ? 0.92 : 0.8, 1.04], 14)
    if (cap) b.tube(head * 0.8, head * 0.8, head * 0.1, cap, [0, y + head * 0.36, head * 0.72], [0.12, 0, 0], 14)
  }
  body.add(b.mesh())

  const upper = torso * 0.5
  const arms = [-1, 1].map((side) => {
    const shoulder = limb((s) => s.pill(thick * 0.92, upper * 0.75, sleeve ? top : tone, [0, -upper * 0.45, 0]))
    shoulder.position.set(side * width * 1.22, torso * 0.84, 0)
    const elbow = limb((s) => s.pill(thick * 0.78, upper * 0.7, tone, [0, -upper * 0.42, 0]).ball(thick * 1.05, tone, [0, -upper * 0.95, 0], undefined, 8))
    elbow.position.y = -upper * 0.9
    shoulder.add(elbow)
    body.add(shoulder)
    return { shoulder, elbow }
  })
  const legs = [-1, 1].map((side) => {
    const hip = limb((s) => s.pill(thick * 1.25, leg * 0.36, bottom, [0, -leg * 0.24, 0]))
    hip.position.set(side * width * 0.55, 0, 0)
    const knee = limb((s) => s
      .pill(thick * (trousers ? 1.08 : 0.9), leg * 0.34, trousers ? bottom : tone, [0, -leg * 0.22, 0])
      .pill(thick * 1.05, thick * 1.7, shoes, [0, -leg * 0.5 + thick * 0.9, thick * 0.95], [Math.PI / 2, 0, 0]))
    knee.position.y = -leg * 0.5
    hip.add(knee)
    body.add(hip)
    return { hip, knee }
  })
  return { root, body, arms, legs, leg, torso, head: y, phase: 0 }
}

/** Walk or run cycle. `reach` is the leg swing in radians, `lift` the knee bend. */
export function stride(p, phase, reach, lift, armBend = 0.4) {
  p.legs.forEach(({ hip, knee }, i) => {
    const a = phase + i * Math.PI
    hip.rotation.x = -Math.sin(a) * reach
    knee.rotation.x = Math.max(0, Math.cos(a + 0.35)) * lift + 0.08
  })
  p.arms.forEach(({ shoulder, elbow }, i) => {
    shoulder.rotation.x = Math.sin(phase + i * Math.PI) * reach * 0.9
    shoulder.rotation.z = (i ? 1 : -1) * 0.12
    elbow.rotation.x = -armBend
  })
  p.body.position.y = p.leg + Math.abs(Math.sin(phase)) * reach * 0.07 * p.leg
}

export function sit(p) {
  p.body.position.y = 0.14
  p.legs.forEach(({ hip, knee }, i) => {
    hip.rotation.set(-1.45, 0, (i ? 1 : -1) * 0.3)
    knee.rotation.x = 0.5
  })
}

/** The player: a school kid with a pumpkin for a head, after the town's old name, Contagem das Abóboras. */
export function runner() {
  const p = person({
    h: 1.42, head: 0.225, hairStyle: 'none', skin: 1, top: 0xf6f4ee, bottom: 0x1f4f8f, shoes: 0x2fa39a,
    trousers: false, stripe: 0x1f4f8f,
  })
  const y = p.head + 0.05
  const b = new Batch()
  const ribs = 10
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * Math.PI * 2
    b.ball(0.185, i % 2 ? 0xef7d1f : 0xf28d2e, [Math.sin(a) * 0.165, y, Math.cos(a) * 0.165], [1, 1.32, 1], 12)
  }
  for (const side of [-1, 1]) {
    b.ball(0.036, 0x2a1712, [side * 0.112, y + 0.045, 0.332], [1, 1.45, 0.5], 10).ball(0.012, 0xffffff, [side * 0.112 + 0.012, y + 0.07, 0.349], undefined, 6)
    b.ball(0.04, 0xe2571f, [side * 0.19, y - 0.045, 0.292], [1.1, 0.7, 0.5], 8)
  }
  b.ring(0.082, 0.014, 0x5a2413, [0, y - 0.045, 0.335], [0.12, 0, Math.PI], Math.PI)
  p.body.add(b.mesh())

  const stalk = new Group()
  const s = new Batch()
  s.tube(0.036, 0.06, 0.13, 0x5f7d33, [0, 0.05, 0], [0, 0, 0.15], 7).tube(0.03, 0.036, 0.1, 0x6f8f3c, [-0.035, 0.14, 0], [0, 0, 0.75], 7)
  s.ball(0.13, 0x4f9a43, [0.13, 0.06, -0.05], [1.15, 0.22, 0.8], 8).ring(0.045, 0.011, 0x6f8f3c, [0.02, 0.1, 0.09], [0.3, 0.4, 0], 4.8)
  stalk.add(s.mesh())
  stalk.position.set(0, y + 0.21, 0)
  p.body.add(stalk)
  const pack = new Batch()
  pack.box(0.3, 0.36, 0.15, 0xf6c645, [0, p.torso * 0.55, -0.2]).box(0.22, 0.14, 0.05, 0xd18f1f, [0, p.torso * 0.43, -0.29])
  p.body.add(pack.mesh())
  p.tail = stalk
  return p
}

export function dog() {
  const fur = 0xc98440
  const dark = 0x8e5524
  const root = new Group()
  const b = new Batch()
  b.pill(0.13, 0.36, fur, [0, 0.42, 0], [Math.PI / 2, 0, 0])
    .ball(0.12, 0xe6bd88, [0, 0.39, 0.16], [0.9, 0.95, 1])
    .ball(0.135, fur, [0, 0.62, 0.34], [0.95, 0.95, 1])
    .pill(0.06, 0.09, dark, [0, 0.585, 0.47], [Math.PI / 2, 0, 0])
    .ball(0.032, 0x1b1310, [0, 0.61, 0.555])
    .tube(0.08, 0.1, 0.2, fur, [0, 0.53, 0.26], [0.6, 0, 0])
  for (const side of [-1, 1]) {
    b.cone(0.055, 0.14, dark, [side * 0.09, 0.75, 0.3], [-0.2, 0, side * -0.5], 6)
    b.ball(0.02, 0x1b1310, [side * 0.055, 0.66, 0.455])
  }
  root.add(b.mesh())
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => {
    const leg = limb((s) => s.pill(0.038, 0.24, fur, [0, -0.16, 0]).ball(0.045, 0xe6bd88, [0, -0.31, 0.015], undefined, 8))
    leg.position.set(x * 0.085, 0.36, z * 0.19)
    root.add(leg)
    return leg
  })
  const tail = limb((s) => s.pill(0.03, 0.24, fur, [0, 0.14, -0.04], [-0.35, 0, 0]))
  tail.position.set(0, 0.48, -0.3)
  root.add(tail)
  return { root, legs, tail }
}

export function trot(d, phase, reach) {
  d.legs.forEach((leg, i) => { leg.rotation.x = Math.sin(phase + (i === 0 || i === 3 ? 0 : Math.PI)) * reach })
  d.tail.rotation.z = Math.sin(phase * 1.7) * 0.6
}
