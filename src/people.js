import { BufferAttribute, Color, Group, Mesh, SphereGeometry, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Batch, painted } from './batch.js'

const SKIN = [0x8a5638, 0xc68a5e, 0xe3ad82, 0x6b4129, 0xf0c39c]
const pick = (list, i) => list[i % list.length]

/** Hair starts at the forehead and leaves the face clear, whatever goes on top of it. */
function hair(b, style, color, r, y, covered) {
  if (style === 'none') return
  const shell = style === 'curly' ? 1.1 : 1.07
  b.dome(r * shell, color, [0, y + r * 0.02, -r * 0.03], 1.72, 0.62, [1.02, 1.03, 1])
  for (const side of [-1, 1]) b.ball(r * 0.2, color, [side * r * 0.95, y + r * 0.2, r * 0.12], [0.45, 1.25, 0.8], 8)
  if (style === 'short' && !covered) {
    for (const [x, turn] of [[-0.42, 0.35], [-0.05, 0.1], [0.34, -0.3]]) b.add(new SphereGeometry(r * 0.34, 12, 8), color, [x * r, y + r * 0.86, r * 0.52], [0.5, 0, turn], [1.15, 0.42, 0.9])
  }
  if (style === 'curly') {
    for (let i = 0; i < 22; i++) {
      const up = 0.25 + (i / 22) * 0.75
      const a = i * 2.4
      const flat = Math.sqrt(1 - up * up)
      const z = Math.cos(a) * flat - 0.28
      if ((covered && up > 0.45) || (z > 0.42 && up < 0.72)) continue
      b.ball(r * 0.3, color, [Math.sin(a) * flat * r * 0.98, y + up * r * 0.98, z * r], undefined, 8)
    }
  }
  if (style === 'bun') b.ball(r * 0.46, color, [0, y + r * 0.92, -r * 0.72]).ring(r * 0.3, r * 0.07, 0xe8502a, [0, y + r * 0.76, -r * 0.56], [0.9, 0, 0])
  if (style === 'long') {
    b.pill(r * 0.72, r * 1.05, color, [0, y - r * 0.55, -r * 0.5], undefined, [1.22, 1, 0.5])
    for (const side of [-1, 1]) b.pill(r * 0.2, r * 0.95, color, [side * r * 0.98, y - r * 0.4, -r * 0.08], [0.06, 0, side * 0.05])
  }
  if (style === 'pigtails') {
    for (const side of [-1, 1]) {
      b.ball(r * 0.13, 0xf6c645, [side * r * 1.02, y + r * 0.4, -r * 0.3], undefined, 8)
      b.ball(r * 0.36, color, [side * r * 1.28, y + r * 0.12, -r * 0.34], [0.8, 1.4, 0.85], 10)
    }
  }
}

function face(b, r, y, tone, hairColor, grown, glasses) {
  const skin = new Color(tone)
  const lip = skin.clone().multiplyScalar(0.55).lerp(new Color(0xa03530), 0.45)
  const blush = skin.clone().lerp(new Color(0xe8604a), 0.32)
  const eye = grown ? 0.13 : 0.165
  for (const side of [-1, 1]) {
    const x = side * r * 0.37
    b.ball(r * eye, 0xfdfbf6, [x, y + r * 0.02, r * 0.86], [1, 1.22, 0.5], 12)
    b.ball(r * eye * 0.72, 0x3a2115, [x - side * r * 0.012, y + r * 0.015, r * 0.925], [1, 1.22, 0.42], 12)
    b.ball(r * eye * 0.24, 0xffffff, [x + r * 0.035, y + r * 0.085, r * 0.975], undefined, 6)
    b.pill(r * 0.032, r * 0.17, hairColor, [x, y + r * 0.31, r * 0.905], [0, 0, Math.PI / 2 - side * 0.14])
    b.ball(r * 0.15, blush, [side * r * 0.58, y - r * 0.24, r * 0.735], [1, 0.7, 0.35], 10)
    b.ball(r * 0.19, tone, [side * r * 0.98, y - r * 0.03, -r * 0.02], [0.55, 1.1, 0.8], 10)
  }
  if (glasses) {
    for (const side of [-1, 1]) b.ring(r * 0.235, r * 0.026, 0x3a3230, [side * r * 0.37, y + r * 0.01, r * 0.96], [0, side * 0.2, 0]).bar([side * r * 0.58, y + r * 0.05, r * 0.9], [side * r * 1.02, y + r * 0.08, r * 0.05], r * 0.024, 0x3a3230, 5)
    b.bar([-r * 0.15, y + r * 0.04, r * 1.02], [r * 0.15, y + r * 0.04, r * 1.02], r * 0.024, 0x3a3230, 5)
  }
  b.ball(r * 0.115, skin.clone().multiplyScalar(0.94), [0, y - r * 0.13, r * 0.97], [1.05, 0.85, 0.8], 10)
  b.ring(r * 0.2, r * 0.034, lip, [0, y - r * 0.3, r * 0.885], [0.3, 0, Math.PI + 0.35], Math.PI - 0.7)
}

