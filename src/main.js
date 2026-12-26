import '@fontsource-variable/grandstander'
import {
  Color, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, PerspectiveCamera, PCFShadowMap, Scene,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three'
import { audio } from './audio.js'
import { Batch, toon } from './batch.js'
import { FOODS, food, PICKUPS } from './food.js'
import { ground, heightAt, trackMesh } from './ground.js'
import { SCRIPT, spawn } from './obstacles.js'
import { person, runner, sit, stride } from './people.js'
import { CITY_HALL, PICNIC, toWorld } from './plan.js'
import { scenery } from './scenery.js'
import { at, LANES, LENGTH, outline, place, WIDTH } from './track.js'

const LAPS = 2
const GOAL = LENGTH * LAPS
const SIGHT = 58
const $ = (id) => document.getElementById(id)
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt))
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

const phone = matchMedia('(pointer: coarse)').matches
const renderer = new WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = PCFShadowMap
let ratio = Math.min(devicePixelRatio, 2)

const scene = new Scene()
scene.background = new Color(0x79c0ee)
scene.fog = new Fog(0xb9dcef, 90, 360)
scene.add(new HemisphereLight(0xe6f1ff, 0xb5a98c, 1.8))
const sun = new DirectionalLight(0xfff6e6, 2.35)
sun.castShadow = true
sun.shadow.mapSize.setScalar(phone ? 1536 : 2048)
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 34, bottom: -30, near: 1, far: 130 })
sun.shadow.bias = -0.0012
sun.shadow.normalBias = 0.14
scene.add(sun, sun.target)
const camera = new PerspectiveCamera(60, 1, 0.1, 700)

const world = scenery()
scene.add(ground(), trackMesh(), world)

const girl = runner()
scene.add(girl.root)

function startLine() {
  const b = new Batch()
  for (let i = 0; i < 10; i++) for (const row of [0, 1]) b.box(WIDTH / 10, 0.02, 0.3, (i + row) % 2 ? 0xffffff : 0x1b2a41, [(i + 0.5) * (WIDTH / 10) - WIDTH / 2, 0.05, row * 0.3])
  const mesh = b.mesh({ cast: false, receive: true })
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
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) b.box(0.42, 0.03, 0.42, (i + j) % 2 ? 0xfbf6ec : 0xd9352f, [(i - 2.5) * 0.42, 0.05, (j - 2.5) * 0.42])
  b.box(0.62, 0.34, 0.42, 0xb9803f, [0, 0.24, 0]).box(0.66, 0.05, 0.46, 0x99662d, [0, 0.42, 0]).ring(0.27, 0.025, 0x99662d, [0, 0.42, 0], undefined, Math.PI)
  picnic.add(b.mesh({ receive: true }))
  const crowd = [
    [-1.7, 0.2, 1.1, { h: 1.3, hairStyle: 'curly', skin: 3 }], [1.7, -0.1, -1.4, { h: 1.34, hairStyle: 'pigtails', skin: 2, hairColor: 0x6b3d1e }],
    [-1.05, 1.5, 2.5, { h: 1.28, hairStyle: 'short', skin: 0 }], [1.2, 1.5, -2.6, { h: 1.36, hairStyle: 'long', skin: 4, hairColor: 0x9a5a2a }],
  ]
  for (const [px, pz, turn, look] of crowd) {
    const p = person({ head: 0.215, top: 0xf6f4ee, bottom: 0x1f4f8f, stripe: 0x1f4f8f, trousers: false, ...look })
    p.root.position.set(px, 0, pz)
    p.root.rotation.y = Math.atan2(-px, -pz)
    picnic.add(p.root)
    eaters.push(p)
  }
  const teacher = person({ h: 1.7, skin: 1, hairStyle: 'bun', hairColor: 0x3a2016, top: 0x35847a, bottom: 0x3d4a63, cap: 0xf0b23a })
  teacher.root.position.set(-2.5, 0, 1.9)
  teacher.root.rotation.y = 2.2
  picnic.add(teacher.root)
  picnic.userData.teacher = teacher
  FOODS.forEach((kind, i) => {
    const item = food(kind)
    item.position.set(Math.cos(i * 1.05) * 0.8, 0.2, Math.sin(i * 1.05) * 0.8)
    item.userData.kind = kind
    picnic.add(item)
  })
  scene.add(picnic)
}

