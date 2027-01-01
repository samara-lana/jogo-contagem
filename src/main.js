import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, DirectionalLight, Group, Mesh, PerspectiveCamera, PCFShadowMap, PlaneGeometry, Points, PointsMaterial, Raycaster, Scene, Vector3,
  WebGLRenderer,
} from 'three'
import { fastest, speedAt } from '../server/pace.js'
import { Actor, cue, direct } from './actor.js'
import { audio } from './audio.js'
import { Batch } from './batch.js'
import { board } from './board.js'
import { FOODS, food, NAMES } from './food.js'
import { BOWL, ground, heightAt, meadow, trackMesh } from './ground.js'
import { hotDog } from './hotdog.js'
import { box, C, canvas, ink, line, on, random, rod } from './ink.js'
import { count, english, switchLanguage, tr } from './language.js'
import { cyclist, dealer, shiftAt, skater, spawn, STROLLS } from './obstacles.js'
import { air, drawn, sheet } from './paint.js'
import { BOWL_WALK, CITY_HALL, FOUNTAIN, metres, PICNIC, ROUND_PLAZA, SKATE_LINE, toWorld } from './plan.js'
import { playing } from './play.js'
import { downstairs, resting } from './resting.js'
import { scenery } from './scenery.js'
import { sign } from './sign.js'
import { evening } from './sky.js'
import { portrait } from './studio.js'
import { at, LANES, LENGTH, outline, place, WIDTH } from './track.js'

const LAPS = 10
const GOAL = LENGTH * LAPS
/** Laps run when Toninho sets up his cart, at dusk. */
const OPENS = 4
const sight = (v) => Math.min(92, Math.max(56, v * 4.4))
const $ = (id) => document.getElementById(id)
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt))
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

const phone = matchMedia('(pointer: coarse)').matches
const renderer = new WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = PCFShadowMap
let ratio = Math.min(devicePixelRatio, 2)

const scene = new Scene()
scene.matrixWorldAutoUpdate = false
const sun = new DirectionalLight()
sun.castShadow = true
sun.shadow.mapSize.setScalar(phone ? 1536 : 2048)
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 34, bottom: -30, near: 1, far: 130 })
sun.shadow.bias = -0.0012
sun.shadow.normalBias = 0.14
scene.add(sun, sun.target)
const camera = new PerspectiveCamera(60, 1, 0.1, 700)

const world = scenery()
scene.add(ground(), trackMesh(), meadow(), world)
const sky = evening(scene, world.userData.lamps)
let hours = 0

const stand = hotDog()
const players = playing()
const sitters = resting()
scene.add(stand, players, sitters, downstairs())
// One lamp keeps the track ahead readable at night; the other lights the cart, then the picnic.
const [ahead, warm] = air.uLamps.value

const TAU = Math.PI * 2
const girl = new Actor('kid', 'run', { scale: 215 })
scene.add(girl)
for (const [clip, side] of [['run', 0], ['run', 4], ['left1', 4], ['left2', 4], ['right1', 4], ['right2', 4], ['flung', 0], ['dazed', 0]]) cue('kid', clip, side, 215)

/** Two hand-inked rows of squares, black on cream or red on cream, `cols` by `rows` of them. */
function chequer(cols, rows, tone, seed) {
  const c = canvas(cols * 64, rows * 64)
  on(c.getContext('2d'), () => {
    const r = random(seed)
    box(0, 0, cols * 64, rows * 64, C.paper)
    const o = () => (r() * 9 - 4.5).toFixed(1)
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if ((i + j) % 2) { const [x, y] = [i * 64, j * 64]; ink(`M${x} ${y}l${o()} ${o()}L${x + 64} ${y}l${o()} ${o()}L${x + 64} ${y + 64}l${o()} ${o()}L${x} ${y + 64}l${o()} ${o()}Z`, tone, 2.4); rod(`M${x + 12} ${y + 18 + r() * 20}l${26 + r() * 14} -5`, 5, '#ffffff30') }
    line(`M3 3H${cols * 64 - 3}V${rows * 64 - 3}H3Z`, 7)
  })
  return drawn(c)
}

function startLine() {
  const cloth = new Mesh(new PlaneGeometry(WIDTH, 0.6).rotateX(-Math.PI / 2).translate(0, 0.045, 0.15), sheet(chequer(10, 2, C.ink, 4), { shaded: true, bias: 1 }))
  cloth.receiveShadow = true
  const mesh = new Group().add(cloth)
  place(mesh, 0, 0)
  return mesh
}
scene.add(startLine())

