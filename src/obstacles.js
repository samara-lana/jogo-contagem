import { BufferAttribute, Color, ConeGeometry, Group } from 'three'
import { Batch } from './batch.js'
import { dog, person, sit, stride, trot } from './people.js'
import { LANES, place } from './track.js'

const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt))
const STEEL = 0xaab3b8

function wheel(r, thick = 0.022) {
  const g = new Group()
  const b = new Batch()
  b.ring(r, thick, 0x26282b, undefined, [0, Math.PI / 2, 0])
  for (let i = 0; i < 4; i++) b.bar([0, Math.cos(i * 0.785) * r, Math.sin(i * 0.785) * r], [0, -Math.cos(i * 0.785) * r, -Math.sin(i * 0.785) * r], 0.008, 0xd7dbde, 4)
  g.add(b.mesh())
  return g
}

function parasol(panels = 12) {
  const cone = new ConeGeometry(1.15, 0.55, panels, 1, true).toNonIndexed()
  const colors = new Float32Array(cone.getAttribute('position').count * 3)
  const pair = [new Color(0xf6c62f), new Color(0xef8a24)]
  const each = colors.length / 3 / panels
  for (let i = 0; i < colors.length / 3; i++) pair[Math.floor(i / each) % 2].toArray(colors, i * 3)
  cone.setAttribute('color', new BufferAttribute(colors, 3))
  return cone
}

/*
 * Each kind returns { root, box: [half width, half length], update, says }.
 * `o.s` is metres along the track, `o.x` metres to the right of its centre,
 * `gap` how far ahead of the runner it still is, `v` the runner's speed.
 */
