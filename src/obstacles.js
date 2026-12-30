import { Group } from 'three'
import { Actor, cue } from './actor.js'
import { Batch } from './batch.js'
import { C } from './ink.js'
import { KID, tr } from './language.js'
import { LANES, LENGTH, place } from './track.js'

const pick = (list, i) => list[i % list.length]
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt))
const TAU = Math.PI * 2
const STEEL = '#a9b4c4'

export function cyclist(look) {
  const root = new Actor(`cyclist${look % 5}`, 'ride')
  /** Leans into sideways movement and turns the pedals. */
  const ride = (o, dt, t, sideways, pace = 1) => {
    root.lean = ease(root.lean, sideways * 0.16, 8, dt)
    root.show('ride', (t * 8 * pace) / TAU)
  }
  return { root, ride }
}

export function skater(look) {
  const root = new Actor(`skater${look % 5}`, 'ride', { scale: 150 })
  return { root, ride: (a) => root.show('ride', a / TAU) }
}

/** The popcorn seller's parasol, yellow and orange, seen from above and below. */
function parasol() {
  const b = new Batch()
  const N = 12
  const rim = (i) => [Math.sin((i / N) * TAU) * 1.15, i % 2 ? -0.3 : -0.26, Math.cos((i / N) * TAU) * 1.15]
  for (let i = 0; i < N; i++) {
    const tone = i % 2 ? C.orange : C.yellow
    b.panel([0, 0.28, 0], rim(i), rim(i + 1), tone).panel([0, 0.26, 0], rim(i + 1), rim(i), tone)
  }
  return b.ball(0.05, C.red, [0, 0.31, 0], undefined, 8).mesh()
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
  bike({ lane = 1, to = lane, look = 0 }) {
    const { root, ride } = cyclist(look)
    root.close = 0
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
  passer({ look = 0 }) {
    const { root, ride } = cyclist(look)
    root.close = 4
    root.visible = false
    return {
      root, box: [0.3, 0.6], says: tr(['Tô passando!', 'Sai da frente!', `Perdeu, ${KID}!`], ['Coming through!', 'Out of the way!', `Too slow, ${KID}!`]),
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
  crosser({ from = 1, look = 0 }) {
    const { root, ride } = cyclist(look)
    root.close = 2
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
      root, box: [0.36, 0.45], says: tr(['Quebrou minha manobra!', `Ô, ${KID}!`, 'Quase acertei!'], ['You ruined my trick!', `Hey, ${KID}!`, 'I nearly had it!']),
      start: (o) => { o.x = LANES[lane] },
      update(o, dt, t) {
        o.s -= 2.6 * dt
        const free = freeSide(o)
        if (free) o.x = ease(o.x, LANES[free + 1], 3.4, dt)
        const hop = ((t - o.born) * 0.9) % 1
        ride(1.57 + Math.sin(t * 2) * 0.3)
        place(root, o.s, o.x, Math.PI)
        root.position.y = root.air = hop < 0.45 ? Math.sin((hop / 0.45) * Math.PI) * 0.55 : 0
        root.rotation.x = hop < 0.45 ? -Math.sin((hop / 0.45) * Math.PI * 2) * 0.3 : 0
      },
    }
  },

  // Trots in from the edge, stops in the middle to scratch, then moves on.
  dog({ from = -1, stop = 0, look = 0 }) {
    const root = new Actor(`dog${look % 2}`, 'sit')
    return {
      root, box: [0.42, 0.3], says: tr(['Au!', 'Au, au!', 'Rrrf?'], ['Woof!', 'Woof, woof!', 'Rrrf?']),
      start: (o) => { o.x = from * 3.4 },
      update(o, dt, t, gap, v) {
        const time = gap / Math.max(v, 4)
        if (!o.going && time < 3.1) { o.going = true; o.play('bark') }
        const goal = o.pause > 1.5 && gap < -1 ? -from * 3.6 : LANES[stop + 1]
        const moving = o.going && Math.abs(goal - o.x) > 0.06
        if (moving) o.x += Math.sign(goal - o.x) * Math.min(2.7 * dt, Math.abs(goal - o.x))
        else if (o.going) o.pause = (o.pause ?? 0) + dt
        place(root, o.s, o.x, (moving ? Math.sign(goal - o.x) : -from) * -Math.PI / 2)
        root.show(moving ? 'trot' : o.going ? 'scratch' : 'sit', moving ? (t * 13) / TAU : t * 1.6)
      },
    }
  },

  // A ball rolls across and a child goes after it, eyes on nothing else.
  ball({ from = 1, look = 0 }) {
    const root = new Actor(`ball${look % 3}`, 'stand')
    const toy = new Actor(`ball-${look % 3}`, 'roll')
    root.close = 2
    return {
      root, extra: toy, box: [0.36, 0.34], says: tr(['Minha bola!', 'Pega, pega!', 'Desculpa, tia!'], ['My ball!', 'Get it, get it!', 'Sorry!']),
      start: (o) => { o.x = from * 4.2 },
      update(o, dt, t, gap, v) {
        if (!o.going && gap / Math.max(v, 4) < 2.5) o.going = true
        if (o.going && Math.abs(o.x) < 5) o.x -= from * 2.35 * dt
        place(root, o.s, o.x, from * Math.PI / 2)
        place(toy, o.s + 0.15, o.x - from * (0.95 + Math.sin(t * 5) * 0.12))
        toy.position.y = toy.air = 0.17 + Math.abs(Math.sin(t * 7)) * 0.1
        toy.show('roll', (t * 9) / TAU)
        root.show(o.going ? 'run' : 'stand', (t * 13) / TAU)
      },
    }
  },

  // Small child darting between lanes with no plan at all.
  toddler({ path = [0, 1, 2, 1], look = 0 }) {
    const root = new Actor(`tot${look % 3}`, 'dither')
    return {
      root, box: [0.3, 0.3], says: tr(['Hihihi!', 'Não me pega!', 'De novo!'], ['Hee hee hee!', 'Can\'t catch me!', 'Again!']),
      start: (o) => { o.x = LANES[path[0]] },
      update(o, dt, t, gap, v) {
        // Makes up its mind a second before the runner arrives, so the dodge is always possible.
        if (gap / Math.max(v, 4) > 1.05) o.goal = LANES[path[Math.floor((t - o.born) / 1.15) % path.length]]
        const goal = o.goal ?? o.x
        const moving = Math.abs(goal - o.x) > 0.05
        if (moving) o.x += Math.sign(goal - o.x) * Math.min(2 * dt, Math.abs(goal - o.x))
        o.turn = ease(o.turn ?? Math.PI, moving ? Math.sign(goal - o.x) * -Math.PI / 2 : Math.PI, 9, dt)
        place(root, o.s, o.x, o.turn)
        root.show(moving ? 'toddle' : 'dither', (t * 14) / TAU)
      },
    }
  },

  // First steps: slow, wobbly, sits down, gets up. A parent waits with open arms.
  baby({ from = -1 }) {
    const root = new Actor('baby', 'firstSteps')
    const parent = new Actor('mother', 'openArms')
    root.close = parent.close = 2
    return {
      root, extra: parent, box: [0.34, 0.32], gentle: true, says: tr(['Opa! Bebê na pista!', 'Devagar, neném!'], ['Whoa! Baby on the track!', 'Slow down, little one!']),
      start: (o) => { o.x = from * 0.75 },
      update(o, dt, t) {
        const cycle = (t - o.born) % 4.2
        const down = cycle > 3
        if (!down && Math.abs(o.x) < 1.5) o.x -= from * 0.28 * dt
        place(root, o.s, o.x, from * Math.PI / 2)
        root.show(down ? 'plop' : 'firstSteps', down ? t * 1.6 : (t * 8) / TAU)
        place(parent, o.s, -from * 2.75, -from * Math.PI / 2)
        parent.show('openArms', (t * 5) / TAU)
      },
    }
  },

  // Rolls slowly along one side and takes up a lane and a half.
  popcorn({ side = 1 }) {
    const root = new Group()
    const b = new Batch()
    b.box(0.82, 0.62, 1.4, C.red, [0, 0.74, 0]).box(0.86, 0.06, 1.46, C.paper, [0, 1.06, 0]).box(0.7, 0.02, 1.2, C.yellow, [0, 1.12, 0])
    for (const z of [-0.45, 0, 0.45]) b.box(0.84, 0.44, 0.2, C.paper, [0, 0.74, z])
    for (const [x, z] of [[-0.38, -0.66], [0.38, -0.66], [-0.38, 0.66], [0.38, 0.66]]) b.bar([x, 1.05, z], [x, 1.69, z], 0.025, C.yellow)
    b.box(0.9, 0.1, 1.48, C.red, [0, 1.72, 0])
    for (let i = 0; i < 46; i++) b.ball(0.08, i % 5 ? C.paper : C.yellow, [Math.sin(i * 2.4) * 0.3, 1.14 + (i % 4) * 0.05 + (1 - Math.abs(Math.cos(i * 1.7))) * 0.14, Math.cos(i * 1.7) * 0.54], undefined, 7)
    for (const x of [-0.46, 0.46]) {
      b.ring(0.31, 0.035, C.ink, [x, 0.33, 0.25], [0, Math.PI / 2, 0]).tube(0.07, 0.07, 0.08, C.yellow, [x, 0.33, 0.25], [0, 0, Math.PI / 2])
      for (let i = 0; i < 3; i++) b.bar([x, 0.33 + Math.sin(i * 1.05) * 0.3, 0.25 + Math.cos(i * 1.05) * 0.3], [x, 0.33 - Math.sin(i * 1.05) * 0.3, 0.25 - Math.cos(i * 1.05) * 0.3], 0.013, STEEL)
    }
    b.bar([0, 0.1, -0.6], [0, 0.5, -0.6], 0.03, STEEL).bar([-0.32, 0.98, -0.7], [-0.32, 1.02, -1.05], 0.024, STEEL).bar([0.32, 0.98, -0.7], [0.32, 1.02, -1.05], 0.024, STEEL).bar([-0.36, 1.02, -1.05], [0.36, 1.02, -1.05], 0.03, C.ink)
    b.bar([0, 1.75, 0.1], [0, 2.75, 0.1], 0.028, C.paper)
    // yellow and orange parasol, like the one in the square
    const shade = parasol()
    shade.position.set(0, 2.78, 0.1)
    const seller = new Actor('seller', 'push')
    seller.position.z = -1.35
    root.add(b.mesh(), shade, seller)
    return {
      root, box: [0.62, 1.15], says: tr(['Olha a pipoca!', 'Pipoca doce e salgada!', 'Ê, minha pipoca!'], ['Popcorn here!', 'Sweet and salty popcorn!', 'Hey, my popcorn!']), pops: true,
      start: (o) => { o.x = side * 0.95 },
      update(o, dt, t, gap) {
        // Folds as the runner goes by, or it would cover the whole screen.
        shade.scale.setScalar(Math.max(0.01, Math.min(1, (gap + 1.6) / 1.8)))
        o.s += 0.55 * dt
        o.x = ease(o.x, (o.side ?? side) * 0.95, 0.5, dt)
        place(root, o.s, o.x)
        seller.show('push', (t * 5) / TAU)
      },
    }
  },

  // Whoever walks the whole square for the exercise or the chat; see STROLLS.
  walkers({ side = 1, look = 0 }) {
    const root = new Group()
    const { people, pace, box, says } = STROLLS[look]
    const pair = people.map((name) => new Actor(name, 'walk'))
    for (const p of pair) p.close = 4
    const alone = pair.length === 1
    const apart = STROLLS[look].close ? 0.3 : 0.5
    pair.forEach((p, i) => { p.position.x = alone ? 0 : (i ? 1 : -1) * apart; root.add(p) })
    const lane = alone ? 1.05 : 0.62
    return {
      root, box: [box, 0.3], says, pace,
      start: (o) => { o.x = side * lane },
      update(o, dt, t) {
        o.s += pace * dt
        o.x = ease(o.x, (o.side ?? side) * lane, 0.5, dt)
        place(root, o.s, o.x)
        // an arm round the shoulders for those who came together
        pair.forEach((p, i) => p.show(STROLLS[look].close && i ? 'hug' : 'walk', (t * pace * 4.6 + (STROLLS[look].close ? 0 : i)) / TAU))
      },
    }
  },
}

/**
 * The people who walk round and round. They stay on the track from lap `from` to lap `until` at their own
 * `pace`, so the runner meets the same ones again. `hello` is what they say each time they are passed.
 */
export const STROLLS = [
  { people: ['grandma', 'grandpa'], from: 0, until: 4, pace: 1.15, box: 0.86, says: tr(['Ô, menino! Olha a gente aqui!', 'Uai, desculpa!', 'Cuidado, meu filho!'], ['Hey, kid! We\'re walking here!', 'Oh my, sorry!', 'Careful, dear!']),
    hello: tr([`Oi, ${KID}!`, 'Uai, já deu a volta?', 'Esse menino não cansa!', 'De novo? Que fôlego!'], [`Hi, ${KID}!`, 'My, a whole lap already?', 'That kid never gets tired!', 'Again? What lungs!']), bye: tr('Agora a gente vai no Toninho!', "Now we're off to Toninho's!") },
  { people: ['trainer'], from: 0, until: 3, pace: 1.6, box: 0.34, says: tr(['Ei! Tô treinando!', 'Opa, cuidado!'], ['Hey! I\'m training here!', 'Whoa, careful!']), hello: tr(['', 'Bora, bora!', 'Você de novo!'], ['', 'Let\'s go, let\'s go!', 'You again!']), bye: tr('Minha última volta!', 'My last lap!') },
  { people: ['gossip', 'listener'], from: 3, until: 7, pace: 1.35, box: 0.84,
    says: tr(['Menina, nem te conto…', 'Ei, olha por onde anda!', 'A gente nem viu!'], ['Girl, you won\'t believe it…', 'Hey, watch where you\'re going!', 'We didn\'t even see you!']), hello: tr(['Aí eu falei pra ela…', 'Menina, e ele correndo!', 'Olha ele aí outra vez!', 'Gente, que pique!'], ['So I said to her…', 'Girl, he\'s still running!', 'There he is again!', 'Wow, what energy!']), bye: tr(`Boa noite, ${KID}!`, `Good night, ${KID}!`) },
  { people: ['uncle'], from: 4, until: 8, pace: 1.7, box: 0.34, says: tr(['Ô, atenção aí!', 'Opa!'], ['Hey, look out!', 'Whoa!']), hello: tr(['', 'Boa, garoto!', 'Voando baixo!'], ['', 'Nice one, kid!', 'You\'re flying!']), bye: tr('Fui, até amanhã!', "I'm off, see you tomorrow!") },
  { people: ['sweetheart', 'lover'], from: 6, until: 10, pace: 1.05, close: true, box: 0.66,
    says: tr(['Ei, a gente tá namorando!', 'Que susto!'], ['Hey, we\'re on a date!', 'You scared us!']), hello: tr(['Que noite boa, né?', 'Ele ainda tá correndo?', `Vai, ${KID}!`, 'Falta pouco!'], ['Lovely night, isn\'t it?', 'Is he still running?', `Go, ${KID}!`, 'Almost there!']), bye: tr('Falta pouco!', 'Almost there!') },
]

// Metres per second along the track, used to meet the runner at the scripted spot.
const DRIFT = { bike: -3.6, skate: 3, ollie: -2.6, popcorn: 0.55 }

/** The drawings each kind is about to need: clip and side, front first. */
const SCRIPT = {
  bike: [['ride', 0], ['ride', 1]], passer: [['ride', 4]], crosser: [['ride', 2]], skate: [['ride', 4], ['ride', 3]], ollie: [['ride', 0], ['ride', 1]], dog: [['sit', 2], ['trot', 2], ['scratch', 2]],
  ball: [['stand', 2], ['run', 2]], toddler: [['dither', 0], ['toddle', 2], ['toddle', 1], ['toddle', 0]], baby: [['firstSteps', 2], ['plop', 2]], popcorn: [], walkers: [],
}
export function spawn(entry, now, eta, play, strollers = []) {
  const made = kinds[entry.kind](entry)
  for (const [clip, side] of SCRIPT[entry.kind]) cue(made.root.name, clip, side, made.root.scaleOf)
  made.root.children?.forEach((one) => { if (one.isActor) cue(one.name, one.clip, 4) })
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

/*
 * Who is in the square. `home` is the share of the lap where someone plays, `first` the metres where
 * someone who goes round is first met. The same people stay for a few laps, then others take their place.
 * `from` is the lap after which somebody joins, so the track fills up as the run goes on.
 */
const CAST = [
  { kind: 'bike', first: 36 }, { kind: 'bike', first: 205 }, { kind: 'skate', first: 92 },
  { kind: 'crosser', home: 0.045 }, { kind: 'dog', home: 0.13, stays: true }, { kind: 'toddler', home: 0.27 }, { kind: 'ball', home: 0.34 },
  { kind: 'baby', home: 0.41, byDay: true }, { kind: 'skate', home: 0.5 }, { kind: 'dog', home: 0.62, stays: true }, { kind: 'passer', home: 0.74 },
  { kind: 'ollie', home: 0.86 }, { kind: 'ollie', home: 0.94 },
  { kind: 'bike', first: 130, from: 1 }, { kind: 'ollie', home: 0.2, from: 1 }, { kind: 'skate', first: 290, from: 2 },
  { kind: 'ball', home: 0.56, from: 3 }, { kind: 'bike', first: 320, from: 3 }, { kind: 'ollie', home: 0.8, from: 4 },
  { kind: 'bike', first: 170, from: 5 }, { kind: 'crosser', home: 0.44, from: 5 }, { kind: 'skate', first: 60, from: 6 }, { kind: 'ollie', home: 0.68, from: 7 },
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
    const beat = Math.max(0.84, 1.95 - at * 0.00055)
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
      if (due[i] < at + 16 && !(one.byDay && shift > 1) && at >= (one.from ?? 0) * LENGTH && (next < 0 || due[i] < due[next])) next = i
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
    const entry = { at, kind, look, ...ways[kind]() }
    at += v * (kind === 'passer' ? beat + 0.45 : beat + Math.random() * 0.25)
    return { ...entry, next: at }
  }
}