// The picnic waits on the lawn beside the finish, with city hall behind it.
const picnic = new Group()
const eaters = []
{
  const [x, z] = toWorld(PICNIC)
  picnic.position.set(x, heightAt(x, z), z)
  const b = new Batch()
  const cloth = new Mesh(new PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2).translate(0, 0.06, 0.1), sheet(chequer(6, 6, C.red, 8), { shaded: true, bias: 1 }))
  cloth.receiveShadow = true
  picnic.add(cloth)
  b.box(0.62, 0.34, 0.42, '#d98a3a', [0, 0.24, 0]).box(0.66, 0.06, 0.46, C.rust, [0, 0.42, 0]).ring(0.27, 0.028, C.rust, [0, 0.42, 0], undefined, Math.PI)
  for (const y of [0.16, 0.24, 0.32]) b.box(0.64, 0.02, 0.44, C.yellow, [0, y, 0])
  for (const [px, pz, name] of [[-1.7, 0.2, 'mate0'], [1.2, 0.5, 'mate1'], [-1.05, 1.5, 'mate2'], [0.95, 1.75, 'mate3']]) {
    const p = new Actor(name, 'picnic')
    p.position.set(px, 0, pz)
    p.rotation.y = Math.atan2(-px, -pz)
    picnic.add(p)
    eaters.push(p)
  }
  const teacher = new Actor('teacher', 'wave')
  teacher.position.set(-2.5, 0, 1.9)
  teacher.rotation.y = 2.2
  picnic.add(teacher)
  picnic.userData.teacher = teacher
  b.tube(0.09, 0.11, 0.05, C.plum, [-0.75, 0.13, -0.75]).cone(0.11, 0.09, C.plum, [-0.75, 0.4, -0.75]).ring(0.07, 0.012, C.ink, [-0.75, 0.48, -0.75])
  b.lit = 1
  b.tube(0.08, 0.08, 0.2, '#ffe6a0', [-0.75, 0.25, -0.75])
  picnic.add(b.mesh())
  FOODS.forEach((kind, i) => {
    const item = food(kind)
    item.position.set(Math.cos(i * 1.05) * 0.8, 0.2, Math.sin(i * 1.05) * 0.8)
    item.userData.kind = kind
    picnic.add(item)
  })
  scene.add(picnic)
}

// Kids on wheels all over the square, not only on the track.
const riders = [
  [cyclist, [0], ROUND_PLAZA.center, 7.4, 3.4, 0], [cyclist, [1], ROUND_PLAZA.center, 5.6, 3, 2.6],
  [cyclist, [2], FOUNTAIN, 5.6, 3.2, 1], [skater, [1], FOUNTAIN, 7.4, -3, 4],
  [skater, [3], SKATE_LINE, metres(SKATE_LINE[2]), 3.4, 2],
].map(([build, look, centre, radius, speed, phase]) => {
  const { root, ride } = build(...look)
  root.scaleOf = 94
  scene.add(root)
  const [cx, cz] = toWorld(centre)
  return (dt, t) => {
    const a = phase + (t * speed) / radius
    root.position.set(cx + Math.sin(a) * radius, 0, cz + Math.cos(a) * radius)
    root.position.y = heightAt(root.position.x, root.position.z) + 0.04
    root.rotation.y = a + (speed > 0 ? Math.PI / 2 : -Math.PI / 2)
    if (build === cyclist) ride({}, dt, t, speed * 0.3, 0.9)
    else ride(t * 1.4 + phase)
  }
})

// One carves high and the other rides the transition down inside the bowl.
{
  const wall = new CatmullRomCurve3(BOWL.slice(BOWL_WALK[0], BOWL_WALK[1]).map(([x, z]) => new Vector3(x, 0, z)))
  const [p, way] = [new Vector3(), new Vector3()]
  for (const [look, low] of [[3, 0], [2, 1]]) {
    const { root, ride } = skater(look)
    root.scaleOf = 65
    scene.add(root)
    riders.push((dt, t) => {
      const a = (t / 8.4 + low / 2) * TAU
      const f = 0.5 - 0.5 * Math.cos(a)
      wall.getPointAt(f, p)
      wall.getTangentAt(f, way)
      const pump = 0.5 - 0.5 * Math.cos(f * TAU * 3)
      const inside = low ? 0.85 + 0.44 * pump : 0.09 + 0.58 * pump
      const x = p.x - way.z * inside
      const z = p.z + way.x * inside
      root.position.set(x, heightAt(x, z) + 0.06, z)
      const u = a % TAU
      const turned = (when) => { const k = Math.min(1, Math.max(0, u - when + 0.5)); return k * k * (3 - 2 * k) }
      root.rotation.y = Math.atan2(way.x, way.z) + Math.PI * (turned(Math.PI) + turned(TAU) + turned(0) - 1)
      ride(a * 2)
    })
  }
}

const kernels = (() => {
  const c = canvas(64, 64)
  on(c.getContext('2d'), (p) => { p.translate(32, 33); p.scale(1.5, 1.5); ink('M-12 8Q-20 2 -14 -6Q-13 -15 -4 -13Q3 -20 10 -12Q19 -10 15 0Q18 10 8 12Q0 18 -5 11Q-10 13 -12 8Z', C.paper, 2.6); line('M-5 -2q5 4 10 -2', 2, C.yellow) })
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(120), 3))
  return new Points(geometry, new PointsMaterial({ map: drawn(c), size: 0.17, transparent: true, alphaTest: 0.4 }))
})()
const pops = []
function popcornBurst(origin) {
  pops.length = 0
  for (let i = 0; i < 40; i++) pops.push({ p: origin.clone().setY(1.2), v: new Vector3((Math.random() - 0.5) * 4, 2.5 + Math.random() * 3, (Math.random() - 0.5) * 4) })
}

const game = { state: 'loading', t: 0, s: 0, x: 0, lane: 1, v: 0, time: 0, basket: [], phase: 0, live: [], strollers: [], food: [], lap: 0, finish: 0, fall: 0 }

function setState(state) {
  game.state = state
  document.body.dataset.state = state
}

function clearRun() {
  for (const o of game.live) { scene.remove(o.root); if (o.extra) scene.remove(o.extra) }
  for (const f of game.food) scene.remove(f.mesh)
  const from = Math.min(preview ?? 0, LAPS - 0.25) * LENGTH
  Object.assign(game, { s: from, x: 0, lane: 1, v: 0, time: 0, basket: [], live: [], strollers: [], food: [], fed: from - 60, lap: Math.floor(from / LENGTH), finish: 0, fall: 0, deal: dealer(speedAt, from) })
  STROLLS.forEach((stroll) => { stroll.gone = false })
  stand.userData.couple.visible = from >= OPENS * LENGTH
  if (preview === LAPS) { game.basket = [...FOODS]; game.next = { at: Infinity } } else {
    // The popcorn seller pushes his cart round the square the whole time.
    enter({ kind: 'popcorn', look: 0, side: 1 }, from + 296)
    strollIn(from + 62)
    game.next = game.deal(meetings())
  }
  drawList()
  sway = 0
  girl.lean = 0
  girl.visible = true
}