const kinds = {
  // Coming the other way, drifting; rings the bell and changes lane once.
  bike({ lane = 1, to = lane, color = 0x2f7fd0, look = 0 }) {
    const root = new Group()
    const lean = new Group()
    root.add(lean)
    const b = new Batch()
    b.bar([0, 0.24, 0.4], [0, 0.66, 0.27], 0.022, color).bar([0, 0.6, 0.27], [0, 0.3, -0.02], 0.024, color).bar([0, 0.3, -0.02], [0, 0.58, -0.17], 0.022, color)
      .bar([0, 0.58, 0.27], [0, 0.56, -0.15], 0.022, color).bar([0, 0.24, -0.36], [0, 0.3, -0.02], 0.02, color).bar([0, 0.24, -0.36], [0, 0.56, -0.16], 0.018, color)
      .box(0.42, 0.03, 0.03, 0x33373a, [0, 0.76, 0.25]).box(0.13, 0.05, 0.2, 0x26282b, [0, 0.62, -0.17])
      .bar([0, 0.3, -0.36], [-0.2, 0.13, -0.38], 0.012, STEEL).bar([0, 0.3, -0.36], [0.2, 0.13, -0.38], 0.012, STEEL)
    for (const side of [-1, 1]) b.ring(0.09, 0.02, 0x26282b, [side * 0.21, 0.11, -0.38], [0, Math.PI / 2, 0]).box(0.03, 0.03, 0.12, [0xe8502a, 0xf0b23a][look % 2], [side * 0.24, 0.76, 0.2])
    lean.add(b.mesh())
    const wheels = [0.4, -0.36].map((z) => {
      const w = wheel(0.24)
      w.position.set(0, 0.24, z)
      lean.add(w)
      return w
    })
    const kid = person({ h: 1.08, head: 0.19, skin: look + 2, hairStyle: 'curly', hairColor: 0x2a1a14, top: [0xf3cf3c, 0xe85a7a, 0x49b27a][look % 3], bottom: 0x3d4a63, trousers: false, helmet: [0x2f7fd0, 0xe8502a, 0x7a4fb0][look % 3] })
    kid.root.position.set(0, 0.62 - kid.leg, -0.16)
    kid.body.rotation.x = 0.16
    lean.add(kid.root)
    return {
      root, box: [0.3, 0.6], says: ['Foi maaal!', 'Sem freio!', 'Opa, opa, opa!'],
      update(o, dt, t, gap) {
        o.s -= 3.6 * dt
        if (gap < 26 && !o.rang) { o.rang = true; o.play('bell') }
        const goal = LANES[gap < 23 ? to : lane] + Math.sin(t * 2.4) * 0.12
        const before = o.x
        o.x = ease(o.x, goal, 2.6, dt)
        lean.rotation.z = ease(lean.rotation.z, ((o.x - before) / dt) * 0.16, 8, dt)
        wheels.forEach((w) => { w.rotation.x += dt * 15 })
        kid.legs.forEach(({ hip, knee }, i) => {
          const a = t * 8 + i * Math.PI
          hip.rotation.x = -1.05 - Math.sin(a) * 0.38
          knee.rotation.x = 1.15 + Math.cos(a) * 0.4
        })
        kid.arms.forEach(({ shoulder, elbow }) => { shoulder.rotation.x = -1.05; elbow.rotation.x = -0.25 })
        place(root, o.s, o.x, Math.PI)
      },
      start: (o) => { o.x = LANES[lane] },
    }
  },

  // Same direction, carving from edge to edge.
  skate({ phase = 0, look = 0 }) {
    const root = new Group()
    const b = new Batch()
    b.box(0.21, 0.03, 0.72, [0xe85a7a, 0x3aa0a0][look % 2], [0, 0.12, 0]).box(0.21, 0.03, 0.14, 0x22252a, [0, 0.15, 0.4], [-0.4, 0, 0]).box(0.21, 0.03, 0.14, 0x22252a, [0, 0.15, -0.4], [0.4, 0, 0])
    for (const x of [-0.08, 0.08]) for (const z of [-0.24, 0.24]) b.tube(0.045, 0.045, 0.05, 0xf4f1ea, [x, 0.05, z], [0, 0, Math.PI / 2], 8)
    root.add(b.mesh())
    const kid = person({ h: 1.36, head: 0.2, skin: look, hairStyle: 'none', top: [0xd9d5cc, 0x23456b][look % 2], bottom: [0xc23a35, 0x2c4e86][look % 2], trousers: false, helmet: [0x3aa0c0, 0xd8d24a][look % 2] })
    kid.root.position.y = 0.13
    kid.root.rotation.y = Math.PI / 2
    root.add(kid.root)
    return {
      root, box: [0.42, 0.45], says: ['Licencinha!', 'Quase!', 'Olha a manobra!'],
      update(o, dt, t) {
        o.s += 3 * dt
        const a = (t - o.born) * 1.55 + phase
        o.x = Math.sin(a) * 1.25
        root.rotation.z = 0
        place(root, o.s, o.x, -Math.cos(a) * 0.55)
        kid.body.position.y = kid.leg * 0.86
        kid.body.rotation.z = -Math.cos(a) * 0.12
        kid.legs.forEach(({ hip, knee }, i) => { hip.rotation.set(-0.5, 0, (i ? 1 : -1) * 0.42); knee.rotation.x = 0.75 })
        kid.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(0, 0, (i ? 1 : -1) * (1.15 + Math.sin(a * 2) * 0.2)); elbow.rotation.x = -0.3 })
      },
    }
  },

  // Trots in from the edge, stops in the middle to scratch, then moves on.
  dog({ from = -1, stop = 0 }) {
    const d = dog()
    d.root.scale.setScalar(1.15)
    return {
      root: d.root, box: [0.42, 0.3], says: ['Au!', 'Au, au!', 'Rrrf?'],
      start: (o) => { o.x = from * 3.4 },
      update(o, dt, t, gap, v) {
        const time = gap / Math.max(v, 4)
        if (!o.going && time < 3.1) { o.going = true; o.play('bark') }
        const goal = o.pause > 1.5 ? -from * 3.6 : LANES[stop + 1]
        const moving = o.going && Math.abs(goal - o.x) > 0.06
        if (moving) o.x += Math.sign(goal - o.x) * Math.min(2.7 * dt, Math.abs(goal - o.x))
        else if (o.going && o.pause <= 1.5) o.pause = (o.pause ?? 0) + dt
        place(d.root, o.s, o.x, (moving ? Math.sign(goal - o.x) : -from) * -Math.PI / 2)
        trot(d, t * 13, moving ? 0.6 : 0)
        if (o.going && !moving) { d.legs[2].rotation.x = -1 + Math.sin(t * 26) * 0.4; d.tail.rotation.z = Math.sin(t * 16) * 0.5 }
      },
    }
  },

  // A ball rolls across and a child goes after it, eyes on nothing else.
  ball({ from = 1, look = 0 }) {
    const root = new Group()
    const kid = person({ h: 1.12, head: 0.2, skin: look + 1, hairStyle: look % 2 ? 'short' : 'pigtails', top: [0x7a4fb0, 0x35a06a][look % 2], bottom: 0xe7b23a, trousers: false })
    const toy = new Group()
    const b = new Batch()
    b.ball(0.17, 0xf4f1ea).ball(0.172, 0xd9452f, [0, 0, 0], [1.01, 0.35, 1.01])
    toy.add(b.mesh())
    root.add(kid.root)
    return {
      root, extra: toy, box: [0.36, 0.34], says: ['Minha bola!', 'Pega, pega!', 'Desculpa, tia!'],
      start: (o) => { o.x = from * 4.2 },
      update(o, dt, t, gap, v) {
        if (!o.going && gap / Math.max(v, 4) < 2.5) o.going = true
        if (o.going && Math.abs(o.x) < 5) o.x -= from * 2.35 * dt
        place(root, o.s, o.x, from * Math.PI / 2)
        place(toy, o.s + 0.15, o.x - from * (0.95 + Math.sin(t * 5) * 0.12))
        toy.position.y = 0.17 + Math.abs(Math.sin(t * 7)) * 0.1
        toy.rotation.x = t * 9
        stride(kid, t * 13, o.going ? 0.85 : 0, o.going ? 1.1 : 0, 0.9)
        kid.arms.forEach(({ shoulder }) => { if (o.going) shoulder.rotation.x -= 0.9 })
      },
    }
  },

  // Small child darting between lanes with no plan at all.
  toddler({ path = [0, 1, 2, 1], look = 0 }) {
    const kid = person({ h: 0.92, head: 0.19, skin: look + 2, hairStyle: look % 2 ? 'curly' : 'pigtails', hairColor: look % 2 ? 0x2a1a14 : 0x6b3d1e, top: [0xf08a62, 0x4fa9d8][look % 2], bottom: [0x4b6fb0, 0xe85a7a][look % 2], trousers: false })
    return {
      root: kid.root, box: [0.3, 0.3], says: ['Hihihi!', 'Não me pega!', 'De novo!'],
      start: (o) => { o.x = LANES[path[0]] },
      update(o, dt, t) {
        const goal = LANES[path[Math.floor((t - o.born) / 1.15) % path.length]]
        const moving = Math.abs(goal - o.x) > 0.05
        if (moving) o.x += Math.sign(goal - o.x) * Math.min(2 * dt, Math.abs(goal - o.x))
        o.turn = ease(o.turn ?? Math.PI, moving ? Math.sign(goal - o.x) * -Math.PI / 2 : Math.PI, 9, dt)
        place(kid.root, o.s, o.x, o.turn)
        stride(kid, t * 14, moving ? 0.7 : 0.25, 0.7, 0.7)
        kid.arms.forEach(({ shoulder }, i) => { shoulder.rotation.z = (i ? 1 : -1) * 1.1 })
      },
    }
  },

  // First steps: slow, wobbly, sits down, gets up. A parent waits with open arms.
  baby({ from = -1, look = 0 }) {
    const kid = person({ h: 0.74, head: 0.185, skin: look + 1, hairStyle: 'none', top: 0xf6d768, bottom: 0xf6f4ee, shoes: 0xf6d768, trousers: false, belly: 1.2 })
    const parent = person({ h: 1.68, skin: look + 1, hairStyle: 'long', hairColor: 0x3a2016, top: 0x35847a, bottom: 0x3d4a63 })
    return {
      root: kid.root, extra: parent.root, box: [0.34, 0.32], gentle: true, says: ['Opa! Bebê na pista!', 'Devagar, neném!'],
      start: (o) => { o.x = from * 0.75 },
      update(o, dt, t) {
        const cycle = (t - o.born) % 4.2
        const down = cycle > 3
        if (!down && Math.abs(o.x) < 1.5) o.x -= from * 0.28 * dt
        place(kid.root, o.s, o.x, from * Math.PI / 2)
        if (down) sit(kid)
        else stride(kid, t * 8, 0.42, 0.5, 0.2)
        kid.body.rotation.z = down ? 0 : Math.sin(t * 8) * 0.14
        kid.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(-0.5, 0, (i ? 1 : -1) * (down ? 0.8 : 1.9)); elbow.rotation.x = -0.4 })
        place(parent.root, o.s, -from * 2.75, -from * Math.PI / 2)
        parent.body.position.y = parent.leg * 0.52
        parent.body.rotation.x = 0.28
        parent.legs.forEach(({ hip, knee }, i) => { hip.rotation.x = i ? -1.7 : -0.5; knee.rotation.x = i ? 1.6 : 1.9 })
        parent.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(-1.25, 0, (i ? 1 : -1) * (0.5 + Math.sin(t * 5) * 0.12)); elbow.rotation.x = -0.15 })
      },
    }
  },

  // Rolls slowly along one side and takes up a lane and a half.
  popcorn({ side = 1, look = 0 }) {
    const root = new Group()
    const b = new Batch()
    b.box(0.82, 0.62, 1.4, 0xc4cacd, [0, 0.74, 0]).box(0.86, 0.05, 1.46, 0xe7eaeb, [0, 1.06, 0]).box(0.7, 0.02, 1.2, 0xf7e9b0, [0, 1.12, 0])
    for (const [x, z] of [[-0.38, -0.66], [0.38, -0.66], [-0.38, 0.66], [0.38, 0.66]]) b.box(0.04, 0.62, 0.04, 0xe7eaeb, [x, 1.38, z])
    b.box(0.86, 0.06, 1.44, 0xd9452f, [0, 1.71, 0])
    for (let i = 0; i < 46; i++) b.ball(0.075, i % 5 ? 0xfff6d6 : 0xf6cf62, [Math.sin(i * 2.4) * 0.3, 1.14 + (i % 4) * 0.05 + (1 - Math.abs(Math.cos(i * 1.7))) * 0.14, Math.cos(i * 1.7) * 0.54], undefined, 6)
    for (const x of [-0.46, 0.46]) b.ring(0.31, 0.035, 0x2a2c2f, [x, 0.33, 0.25], [0, Math.PI / 2, 0]).tube(0.06, 0.06, 0.08, STEEL, [x, 0.33, 0.25], [0, 0, Math.PI / 2])
    b.bar([0, 0.1, -0.6], [0, 0.5, -0.6], 0.03, STEEL).bar([-0.32, 0.98, -0.7], [-0.32, 1.02, -1.05], 0.022, STEEL).bar([0.32, 0.98, -0.7], [0.32, 1.02, -1.05], 0.022, STEEL).box(0.7, 0.04, 0.04, 0x3a3d40, [0, 1.02, -1.05])
    b.tube(0.025, 0.025, 1.1, STEEL, [0, 2.2, 0.1])
    // yellow and orange parasol, like the one in the square
    b.add(parasol(), 0, [0, 2.78, 0.1])
    root.add(b.mesh())
    const seller = person({ h: 1.66, skin: look + 1, hairStyle: 'short', hairColor: 0x55504c, top: 0xf6f4ee, bottom: 0x3b3f4a, cap: 0xf6f4ee, belly: 1.25 })
    seller.root.position.z = -1.35
    root.add(seller.root)
    return {
      root, box: [0.62, 1.15], says: ['Olha a pipoca!', 'Pipoca doce e salgada!', 'Ê, minha pipoca!'], pops: true,
      start: (o) => { o.x = side * 0.95 },
      update(o, dt, t) {
        o.s += 0.55 * dt
        place(root, o.s, o.x)
        stride(seller, t * 5, 0.32, 0.4, 0.3)
        seller.arms.forEach(({ shoulder, elbow }) => { shoulder.rotation.set(-0.95, 0, 0); elbow.rotation.x = -0.35 })
      },
    }
  },

  // Two friends side by side, deep in conversation.
  walkers({ side = 1, look = 0 }) {
    const root = new Group()
    const pair = [
      person({ h: 1.62, skin: look, hairStyle: 'bun', hairColor: 0x4a3024, top: [0xe85a7a, 0x3aa0a0][look % 2], bottom: 0x2b2f3a, belly: 1.12 }),
      person({ h: 1.72, skin: look + 2, hairStyle: 'short', hairColor: 0x8d8883, top: [0x4a78b5, 0xf0b23a][look % 2], bottom: 0x6a6f78, trousers: false, cap: [0xf6f4ee, 0x35847a][look % 2], belly: 1.2 }),
    ]
    pair.forEach((p, i) => { p.root.position.x = (i ? 1 : -1) * 0.52; root.add(p.root) })
    return {
      root, box: [0.86, 0.3], says: ['Menina, nem te conto…', 'Uai, desculpa!', 'A gente nem viu!'],
      start: (o) => { o.x = side * 0.62 },
      update(o, dt, t) {
        o.s += 1.25 * dt
        place(root, o.s, o.x)
        pair.forEach((p, i) => { stride(p, t * 6 + i, 0.42, 0.5, 0.7); p.body.rotation.y = (i ? 1 : -1) * 0.22 })
      },
    }
  },
}

