// Somebody drawn on a card that stands in the square. The card is planted at the feet and stays level with the
// eye, and the drawing is chosen by where they are looking, so nobody is ever seen to turn with the camera.
import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Frustum, InstancedBufferAttribute, InstancedBufferGeometry, Matrix4, Mesh, Sphere, SRGBColorSpace, Texture, Vector3 } from 'three'
import { drawnSide, frames, treads } from './cast.js'
import { actorMaterials, treadMaterial } from './paint.js'
import { layout, paintSheet } from './studio.js'

const small = matchMedia('(pointer: coarse)').matches ? 0.82 : 1
/** Memory for drawings; what hasn't been seen for longest goes first. */
const ROOM = 100e6

const card = new BufferGeometry()
card.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3))
card.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2))
card.setIndex([0, 1, 2, 0, 2, 3])
card.boundingSphere = new Sphere(new Vector3(0, 0.7, 0), 1.9)

// ---- the shelf of finished sheets

const shelf = new Map()
const asked = new Set()
const arrived = []
let kept = 0
let clock = 0
let worker = null
try {
  if (typeof OffscreenCanvas !== 'undefined') {
    worker = new Worker(new URL('./studio.worker.js', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }) => arrived.push(data)
    worker.onerror = () => { worker = null; asked.clear() }
  }
} catch { worker = null }
const queue = []

function keep(key, image, parts) {
  const map = new Texture(image)
  map.colorSpace = SRGBColorSpace
  map.flipY = false
  map.anisotropy = 4
  map.needsUpdate = true
  const bytes = image.width * image.height * 5.3
  const sheet = { key, map, bytes, used: clock, ...parts }
  shelf.set(key, sheet)
  kept += bytes
  return sheet
}

function trim() {
  if (kept <= ROOM) return
  const idle = [...shelf.values()].filter((one) => one.used < clock && !resident.has(one.key))
  idle.sort((a, b) => a.used - b.used)
  for (const one of idle) {
    if (kept < ROOM * 0.94) break
    one.map.dispose()
    one.map.image.close?.()
    shelf.delete(one.key)
    warm.delete(one.key)
    kept -= one.bytes
  }
}

const resident = new Set()
const warm = new Set()
// The riders in the square turn continuously, unlike those coming down the track.
const together = (name, clip, scale) => frames(name, clip) === 1 || clip === 'flung' || (clip === 'ride' && scale < 100)
const viewOf = (name, clip, side, scale) => together(name, clip, scale) ? -1 : drawnSide(name, side)
const keyOf = (name, clip, side, scale) => `${name}|${clip}|${side}|${scale}`

/** Has a clip drawn ahead of time, away from the page's own thread. */
export function cue(name, clip, side, scale = 170) {
  side = viewOf(name, clip, side, scale)
  const px = Math.round(scale * small)
  const key = keyOf(name, clip, side, px)
  if (shelf.has(key) || asked.has(key)) return
  if (clip === 'track' || (clip === 'ride' && scale < 100)) warm.add(key)
  if (name === 'kid' && (side === 4 || clip === 'flung' || clip === 'dazed')) {
    resident.add(key)
    warm.add(key)
  }
  asked.add(key)
  const job = { key, name, clip, side, scale: px }
  if (worker) worker.postMessage(job)
  else queue.push(job)
}

const sent = new WeakSet()
let slots = 0
function upload(renderer, map) {
  if (sent.has(map)) return true
  if (!slots) return false
  slots--
  renderer.initTexture(map)
  sent.add(map)
  return true
}

// ---- the cast on stage

const [eye, up, right, facing, spot] = Array.from({ length: 5 }, () => new Vector3())
const EIGHTH = Math.PI / 4
/** Metres from the eye within which a drawing is held on to, and those who have a `close` side show only that. */
const [NEAR, CLOSE] = [15, 23]

// ---- where they touch the ground

const MOST = 260
/** How much lower on the page a wheel comes for every metre nearer, seen from each side. */
const DRAWN = [0.13, 0.13, 0.08, 0.24, 0.28]
const marks = (() => {
  const g = new InstancedBufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1]), 3))
  g.setIndex([0, 1, 2, 0, 2, 3])
  for (const name of ['spot', 'tread']) g.setAttribute(name, new InstancedBufferAttribute(new Float32Array(MOST * 4), 4).setUsage(DynamicDrawUsage))
  g.instanceCount = 0
  const mesh = new Mesh(g, treadMaterial)
  mesh.frustumCulled = false
  mesh.renderOrder = -1
  return mesh
})()