// ---- people who keep walking round, met again and again

const PACE = { popcorn: 0.55 }

function enter(entry, s) {
  const o = spawn({ ...entry, at: s }, game.t, 0, (name) => audio.play(name))
  Object.assign(o, { stroller: true, stroll: STROLLS[entry.look], met: 0, pace: PACE[entry.kind] ?? o.pace, side: entry.side })
  if (entry.kind === 'popcorn') o.stroll = { until: LAPS + 1, hello: tr(['Olha a pipoca!', '', 'Pipoca quentinha!', '', ''], ['Popcorn here!', '', 'Nice warm popcorn!', '', '']) }
  scene.add(o.root)
  game.live.push(o)
  game.strollers.push(o)
  return o
}

/** Brings in whoever is due by now, `first` metres into the run or else out of sight, never where two would meet. */
function strollIn(first) {
  const lap = game.s / LENGTH
  STROLLS.forEach((stroll, look) => {
    if (stroll.gone || lap < stroll.from || lap >= stroll.until - 0.6 || game.strollers.some((o) => o.stroll === stroll)) return
    const left = ((stroll.until - lap) * LENGTH) / speedAt(game.s + LENGTH)
    for (let s = first ?? game.s + 135; s < game.s + LENGTH - 15; s += 9) {
      const free = game.strollers.every((o) => {
        const gap = (((s - o.s) % LENGTH) + LENGTH) % LENGTH
        const later = gap + (stroll.pace - o.pace) * left
        return Math.min(gap, later) > 30 && Math.max(gap, later) < LENGTH - 30
      })
      if (free) return enter({ kind: 'walkers', look, side: Math.random() < 0.5 ? -1 : 1 }, s)
    }
  })
}

/** Where on the run each of them will be reached. */
const meetings = () => game.strollers.map((o) => {
  const gap = o.s - game.s
  const v = speedAt(game.s + gap / 2)
  return game.s + (gap * v) / (v - o.pace)
})

/** Passed: the same people are now a whole lap ahead, still walking, unless it was time to go. */
function passed(o) {
  o.met++
  if (game.s / LENGTH >= o.stroll.until - 0.05) {
    o.stroll.gone = true
    game.strollers = game.strollers.filter((other) => other !== o)
    if (o.stroll === STROLLS[0]) stand.userData.couple.visible = true
    return false
  }
  o.s += LENGTH
  o.greeted = o.heard = false
  if (Math.random() < 0.5) o.side = -o.side
  return true
}

function greet(o) {
  o.greeted = true
  const { hello, bye, until } = o.stroll
  const words = bye && (o.s + 5) / LENGTH >= until - 0.05 ? bye : hello[o.met % hello.length]
  if (words) say(words, o.root.position, o.root)
}

let placeTimer
function showPlace(name) {
  $('place').textContent = name
  $('place').classList.add('show')
  clearTimeout(placeTimer)
  placeTimer = setTimeout(() => $('place').classList.remove('show'), 2100)
}

let bubbleTimer
const anchor = new Vector3()
let speaker = null
function say(text, position, who = null) {
  speaker = who
  anchor.copy(position).setY(2.1)
  $('bubble').textContent = text
  $('bubble').classList.add('show')
  clearTimeout(bubbleTimer)
  bubbleTimer = setTimeout(() => $('bubble').classList.remove('show'), 1300)
}

let hintTimer
function hint(text, ms) {
  $('hint').textContent = text
  $('hint').classList.add('show')
  clearTimeout(hintTimer)
  hintTimer = setTimeout(() => $('hint').classList.remove('show'), ms)
}

function start() {
  audio.unlock()
  clearRun()
  hours = 0
  if (preview === null) board.begin()
  setState('running')
  hint(phone ? tr('Deslize o dedo para desviar', 'Swipe to dodge') : tr('Use ← e → para desviar', 'Use ← and → to dodge'), 3600)
}

function move(direction) {
  if (game.state !== 'running' || game.finish) return
  const lane = Math.min(2, Math.max(0, game.lane + direction))
  if (lane !== game.lane) audio.play('lane')
  game.lane = lane
}

/** One touch ends the run. */
function crash(o) {
  o.hit = true
  o.root.position.y = 0
  o.root.rotation.x = 0
  game.fall = 0.0001
  game.shove = Math.sign(game.x - o.x) || 1
  audio.play('bump')
  if (o.kind === 'dog') audio.play('bark')
  if (navigator.vibrate) navigator.vibrate([70, 40, 120])
  say(o.says[Math.floor(game.t * 7) % o.says.length], o.root.position)
  if (o.pops) popcornBurst(o.root.position)
  $('place').classList.remove('show')
  $('hint').classList.remove('show')
  setState('fallen')
}