// Metres per second along the track, used to meet the runner at the scripted spot.
const DRIFT = { bike: -3.6, skate: 3, popcorn: 0.55, walkers: 1.25 }

export function spawn(entry, now, eta, play) {
  const made = kinds[entry.kind](entry)
  const o = { ...made, kind: entry.kind, s: entry.at - (DRIFT[entry.kind] ?? 0) * eta, x: 0, born: now, pause: 0, play }
  made.start?.(o)
  return o
}

const K = (at, kind, rest = {}) => ({ at, kind, ...rest })
/** Everything met over two laps, as metres from the start. `at` is where the runner meets it. */
export const SCRIPT = [
  K(40, 'walkers', { side: 1 }),
  K(66, 'dog', { from: -1, stop: 0 }),
  K(92, 'popcorn', { side: 1 }),
  K(117, 'baby', { from: 1 }),
  K(140, 'toddler', { path: [0, 1, 2, 1] }),
  K(166, 'ball', { from: -1 }),
  K(192, 'bike', { lane: 0, to: 1 }),
  K(218, 'walkers', { side: -1, look: 1 }),
  K(243, 'bike', { lane: 2, to: 2, look: 1, color: 0xe85a7a }),
  K(268, 'dog', { from: 1, stop: 1 }),
  K(294, 'skate'),
  K(322, 'skate', { phase: 2, look: 1 }),
  K(348, 'popcorn', { side: -1, look: 1 }),

  K(384, 'bike', { lane: 1, to: 0, look: 2, color: 0x49b27a }),
  K(402, 'walkers', { side: 1, look: 1 }),
  K(421, 'dog', { from: 1, stop: -1 }),
  K(439, 'bike', { lane: 2, to: 1 }),
  K(457, 'popcorn', { side: -1 }),
  K(475, 'toddler', { path: [2, 1, 0, 1], look: 1 }),
  K(490, 'ball', { from: 1, look: 1 }),
  K(506, 'baby', { from: -1, look: 1 }),
  K(522, 'toddler', { path: [1, 0, 1, 2] }),
  K(539, 'ball', { from: -1 }),
  K(556, 'bike', { lane: 0, to: 2, look: 1, color: 0xf0b23a }),
  K(573, 'walkers', { side: -1 }),
  K(589, 'dog', { from: -1, stop: 1 }),
  K(606, 'popcorn', { side: 1, look: 1 }),
  K(622, 'bike', { lane: 1, to: 1, look: 2 }),
  K(640, 'dog', { from: 1, stop: 0 }),
  K(658, 'skate', { phase: 1 }),
  K(676, 'skate', { phase: 3, look: 1 }),
  K(695, 'walkers', { side: 1, look: 1 }),
  K(712, 'bike', { lane: 0, to: 0 }),
]