export class Actor extends Mesh {
  isActor = true
  clip = 'stand'
  k = 0
  /** Sideways lean, in radians, as a turn about the way they face. */
  lean = 0
  flip = false
  /** The side on show, 0 front to 4 back; `hand` is -1 when it is seen from their other flank. */
  side = null
  hand = 1
  /** The one side they are seen from up close, for whoever keeps to it: the back of a stroller, the profile of a
   *  bicycle cutting across. Nobody turns round while the runner closes in. */
  close = null
  /** Metres off the ground: the marks of the feet stay down there and grow faint. */
  air = 0

  /** `scale` is pixels per metre; `seat` keeps knees in front of a bench seen from ahead. */
  constructor(name, clip = 'stand', { scale = 170, seat = false, bias = 0.4 } = {}) {
    const { own, face, shadow } = actorMaterials()
    super(card, face)
    this.customDepthMaterial = shadow
    Object.assign(this, { name, clip, own, scaleOf: scale, seat, bias })
    this.castShadow = this.receiveShadow = true
    this.wheels = name.startsWith('skater') || name.startsWith('cyclist')
    own.uTurn.value.y = /^(dog|baby|tot|ball|skater)/.test(name) ? 1 : 0
    this.count = frames(name, clip)
    this.treads = !seat
    this.sides = [0, 1, 2, 3, 4].filter((side) => drawnSide(name, side) === side)
  }

  /** `turns` of the clip done so far; any number. */
  show(clip, turns = 0) {
    if (clip !== this.clip) { this.clip = clip; this.count = frames(this.name, clip) }
    this.k = ((Math.floor(turns * this.count + 1e-6) % this.count) + this.count) % this.count
  }

  pose(renderer, camera, now) {
    const m = this.matrixWorld.elements
    spot.set(m[12], m[13], m[14])
    up.set(m[4], m[5], m[6]).normalize()
    facing.set(m[8], m[9], m[10]).normalize()
    eye.copy(camera).sub(spot)
    const far = eye.length()
    const rise = eye.dot(up)
    eye.addScaledVector(up, -rise)
    const steep = rise / Math.max(0.1, eye.length())
    eye.normalize()
    right.crossVectors(up, eye)
    const yaw = Math.atan2(-facing.dot(right), facing.dot(eye))
    const turn = Math.abs(yaw)
    // The nearest drawing there is; the one on show is kept until another is clearly better.
    const off = (side) => Math.abs(turn - side * EIGHTH)
    const choice = this.close !== null && far < CLOSE ? [this.close] : this.sides
    let side = choice[0]
    for (const one of choice) if (off(one) < off(side)) side = one
    const kept = this.side !== null && choice.includes(this.side) && off(this.side) - off(side) < (far < NEAR ? 0.6 : 0.28)
    // A change of view waits for the next pose of the clip, so it happens within a movement.
    const holding = this.side !== null && this.count > 1 && this.held === this.k && this.heldClip === this.clip && choice.includes(this.side)
    if (kept || holding) side = this.side
    else this.side = side
    this.held = this.k
    this.heldClip = this.clip
    // Somebody drawn from a single side shows it to whoever comes the other way too.
    const across = this.sides.length === 1 && side !== 2 ? -Math.cos(yaw) : side % 4 ? Math.sin(yaw) : 1
    if (Math.abs(across) > 0.25 || !kept) this.hand = across < 0 ? -1 : 1
    const mirrored = this.hand < 0
    const { name, clip, scaleOf } = this
    const px = Math.round(scaleOf * small)
    const view = viewOf(name, clip, side, scaleOf)
    const key = keyOf(name, clip, view, px)
    let sheet = shelf.get(key)
    if (!sheet) {
      if (now) sheet = keep(key, paintSheet(name, clip, view, px), layout(name, clip, view, px))
      else cue(name, clip, side, scaleOf)
    }
    if (!sheet || !upload(renderer, sheet.map)) {
      // Keep the last drawing until its replacement is ready. Close-ups get first refusal on the two slots.
      const last = shelf.get(this.last)
      const alike = this.lastClip === clip && Math.abs(this.lastSide - side) < 2
      if (last && (alike || !slots || far > 14) && sent.has(last.map)) {
        sheet = last
        if (this.wheels && sheet.views === 1) side = this.lastSide
      } else if (slots && far < 16) {
        const single = `${key}|${side}|${this.k}`
        sheet = shelf.get(single) ?? keep(single, paintSheet(name, clip, side, px, this.k), layout(name, clip, side, px, this.k))
        upload(renderer, sheet.map)
      } else sheet = null
    }
    this.material.visible = Boolean(sheet)
    if (!sheet) { this.own.map.value = null; return }
    sheet.used = clock
    this.last = sheet.key
    this.lastClip = clip
    this.lastSide = side
    const k = this.k % sheet.n + (sheet.views === 5 ? side * sheet.n : 0)
    const { own } = this
    const mirror = mirrored !== this.flip ? -1 : 1
    // One drawing at a time, whole and opaque, like the pages of a flip book.
    own.map.value = sheet.map
    own.uBox.value.fromArray(sheet.reach)
    const wide = Math.max(sheet.reach[0], sheet.reach[2])
    own.uReachOut.value.set(wide, sheet.reach[1], wide, sheet.reach[3])
    own.uFrame.value.set((k % sheet.cols) / sheet.cols, Math.floor(k / sheet.cols) / sheet.rows, 1 / sheet.cols, 1 / sheet.rows)
    const ahead = Math.cos(yaw)
    own.uTurn.value.x = mirror
    own.uTurn.value.z = this.seat ? 0.12 + 0.34 * Math.max(0, ahead) : this.bias
    own.uTurn.value.w = this.lean * (ahead > 0 ? 1 : -1)
    if (this.treads && far < 48) this.tread(side, mirror, far, Math.min(1, DRAWN[side] / Math.max(0.01, steep)))
  }

