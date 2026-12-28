import { BufferAttribute, Color, ConeGeometry, Group } from 'three'
import { Batch } from './batch.js'
import { tr } from './language.js'
import { dog, person, sit, stride, trot } from './people.js'
import { LANES, LENGTH, place } from './track.js'

const pick = (list, i) => list[i % list.length]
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

export function cyclist(color, look) {
  const root = new Group()
  const lean = new Group()
  root.add(lean)
  const b = new Batch()
  b.bar([0, 0.24, 0.4], [0, 0.66, 0.27], 0.022, color).bar([0, 0.6, 0.27], [0, 0.3, -0.02], 0.024, color).bar([0, 0.3, -0.02], [0, 0.58, -0.17], 0.022, color)
    .bar([0, 0.58, 0.27], [0, 0.56, -0.15], 0.022, color).bar([0, 0.24, -0.36], [0, 0.3, -0.02], 0.02, color).bar([0, 0.24, -0.36], [0, 0.56, -0.16], 0.018, color)
    .box(0.42, 0.03, 0.03, 0x33373a, [0, 0.76, 0.25]).box(0.13, 0.05, 0.2, 0x26282b, [0, 0.62, -0.17])
    .bar([0, 0.3, -0.36], [-0.2, 0.13, -0.38], 0.012, STEEL).bar([0, 0.3, -0.36], [0.2, 0.13, -0.38], 0.012, STEEL)
  for (const side of [-1, 1]) b.ring(0.09, 0.02, 0x26282b, [side * 0.21, 0.11, -0.38], [0, Math.PI / 2, 0]).box(0.03, 0.03, 0.12, pick([0xe8502a, 0xf0b23a], look), [side * 0.24, 0.76, 0.2])
  lean.add(b.mesh())
  const wheels = [0.4, -0.36].map((z) => {
    const w = wheel(0.24)
    w.position.set(0, 0.24, z)
    lean.add(w)
    return w
  })
  const kid = person({ h: 1.08, head: 0.19, skin: look + 2, hairStyle: pick(['curly', 'long', 'short', 'pigtails'], look), hairColor: pick([0x2a1a14, 0x6b3d1e, 0x2a1a14, 0x9a5a2a, 0x2a1a14], look), top: pick([0xf3cf3c, 0xe85a7a, 0x49b27a, 0xf6f4ee, 0x6d4fa0], look), bottom: pick([0x3d4a63, 0x2f6fae, 0x24272e], look), trousers: false, helmet: pick([0x2f7fd0, 0xe8502a, 0x7a4fb0, 0xf6c645], look) })
  kid.root.position.set(0, 0.62 - kid.leg, -0.16)
  kid.body.rotation.x = 0.16
  lean.add(kid.root)
  /** Leans into sideways movement and turns the pedals. */
  const ride = (o, dt, t, sideways, pace = 1) => {
    lean.rotation.z = ease(lean.rotation.z, sideways * 0.16, 8, dt)
    wheels.forEach((w) => { w.rotation.x += dt * 15 * pace })
    kid.legs.forEach(({ hip, knee }, i) => {
      const a = t * 8 * pace + i * Math.PI
      hip.rotation.x = -1.05 - Math.sin(a) * 0.38
      knee.rotation.x = 1.15 + Math.cos(a) * 0.4
    })
    kid.arms.forEach(({ shoulder, elbow }) => { shoulder.rotation.x = -1.05; elbow.rotation.x = -0.25 })
  }
  return { root, ride }
}

