import { Group, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Batch } from './batch.js'
import { heightAt } from './ground.js'
import { person, sit, stride } from './people.js'
import { PLAY_CIRCLES, toWorld } from './plan.js'

const STEEL = 0xb4bcc2
const ORANGE = 0xf0532c
const DEEP = 0xc93a1c
const NAVY = 0x1f3f8f
const LIME = 0x86d436
const TURNS = { swings: 0.5, fish: 1.2, slide: 0.9, orbit: 0.9, springs: 0.9 }
const spots = Object.fromEntries(PLAY_CIRCLES.map(({ kind, at }) => {
  const [x, z] = toWorld(at)
  return [kind, [x, heightAt(x, z), z, TURNS[kind]]]
}))
// The gym stands on its own strip beside the track; each machine is a place on that strip.
const machine = (z, turn = Math.PI / 2, x = 2284) => {
  const [wx, wz] = toWorld([x, z])
  return [wx, heightAt(wx, wz), wz, turn]
}
const STEP = 0.86
// Which places on the row have someone on them.
const WALKERS = [1, 3]
const GYM = { wheels: machine(2372), walker: machine(2462), press: machine(2560, 0), bench: machine(2622) }

/** A bent pipe through several points. */
function pipe(b, points, r, hex) {
  points.slice(1).forEach((p, i) => b.bar(points[i], p, r, hex, 10))
  points.slice(1, -1).forEach((p) => b.ball(r * 1.02, hex, p, undefined, 10))
}