function advance(dt) {
  game.time += dt
  const cruise = speedAt(game.s)
  game.v = ease(game.v, cruise, 2.4, dt)
  const before = Math.floor(game.phase / Math.PI)
  game.s += game.v * dt
  game.phase += dt * (3.5 + game.v * 0.95)
  if (Math.floor(game.phase / Math.PI) !== before) audio.play('step')
  game.x = ease(game.x, LANES[game.lane], 9 + game.v * 0.35, dt)

  while (game.next.at - game.s < sight(game.v) && game.next.at < GOAL - 14) {
    const entry = game.next
    const o = spawn(entry, game.t, (entry.at - game.s) / cruise, (name) => audio.play(name), game.strollers)
    game.next = game.deal(meetings())
    scene.add(o.root)
    if (o.extra) scene.add(o.extra)
    game.live.push(o)
    // One thing for the picnic every now and then, until the basket has one of each.
    const missing = FOODS.filter((kind) => !game.basket.includes(kind))
    if (missing.length && !game.food.length && entry.next < GOAL - 14 && entry.at - game.fed > 120) {
      const kind = missing[Math.floor(Math.random() * missing.length)]
      const spot = { s: (entry.at + entry.next) / 2 + 1, lane: Math.floor(Math.random() * 3), kind, mesh: food(kind) }
      game.fed = spot.s
      spot.mesh.scale.setScalar(1.9)
      place(spot.mesh, spot.s, LANES[spot.lane])
      scene.add(spot.mesh)
      game.food.push(spot)
    }
  }
  strollIn()

  for (const o of game.live) {
    const gap = o.s - game.s
    if (Math.abs(gap) < o.box[1] + 0.12 && Math.abs(o.x - game.x) < o.box[0] + 0.12) return crash(o)
    if (o.stroller && !o.greeted && gap > 0 && gap < Math.max(12, game.v * 1.15)) greet(o)
  }
  game.live = game.live.filter((o) => {
    if (o.s - game.s > -9 || (o.stroller && passed(o))) return true
    scene.remove(o.root)
    if (o.extra) scene.remove(o.extra)
    return false
  })
  game.food = game.food.filter((f) => {
    const gap = f.s - game.s
    if (Math.abs(gap) < 0.7 && Math.abs(LANES[f.lane] - game.x) < 0.62) {
      game.basket.push(f.kind)
      audio.play('pick')
      drawList(f.kind)
      if (FOODS.every((kind) => game.basket.includes(kind))) { showPlace(tr('Cesta completa!', 'Basket full!')); audio.play('lap') }
      scene.remove(f.mesh)
      return false
    }
    if (gap < -6) { scene.remove(f.mesh); return false }
    return true
  })

  const lap = Math.floor(game.s / LENGTH)
  if (lap > game.lap && lap < LAPS) {
    game.lap = lap
    showPlace(lap === LAPS - 1 ? tr('Última volta!', 'Last lap!') : lap === OPENS ? tr('Abriu o lendário Hot Dog do Toninho!', "Toninho's legendary hot dogs are open!") : tr(`Volta ${lap + 1}: mais rápido!`, `Lap ${lap + 1}: faster!`))
    audio.play('lap')
  }
  if (game.s >= GOAL) arrive()
}

function arrive() {
  game.finish = 0.0001
  game.from = girl.position.clone()
  audio.play('finish')
  $('place').classList.remove('show')
  $('hint').classList.remove('show')
  picnic.children.forEach((item) => { if (item.userData.kind) item.visible = game.basket.includes(item.userData.kind) })
  for (const o of game.live) { scene.remove(o.root); if (o.extra) scene.remove(o.extra) }
  game.live = game.strollers = []
  setState('arriving')
}

const VERDICTS = [
  [0.35, tr('Já?!', 'Already?!')], [1, tr('Nem uma volta!', 'Not even a lap!')], [2, tr('Pegando o jeito', 'Getting the hang of it')],
  [4, tr('Tá com fôlego!', 'Good lungs!')], [7, tr('Que pique!', 'What a pace!')], [LAPS, tr('Quase lá!', 'So close!')],
]

function showResult() {
  const won = game.s >= GOAL
  const metres = Math.floor(Math.min(game.s, GOAL))
  const laps = Math.min(LAPS, Math.floor(game.s / LENGTH))
  $('verdict').textContent = won ? tr('Dez voltas!', 'Ten laps!') : VERDICTS.find(([limit]) => game.s / LENGTH < limit)[1]
  $('r-laps').textContent = `${laps}/${LAPS}`
  $('r-far').textContent = `${count(metres)} m`
  $('r-food').textContent = `${game.basket.length}/${FOODS.length}`
  setState('result')
  $('ranking').replaceChildren()
  if (preview !== null) {
    $('join').hidden = $('rename').hidden = true
    $('record').textContent = won ? tr('É assim que termina para quem completa as 10 voltas.', 'This is how it ends if you finish all 10 laps.') : ''
    $('note').textContent = tr('Você começou do meio, então esta não vale para o placar.', "You started partway, so this one doesn't count for the leaderboard.")
    preview = null
    history.replaceState(null, '', location.pathname)
    return
  }
  const missing = FOODS.filter((kind) => !game.basket.includes(kind)).map((kind) => NAMES[kind])
  const best = Number(localStorage.getItem('best-metres')) || 0
  const left = missing.join(', ').replace(/, ([^,]*)$/, tr(' e $1', ' and $1'))
  const picnicked = tr(
    `Chegou pro piquenique em ${clock(game.time)}${left ? `. Faltou ${left}.` : ' com a cesta completa!'}`,
    `You made it to the picnic in ${clock(game.time)}${left ? `. Missing: ${left}.` : ' with a full basket!'}`,
  )
  const beaten = best ? tr(`Novo recorde! O anterior era ${count(best)} m.`, `New record! The last one was ${count(best)} m.`) : tr('Primeiro recorde registrado.', 'Your first record is set.')
  $('record').textContent = won ? picnicked : metres > best ? beaten : tr(`Seu recorde é ${count(best)} m.`, `Your record is ${count(best)} m.`)
  if (metres > best) localStorage.setItem('best-metres', metres)
  game.score = [metres, Math.max(game.time, fastest(metres))]
  $('nickname').value = board.name
  if (board.name) submit(board.name)
  else { askName(tr('Coloque um apelido para entrar no placar', 'Pick a nickname to join the leaderboard')); peek() }
}