export function skater(look) {
  const root = new Group()
  const b = new Batch()
  b.box(0.21, 0.03, 0.72, pick([0xe85a7a, 0x3aa0a0, 0xf6c645, 0x7a4fb0, 0xe8502a], look), [0, 0.12, 0]).box(0.21, 0.03, 0.14, 0x22252a, [0, 0.15, 0.4], [-0.4, 0, 0]).box(0.21, 0.03, 0.14, 0x22252a, [0, 0.15, -0.4], [0.4, 0, 0])
  for (const x of [-0.08, 0.08]) for (const z of [-0.24, 0.24]) b.tube(0.045, 0.045, 0.05, 0xf4f1ea, [x, 0.05, z], [0, 0, Math.PI / 2], 8)
  root.add(b.mesh())
  const kid = person({ h: 1.36, head: 0.2, skin: look, hairStyle: pick(['none', 'short', 'long'], look), top: pick([0xd9d5cc, 0x23456b, 0xe8842a, 0x24272e, 0x4c8f3f], look), bottom: pick([0xc23a35, 0x2c4e86, 0x3d4a63, 0x8a8578], look), trousers: false, helmet: pick([0x3aa0c0, 0xd8d24a, 0x24272e, 0xe85a7a, 0xf6f4ee], look) })
  kid.root.position.y = 0.13
  kid.root.rotation.y = Math.PI / 2
  root.add(kid.root)
  const ride = (a) => {
    kid.body.position.y = kid.leg * 0.86
    kid.body.rotation.z = -Math.cos(a) * 0.12
    kid.legs.forEach(({ hip, knee }, i) => { hip.rotation.set(-0.5, 0, (i ? 1 : -1) * 0.42); knee.rotation.x = 0.75 })
    kid.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(0, 0, (i ? 1 : -1) * (1.15 + Math.sin(a * 2) * 0.2)); elbow.rotation.x = -0.3 })
  }
  return { root, ride }
}

/** Which side is free when somebody who strolls the whole square is right beside, or 0. */
function freeSide(o) {
  const near = o.strollers?.find((other) => Math.abs(other.s - o.s) < 6)
  return near ? -Math.sign(near.x) || 1 : 0
}

/*
 * Each kind returns { root, box: [half width, half length], update, says }.
 * `o.s` is metres along the track, `o.x` metres to the right of its centre,
 * `gap` how far ahead of the runner it still is, `v` the runner's speed.
 */