function toys(b) {
  b.from(...spots.fish)
  for (let i = 0; i < 6; i++) {
    const h = 1.45 + Math.sin((i / 5) * Math.PI) * 0.6
    const z = i * 0.78 - 2
    for (const side of [-1, 1]) pipe(b, [[side * 1.15, 0, z - 0.1], [side * 0.95, h * 0.62, z + 0.15], [side * 0.3, h, z + 0.32], [0, h, z + 0.34]], 0.042, STEEL)
    if (i) b.bar([0, 1.45 + Math.sin(((i - 1) / 5) * Math.PI) * 0.6, z - 0.44], [0, h, z + 0.34], 0.048, STEEL, 10)
  }
  // head with an open mouth, and the tail
  b.bar([0, 1.45, -1.66], [0, 1.95, -2.35], 0.045, STEEL, 10).tube(0.62, 0.62, 0.09, ORANGE, [0, 2.1, -2.5], [0, 0, Math.PI / 2], 28)
  for (const side of [-1, 1]) {
    b.tube(0.2, 0.2, 0.03, 0xffffff, [side * 0.055, 2.3, -2.62], [0, 0, Math.PI / 2], 18).tube(0.1, 0.1, 0.035, 0x1d1d20, [side * 0.062, 2.3, -2.65], [0, 0, Math.PI / 2], 14)
    for (let i = 0; i < 6; i++) b.bar([side * 0.06, 1.97 - (i % 2) * 0.1, -3.02 + i * 0.12], [side * 0.06, 1.87 + (i % 2) * 0.1, -2.9 + i * 0.12], 0.022, 0x3a1510, 5)
    b.add(new TorusGeometry(0.2, 0.02, 6, 14, 2), DEEP, [side * 0.05, 2.02, -2.2], [0, Math.PI / 2, 0])
  }
  b.bar([0, 1.45, 2.2], [0, 2.45, 2.85], 0.045, STEEL, 10).add(new RoundedBoxGeometry(0.08, 0.95, 0.36, 2, 0.04), ORANGE, [0, 2.86, 2.86], [0.35, 0, 0]).add(new RoundedBoxGeometry(0.08, 0.95, 0.36, 2, 0.04), ORANGE, [0, 2.66, 3.22], [1.05, 0, 0])

  b.from(...spots.swings)
  for (const px of [-2.05, 2.05]) {
    pipe(b, [[px, 0, 1.15], [px, 2.45, 0.16], [px, 2.52, 0], [px, 2.45, -0.16], [px, 0, -1.15]], 0.055, STEEL)
    b.bar([px, 1, 0.75], [px, 1, -0.75], 0.035, STEEL, 8)
    for (let i = 0; i < 6; i++) b.tube(0.19, 0.19, 0.07, i % 2 ? ORANGE : 0xf4683f, [px + Math.sin(i * 1.047) * 0.27, 2.98 + Math.cos(i * 1.047) * 0.27, 0], [Math.PI / 2, 0, 0], 16)
    b.tube(0.15, 0.15, 0.1, 0xf6c645, [px, 2.98, 0], [Math.PI / 2, 0, 0], 16)
  }
  b.bar([-2.05, 2.52, 0], [2.05, 2.52, 0], 0.055, STEEL, 10)

  b.from(...spots.slide)
  for (const o of [-0.36, 0.36]) {
    pipe(b, [[o, 0, -1.55], [o, 2.05, -0.85], [o, 2.6, -0.62], [o, 2.6, -0.3], [o, 1.7, -0.1], [o, 0, 0.35]], 0.042, STEEL)
    b.add(new TorusGeometry(0.24, 0.1, 10, 24), ORANGE, [o * 1.12, 2.62, -0.46], [0, Math.PI / 2, 0], [1, 1, 0.55])
  }
  for (let i = 1; i < 6; i++) b.bar([-0.36, i * 0.31, -1.55 + i * 0.106], [0.36, i * 0.31, -1.55 + i * 0.106], 0.032, STEEL, 8)
  b.add(new RoundedBoxGeometry(0.72, 0.07, 0.62, 2, 0.03), DEEP, [0, 1.72, -0.5])
  for (let i = 0; i < 12; i++) {
    const [p, q] = [chute(i / 12), chute((i + 1) / 12)]
    const tilt = Math.atan2(p[0] - q[0], q[1] - p[1])
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.04
    b.box(0.6, 0.05, long, ORANGE, [0, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [tilt, 0, 0])
    for (const o of [-0.32, 0.32]) b.add(new RoundedBoxGeometry(0.07, 0.24, long, 1, 0.03), DEEP, [o, (p[0] + q[0]) / 2 + 0.08, (p[1] + q[1]) / 2], [tilt, 0, 0])
  }

  b.from(...spots.orbit)
  b.tube(0.14, 0.24, 0.5, 0x2d3a40, [0, 0.25, 0], undefined, 16)

  b.from(...spots.springs)
  for (const o of [-0.85, 0.85]) for (let i = 0; i < 5; i++) b.ring(0.11, 0.022, ORANGE, [o, 0.06 + i * 0.075, 0], [Math.PI / 2 + 0.12, 0, 0])
}

/** Height and distance along the chute, from the platform to the run-out. */
const chute = (t) => [1.72 - 1.42 * (t * t * (3 - 2 * t)), -0.22 + t * 2.25]

function machines(b) {
  const foot = (x, z, long = 0.5) => b.add(new RoundedBoxGeometry(0.12, 0.05, long, 2, 0.02), 0x2b2f36, [x, 0.025, z])
  b.from(...GYM.wheels)
  b.tube(0.065, 0.075, 1.75, NAVY, [0, 0.87, 0], undefined, 14).ball(0.07, LIME, [0, 1.76, 0], undefined, 12).tube(0.16, 0.18, 0.05, NAVY, [0, 0.03, 0], undefined, 16)
    .bar([-0.62, 1.32, 0], [0.62, 1.32, 0], 0.045, NAVY, 10)

  // A row of rounded triangles joined at the top; people walk on air between them.
  b.from(...GYM.walker)
  for (let i = 0; i < 6; i++) {
    const at = (i - 2.5) * STEP
    pipe(b, [[at, 0.12, -0.62], [at, 0.3, -0.7], [at, 1.28, -0.2], [at, 1.38, -0.06], [at, 1.38, 0.06], [at, 1.28, 0.2], [at, 0.3, 0.7], [at, 0.12, 0.62], [at, 0.12, -0.62]], 0.045, NAVY)
    for (const o of [-0.45, 0.45]) b.tube(0.07, 0.08, 0.12, NAVY, [at, 0.06, o], undefined, 10)
    if (i < 5) for (const o of [-0.18, 0.18]) if (!WALKERS.includes(i)) b.bar([at + STEP / 2 + o, 1.38, 0], [at + STEP / 2 + o, 0.3, 0], 0.028, LIME, 8).add(new RoundedBoxGeometry(0.16, 0.04, 0.34, 2, 0.02), LIME, [at + STEP / 2 + o * 0.8, 0.28, 0.04])
  }
  b.bar([-2.5 * STEP, 1.38, 0], [2.5 * STEP, 1.38, 0], 0.045, NAVY, 10)

  // a rower: low seat and a crossed frame
  b.from(...machine(2420, 0.6))
  foot(0, -0.45, 0.14)
  foot(0, 0.45, 0.14)
  b.bar([0, 0.06, -0.5], [0, 0.06, 0.5], 0.045, NAVY, 10).bar([0, 0.06, -0.3], [0, 0.42, -0.36], 0.045, NAVY, 10).bar([0, 0.42, -0.36], [0, 0.95, 0.42], 0.035, LIME, 10).bar([0, 0.62, -0.05], [0, 0.2, 0.62], 0.035, LIME, 10)
    .bar([-0.25, 0.95, 0.42], [0.25, 0.95, 0.42], 0.03, 0x2b2f36, 8).bar([-0.2, 0.2, 0.62], [0.2, 0.2, 0.62], 0.03, 0x2b2f36, 8)
    .add(new RoundedBoxGeometry(0.38, 0.06, 0.36, 2, 0.025), LIME, [0, 0.47, -0.46]).add(new RoundedBoxGeometry(0.36, 0.42, 0.06, 2, 0.025), LIME, [0, 0.74, -0.66], [-0.2, 0, 0])

  b.from(...GYM.press)
  foot(0, 0, 0.7)
  b.tube(0.07, 0.08, 1.5, NAVY, [0, 0.75, 0], undefined, 14).ball(0.075, LIME, [0, 1.5, 0], undefined, 12)
  for (const side of [-1, 1]) {
    pipe(b, [[0, 1.25, 0], [side * 0.55, 1.18, 0], [side * 0.95, 0.5, 0], [side * 0.62, 0.42, 0]], 0.036, LIME)
    b.add(new RoundedBoxGeometry(0.36, 0.06, 0.4, 2, 0.025), NAVY, [side * 0.86, 0.5, 0]).add(new RoundedBoxGeometry(0.06, 0.48, 0.38, 2, 0.025), NAVY, [side * 1.1, 0.8, 0], [0, 0, side * -0.18])
      .bar([0, 0.42, 0], [side * 0.26, 0.42, 0], 0.03, LIME, 8)
    for (const o of [-0.13, 0.13]) b.add(new RoundedBoxGeometry(0.04, 0.24, 0.13, 1, 0.015), 0x2b2f36, [side * 0.28, 0.44, o], [0, 0, side * 0.3])
  }

  b.from(...GYM.bench)
  for (const o of [-0.26, 0.26]) {
    pipe(b, [[o, 0, -0.75], [o, 0.34, -0.7], [o, 0.62, 0.55], [o, 0.92, 0.68], [o, 0.92, 0.86]], 0.032, LIME)
    b.bar([o, 0, 0.45], [o, 0.58, 0.4], 0.032, NAVY, 10)
  }
  for (let i = 0; i < 6; i++) b.add(new RoundedBoxGeometry(0.46, 0.035, 0.17, 1, 0.015), NAVY, [0, 0.36 + i * 0.044, -0.58 + i * 0.2], [-0.215, 0, 0])
  for (const y of [0.72, 0.92]) b.pill(0.045, 0.42, 0x2b2f36, [0, y, 0.72], [0, 0, Math.PI / 2])

  // the board that explains the exercises
  b.from(...machine(2345, Math.PI / 2, 2268))
  for (const o of [-0.42, 0.42]) b.tube(0.04, 0.045, 1.9, NAVY, [o, 0.95, 0], undefined, 12)
  b.add(new RoundedBoxGeometry(1.05, 0.8, 0.06, 2, 0.03), 0xf6f7f2, [0, 1.5, 0]).box(0.95, 0.16, 0.07, LIME, [0, 1.78, 0])
  for (let i = 0; i < 6; i++) b.box(0.2, 0.17, 0.07, [NAVY, 0x5f7fc0][i % 2], [-0.3 + (i % 3) * 0.3, 1.52 - Math.floor(i / 3) * 0.24, 0])
}

/** What never moves; goes into the scenery's own mesh. */
export function playground(b) {
  toys(b)
  machines(b)
}

function stand([x, y, z, turn], ...children) {
  const g = new Group()
  g.position.set(x, y, z)
  g.rotation.y = turn
  if (children.length) g.add(...children)
  return g
}
const reach = (p, forward, out = 0.15, bend = -0.3) => p.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(-forward, 0, (i ? 1 : -1) * out); elbow.rotation.x = bend })