// ---- leaderboard

const PROBLEMS = {
  name: tr('Esse apelido não dá. Tente outro.', "That nickname won't do. Try another one."),
  taken: tr('Esse apelido já tem dono. Tente outro.', 'That nickname is taken. Try another one.'),
  slow: tr('Calma! Tente de novo daqui a um minuto.', 'Easy! Try again in a minute.'),
  run: tr('Não deu para conferir essa corrida.', "This run couldn't be checked."),
  offline: tr('O placar não respondeu. Seu recorde ficou guardado aqui.', "The leaderboard didn't answer. Your record is saved here."),
}

function askName(text) {
  $('join').hidden = false
  $('rename').hidden = true
  $('note').textContent = text
}

const score = ({ metres, seconds }) => (metres >= Math.floor(GOAL) ? tr(`10 voltas em ${clock(seconds)}`, `10 laps in ${clock(seconds)}`) : `${count(metres)} m`)

function row(rank, entry, you) {
  const li = document.createElement('li')
  li.classList.toggle('you', Boolean(you))
  for (const text of [tr(`${rank}º`, `${rank}.`), entry.name, score(entry)]) li.appendChild(document.createElement('span')).textContent = text
  return li
}

function drawRanking(list, { top, you }, length) {
  const rows = top.slice(0, length).map((entry, i) => row(i + 1, entry, entry.you))
  if (you && you.rank > length) rows.push(row(you.rank, you, true))
  list.replaceChildren(...rows)
}

/** The leaderboard as it stands, for whoever isn't on it yet or whose run couldn't be sent. */
async function peek() {
  const mine = game.score
  const answer = await board.top()
  if (game.score !== mine || game.state !== 'result' || answer.error || $('ranking').children.length) return
  drawRanking($('ranking'), answer, 3)
}

async function submit(name) {
  const mine = game.score
  $('join').hidden = true
  $('note').textContent = tr('Conferindo o placar…', 'Checking the leaderboard…')
  const answer = await board.send(name, ...mine)
  if (game.score !== mine || game.state !== 'result') return
  if (answer.error) {
    if (['name', 'taken'].includes(answer.error)) askName(PROBLEMS[answer.error])
    else $('note').textContent = PROBLEMS[answer.error] ?? PROBLEMS.offline
    peek()
    return
  }
  board.name = name
  $('rename').hidden = false
  const { you: { rank }, total } = answer
  const first = total > 1 ? tr('Você está em primeiro!', "You're in first place!") : tr('Você abriu o placar!', "You're the first on the leaderboard!")
  $('note').textContent = rank === 1 ? first : tr(`Você está em ${rank}º de ${total}.`, `You're number ${rank} of ${total}.`)
  drawRanking($('ranking'), answer, 3)
}

$('join').onsubmit = (e) => {
  e.preventDefault()
  const name = $('nickname').value.trim()
  $('nickname').blur()
  if (name) submit(name)
}
$('rename').onclick = () => { askName(tr('Qual vai ser o apelido?', 'What will your nickname be?')); $('nickname').focus() }

$('open-board').onclick = async () => {
  setState('board')
  $('all').replaceChildren()
  $('all-note').textContent = tr('Buscando o placar…', 'Loading the leaderboard…')
  const answer = await board.top()
  const crowd = answer.total > 1 ? tr('pessoas já correram', 'people have run so far') : tr('pessoa já correu', 'person has run so far')
  $('all-note').textContent = answer.error
    ? tr('O placar não respondeu. Tente de novo daqui a pouco.', "The leaderboard didn't answer. Try again in a bit.")
    : answer.total ? `${answer.total} ${crowd}` : tr('Ninguém correu ainda. Abra o placar!', 'Nobody has run yet. Be the first!')
  if (!answer.error) drawRanking($('all'), answer, 10)
}
$('close-board').onclick = () => setState('title')

// ---- the picnic list on screen

const list = $('list')
const icons = {}
/** The same drawings that wait on the track. */
function drawIcons() {
  for (const kind of FOODS) {
    icons[kind] = portrait(`food-${kind}`, 'show', 0, 0, 96)
    list.append(icons[kind])
  }
}

function drawList(just) {
  for (const kind of FOODS) {
    icons[kind].classList.toggle('got', game.basket.includes(kind))
    icons[kind].classList.toggle('up', kind === just)
  }
}

// ---- what is drawn each frame

const eye = new Vector3()
const look = new Vector3()
const wantedEye = new Vector3()
const wantedLook = new Vector3()

/** How far he has thrown himself sideways, -1 to 1: quick to go, slower to straighten up. Only for the drawing. */
let sway = 0
function poseRunner(dt) {
  place(girl, game.s, game.x)
  girl.position.y = 0.05
  const aside = LANES[game.lane] - game.x
  const going = Math.abs(aside) > 0.3 ? Math.sign(aside) : 0
  sway = ease(sway, going, going ? 26 : 10, dt)
  const far = Math.abs(sway) > 0.62 ? 2 : Math.abs(sway) > 0.2 ? 1 : 0
  girl.flip = false
  girl.close = 4
  girl.show(far ? `${sway > 0 ? 'right' : 'left'}${far}` : 'run', game.phase / TAU)
  girl.lean = sway * 0.08
}