const kernels = new InstancedMesh(new SphereGeometry(0.06, 6, 5), toon({ color: 0xfff3c4 }), 40)
kernels.frustumCulled = false
kernels.visible = false
scene.add(kernels)
const pops = []
function popcornBurst(origin) {
  pops.length = 0
  for (let i = 0; i < 40; i++) pops.push({ p: origin.clone().setY(1.2), v: new Vector3((Math.random() - 0.5) * 4, 2.5 + Math.random() * 3, (Math.random() - 0.5) * 4) })
}

const PLACES = [
  [0.02, 'Prefeitura de Contagem'], [0.2, 'Busto do Tancredo Neves'], [0.3, 'Playground'], [0.475, 'Quadras'],
  [0.675, 'Fonte e cascata'], [0.8, 'Coreto'], [0.9, 'Pista de skate'],
]

const game = { state: 'loading', t: 0, s: 0, x: 0, lane: 1, v: 0, time: 0, bumps: 0, basket: [], stun: 0, safe: 0, phase: 0, next: 0, live: [], food: [], shown: -1, finish: 0 }

function setState(state) {
  game.state = state
  document.body.dataset.state = state
}

function clearRun() {
  for (const o of game.live) { scene.remove(o.root); if (o.extra) scene.remove(o.extra) }
  for (const f of game.food) scene.remove(f.mesh)
  Object.assign(game, { s: 0, x: 0, lane: 1, v: 0, time: 0, bumps: 0, basket: [], stun: 0, safe: 0, next: 0, live: [], food: [], nextFood: 0, shown: -1, finish: 0, swing: 0 })
  girl.body.rotation.set(0, 0, 0)
  girl.legs.concat(girl.arms).forEach((part) => Object.values(part).forEach((g) => g.rotation.set(0, 0, 0)))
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
function say(text, position) {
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
  setState('running')
  hint(phone ? 'Deslize o dedo para desviar' : 'Use ← e → para desviar', 3600)
}

function move(direction) {
  if (game.state !== 'running' || game.finish) return
  const lane = Math.min(2, Math.max(0, game.lane + direction))
  if (lane !== game.lane) audio.play('lane')
  game.lane = lane
}

function bump(o) {
  game.bumps++
  game.stun = 1.25
  game.safe = 2.3
  o.hit = true
  audio.play('bump')
  if (o.kind === 'dog') audio.play('bark')
  if (navigator.vibrate) navigator.vibrate(60)
  say(o.says[game.bumps % o.says.length], o.root.position)
  if (o.pops) popcornBurst(o.root.position)
  // hop to whichever side has room
  if (Math.abs(LANES[game.lane] - o.x) < o.box[0] + 0.3) game.lane = o.x > 0 ? 0 : 2
}

function advance(dt) {
  game.time += dt
  const cruise = 8.2 + 1.9 * Math.min(1, game.s / (GOAL * 0.8))
  game.stun = Math.max(0, game.stun - dt)
  game.safe = Math.max(0, game.safe - dt)
  game.v = game.stun > 0.55 ? ease(game.v, 1.2, 14, dt) : ease(game.v, cruise, game.stun ? 1.5 : 2.4, dt)
  const before = Math.floor(game.phase / Math.PI)
  game.s += game.v * dt
  game.phase += dt * (3.5 + game.v * 0.95)
  if (Math.floor(game.phase / Math.PI) !== before) audio.play('step')
  game.x = ease(game.x, LANES[game.lane], 11, dt)

  while (game.next < SCRIPT.length && SCRIPT[game.next].at - game.s < SIGHT) {
    const entry = SCRIPT[game.next++]
    const o = spawn(entry, game.t, (entry.at - game.s) / cruise, (name) => audio.play(name))
    scene.add(o.root)
    if (o.extra) scene.add(o.extra)
    game.live.push(o)
  }
  while (game.nextFood < PICKUPS.length && PICKUPS[game.nextFood].s - game.s < SIGHT) {
    const item = PICKUPS[game.nextFood++]
    const mesh = food(item.kind)
    mesh.scale.setScalar(1.7)
    place(mesh, item.s, LANES[item.lane])
    scene.add(mesh)
    game.food.push({ ...item, mesh })
  }

  for (const o of game.live) {
    const gap = o.s - game.s
    if (!game.safe && !o.hit && !game.finish && Math.abs(gap) < o.box[1] + 0.22 && Math.abs(o.x - game.x) < o.box[0] + 0.2) bump(o)
  }
  game.live = game.live.filter((o) => {
    if (o.s - game.s > -9) return true
    scene.remove(o.root)
    if (o.extra) scene.remove(o.extra)
    return false
  })
  game.food = game.food.filter((f) => {
    const gap = f.s - game.s
    if (Math.abs(gap) < 0.7 && Math.abs(LANES[f.lane] - game.x) < 0.62) {
      game.basket.push(f.kind)
      audio.play('pick')
      $('basket').classList.remove('up')
      void $('basket').offsetWidth
      $('basket').classList.add('up')
      scene.remove(f.mesh)
      return false
    }
    if (gap < -6) { scene.remove(f.mesh); return false }
    return true
  })

  const lapped = game.s / LENGTH
  const index = Math.floor(lapped) * PLACES.length + PLACES.filter(([u]) => u <= lapped % 1).length - 1
  if (index > game.shown && lapped < LAPS) {
    game.shown = index
    if (index >= PLACES.length && index % PLACES.length === 0) showPlace('Última volta!')
    else showPlace(PLACES[index % PLACES.length][1])
  }
  if (game.s >= GOAL) arrive()
}

function arrive() {
  game.finish = 0.0001
  game.from = girl.root.position.clone()
  audio.play('finish')
  $('place').classList.remove('show')
  picnic.children.forEach((item) => { if (item.userData.kind) item.visible = game.basket.includes(item.userData.kind) })
  for (const o of game.live) { scene.remove(o.root); if (o.extra) scene.remove(o.extra) }
  game.live = []
  setState('arriving')
}

function showResult() {
  const total = PICKUPS.length
  const { bumps, basket, time } = game
  $('verdict').textContent = bumps === 0 ? 'Volta perfeita!' : bumps < 4 ? 'Chegou pro piquenique!' : 'Chegou toda descabelada!'
  $('r-time').textContent = clock(time)
  $('r-bumps').textContent = bumps
  $('r-food').textContent = `${basket.length}/${total}`
  const seconds = Math.floor(time)
  const best = Number(localStorage.getItem('best')) || Infinity
  $('record').textContent = seconds < best ? (best === Infinity ? 'Primeiro tempo registrado.' : `Novo recorde! O anterior era ${clock(best)}.`) : `Seu recorde é ${clock(best)}.`
  if (seconds < best) localStorage.setItem('best', seconds)
  setState('result')
}

// ---- what is drawn each frame

const eye = new Vector3()
const look = new Vector3()
const wantedEye = new Vector3()
const wantedLook = new Vector3()

function poseRunner() {
  const stumbling = game.stun > 0.55
  place(girl.root, game.s, game.x)
  girl.root.position.y = 0.05 + (stumbling ? Math.abs(Math.sin((1.25 - game.stun) * 9)) * 0.22 : 0)
  stride(girl, game.phase, 0.35 + game.v * 0.075, 1.5, 1.5)
  girl.body.rotation.x = stumbling ? 0.32 : 0.1
  girl.body.rotation.z = (game.x - LANES[game.lane]) * 0.2
  if (stumbling) girl.arms.forEach(({ shoulder }, i) => shoulder.rotation.set(-1.2 + Math.sin(game.t * 22 + i * 2) * 0.5, 0, (i ? 1 : -1) * 1.2))
  girl.tail.rotation.x = Math.sin(game.phase * 2) * 0.28 - 0.25
  girl.tail.rotation.z = Math.sin(game.phase) * 0.35
  girl.root.visible = game.safe <= 0 || game.stun > 0 || Math.floor(game.t * 12) % 2 === 0
}

const [hallX, hallZ] = toWorld(CITY_HALL.entrance)
const OUT = [0.802, -0.598]

function frameTitle(dt) {
  // Front of city hall, runner warming up on the far side of the street.
  const wide = camera.aspect > 1
  const x = hallX + OUT[0] * 35
  const z = hallZ + OUT[1] * 35
  const y = heightAt(x, z)
  girl.root.position.set(x, y + 0.02, z)
  girl.root.rotation.y = Math.atan2(OUT[0], OUT[1]) + 0.35
  girl.root.visible = true
  stride(girl, game.t * 9, 0.5, 1.2, 1.4)
  girl.body.rotation.set(0.04, 0, 0)
  girl.tail.rotation.z = Math.sin(game.t * 9) * 0.3
  const sway = Math.sin(game.t * 0.25) * 0.6
  const back = wide ? 5.6 : 7.6
  const side = wide ? 1.9 : 0.15
  wantedEye.set(x + OUT[0] * back - OUT[1] * (sway * 0.5) - 0.598 * side, y + 1.25, z + OUT[1] * back + OUT[0] * (sway * 0.5) - 0.802 * side)
  wantedLook.set(x - OUT[0] * 6 - 0.598 * side, y + (wide ? 2.4 : 2.5), z - OUT[1] * 6 - 0.802 * side)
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
  const seat = new Vector3(p.x + 0.1, p.y, p.z - 1.65)
  girl.root.visible = true
  if (f < 1) {
    girl.root.position.lerpVectors(game.from, seat, f)
    girl.root.rotation.y = Math.atan2(seat.x - game.from.x, seat.z - game.from.z)
    game.phase += dt * 11
    stride(girl, game.phase, 0.8, 1.2, 1.4)
  } else {
    girl.root.position.copy(seat)
    girl.root.rotation.y = ease(girl.root.rotation.y, 0.0, 6, dt)
    sit(girl)
    girl.body.rotation.set(0, 0, 0)
    girl.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.set(-0.4, 0, (i ? 1 : -1) * (2.3 + Math.sin(game.t * 9) * 0.3) * (game.finish < 3.4 ? 1 : 0.16)); elbow.rotation.x = -0.3 })
  }
  const drift = Math.sin(game.t * 0.2) * 0.5
  const wide = camera.aspect > 1
  wantedEye.set(p.x - 0.9 + drift, p.y + (wide ? 2.6 : 4.4), p.z - (wide ? 6.4 : 11))
  wantedLook.set(p.x + (wide ? -2 : 0.5), p.y + (wide ? 0.9 : -0.5), p.z + 2)
  eye.lerp(wantedEye, 1 - Math.exp(-2.6 * dt))
  look.lerp(wantedLook, 1 - Math.exp(-3 * dt))
  if (game.state === 'arriving' && game.finish > 2.9) showResult()
}