function headgear(b, r, y, cap, helmet) {
  if (helmet) {
    const shade = new Color(helmet).multiplyScalar(0.62)
    b.dome(r * 1.2, helmet, [0, y + r * 0.16, -r * 0.06], 1.5, 0.3, [1, 0.94, 1.08])
    for (const x of [-0.42, 0, 0.42]) b.add(new SphereGeometry(r * 0.2, 10, 6), shade, [x * r, y + r * (1.2 - Math.abs(x) * 0.28), -r * 0.12], [0.1, 0, -x * 0.9], [0.45, 0.28, 2.3])
    b.add(new TorusGeometry(r * 1.17, r * 0.05, 6, 24), shade, [0, y + r * 0.17, -r * 0.08], [Math.PI / 2 - 0.3, 0, 0], [1, 1.07, 1])
    for (const side of [-1, 1]) b.bar([side * r * 1.02, y + r * 0.1, r * 0.1], [side * r * 0.35, y - r * 0.93, r * 0.36], r * 0.03, 0x2a2c30, 5)
  } else if (cap) {
    b.dome(r * 1.13, cap, [0, y + r * 0.2, -r * 0.05], 1.52, 0.22, [1, 0.92, 1.04])
    b.add(new SphereGeometry(r * 0.72, 16, 8), cap, [0, y + r * 0.44, r * 0.98], [0.2, 0, 0], [1, 0.1, 0.8])
    b.ball(r * 0.09, new Color(cap).multiplyScalar(0.7), [0, y + r * 1.24, -r * 0.08], undefined, 8)
  }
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
  sleeve = true, trousers = true, cap = null, helmet = null, stripe = null, belly = 1, bare = false, glasses = false,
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
  const deep = 0.8 * belly
  // hips, then a shirt that hangs a little over them, then the neck
  b.spun([[0, -0.02], [width * 0.98, 0], [width * 1.08, torso * 0.12], [width * 1.02, torso * 0.26]], bottom, [0, 0, 0], undefined, [1.08, 1, deep * 1.04])
  b.spun([[width * 1.06, torso * 0.14], [width * 1.1, torso * 0.17], [width * 1.05 * Math.max(1, belly * 0.95), torso * 0.4], [width * 1.12, torso * 0.68], [width * 1.02, torso * 0.86], [width * 0.6, torso * 0.96], [width * 0.36, torso * 0.985]], top, [0, 0, 0], undefined, [1.12, 1, deep])
  b.add(new TorusGeometry(width * 0.42, width * 0.07, 6, 16), new Color(top).multiplyScalar(0.8), [0, torso * 0.965, 0], [Math.PI / 2, 0, 0], [1.05, 0.9, 1])
  if (stripe) b.spun([[width * 1.115, torso * 0.54], [width * 1.135, torso * 0.57], [width * 1.135, torso * 0.64], [width * 1.12, torso * 0.67]], stripe, [0, 0, 0], undefined, [1.12, 1, deep])
  b.tube(thick * 0.82, thick * 0.95, torso * 0.22, new Color(tone).multiplyScalar(0.92), [0, torso * 1.0, 0], undefined, 12)
  const y = torso * 1.02 + head * 0.95
  if (bare) b.ball(head, tone, [0, y, 0], [0.5, 0.5, 0.5], 8)
  else {
    b.ball(head, tone, [0, y, 0], [1, 1.05, 0.97], 22).ball(head * 0.62, tone, [0, y - head * 0.42, head * 0.2], [1.12, 0.95, 1], 14)
    face(b, head, y, tone, hairColor === 0x2a1a14 ? 0x2a1a14 : hairColor, h > 1.45, glasses)
    hair(b, hairStyle, hairColor, head, y, cap ?? helmet)
    headgear(b, head, y, cap, helmet)
  }
  body.add(b.mesh())

  const upper = torso * 0.5
  const arms = [-1, 1].map((side) => {
    const shoulder = limb((s) => s.pill(thick * 0.86, upper * 0.72, tone, [0, -upper * 0.46, 0]).spun([[thick * 1.22, -upper * 0.62], [thick * 1.24, -upper * 0.58], [thick * 1.12, -upper * 0.1], [thick * 1.05, 0]], sleeve ? top : tone).ball(thick * 1.13, sleeve ? top : tone, [0, 0, 0], [0.95, 0.9, 1], 14))
    shoulder.position.set(side * width * 1.22, torso * 0.84, 0)
    const elbow = limb((s) => s
      .pill(thick * 0.76, upper * 0.68, tone, [0, -upper * 0.42, 0]).ball(thick * 0.98, tone, [0, -upper * 0.98, thick * 0.1], [0.8, 1.15, 1], 10)
      .pill(thick * 0.3, thick * 0.5, tone, [0, -upper * 0.92, thick * 0.85], [0.5, 0, 0]))
    elbow.position.y = -upper * 0.9
    shoulder.add(elbow)
    body.add(shoulder)
    return { shoulder, elbow }
  })
  const legs = [-1, 1].map((side) => {
    const hip = limb((s) => s.spun(trousers
      ? [[thick * 1.12, -leg * 0.52], [thick * 1.2, -leg * 0.4], [thick * 1.36, -leg * 0.08], [thick * 1.1, leg * 0.05], [0, leg * 0.08]]
      : [[thick * 1.42, -leg * 0.46], [thick * 1.45, -leg * 0.43], [thick * 1.36, -leg * 0.08], [thick * 1.1, leg * 0.05], [0, leg * 0.08]], bottom).pill(thick * 0.95, leg * 0.3, trousers ? bottom : tone, [0, -leg * 0.3, 0]))
    hip.position.set(side * width * 0.55, 0, 0)
    const sole = new Color(shoes).multiplyScalar(0.72)
    const knee = limb((s) => {
      s.pill(thick * (trousers ? 1.06 : 0.86), leg * 0.34, trousers ? bottom : tone, [0, -leg * 0.21, 0])
      if (!trousers) s.tube(thick * 0.92, thick * 0.88, leg * 0.1, 0xf7f5ef, [0, -leg * 0.38, 0], undefined, 12)
      s.pill(thick * 1.02, thick * 1.5, shoes, [0, -leg * 0.5 + thick * 1.05, thick * 0.85], [Math.PI / 2, 0, 0], [1, 1, 0.92])
        .pill(thick * 1.1, thick * 1.55, sole, [0, -leg * 0.5 + thick * 0.42, thick * 0.88], [Math.PI / 2, 0, 0], [1, 1, 0.36])
    })
    knee.position.y = -leg * 0.5
    hip.add(knee)
    body.add(hip)
    return { hip, knee }
  })
  return { root, body, arms, legs, leg, torso, head: y, phase: 0 }
}