/** Bounces off, lands sitting, and the pumpkin keeps wobbling. */
function frameFall(dt) {
  game.fall += dt
  const f = Math.min(1, game.fall / 0.55)
  place(girl, game.s - f * 1.7, game.x + game.shove * f * 0.35)
  girl.position.y = 0.05 + Math.sin(f * Math.PI) * 0.75
  girl.rotation.y += Math.PI * f * 0.86
  girl.flip = f < 1 && game.shove < 0
  girl.close = f < 1 ? null : 0
  girl.air = girl.position.y - 0.05
  girl.show(f < 1 ? 'flung' : 'dazed', f < 1 ? 0 : game.fall * 1.1)
  girl.lean = f < 1 ? -game.shove * Math.sin(f * Math.PI) * 0.5 : Math.sin(game.fall * 9) * 0.1 * Math.exp(-(game.fall - 0.55) * 2)
  const here = at(game.s)
  const beside = game.x + game.shove * 0.35
  wantedEye.set(here.x - here.tx * 6.6 - here.tz * beside, 2.5, here.z - here.tz * 6.6 + here.tx * beside)
  wantedLook.set(here.x - here.tz * beside, camera.aspect > 1 ? 0.3 : -0.5, here.z + here.tx * beside)
  eye.lerp(wantedEye, 1 - Math.exp(-5 * dt))
  look.lerp(wantedLook, 1 - Math.exp(-6 * dt))
  if (game.state === 'fallen' && game.fall > 1.15) showResult()
}

const [hallX, hallZ] = toWorld(CITY_HALL.entrance)
const OUT = [0.802, -0.598]

function frameTitle(dt) {
  // Front of city hall, runner warming up on the far side of the street.
  const wide = camera.aspect > 1
  const x = hallX + OUT[0] * 35
  const z = hallZ + OUT[1] * 35
  const y = heightAt(x, z)
  girl.position.set(x, y + 0.02, z)
  girl.rotation.y = Math.atan2(OUT[0], OUT[1])
  girl.visible = true
  girl.flip = false
  girl.close = null
  girl.air = 0
  girl.lean = 0
  girl.show('run', (game.t * 9) / TAU)
  const sway = Math.sin(game.t * 0.25) * 0.6
  const back = wide ? 5.6 : 7.6
  const side = wide ? 1.9 : 0.15
  wantedEye.set(x + OUT[0] * back - OUT[1] * (sway * 0.5) - 0.598 * side, y + 1.25, z + OUT[1] * back + OUT[0] * (sway * 0.5) - 0.802 * side)
  wantedLook.set(x - OUT[0] * 6 - 0.598 * side, y + (wide ? 2.4 : 0.62), z - OUT[1] * 6 - 0.802 * side)
  eye.copy(wantedEye)
  look.copy(wantedLook)
}

function frameRun(dt) {
  const wide = camera.aspect > 1
  // Stay on the line from the point ahead through the runner, so bends never push her off screen.
  const here = at(game.s)
  const ahead = at(game.s + 7)
  const reach = Math.hypot(ahead.x - here.x, ahead.z - here.z)
  const [dx, dz] = [(ahead.x - here.x) / reach, (ahead.z - here.z) / reach]
  const behind = wide ? 5.2 : 5.3
  const lag = game.x * 0.62
  wantedEye.set(here.x - dx * behind - dz * lag, wide ? 2.9 : 3.05, here.z - dz * behind + dx * lag)
  wantedLook.set(here.x + dx * 9 - dz * lag * 0.7, wide ? 1.05 : 1.5, here.z + dz * 9 + dx * lag * 0.7)
  if (game.time < 0.05) { eye.copy(wantedEye); look.copy(wantedLook) }
  eye.lerp(wantedEye, 1 - Math.exp(-16 * dt))
  look.lerp(wantedLook, 1 - Math.exp(-13 * dt))
}

function frameFinish(dt) {
  game.finish += dt
  const f = Math.min(1, game.finish / 1.5)
  const p = picnic.position
  const seat = new Vector3(p.x + 0.08, p.y, p.z + 1.72)
  girl.visible = true
  girl.flip = false
  girl.close = null
  girl.air = 0
  girl.lean = 0
  if (f < 1) {
    // round the blanket to the free place on the far side
    const bend = new Vector3(p.x + 3, p.y, p.z + 1.2)
    const before = girl.position.clone()
    girl.position.set(...['x', 'y', 'z'].map((k) => game.from[k] * (1 - f) ** 2 + 2 * bend[k] * f * (1 - f) + seat[k] * f * f))
    girl.rotation.y = Math.atan2(girl.position.x - before.x, girl.position.z - before.z)
    game.phase += dt * 11
    girl.show('run', game.phase / TAU)
  } else {
    girl.position.copy(seat)
    girl.rotation.y = Math.PI
    girl.show('cheer', game.t * (game.finish < 3.4 ? 1.4 : 0.7))
  }
  const drift = Math.sin(game.t * 0.2) * 0.5
  const wide = camera.aspect > 1
  wantedEye.set(p.x - 0.7 + drift, p.y + (wide ? 2.6 : 3.5), p.z - (wide ? 6.4 : 8.2))
  wantedLook.set(p.x + (wide ? -2 : 0.15), p.y + (wide ? 0.9 : -1.75), p.z + 2)
  eye.lerp(wantedEye, 1 - Math.exp(-2.6 * dt))
  look.lerp(wantedLook, 1 - Math.exp(-3 * dt))
  if (game.state === 'arriving' && game.finish > 2.9) showResult()
}