const matrix = new Matrix4()
function drawPops(dt) {
  kernels.visible = pops.length > 0
  pops.forEach((k, i) => {
    k.v.y -= 11 * dt
    k.p.addScaledVector(k.v, dt)
    if (k.p.y < 0.08) { k.p.y = 0.08; k.v.set(k.v.x * 0.5, Math.abs(k.v.y) * 0.3, k.v.z * 0.5) }
    kernels.setMatrixAt(i, matrix.setPosition(k.p))
  })
  kernels.instanceMatrix.needsUpdate = true
}

function drawHud() {
  $('time').textContent = clock(game.time)
  $('basket').textContent = `${game.basket.length} na cesta`
  const u = (game.s % LENGTH) / LENGTH
  const [x, z] = [at(game.s).x, at(game.s).z]
  dot.setAttribute('cx', x)
  dot.setAttribute('cy', z)
  done.setAttribute('stroke-dasharray', `${u} 1`)
  map.classList.toggle('last', game.s >= LENGTH)
}

const map = $('map')
const xs = outline.map(([x]) => x)
const zs = outline.map(([, z]) => z)
map.setAttribute('viewBox', `${Math.min(...xs) - 9} ${Math.min(...zs) - 9} ${Math.max(...xs) - Math.min(...xs) + 18} ${Math.max(...zs) - Math.min(...zs) + 18}`)
const d = `M${outline.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`
map.innerHTML = `<path class="edge" d="${d}"/><path class="path" d="${d}"/><path class="done" pathLength="1" d="${d}"/><circle class="dot" r="9"/>`
const done = map.querySelector('.done')
const dot = map.querySelector('.dot')