function swing(offset, look, phase) {
  const seat = new Group()
  seat.position.set(offset, 2.5, 0)
  const b = new Batch()
  for (const o of [-0.21, 0.21]) b.bar([o, 0, 0], [o, -1.92, 0], 0.013, 0x7a8086, 5)
  b.add(new RoundedBoxGeometry(0.48, 0.05, 0.24, 2, 0.02), look ? ORANGE : DEEP, [0, -1.94, 0])
  seat.add(b.mesh())
  if (look) {
    const kid = person({ h: 1.14, head: 0.19, trousers: false, ...look })
    kid.root.position.set(0, -1.9 - kid.leg + 0.05, 0)
    seat.add(kid.root)
    reach(kid, 0.35, 0.5, -1.5)
    seat.userData.update = (t) => {
      const a = Math.sin(t * 1.85 + phase)
      seat.rotation.x = a * 0.55
      kid.legs.forEach(({ hip, knee }) => { hip.rotation.x = -1.45; knee.rotation.x = 0.75 + Math.cos(t * 1.85 + phase) * 0.7 })
      kid.body.rotation.x = -Math.cos(t * 1.85 + phase) * 0.18
    }
  }
  return seat
}

const acts = {
  swingLeft: (look) => { const s = swing(-0.95, look, 0); const g = stand(spots.swings, s); g.userData.update = s.userData.update; return g },
  swingRight: (look) => { const s = swing(0.85, look, 1.9); const g = stand(spots.swings, s); g.userData.update = s.userData.update; return g },
  // Climbs, slides, runs round and climbs again.
  slider(look) {
    const kid = person({ h: 1.1, head: 0.19, trousers: false, ...look })
    const g = stand(spots.slide, kid.root)
    const put = (x, y, z, turn) => { kid.root.position.set(x, y, z); kid.root.rotation.y = turn }
    g.userData.update = (t) => {
      const c = t % 9
      kid.body.rotation.x = 0
      if (c < 2.8) {
        const f = c / 2.8
        put(0, f * 1.72, -1.75 + f * 0.75, 0)
        stride(kid, t * 6, 0.55, 1)
        reach(kid, 1.5 + Math.sin(t * 6) * 0.35, 0.3)
      } else if (c < 4.6) {
        const f = Math.min(1, Math.max(0, (c - 3.3) / 1.2)) ** 1.6
        const [y, z] = chute(f)
        put(0, y - 0.02, z - 0.1, 0)
        sit(kid)
        reach(kid, 0.4, c < 3.3 ? 0.4 : 2.3)
      } else {
        // round the right-hand side, back to the ladder
        const f = (c - 4.6) / 4.4
        const a = f * Math.PI
        put(Math.sin(a) * 1.5, 0, 0.15 + Math.cos(a) * 2, Math.atan2(Math.cos(a) * 1.5, -Math.sin(a) * 2))
        stride(kid, t * 10, 0.6, 0.9, 1.1)
      }
    }
    return g
  },
  hanger(look) {
    const kid = person({ h: 1.24, head: 0.19, trousers: false, ...look })
    const pivot = new Group()
    pivot.position.set(0, 2.04, 0.2)
    kid.root.position.y = -1.62
    pivot.add(kid.root)
    const g = stand(spots.fish, pivot)
    g.userData.update = (t) => {
      pivot.rotation.x = Math.sin(t * 2.3) * 0.26
      reach(kid, 3.05, 0.1, -0.1)
      kid.legs.forEach(({ hip, knee }, i) => { hip.rotation.x = -0.3 + Math.sin(t * 2.3 + i) * 0.35; knee.rotation.x = 0.6 })
    }
    return g
  },
  rider(look) {
    const horse = new Group()
    horse.position.set(-0.85, 0.42, 0)
    horse.add(new Batch().add(new RoundedBoxGeometry(0.18, 0.2, 0.72, 3, 0.07), 0x9a6b45, [0, 0.08, 0]).add(new RoundedBoxGeometry(0.13, 0.42, 0.2, 3, 0.05), ORANGE, [0, 0.33, 0.36], [0.35, 0, 0]).ball(0.13, ORANGE, [0, 0.55, 0.48], [0.7, 0.85, 1.25], 12).ball(0.022, 0x1d1d20, [0.085, 0.58, 0.52]).ball(0.022, 0x1d1d20, [-0.085, 0.58, 0.52]).bar([-0.2, 0.4, 0.28], [0.2, 0.4, 0.28], 0.02, STEEL, 8).mesh())
    const kid = person({ h: 0.96, head: 0.185, trousers: false, ...look })
    kid.root.position.set(0, 0.2 - kid.leg, -0.1)
    horse.add(kid.root)
    kid.legs.forEach(({ hip, knee }, i) => { hip.rotation.set(-1.1, 0, (i ? 1 : -1) * 0.5); knee.rotation.x = 1 })
    reach(kid, 1.05, 0.1)
    const g = stand(spots.springs, horse)
    g.userData.update = (t) => { horse.rotation.x = Math.sin(t * 4.2) * 0.2 }
    return g
  },
  spinner(look) {
    const top = new Group()
    const b = new Batch()
    for (const turn of [0, Math.PI / 2]) b.ring(1.12, 0.04, 0x2d3a40, [0, 1.35, 0], [0, turn, 0])
    b.tube(0.85, 0.8, 0.09, ORANGE, [0, 0.56, 0], undefined, 28).ring(0.84, 0.03, DEEP, [0, 0.6, 0], [Math.PI / 2, 0, 0])
    top.add(b.mesh())
    for (const [i, one] of (look ? [look, { ...look, skin: look.skin + 2, top: 0xf6c645, hairStyle: 'curly' }] : []).entries()) {
      const kid = person({ h: 1.1, head: 0.19, trousers: false, ...one })
      kid.root.position.set(i ? 0.42 : -0.42, 0.55, 0)
      kid.root.rotation.y = i ? Math.PI / 2 : -Math.PI / 2
      sit(kid)
      reach(kid, 0.5, 0.9, -0.4)
      top.add(kid.root)
    }
    const g = stand(spots.orbit, top)
    g.userData.update = (t) => { top.rotation.y = t * 1.7 }
    return g
  },
  arms(look) {
    const g = stand(GYM.wheels)
    const wheels = [-1, 1].map((side) => {
      const w = new Group()
      const b = new Batch()
      b.ring(0.44, 0.026, LIME).tube(0.05, 0.05, 0.09, NAVY, [0, 0, 0], [Math.PI / 2, 0, 0], 12)
      for (let i = 0; i < 3; i++) b.ring(0.215, 0.02, LIME, [Math.sin(i * 2.09) * 0.215, Math.cos(i * 2.09) * 0.215, 0]).pill(0.024, 0.1, 0x2b2f36, [Math.sin(i * 2.09) * 0.3, Math.cos(i * 2.09) * 0.3, 0.09], [Math.PI / 2, 0, 0])
      w.add(b.mesh())
      w.position.set(side * 0.62, 1.32, 0.07)
      g.add(w)
      return w
    })
    const p = look && person({ h: 1.68, ...look })
    if (p) { p.root.position.set(0.62, 0, 0.62); p.root.rotation.y = Math.PI; g.add(p.root) }
    g.userData.update = (t) => {
      if (!p) return
      wheels[1].rotation.z = -t * 2.4
      p.arms.forEach(({ shoulder, elbow }, i) => { const a = t * 2.4 + i * Math.PI; shoulder.rotation.set(-1.35 + Math.sin(a) * 0.38, 0, (i ? 1 : -1) * (0.02 + Math.cos(a) * 0.2)); elbow.rotation.x = -0.45 - Math.cos(a) * 0.3 })
    }
    return g
  },
  walkLeft: (look) => walker(look, WALKERS[0], 0),
  walkRight: (look) => walker(look, WALKERS[1], 1.3),
}