  /** Leaves a dab of ink under whatever bears weight, just where the drawing on show puts it. */
  tread(side, mirror, far, squash) {
    const yaw = side * EIGHTH
    const [spots, turns] = [marks.geometry.getAttribute('spot').array, marks.geometry.getAttribute('tread').array]
    const [s, c] = [Math.sin(yaw), Math.cos(yaw)]
    const faint = Math.min(1, (48 - far) / 14) * Math.max(0, 1 - this.air * 1.3)
    for (const [x, z, weight, w = 0.1, l = 0.15] of treads(this.name, this.clip, this.k)) {
      if (weight * faint < 0.03 || marks.count >= MOST) continue
      const [out, near] = [(x * c - z * s) * mirror, (x * s + z * c) * squash]
      const i = marks.count++ * 4
      spots[i] = spot.x + right.x * out + eye.x * near
      spots[i + 1] = spot.y - this.air + 0.018
      spots[i + 2] = spot.z + right.z * out + eye.z * near
      spots[i + 3] = (this.wheels ? -weight : weight) * faint
      turns[i] = -right.x * s * mirror + eye.x * c
      turns[i + 1] = -right.z * s * mirror + eye.z * c
      turns[i + 2] = w
      turns[i + 3] = l
    }
  }
}

// A driver under memory pressure can drop parts of a frame on texture upload. Send before drawing, never mid-frame.
function prepare(renderer, { material }) {
  if (!material || sent.has(material)) return
  sent.add(material)
  if (material.map) renderer.initTexture(material.map)
  for (const { value } of Object.values(material.uniforms ?? {})) if (value?.isTexture && value.image) renderer.initTexture(value)
}

const lens = new Frustum()
const projection = new Matrix4()
const actors = []

/** Manual stills can jump straight across the square; live play has two uploads per frame. */
export function direct(renderer, scene, camera, now) {
  if (!marks.parent) {
    scene.add(marks)
    scene.traverse((o) => { if (!o.isActor) prepare(renderer, o) })
  }
  marks.count = 0
  clock++
  slots = now ? Infinity : 2
  if (clock === 2) scene.traverse((o) => {
    if (o.isActor && (o.clip === 'track' || (o.clip === 'ride' && o.scaleOf < 100))) cue(o.name, o.clip, 0, o.scaleOf)
  })
  if (!worker && queue.length) {
    const { key, name, clip, side, scale } = queue.shift()
    if (!shelf.has(key)) arrived.push({ key, sheet: paintSheet(name, clip, side, scale) })
    else asked.delete(key)
  }
  for (const { key, sheet } of arrived) {
    const [name, clip, side, scale] = key.split('|')
    asked.delete(key)
    if (!shelf.has(key)) keep(key, sheet, layout(name, clip, Number(side), Number(scale)))
    else sheet.close?.()
  }
  arrived.length = 0
  camera.updateMatrixWorld()
  lens.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
  // Leave room for shadows and for the studio to finish before somebody enters the frame.
  for (const plane of lens.planes) plane.constant += 8
  actors.length = 0
  scene.traverseVisible((o) => {
    if (!o.isActor) { prepare(renderer, o); return }
    spot.setFromMatrixPosition(o.matrixWorld)
    o.range = spot.distanceToSquared(camera.position)
    if (lens.containsPoint(spot)) actors.push(o)
    else { o.material.visible = false; o.own.map.value = null }
  })
  actors.sort((a, b) => a.range - b.range)
  for (const actor of actors) actor.pose(renderer, camera.position, now)
  for (const key of warm) {
    if (!slots) break
    const sheet = shelf.get(key)
    if (sheet && upload(renderer, sheet.map)) warm.delete(key)
  }
  trim()
  marks.geometry.instanceCount = marks.count
  for (const name of ['spot', 'tread']) marks.geometry.getAttribute(name).needsUpdate = true
}