function drawPops(dt) {
  kernels.visible = pops.length > 0
  const spots = kernels.geometry.getAttribute('position')
  pops.forEach((k, i) => {
    k.v.y -= 11 * dt
    k.p.addScaledVector(k.v, dt)
    if (k.p.y < 0.08) { k.p.y = 0.08; k.v.set(k.v.x * 0.5, Math.abs(k.v.y) * 0.3, k.v.z * 0.5) }
    spots.setXYZ(i, k.p.x, k.p.y, k.p.z)
  })
  spots.needsUpdate = true
}

function drawHud() {
  $('time').textContent = `${tr('Volta', 'Lap')} ${Math.min(LAPS, Math.floor(game.s / LENGTH) + 1)}/${LAPS}`
  $('far').textContent = `${count(Math.floor(game.s))} m`
  const u = (game.s % LENGTH) / LENGTH
  const [x, z] = [at(game.s).x, at(game.s).z]
  dot.setAttribute('cx', x)
  dot.setAttribute('cy', z)
  done.setAttribute('stroke-dasharray', `${u} 1`)
  map.classList.toggle('last', game.s >= GOAL - LENGTH)
}

const map = $('map')
const xs = outline.map(([x]) => x)
const zs = outline.map(([, z]) => z)
map.setAttribute('viewBox', `${Math.min(...xs) - 9} ${Math.min(...zs) - 9} ${Math.max(...xs) - Math.min(...xs) + 18} ${Math.max(...zs) - Math.min(...zs) + 18}`)
const d = `M${outline.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`
map.innerHTML = `<path class="edge" d="${d}"/><path class="path" d="${d}"/><path class="done" pathLength="1" d="${d}"/><circle class="dot" r="9"/>`
const done = map.querySelector('.done')
const dot = map.querySelector('.dot')

const WHEELS = { skate: 'roll', ollie: 'roll', bike: 'bike', passer: 'bike', crosser: 'bike' }
const CHILDREN = ['ball', 'toddler', 'baby']

/** Tells the mixer where the runner is and what is about to go by. */
function listen() {
  const here = at(game.s)
  const wheels = { roll: [0, 0], bike: [0, 0] }
  for (const o of game.live) {
    const gap = Math.abs(o.s - game.s)
    const pan = Math.max(-0.8, Math.min(0.8, (o.x - game.x) / 3))
    const kind = WHEELS[o.kind]
    if (kind && o.root.visible && 1 - gap / 22 > wheels[kind][0]) wheels[kind] = [1 - gap / 22, pan]
    if (!o.heard && gap < 13 && game.state === 'running') {
      o.heard = true
      if (CHILDREN.includes(o.kind)) audio.play('laugh', pan)
      if (o.kind === 'ollie') audio.play('trick', pan)
    }
  }
  const [x, z] = game.finish ? [picnic.position.x, picnic.position.z] : [here.x, here.z]
  audio.hear({ x, z, tx: here.tx, tz: here.tz, dark: sky.dark, wheels, t: game.t })
}

function step(dt) {
  game.t += dt
  if (game.state === 'title' || game.state === 'board') frameTitle(dt)
  hours = ease(hours, ['title', 'board'].includes(game.state) ? 0 : Math.min(LAPS, game.s / LENGTH), 4, dt)
  sky.set(hours)
  listen()
  const runnerAt = game.state === 'title' || game.state === 'board' ? girl.position : at(game.s)
  const shift = shiftAt(game.s)
  players.userData.update(game.t, shift, runnerAt)
  sitters.userData.update(shift, runnerAt)
  world.userData.fountain(game.t, sky.dark)
  stand.visible = hours > OPENS - 0.5
  if (stand.visible) stand.userData.update(game.t)
  if (game.state === 'running') {
    advance(dt)
    if (game.state === 'running') { poseRunner(dt); frameRun(dt); drawHud() }
  }
  if (game.fall) frameFall(dt)
  else if (game.finish) frameFinish(dt)
  for (const o of game.live) {
    if (o.hit) continue
    o.update(o, dt, game.t, o.s - game.s, game.v, game.x)
    // Beside the track the ground goes up and down.
    if (Math.abs(o.x) > 2.6) o.root.position.y = heightAt(o.root.position.x, o.root.position.z)
  }
  for (const f of game.food) {
    f.mesh.position.y = 0.72 + Math.sin(game.t * 4 + f.s) * 0.09
    f.mesh.show('track', game.t * 1.4 + f.s)
  }
  eaters.forEach((p, i) => p.show('picnic', game.t * 0.32 + i * 0.27))
  picnic.userData.teacher.show('wave', (game.t * 7) / TAU)
  for (const roll of riders) roll(dt, game.t)
  world.userData.flow.value += dt * 0.9
  drawPops(dt)
}