function walker(look, place, phase) {
  const g = stand(GYM.walker)
  const spot = new Group()
  spot.position.x = (place - 2) * STEP
  g.add(spot)
  const legs = [-1, 1].map((side) => {
    const leg = new Group()
    leg.position.set(side * 0.18, 1.38, 0)
    leg.add(new Batch().bar([0, 0, 0], [0, -1.08, 0], 0.028, LIME, 8).add(new RoundedBoxGeometry(0.16, 0.04, 0.34, 2, 0.02), LIME, [-side * 0.05, -1.1, 0.04]).mesh())
    spot.add(leg)
    return leg
  })
  const p = look && person({ h: 1.62, ...look })
  if (p) { p.root.position.set(0, 0.3, -0.12); spot.add(p.root) }
  g.userData.update = (t) => {
    if (!p) return
    const a = Math.sin(t * 2.6 + phase) * 0.4
    legs[0].rotation.x = a
    legs[1].rotation.x = -a
    p.legs.forEach(({ hip, knee }, i) => { hip.rotation.x = (i ? -a : a) * 1.15; knee.rotation.x = 0.05 })
    reach(p, 0.75, 0.1, -0.5)
  }
  return g
}

/** Who is playing or exercising, one list for each time the faces change. */
const SHIFTS = [
  {
    swingLeft: { skin: 1, hairStyle: 'pigtails', hairColor: 0x6b3d1e, top: 0xf6c645, bottom: 0xe85a7a }, swingRight: { skin: 3, hairStyle: 'curly', top: 0x2f7fd0, bottom: 0x3d4a63 },
    slider: { skin: 0, hairStyle: 'short', top: 0x49b27a, bottom: 0x24272e }, hanger: { skin: 2, hairStyle: 'long', hairColor: 0x3a2016, top: 0x7a4fb0, bottom: 0x2f6fae },
    rider: { skin: 4, hairStyle: 'short', hairColor: 0x9a5a2a, top: 0xe8502a, bottom: 0x3d4a63 }, spinner: { skin: 1, hairStyle: 'short', top: 0x3aa0a0, bottom: 0x8a8578 },
    arms: { skin: 2, hairColor: 0xb8b4ac, top: 0xf6f4ee, bottom: 0x3d4a63, belly: 1.3 }, walkLeft: { skin: 0, hairStyle: 'bun', hairColor: 0xd8d5cf, top: 0x7a4fb0, bottom: 0x24272e, glasses: true }, walkRight: { skin: 1, hairStyle: 'short', hairColor: 0xe9e6e0, top: 0xf08a62, bottom: 0x3d4a63, belly: 1.2 },
  },
  {
    swingLeft: { skin: 0, hairStyle: 'short', top: 0xe8502a, bottom: 0x2f4f8f }, swingRight: { skin: 4, hairStyle: 'long', hairColor: 0x9a5a2a, top: 0xf3a3b8, bottom: 0x7a4fb0 },
    slider: { skin: 3, hairStyle: 'pigtails', top: 0xf6f4ee, bottom: 0xe85a7a }, hanger: { skin: 1, hairStyle: 'curly', top: 0xf0b23a, bottom: 0x24272e },
    rider: { skin: 2, hairStyle: 'curly', top: 0x5ec0b0, bottom: 0xe7b23a }, spinner: null,
    arms: { skin: 3, hairStyle: 'curly', top: 0xe85a7a, bottom: 0x24272e }, walkLeft: { skin: 1, hairColor: 0x8d8883, cap: 0xf6f4ee, top: 0x35847a, bottom: 0x4a4f66, belly: 1.2 }, walkRight: null,
  },
  {
    swingLeft: { skin: 2, hairStyle: 'long', top: 0x24272e, bottom: 0x4b5b7a }, swingRight: null, slider: null, hanger: { skin: 3, hairStyle: 'short', top: 0xc23a35, bottom: 0x3d4a63 },
    rider: null, spinner: { skin: 0, hairStyle: 'long', top: 0x2f7fd0, bottom: 0x24272e }, arms: null, walkLeft: { skin: 4, hairStyle: 'long', hairColor: 0x6b3d1e, top: 0x3aa0a0, bottom: 0x24272e }, walkRight: { skin: 3, hairStyle: 'bun', top: 0xe85a7a, bottom: 0x24272e },
  },
]

/** Everything that moves around the playground and the gym. */
export function playing() {
  const group = new Group()
  const sets = SHIFTS.map((cast) => {
    const set = new Group()
    for (const [act, look] of Object.entries(cast)) {
      // An empty slide or bar is only its frame, already in the scenery.
      if (!look && ['slider', 'hanger'].includes(act)) continue
      set.add(acts[act](look))
    }
    group.add(set)
    return set
  })
  const [cx, , cz] = spots.swings
  group.userData.update = (t, shift, { x, z }) => {
    group.visible = Math.hypot(x - cx, z - cz) < 95
    if (!group.visible) return
    sets.forEach((set, i) => { set.visible = i === shift })
    for (const one of sets[shift].children) one.userData.update?.(t)
  }
  return group
}