const kinds = {
  // Coming the other way; rings the bell and changes lane once, well ahead.
  bike({ lane = 1, to = lane, color = 0x2f7fd0, look = 0 }) {
    const { root, ride } = cyclist(color, look)
    return {
      root, box: [0.3, 0.6], says: tr(['Foi maaal!', 'Sem freio!', 'Opa, opa, opa!'], ['My baaad!', 'No brakes!', 'Whoa, whoa, whoa!']),
      update(o, dt, t, gap, v) {
        o.s -= 3.6 * dt
        const time = gap / (v + 3.6)
        if (time < 2.4 && !o.rang) { o.rang = true; o.play('bell') }
        const before = o.x
        const free = freeSide(o)
        if (free) o.fixed = LANES[free + 1]
        o.x = ease(o.x, o.fixed ?? LANES[time < 1.9 ? to : lane], 3.4, dt)
        ride(o, dt, t, (o.x - before) / dt)
        place(root, o.s, o.x, Math.PI)
      },
      start: (o) => { o.x = LANES[lane] },
    }
  },

  // Overtakes from behind on a free lane, then cuts in and dawdles.
  passer({ color = 0xe8502a, look = 0 }) {
    const { root, ride } = cyclist(color, look)
    root.visible = false
    return {
      root, box: [0.3, 0.6], says: tr(['Tô passando!', 'Sai da frente!', 'Perdeu, abóbora!'], ['Coming through!', 'Out of the way!', 'Too slow, pumpkin!']),
      update(o, dt, t, gap, v, x) {
        const me = o.s - gap
        if (!o.out) {
          if (o.at - me > v * 2.6 + 10) return
          o.out = true
          root.visible = true
          o.s = me - 6.5
          o.lane = x > 0.3 ? 0 : x < -0.3 ? 2 : o.at % 2 ? 0 : 2
          o.x = LANES[o.lane]
          o.play('bell')
        }
        const ahead = o.s - me
        if (ahead > 9) o.cut = true
        o.pace = ease(o.pace ?? v + 9, o.cut ? v * 0.42 : v + 9, 2.4, dt)
        o.s += o.pace * dt
        const before = o.x
        o.x = ease(o.x, o.cut ? 0 : LANES[o.lane], 3.6, dt)
        ride(o, dt, t, (before - o.x) / dt, o.cut ? 0.7 : 1.7)
        place(root, o.s, o.x)
      },
    }
  },

  // Cuts straight across, from one lawn to the other.
  crosser({ from = 1, color = 0xf0b23a, look = 0 }) {
    const { root, ride } = cyclist(color, look)
    return {
      root, box: [0.62, 0.32], says: tr(['Atalho!', 'Nem vi a pista!', 'Uai, tinha gente?'], ['Shortcut!', 'This is a track?', 'Oh, was someone there?']),
      start: (o) => { o.x = from * 7 },
      update(o, dt, t, gap, v) {
        if (!o.going && gap / Math.max(v, 4) < 2.15) { o.going = true; o.play('bell') }
        if (o.going && Math.abs(o.x) < 9) o.x -= from * 3.4 * dt
        ride(o, dt, t, 0, o.going ? 1 : 0)
        place(root, o.s, o.x, from * Math.PI / 2)
      },
    }
  },

  // Same direction, carving from edge to edge.
  skate({ phase = 0, look = 0 }) {
    const { root, ride } = skater(look)
    return {
      root, box: [0.4, 0.4], says: tr(['Licencinha!', 'Quase!', 'Olha a manobra!'], ['Excuse me!', 'Almost!', 'Watch this trick!']),
      update(o, dt, t) {
        o.s += 3 * dt
        const a = (t - o.born) * 1.15 + phase
        const free = freeSide(o)
        o.side = free || o.side
        o.aside = ease(o.aside ?? 0, free ? 1 : 0, 3, dt)
        o.x = Math.sin(a) * 1.2 * (1 - o.aside) + (o.side ?? 0) * 1.2 * o.aside
        ride(a)
        place(root, o.s, o.x, -Math.cos(a) * 0.55)
      },
    }
  },

  // Comes the other way holding one lane and jumps the board on the spot.
  ollie({ lane = 1, look = 0 }) {
    const { root, ride } = skater(look)
    return {
      root, box: [0.36, 0.45], says: tr(['Quebrou minha manobra!', 'Ô, abóbora!', 'Quase acertei!'], ['You ruined my trick!', 'Hey, pumpkin!', 'I nearly had it!']),
      start: (o) => { o.x = LANES[lane] },
      update(o, dt, t) {
        o.s -= 2.6 * dt
        const free = freeSide(o)
        if (free) o.x = ease(o.x, LANES[free + 1], 3.4, dt)
        const hop = ((t - o.born) * 0.9) % 1
        ride(1.57 + Math.sin(t * 2) * 0.3)
        place(root, o.s, o.x, Math.PI)
        root.position.y = hop < 0.45 ? Math.sin((hop / 0.45) * Math.PI) * 0.55 : 0
        root.rotation.x = hop < 0.45 ? -Math.sin((hop / 0.45) * Math.PI * 2) * 0.3 : 0
      },
    }
  },

  // Trots in from the edge, stops in the middle to scratch, then moves on.
  dog({ from = -1, stop = 0, look = 0 }) {
    const d = dog(look)
    d.root.scale.setScalar(1.15)
    return {
      root: d.root, box: [0.42, 0.3], says: tr(['Au!', 'Au, au!', 'Rrrf?'], ['Woof!', 'Woof, woof!', 'Rrrf?']),
      start: (o) => { o.x = from * 3.4 },
      update(o, dt, t, gap, v) {
        const time = gap / Math.max(v, 4)
        if (!o.going && time < 3.1) { o.going = true; o.play('bark') }
        const goal = o.pause > 1.5 && gap < -1 ? -from * 3.6 : LANES[stop + 1]
        const moving = o.going && Math.abs(goal - o.x) > 0.06
        if (moving) o.x += Math.sign(goal - o.x) * Math.min(2.7 * dt, Math.abs(goal - o.x))
        else if (o.going) o.pause = (o.pause ?? 0) + dt
        place(d.root, o.s, o.x, (moving ? Math.sign(goal - o.x) : -from) * -Math.PI / 2)
        trot(d, t * 13, moving ? 0.6 : 0)
        if (o.going && !moving) { d.legs[2].rotation.x = -1 + Math.sin(t * 26) * 0.4; d.tail.rotation.z = Math.sin(t * 16) * 0.5 }
      },
    }
  },

  // A ball rolls across and a child goes after it, eyes on nothing else.
  ball({ from = 1, look = 0 }) {
    const root = new Group()
    const kid = person({ h: 1.12, head: 0.2, skin: look + 1, hairStyle: pick(['pigtails', 'short', 'curly', 'long'], look), top: pick([0x7a4fb0, 0x35a06a, 0xe8502a, 0x2f7fd0, 0xf6f4ee], look), bottom: pick([0xe7b23a, 0x2f4f8f, 0x24272e], look), trousers: false })
    const toy = new Group()
    const b = new Batch()
    b.ball(0.17, 0xf4f1ea).ball(0.172, pick([0xd9452f, 0x2f7fd0, 0x35a06a], look), [0, 0, 0], [1.01, 0.35, 1.01])
    toy.add(b.mesh())
    root.add(kid.root)
    return {
      root, extra: toy, box: [0.36, 0.34], says: tr(['Minha bola!', 'Pega, pega!', 'Desculpa, tia!'], ['My ball!', 'Get it, get it!', 'Sorry!']),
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
    const kid = person({ h: 0.92, head: 0.19, skin: look + 2, hairStyle: pick(['pigtails', 'curly', 'short'], look), hairColor: pick([0x6b3d1e, 0x2a1a14, 0x3a2016, 0x9a5a2a], look), top: pick([0xf08a62, 0x4fa9d8, 0xf6c645, 0x7a4fb0, 0x49b27a], look), bottom: pick([0x4b6fb0, 0xe85a7a, 0x3d4a63], look), trousers: false })
    return {
      root: kid.root, box: [0.3, 0.3], says: tr(['Hihihi!', 'Não me pega!', 'De novo!'], ['Hee hee hee!', 'Can\'t catch me!', 'Again!']),
      start: (o) => { o.x = LANES[path[0]] },
      update(o, dt, t, gap, v) {
        // Makes up its mind a second before the runner arrives, so the dodge is always possible.
        if (gap / Math.max(v, 4) > 1.05) o.goal = LANES[path[Math.floor((t - o.born) / 1.15) % path.length]]
        const goal = o.goal ?? o.x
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
    const kid = person({ h: 0.74, head: 0.185, skin: look + 1, hairStyle: 'none', top: pick([0xf6d768, 0xf3a3b8, 0x9ad0e8], look), bottom: 0xf6f4ee, shoes: 0xf6d768, trousers: false, belly: 1.2 })
    const parent = person({ h: 1.68, skin: look + 1, hairStyle: pick(['long', 'short', 'bun'], look), hairColor: 0x3a2016, top: pick([0x35847a, 0x4a78b5, 0xb9566a], look), bottom: 0x3d4a63 })
    return {
      root: kid.root, extra: parent.root, box: [0.34, 0.32], gentle: true, says: tr(['Opa! Bebê na pista!', 'Devagar, neném!'], ['Whoa! Baby on the track!', 'Slow down, little one!']),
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
    const shade = new Group()
    shade.add(new Batch().add(parasol(), 0).mesh())
    shade.position.set(0, 2.78, 0.1)
    root.add(b.mesh(), shade)
    const seller = person({ h: 1.66, skin: look + 1, hairStyle: 'short', hairColor: 0x55504c, top: 0xf6f4ee, bottom: 0x3b3f4a, cap: 0xf6f4ee, belly: 1.25 })
    seller.root.position.z = -1.35
    root.add(seller.root)
    return {
      root, box: [0.62, 1.15], says: tr(['Olha a pipoca!', 'Pipoca doce e salgada!', 'Ê, minha pipoca!'], ['Popcorn here!', 'Sweet and salty popcorn!', 'Hey, my popcorn!']), pops: true,
      start: (o) => { o.x = side * 0.95 },
      update(o, dt, t, gap) {
        // Folds as the runner goes by, or it would cover the whole screen.
        shade.scale.setScalar(Math.max(0.01, Math.min(1, (gap + 1.6) / 1.8)))
        o.s += 0.55 * dt
        o.x = ease(o.x, (o.side ?? side) * 0.95, 0.5, dt)
        place(root, o.s, o.x)
        stride(seller, t * 5, 0.32, 0.4, 0.3)
        seller.arms.forEach(({ shoulder, elbow }) => { shoulder.rotation.set(-0.95, 0, 0); elbow.rotation.x = -0.35 })
      },
    }
  },

  // Whoever walks the whole square for the exercise or the chat; see STROLLS.
  walkers({ side = 1, look = 0 }) {
    const root = new Group()
    const { people, pace, lean = 0.02, reach, box, says } = STROLLS[look]
    const pair = people.map((one) => person(one))
    const alone = pair.length === 1
    const apart = STROLLS[look].close ? 0.3 : 0.5
    pair.forEach((p, i) => { p.root.position.x = alone ? 0 : (i ? 1 : -1) * apart; root.add(p.root) })
    const lane = alone ? 1.05 : 0.62
    return {
      root, box: [box, 0.3], says, pace,
      start: (o) => { o.x = side * lane },
      update(o, dt, t) {
        o.s += pace * dt
        o.x = ease(o.x, (o.side ?? side) * lane, 0.5, dt)
        place(root, o.s, o.x)
        pair.forEach((p, i) => {
          stride(p, t * pace * 4.6 + (STROLLS[look].close ? 0 : i), reach, 0.45, alone ? 1.3 : 0.5)
          p.body.rotation.set(lean, alone ? 0 : (i ? 1 : -1) * 0.22, 0)
        })
        // an arm round the shoulders
        if (STROLLS[look].close) { pair[1].arms[0].shoulder.rotation.set(-0.2, 0, -1.25); pair[1].arms[0].elbow.rotation.x = -0.5 }
      },
    }
  },
}

export const OLD_COUPLE = [
  { h: 1.56, skin: 1, hairStyle: 'bun', hairColor: 0xe9e6e0, top: 0xc9557a, bottom: 0x4a4f66, belly: 1.2, glasses: true },
  { h: 1.66, skin: 2, hairStyle: 'short', hairColor: 0xd8d5cf, top: 0x6f9bc8, bottom: 0x8a7a62, cap: 0x7a6a55, belly: 1.3, glasses: true },
]

/**
 * The people who walk round and round. They stay on the track from lap `from` to lap `until` at their own
 * `pace`, so the runner meets the same ones again. `hello` is what they say each time they are passed.
 */
export const STROLLS = [
  { people: OLD_COUPLE, from: 0, until: 4, pace: 1.15, reach: 0.34, lean: 0.1, box: 0.86, says: tr(['Ô, menino! Olha a gente aqui!', 'Uai, desculpa!', 'Cuidado, meu filho!'], ['Hey, kid! We\'re walking here!', 'Oh my, sorry!', 'Careful, dear!']),
    hello: tr(['Bom dia, abóbora!', 'Uai, já deu a volta?', 'Esse menino não cansa!', 'De novo? Que fôlego!'], ['Good morning, pumpkin!', 'My, a whole lap already?', 'That kid never gets tired!', 'Again? What lungs!']), bye: tr('Agora a gente vai no Toninho!', "Now we're off to Toninho's!") },
  { people: [{ h: 1.68, skin: 0, hairStyle: 'bun', top: 0x3aa0a0, bottom: 0x24272e }], from: 0, until: 3, pace: 1.6, reach: 0.52, box: 0.34, says: tr(['Ei! Tô treinando!', 'Opa, cuidado!'], ['Hey! I\'m training here!', 'Whoa, careful!']), hello: tr(['', 'Bora, bora!', 'Você de novo!'], ['', 'Let\'s go, let\'s go!', 'You again!']), bye: tr('Minha última volta!', 'My last lap!') },
  { people: [{ h: 1.66, skin: 3, hairStyle: 'curly', top: 0xf6c645, bottom: 0x24272e }, { h: 1.7, skin: 4, hairStyle: 'long', hairColor: 0x6b3d1e, top: 0x7a4fb0, bottom: 0x2f4f8f }], from: 3, until: 7, pace: 1.35, reach: 0.44, box: 0.84,
    says: tr(['Menina, nem te conto…', 'Ei, olha por onde anda!', 'A gente nem viu!'], ['Girl, you won\'t believe it…', 'Hey, watch where you\'re going!', 'We didn\'t even see you!']), hello: tr(['Aí eu falei pra ela…', 'Menina, e ele correndo!', 'Olha ele aí outra vez!', 'Gente, que pique!'], ['So I said to her…', 'Girl, he\'s still running!', 'There he is again!', 'Wow, what energy!']), bye: tr('Boa noite, abóbora!', 'Good night, pumpkin!') },
  { people: [{ h: 1.74, skin: 2, hairStyle: 'short', cap: 0xe8502a, top: 0x24272e, bottom: 0x8a8578, trousers: false }], from: 4, until: 8, pace: 1.7, reach: 0.52, box: 0.34, says: tr(['Ô, atenção aí!', 'Opa!'], ['Hey, look out!', 'Whoa!']), hello: tr(['', 'Boa, garoto!', 'Voando baixo!'], ['', 'Nice one, kid!', 'You\'re flying!']), bye: tr('Fui, até amanhã!', "I'm off, see you tomorrow!") },
  { people: [{ h: 1.64, skin: 1, hairStyle: 'long', hairColor: 0x2a1a14, top: 0xe85a7a, bottom: 0x3d4a63 }, { h: 1.78, skin: 0, hairStyle: 'short', top: 0xf6f4ee, bottom: 0x2e3440 }], from: 6, until: 10, pace: 1.05, reach: 0.34, close: true, box: 0.66,
    says: tr(['Ei, a gente tá namorando!', 'Que susto!'], ['Hey, we\'re on a date!', 'You scared us!']), hello: tr(['Que noite boa, né?', 'Ele ainda tá correndo?', 'Vai, abóbora!', 'Falta pouco!'], ['Lovely night, isn\'t it?', 'Is he still running?', 'Go, pumpkin!', 'Almost there!']), bye: tr('Falta pouco!', 'Almost there!') },
]

// Metres per second along the track, used to meet the runner at the scripted spot.
const DRIFT = { bike: -3.6, skate: 3, ollie: -2.6, popcorn: 0.55 }

export function spawn(entry, now, eta, play, strollers = []) {
  const made = kinds[entry.kind](entry)
  const o = { ...made, kind: entry.kind, at: entry.at, s: entry.at - (DRIFT[entry.kind] ?? 0) * eta, x: 0, born: now, pause: 0, play, strollers }
  made.start?.(o)
  return o
}

const any = (list) => list[Math.floor(Math.random() * list.length)]
const side = () => any([-1, 1])
const lane = () => any([0, 1, 2])

const ways = {
  bike: () => ({ lane: lane(), to: lane() }),
  passer: () => ({}),
  crosser: () => ({ from: side() }),
  skate: () => ({ phase: Math.random() * 6 }),
  ollie: () => ({ lane: lane() }),
  dog: () => ({ from: side(), stop: any([-1, 0, 1]) }),
  ball: () => ({ from: side() }),
  toddler: () => ({ path: any([[0, 1, 2, 1], [2, 1, 0, 1], [1, 0, 1, 2]]) }),
  baby: () => ({ from: side() }),
}
const PAINT = [0x2f7fd0, 0xe85a7a, 0x49b27a, 0xf0b23a, 0x7a4fb0, 0xe8502a]

/*
 * Who is in the square. `home` is the share of the lap where someone plays, `first` the metres where
 * someone who goes round is first met. The same people stay for a few laps, then others take their place.
 */
const CAST = [
  { kind: 'bike', first: 36 }, { kind: 'bike', first: 205 }, { kind: 'skate', first: 92 },
  { kind: 'crosser', home: 0.045 }, { kind: 'dog', home: 0.13, stays: true }, { kind: 'toddler', home: 0.27 }, { kind: 'ball', home: 0.34 },
  { kind: 'baby', home: 0.41, byDay: true }, { kind: 'skate', home: 0.5 }, { kind: 'dog', home: 0.62, stays: true }, { kind: 'passer', home: 0.74 },
  { kind: 'ollie', home: 0.86 }, { kind: 'ollie', home: 0.94 },
]
/** Laps at which the faces change. */
const SHIFTS = [3, 6]
export const shiftAt = (s) => SHIFTS.filter((lap) => s / LENGTH >= lap).length

/**
 * Deals who is met next, for as long as the run lasts. Whoever goes round is due again where their pace and
 * the runner's put them; whoever plays in one spot is due there every lap. `meetings` are the places where the
 * runner will reach somebody already strolling: nobody else is dealt on top of them.
 */
export function dealer(speedAt, from = 0) {
  let at = from + 34
  const laps = Math.floor(from / LENGTH)
  const due = CAST.map(({ home, first }) => (home === undefined ? from + first : (laps + home) * LENGTH))
  const again = (i, met) => {
    const { kind, home } = CAST[i]
    if (home !== undefined) return due[i] + LENGTH
    const v = speedAt(met + LENGTH / 2)
    return met + (LENGTH * v) / (v - DRIFT[kind])
  }
  return (meetings = []) => {
    const v = speedAt(at)
    // Seconds between obstacles, from relaxed to breathless.
    const beat = Math.max(1.02, 2.2 - at * 0.00046)
    const clear = (before, after) => {
      for (let moved = true; moved;) {
        moved = false
        for (const m of meetings) if (at > m - v * before && at < m + v * after) { at = m + v * after + 0.01; moved = true }
      }
    }
    const space = Math.max(1, beat * 0.75)
    clear(space, space)
    const shift = shiftAt(at)
    let next = -1
    CAST.forEach((one, i) => {
      while (due[i] < at - 40) due[i] = again(i, due[i])
      if (due[i] < at + 16 && !(one.byDay && shift > 1) && (next < 0 || due[i] < due[next])) next = i
    })
    let kind = 'passer'
    let look = shift * 2
    if (next >= 0) {
      ({ kind } = CAST[next])
      look = CAST[next].stays ? next : shift * 2 + CAST.slice(0, next).filter((one) => one.kind === kind).length
      due[next] = again(next, CAST[next].home === undefined ? at : due[next])
    }
    if (kind === 'passer') {
      at += v * 1.1
      clear(space + 1.1, space + 1.3)
    }
    const entry = { at, kind, look, color: pick(PAINT, look + (kind === 'crosser' ? 3 : kind === 'passer' ? 5 : 0)), ...ways[kind]() }
    at += v * (kind === 'passer' ? beat + 1.3 : beat + Math.random() * 0.25)
    return { ...entry, next: at }
  }
}