function step(dt) {
  game.t += dt
  if (game.state === 'title') frameTitle(dt)
  if (game.state === 'running') {
    advance(dt)
    if (game.state === 'running') { poseRunner(); frameRun(dt); drawHud() }
  }
  if (game.state === 'arriving' || game.state === 'result') frameFinish(dt)
  for (const o of game.live) {
    if (!o.hit || o.kind !== 'dog') o.update(o, dt, game.t, o.s - game.s, game.v)
    else o.root.rotation.y += dt * 9
  }
  for (const f of game.food) {
    f.mesh.position.y = 0.72 + Math.sin(game.t * 4 + f.s) * 0.09
    f.mesh.rotation.y = game.t * 2.2
  }
  eaters.forEach((p, i) => {
    sit(p)
    p.arms.forEach(({ shoulder, elbow }, side) => { shoulder.rotation.set(-0.7 - Math.max(0, Math.sin(game.t * 2 + i * 1.7 + side)) * 0.7, 0, (side ? 1 : -1) * 0.25); elbow.rotation.x = -1 })
  })
  const wave = picnic.userData.teacher.arms[1]
  wave.shoulder.rotation.z = 2.6
  wave.elbow.rotation.z = Math.sin(game.t * 7) * 0.5
  world.userData.flow.offset.y += dt * 0.9
  drawPops(dt)
}

