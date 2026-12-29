import { Group } from 'three'
import { Actor } from './actor.js'
import { Batch } from './batch.js'
import { heightAt } from './ground.js'
import { C } from './ink.js'
import { PLAY_CIRCLES, toWorld } from './plan.js'

const STEEL = '#8fa3c0'
const ORANGE = '#ff6a2b'
const DEEP = C.red
const NAVY = C.jeans
const LIME = '#a5d82f'
const TAU = Math.PI * 2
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

const pipe = (b, points, r, hex) => b.pipe(points, r, hex)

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
    b.tube(0.2, 0.2, 0.03, C.paper, [side * 0.055, 2.3, -2.62], [0, 0, Math.PI / 2], 18).tube(0.1, 0.1, 0.035, C.ink, [side * 0.062, 2.3, -2.65], [0, 0, Math.PI / 2], 14)
    for (let i = 0; i < 6; i++) b.bar([side * 0.06, 1.97 - (i % 2) * 0.1, -3.02 + i * 0.12], [side * 0.06, 1.87 + (i % 2) * 0.1, -2.9 + i * 0.12], 0.022, C.ink, 5)
    b.ring(0.2, 0.02, DEEP, [side * 0.05, 2.02, -2.2], [0, Math.PI / 2, 0], 2)
  }
  b.bar([0, 1.45, 2.2], [0, 2.45, 2.85], 0.045, STEEL, 10).box(0.08, 0.95, 0.36, ORANGE, [0, 2.86, 2.86], [0.35, 0, 0]).box(0.08, 0.95, 0.36, ORANGE, [0, 2.66, 3.22], [1.05, 0, 0])

  b.from(...spots.swings)
  for (const px of [-2.05, 2.05]) {
    pipe(b, [[px, 0, 1.15], [px, 2.45, 0.16], [px, 2.52, 0], [px, 2.45, -0.16], [px, 0, -1.15]], 0.055, STEEL)
    b.bar([px, 1, 0.75], [px, 1, -0.75], 0.035, STEEL, 8)
    for (let i = 0; i < 6; i++) b.tube(0.19, 0.19, 0.07, i % 2 ? ORANGE : C.yellow, [px + Math.sin(i * 1.047) * 0.27, 2.98 + Math.cos(i * 1.047) * 0.27, 0], [Math.PI / 2, 0, 0], 16)
    b.tube(0.15, 0.15, 0.1, C.yellow, [px, 2.98, 0], [Math.PI / 2, 0, 0], 16)
  }
  b.bar([-2.05, 2.52, 0], [2.05, 2.52, 0], 0.055, STEEL, 10)

  b.from(...spots.slide)
  for (const o of [-0.36, 0.36]) {
    pipe(b, [[o, 0, -1.55], [o, 2.05, -0.85], [o, 2.6, -0.62], [o, 2.6, -0.3], [o, 1.7, -0.1], [o, 0, 0.35]], 0.042, STEEL)
    b.ring(0.24, 0.1, ORANGE, [o * 1.12, 2.62, -0.46], [0, Math.PI / 2, 0], TAU, [1, 1, 0.55])
  }
  for (let i = 1; i < 6; i++) b.bar([-0.36, i * 0.31, -1.55 + i * 0.106], [0.36, i * 0.31, -1.55 + i * 0.106], 0.032, STEEL, 8)
  b.box(0.72, 0.07, 0.62, DEEP, [0, 1.72, -0.5])
  for (let i = 0; i < 12; i++) {
    const [p, q] = [chute(i / 12), chute((i + 1) / 12)]
    const tilt = Math.atan2(p[0] - q[0], q[1] - p[1])
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.04
    b.box(0.6, 0.05, long, ORANGE, [0, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [tilt, 0, 0], 0, true)
    for (const o of [-0.32, 0.32]) b.box(0.07, 0.24, long, DEEP, [o, (p[0] + q[0]) / 2 + 0.08, (p[1] + q[1]) / 2], [tilt, 0, 0], 0, true)
  }

  b.from(...spots.orbit)
  b.tube(0.14, 0.24, 0.5, C.plum, [0, 0.25, 0], undefined, 16)

  b.from(...spots.springs)
  for (const o of [-0.85, 0.85]) for (let i = 0; i < 5; i++) b.ring(0.11, 0.022, ORANGE, [o, 0.06 + i * 0.075, 0], [Math.PI / 2 + 0.12, 0, 0])
}