const spotlit = new Vector3()
function render() {
  camera.position.copy(eye)
  camera.lookAt(look)
  const focus = game.state === 'title' || game.state === 'board' ? girl.position : game.finish ? picnic.position : (({ x, z }) => new Vector3(x, 0, z))(at(game.s + 14))
  sun.target.position.copy(focus)
  sun.position.copy(focus).add(new Vector3(...sky.from))
  const front = at(game.s + 1)
  ahead.set(front.x, 4.6, front.z, sky.dark * 0.2)
  if (game.finish) spotlit.copy(picnic.position).add({ x: -0.6, y: 2.3, z: -1.6 })
  else stand.localToWorld(spotlit.set(4, 3, 3))
  warm.set(spotlit.x, spotlit.y, spotlit.z, game.finish || stand.visible ? sky.dark * (game.finish ? 0.55 : 0.9) : 0)
  scene.updateMatrixWorld()
  direct(renderer, scene, camera, Boolean(game.manual))
  renderer.render(scene, camera)
  if ($('bubble').classList.contains('show')) {
    const p = (speaker ? anchor.copy(speaker.position).setY(2.1) : anchor).clone().project(camera)
    const half = $('bubble').offsetWidth / 2
    const x = Math.min(innerWidth - half - 12, Math.max(half + 12, (p.x * 0.5 + 0.5) * innerWidth))
    const y = Math.min(innerHeight * 0.62, Math.max(190, (0.5 - p.y * 0.5) * innerHeight))
    $('bubble').style.transform = `translate(${x - half}px, ${p.z < 1 ? y - 50 : innerHeight * 0.55}px)`
  }
}

let last = 0
let slow = 0
function loop(time) {
  requestAnimationFrame(loop)
  const dt = Math.min(0.05, (time - last) / 1000)
  // Drop resolution once or twice when the device can't keep up.
  if (game.state === 'running' && time - last > 24 && time - last < 200) { if (++slow > 50 && ratio > 1) { ratio = Math.max(1, ratio - 0.4); slow = 0; resize() } }
  else slow = Math.max(0, slow - 1)
  last = time
  if (game.state === 'paused' || game.manual) return
  step(dt)
  render()
}

function resize() {
  renderer.setPixelRatio(ratio)
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight
  camera.fov = camera.aspect > 1 ? 52 : 63
  camera.updateProjectionMatrix()
  air.uPixel.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / renderer.domElement.height
  if (game.state === 'paused') render()
}
addEventListener('resize', resize)

// ---- input

function pause() {
  if (game.state !== 'running') return
  setState('paused')
  audio.suspend()
}
function resume() {
  setState('running')
  audio.resume()
}

let touch = null
$('view').addEventListener('pointerdown', (e) => { touch = { id: e.pointerId, x: e.clientX, moved: false } })
addEventListener('pointermove', (e) => {
  if (!touch || e.pointerId !== touch.id) return
  const dx = e.clientX - touch.x
  if (Math.abs(dx) > (touch.moved ? 64 : 26)) {
    move(Math.sign(dx))
    touch.x = e.clientX
    touch.moved = true
  }
})
addEventListener('pointerup', (e) => {
  if (touch && !touch.moved && e.pointerId === touch.id) move(e.clientX < innerWidth / 2 ? -1 : 1)
  touch = null
})
addEventListener('pointercancel', () => { touch = null })
addEventListener('contextmenu', (e) => e.preventDefault())
addEventListener('keydown', (e) => {
  if (e.repeat || e.target.tagName === 'INPUT') return
  if (['ArrowLeft', 'a', 'A'].includes(e.key)) move(-1)
  if (['ArrowRight', 'd', 'D'].includes(e.key)) move(1)
  if (['Escape', 'p', 'P'].includes(e.key)) (game.state === 'paused' ? resume : pause)()
  if ([' ', 'Enter'].includes(e.key) && e.target.tagName !== 'BUTTON') {
    if (game.state === 'title' || game.state === 'result') start()
    else if (game.state === 'paused') resume()
  }
})
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })

const speakerIcon = (muted) => `<svg viewBox="0 0 24 24"><path d="M2.4 9.3l.4 5.9 4.4-.3L12.600 19.600 12 4.200 6.800 8.800z"/>${muted ? '<path d="M15.300 9.200L21.400 15.300M21 8.700L15 15.600" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M15.200 8.600Q17.600 12 15 15.600M18 5.600Q22.600 11.500 17.700 18.600" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'}</svg>`
function drawSpeaker() {
  $('sound').innerHTML = speakerIcon(audio.muted)
  $('sound').setAttribute('aria-label', audio.muted ? tr('Ligar o som', 'Turn sound on') : tr('Desligar o som', 'Turn sound off'))
}
drawSpeaker()
$('sound').onclick = () => { audio.toggle(); drawSpeaker() }
$('pause').onclick = pause
$('resume').onclick = resume
$('start').onclick = start
$('language').onclick = switchLanguage
if (english) {
  $('language').textContent = 'Português'
  $('language').lang = 'pt-BR'
  $('nickname').placeholder = 'Your nickname'
  $('privacy').href += '#english'
}
$('again').onclick = start

// `#volta5` starts on the fifth lap and `#fim` just before the picnic, to look around; neither counts.
let preview = null
function readPreview() {
  const lap = location.hash.match(/^#volta(\d+)$/)
  preview = location.hash === '#fim' ? LAPS : lap ? Math.min(LAPS, Math.max(1, Number(lap[1]))) - 1 : null
  $('start').textContent = preview === LAPS ? tr('Ver o final', 'See the ending') : preview === null ? tr('Correr', 'Run') : tr(`Correr da volta ${preview + 1}`, `Run from lap ${preview + 1}`)
}
addEventListener('hashchange', () => { if (location.hash !== '#playtest') { readPreview(); setState('title') } })
readPreview()

drawIcons()
sign($('sign'))
resize()
setState('title')
requestAnimationFrame(loop)

if (location.hash === '#playtest') window.playtest = { GOAL, game, step, render, start, move, camera, renderer, LANES, scene, eye, look, sky, stand, LENGTH, world, audio, trackAt: at, meetings, food, FOODS, picnic, raycaster: () => new Raycaster(), spawn }