function render() {
  camera.position.copy(eye)
  camera.lookAt(look)
  const focus = game.state === 'title' ? girl.root.position : game.finish ? picnic.position : (({ x, z }) => new Vector3(x, 0, z))(at(game.s + 14))
  sun.target.position.copy(focus)
  sun.position.copy(focus).add(new Vector3(34, 52, -30))
  renderer.render(scene, camera)
  if ($('bubble').classList.contains('show')) {
    const p = anchor.clone().project(camera)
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
  if (e.repeat) return
  if (['ArrowLeft', 'a', 'A'].includes(e.key)) move(-1)
  if (['ArrowRight', 'd', 'D'].includes(e.key)) move(1)
  if (['Escape', 'p', 'P'].includes(e.key)) (game.state === 'paused' ? resume : pause)()
  if ([' ', 'Enter'].includes(e.key) && e.target.tagName !== 'BUTTON') {
    if (game.state === 'title' || game.state === 'result') start()
    else if (game.state === 'paused') resume()
  }
})
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })

const speaker = (muted) => `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z"/>${muted ? '<path d="m15 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2.4"/>' : '<path d="M15 8.5a5 5 0 0 1 0 7M17.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.2"/>'}</svg>`
function drawSpeaker() {
  $('sound').innerHTML = speaker(audio.muted)
  $('sound').setAttribute('aria-label', audio.muted ? 'Ligar o som' : 'Desligar o som')
}
drawSpeaker()
$('sound').onclick = () => { audio.toggle(); drawSpeaker() }
$('pause').onclick = pause
$('resume').onclick = resume
$('start').onclick = start
$('again').onclick = start

resize()
setState('title')
requestAnimationFrame(loop)

if (location.hash === '#playtest') window.playtest = { game, step, render, start, move, camera, renderer, LANES, scene, eye, look }