/** Height and distance along the chute, from the platform to the run-out. */
const chute = (t) => [1.72 - 1.42 * (t * t * (3 - 2 * t)), -0.22 + t * 2.25]

function machines(b) {
  const foot = (x, z, long = 0.5) => b.box(0.12, 0.05, long, C.ink, [x, 0.025, z])
  b.from(...GYM.wheels)
  b.tube(0.065, 0.075, 1.75, NAVY, [0, 0.87, 0], undefined, 14).ball(0.07, LIME, [0, 1.76, 0], undefined, 12).tube(0.16, 0.18, 0.05, NAVY, [0, 0.03, 0], undefined, 16)
    .bar([-0.62, 1.32, 0], [0.62, 1.32, 0], 0.045, NAVY, 10)

  // A row of rounded triangles joined at the top; people walk on air between them.
  b.from(...GYM.walker)
  for (let i = 0; i < 6; i++) {
    const at = (i - 2.5) * STEP
    pipe(b, [[at, 0.12, -0.62], [at, 0.3, -0.7], [at, 1.28, -0.2], [at, 1.38, -0.06], [at, 1.38, 0.06], [at, 1.28, 0.2], [at, 0.3, 0.7], [at, 0.12, 0.62], [at, 0.12, -0.62]], 0.045, NAVY)
    for (const o of [-0.45, 0.45]) b.tube(0.07, 0.08, 0.12, NAVY, [at, 0.06, o], undefined, 10)
    if (i < 5) for (const o of [-0.18, 0.18]) if (!WALKERS.includes(i)) b.bar([at + STEP / 2 + o, 1.38, 0], [at + STEP / 2 + o, 0.3, 0], 0.028, LIME, 8).box(0.16, 0.04, 0.34, LIME, [at + STEP / 2 + o * 0.8, 0.28, 0.04])
  }
  b.bar([-2.5 * STEP, 1.38, 0], [2.5 * STEP, 1.38, 0], 0.045, NAVY, 10)

  // a rower: low seat and a crossed frame
  b.from(...machine(2420, 0.6))
  foot(0, -0.45, 0.14)
  foot(0, 0.45, 0.14)
  b.bar([0, 0.06, -0.5], [0, 0.06, 0.5], 0.045, NAVY, 10).bar([0, 0.06, -0.3], [0, 0.42, -0.36], 0.045, NAVY, 10).bar([0, 0.42, -0.36], [0, 0.95, 0.42], 0.035, LIME, 10).bar([0, 0.62, -0.05], [0, 0.2, 0.62], 0.035, LIME, 10)
    .bar([-0.25, 0.95, 0.42], [0.25, 0.95, 0.42], 0.03, C.ink, 8).bar([-0.2, 0.2, 0.62], [0.2, 0.2, 0.62], 0.03, C.ink, 8)
    .box(0.38, 0.06, 0.36, LIME, [0, 0.47, -0.46]).box(0.36, 0.42, 0.06, LIME, [0, 0.74, -0.66], [-0.2, 0, 0])

  b.from(...GYM.press)
  foot(0, 0, 0.7)
  b.tube(0.07, 0.08, 1.5, NAVY, [0, 0.75, 0], undefined, 14).ball(0.075, LIME, [0, 1.5, 0], undefined, 12)
  for (const side of [-1, 1]) {
    pipe(b, [[0, 1.25, 0], [side * 0.55, 1.18, 0], [side * 0.95, 0.5, 0], [side * 0.62, 0.42, 0]], 0.036, LIME)
    b.box(0.36, 0.06, 0.4, NAVY, [side * 0.86, 0.5, 0]).box(0.06, 0.48, 0.38, NAVY, [side * 1.1, 0.8, 0], [0, 0, side * -0.18])
      .bar([0, 0.42, 0], [side * 0.26, 0.42, 0], 0.03, LIME, 8)
    for (const o of [-0.13, 0.13]) b.box(0.04, 0.24, 0.13, C.ink, [side * 0.28, 0.44, o], [0, 0, side * 0.3])
  }

  b.from(...GYM.bench)
  for (const o of [-0.26, 0.26]) {
    pipe(b, [[o, 0, -0.75], [o, 0.34, -0.7], [o, 0.62, 0.55], [o, 0.92, 0.68], [o, 0.92, 0.86]], 0.032, LIME)
    b.bar([o, 0, 0.45], [o, 0.58, 0.4], 0.032, NAVY, 10)
  }
  for (let i = 0; i < 6; i++) b.box(0.46, 0.035, 0.17, NAVY, [0, 0.36 + i * 0.044, -0.58 + i * 0.2], [-0.215, 0, 0])
  for (const y of [0.72, 0.92]) b.pill(0.045, 0.42, C.ink, [0, y, 0.72], [0, 0, Math.PI / 2])

  // the board that explains the exercises
  b.from(...machine(2345, Math.PI / 2, 2268))
  for (const o of [-0.42, 0.42]) b.tube(0.04, 0.045, 1.9, NAVY, [o, 0.95, 0], undefined, 12)
  b.box(1.05, 0.8, 0.06, C.paper, [0, 1.5, 0]).box(0.95, 0.16, 0.07, LIME, [0, 1.78, 0])
  for (let i = 0; i < 6; i++) b.box(0.2, 0.17, 0.07, [NAVY, C.teal][i % 2], [-0.3 + (i % 3) * 0.3, 1.52 - Math.floor(i / 3) * 0.24, 0])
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
function swing(offset, look, phase) {
  const seat = new Group()
  seat.position.set(offset, 2.5, 0)
  const b = new Batch()
  for (const o of [-0.21, 0.21]) b.bar([o, 0, 0], [o, -1.92, 0], 0.013, C.ink, 5)
  b.box(0.48, 0.05, 0.24, look ? ORANGE : DEEP, [0, -1.94, 0])
  seat.add(b.mesh())
  if (look) {
    const kid = new Actor(look, 'swing', { scale: 120 })
    kid.position.set(0, -1.86, 0)
    seat.add(kid)
    seat.userData.update = (t) => {
      seat.rotation.x = Math.sin(t * 1.85 + phase) * 0.55
      kid.show('swing', (t * 1.85 + phase) / TAU)
    }
  }
  return seat
}

const acts = {
  swingLeft: (look) => { const s = swing(-0.95, look, 0); const g = stand(spots.swings, s); g.userData.update = s.userData.update; return g },
  swingRight: (look) => { const s = swing(0.85, look, 1.9); const g = stand(spots.swings, s); g.userData.update = s.userData.update; return g },
  // Climbs, slides, runs round and climbs again.
  slider(look) {
    const kid = new Actor(look, 'climb', { scale: 120 })
    const g = stand(spots.slide, kid)
    const put = (x, y, z, turn) => { kid.position.set(x, y, z); kid.rotation.y = turn }
    g.userData.update = (t) => {
      const c = t % 9
      if (c < 2.8) {
        const f = c / 2.8
        put(0, f * 1.72, -1.75 + f * 0.75, 0)
        kid.show('climb', (t * 6) / TAU)
      } else if (c < 4.6) {
        const f = Math.min(1, Math.max(0, (c - 3.3) / 1.2)) ** 1.6
        const [y, z] = chute(f)
        put(0, y + 0.1, z - 0.1, 0)
        kid.show('slide')
      } else {
        // round the right-hand side, back to the ladder
        const f = (c - 4.6) / 4.4
        const a = f * Math.PI
        put(Math.sin(a) * 1.5, 0, 0.15 + Math.cos(a) * 2, Math.atan2(Math.cos(a) * 1.5, -Math.sin(a) * 2))
        kid.show('run', (t * 10) / TAU)
      }
    }
    return g
  },
  hanger(look) {
    const kid = new Actor(look, 'hang', { scale: 120 })
    kid.position.set(0, 2.06, 0.2)
    const g = stand(spots.fish, kid)
    g.userData.update = (t) => {
      kid.rotation.x = Math.sin(t * 2.3) * 0.26
      kid.show('hang', (t * 2.3) / TAU)
    }
    return g
  },
  rider(look) {
    const horse = new Group()
    horse.position.set(-0.85, 0.42, 0)
    horse.add(new Batch().box(0.18, 0.2, 0.72, C.yellow, [0, 0.08, 0]).box(0.13, 0.42, 0.2, ORANGE, [0, 0.33, 0.36], [0.35, 0, 0]).ball(0.13, ORANGE, [0, 0.55, 0.48], [0.7, 0.85, 1.25], 12).ball(0.022, C.ink, [0.085, 0.58, 0.52]).ball(0.022, C.ink, [-0.085, 0.58, 0.52]).bar([-0.2, 0.4, 0.28], [0.2, 0.4, 0.28], 0.02, STEEL, 8).mesh())
    const kid = new Actor(look ?? 'play4', 'ride', { scale: 120 })
    kid.position.set(0, 0.24, -0.1)
    horse.add(kid)
    const g = stand(spots.springs, horse)
    g.userData.update = (t) => { horse.rotation.x = Math.sin(t * 4.2) * 0.2 }
    return g
  },
  spinner(look) {
    const top = new Group()
    const b = new Batch()
    for (const turn of [0, Math.PI / 2]) b.ring(1.12, 0.04, C.plum, [0, 1.35, 0], [0, turn, 0])
    b.tube(0.85, 0.8, 0.09, ORANGE, [0, 0.56, 0], undefined, 28).ring(0.84, 0.03, DEEP, [0, 0.6, 0], [Math.PI / 2, 0, 0])
    top.add(b.mesh())
    for (const [i, one] of (look ? [look, look === 'play1' ? 'play5' : 'play1'] : []).entries()) {
      const kid = new Actor(one, 'spin', { scale: 120 })
      kid.position.set(i ? 0.42 : -0.42, 0.68, 0)
      kid.rotation.y = i ? Math.PI / 2 : -Math.PI / 2
      top.add(kid)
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
      for (let i = 0; i < 3; i++) b.ring(0.215, 0.02, LIME, [Math.sin(i * 2.09) * 0.215, Math.cos(i * 2.09) * 0.215, 0]).pill(0.024, 0.1, C.ink, [Math.sin(i * 2.09) * 0.3, Math.cos(i * 2.09) * 0.3, 0.09], [Math.PI / 2, 0, 0])
      w.add(b.mesh())
      w.position.set(side * 0.62, 1.32, 0.07)
      g.add(w)
      return w
    })
    const p = look && new Actor(look, 'crank', { scale: 130 })
    if (p) { p.position.set(0.62, 0, 0.62); p.rotation.y = Math.PI; g.add(p) }
    g.userData.update = (t) => {
      if (!p) return
      wheels[1].rotation.z = -t * 2.4
      p.show('crank', (t * 2.4) / TAU)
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
    leg.add(new Batch().bar([0, 0, 0], [0, -1.08, 0], 0.028, LIME, 8).box(0.16, 0.04, 0.34, LIME, [-side * 0.05, -1.1, 0.04]).mesh())
    spot.add(leg)
    return leg
  })
  const p = look && new Actor(look, 'airWalk', { scale: 130 })
  if (p) { p.position.set(0, 0.3, -0.12); spot.add(p) }
  g.userData.update = (t) => {
    if (!p) return
    const a = Math.sin(t * 2.6 + phase) * 0.4
    legs[0].rotation.x = a
    legs[1].rotation.x = -a
    p.show('airWalk', (t * 2.6 + phase) / TAU)
  }
  return g
}

/** Who is playing or exercising, one list for each time the faces change. */
const SHIFTS = [
  { swingLeft: 'play0', swingRight: 'play1', slider: 'play2', hanger: 'play3', rider: 'play4', spinner: 'play5', arms: 'gym0', walkLeft: 'gym1', walkRight: 'gym2' },
  { swingLeft: 'play2', swingRight: 'play3', slider: 'play0', hanger: 'play1', rider: 'play4', spinner: null, arms: 'gym3', walkLeft: 'gym4', walkRight: null },
  { swingLeft: 'play3', swingRight: null, slider: null, hanger: 'play5', rider: null, spinner: 'play2', arms: null, walkLeft: 'gym5', walkRight: 'gym6' },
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