/** Everyone in `people` merged into one still mesh, so a long queue costs one draw. */
export function still(people) {
  const parts = people.flatMap(({ root }) => {
    root.updateMatrixWorld(true)
    const list = []
    root.traverse((o) => { if (o.isMesh) list.push(o.geometry.clone().applyMatrix4(o.matrixWorld)) })
    return list
  })
  return new Mesh(mergeGeometries(parts), painted)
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

/** One segment of the pumpkin: bright on the ridge, burnt in the groove, paler round the stalk, with a few freckles. */
function rib(a, seed) {
  const g = new SphereGeometry(0.185, 26, 20)
  const n = g.getAttribute('normal')
  const colors = new Float32Array(n.count * 3)
  const [groove, ridge, crownTone] = [new Color(0xb84a0c), new Color(seed % 2 ? 0xf58220 : 0xf7912f), new Color(0xe9a23a)]
  const c = new Color()
  for (let i = 0; i < n.count; i++) {
    const [x, y, z] = [n.getX(i), n.getY(i), n.getZ(i)]
    const flat = Math.hypot(x, z) || 1
    const out = (x * Math.sin(a) + z * Math.cos(a)) / flat
    c.lerpColors(groove, ridge, Math.min(1, Math.max(0, (out - 0.72) / 0.22)) ** 0.8).lerp(crownTone, Math.max(0, y - 0.72) * 1.6).multiplyScalar(0.84 + 0.16 * Math.min(1, y + 1.1))
    if (Math.sin(x * 31 + seed * 5) * Math.sin(y * 27 + seed) > 0.93) c.multiplyScalar(1.12)
    c.toArray(colors, i * 3)
  }
  g.setAttribute('color', new BufferAttribute(colors, 3))
  return g
}

/** The player: a school kid with a pumpkin for a head, after the town's old name, Contagem das Abóboras. */
export function runner() {
  const p = person({
    h: 1.42, head: 0.225, hairStyle: 'none', skin: 1, top: 0xf6f4ee, bottom: 0x1f4f8f, shoes: 0x2fa39a,
    trousers: false, stripe: 0x1f4f8f, bare: true,
  })
  const y = p.head + 0.05
  const b = new Batch()
  const ribs = 10
  for (let i = 0; i < ribs; i++) {
    const a = (i / ribs) * Math.PI * 2
    b.add(rib(a, i), 0, [Math.sin(a) * 0.165, y, Math.cos(a) * 0.165], undefined, [1, 1.32, 1])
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
  pack.add(new RoundedBoxGeometry(0.31, 0.38, 0.17, 4, 0.055), 0xf6c645, [0, p.torso * 0.56, -0.2]).add(new RoundedBoxGeometry(0.23, 0.16, 0.07, 3, 0.03), 0xe5a92c, [0, p.torso * 0.42, -0.29])
    .box(0.17, 0.014, 0.012, 0x8a5a12, [0, p.torso * 0.52, -0.325]).ring(0.045, 0.012, 0xd18f1f, [0, p.torso * 0.56 + 0.2, -0.2], undefined, Math.PI)
  // side pockets, a water bottle, a keyring and the reflective strip of a school bag
  pack.add(new RoundedBoxGeometry(0.07, 0.17, 0.11, 2, 0.025), 0xe5a92c, [-0.175, p.torso * 0.4, -0.2]).add(new RoundedBoxGeometry(0.07, 0.17, 0.11, 2, 0.025), 0xe5a92c, [0.175, p.torso * 0.4, -0.2])
    .tube(0.034, 0.034, 0.2, 0x3f9fd0, [0.18, p.torso * 0.56, -0.2]).tube(0.022, 0.026, 0.04, 0xf4f1ea, [0.18, p.torso * 0.56 + 0.12, -0.2])
    .box(0.23, 0.022, 0.012, 0xf4f1ea, [0, p.torso * 0.76, -0.286]).ball(0.03, 0xe8502a, [-0.09, p.torso * 0.4, -0.335], undefined, 8).bar([-0.09, p.torso * 0.52, -0.33], [-0.09, p.torso * 0.42, -0.335], 0.005, 0x6d7378, 4)
  for (const side of [-1, 1]) pack.pill(0.02, 0.22, 0xd18f1f, [side * 0.1, p.torso * 0.68, 0.115], [0.18, 0, 0])
  p.body.add(pack.mesh())
  p.tail = stalk
  return p
}

export function dog(look = 0) {
  const [fur, dark] = pick([[0xc98440, 0x8e5524], [0xf0e8da, 0x4a3a30]], look)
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
