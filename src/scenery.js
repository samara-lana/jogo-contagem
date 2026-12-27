import {
  BufferAttribute, CanvasTexture, Color, DoubleSide, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  PlaneGeometry, Quaternion, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace, Vector3,
} from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { Batch, painted, toon } from './batch.js'
import { heightAt } from './ground.js'
import {
  BANDSTAND, BUST, CITY_HALL, COURTS, GYM, LAKE, LAKE_CENTER, PARK, PLAY_CIRCLES, ROADS, SKATE_BOWL, STREET, TREES, metres, toWorld,
} from './plan.js'
import { glow, tint } from './night.js'
import { at, distanceTo, LENGTH, WIDTH } from './track.js'

const UP = new Vector3(0, 1, 0)
const STEEL = 0xb9c0c6
const WHITE = 0xf5f3ee
const ORANGE = 0xe8502a
const spot = (point) => {
  const [x, z] = toWorld(point)
  return [x, heightAt(x, z), z]
}

export function sign(text, width, height, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = Math.round((1024 * height) / width)
  paint(canvas.getContext('2d'), canvas.width, canvas.height, text)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  return new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map }))
}

/** City hall as repainted: white, upright fins, deep porch over the wide steps. */
function cityHall() {
  const [a, b] = CITY_HALL.front.map(toWorld)
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const [ex, ez] = toWorld(CITY_HALL.entrance)
  const turn = Math.atan2(0.802, -0.598)
  const floor = 4.4
  const group = new Group()
  group.position.set(ex, 0, ez)
  group.rotation.y = turn
  // Local x runs along the front (towards the viewer's right), z out to the street.
  const right = ((a[0] - ex) * -0.598 + (a[1] - ez) * -0.802)
  const left = right - length
  const depth = 11.5
  const top = floor + 8.2
  const middle = (left + right) / 2
  const s = new Batch()
  const panes = new Batch()
  s.box(length, 8.2, depth, 0xe9e8ea, [middle, floor + 4.1, -depth / 2 - 0.35])
  s.box(length, 3, depth, 0xd8d5d0, [middle, floor - 1.5, -depth / 2 - 0.35])
  s.box(length + 0.6, 0.5, depth + 1.4, WHITE, [middle, top, -depth / 2 + 0.1])
  s.box(length, 0.7, 0.9, WHITE, [middle, floor + 4.05, 0])
  s.box(length, 0.7, 0.9, WHITE, [middle, floor + 0.35, 0])
  const core = [-7.2, 7.2]
  for (const [from, to] of [[left, core[0]], [core[1], right]]) {
    for (const y of [floor + 0.75, floor + 4.45]) {
      panes.box(to - from, 2.9, 0.1, 0xffffff, [(from + to) / 2, y + 1.45, -0.3])
      for (let x = from + 0.3; x < to; x += 0.92) s.box(0.17, 3.2, 0.75, x % 2 > 1 ? 0xfbfaf8 : WHITE, [x, y + 1.5, 0.05], [0, 0.18, 0])
    }
  }
  for (const x of [-4.8, 0, 4.8]) {
    s.box(4.1, 3.1, 0.12, 0x2c3a44, [x, floor + 6.1, 0.02])
    for (const o of [-1, 0, 1]) s.box(0.09, 3.1, 0.18, WHITE, [x + o * 1.02, floor + 6.1, 0.05])
    s.box(4.1, 0.09, 0.18, WHITE, [x, floor + 5.6, 0.05])
  }
  s.box(14.4, 3.2, 0.1, 0x33424a, [0, floor + 2.3, -0.2])
  for (let x = -6.4; x <= 6.4; x += 1.6) s.box(0.12, 3.2, 0.2, WHITE, [x, floor + 2.3, -0.1])

  const porch = { w: 13, d: 16, y: floor + 3.9 }
  s.box(porch.w, 1.25, porch.d, WHITE, [0, porch.y + 0.6, porch.d / 2])
  s.box(porch.w - 1, 0.06, porch.d - 1, 0xe4ddd0, [0, porch.y - 0.04, porch.d / 2])
  for (const side of [-1, 1]) for (const z of [4.2, 9.7, 15.4]) s.box(0.75, porch.y - 0.6, 0.75, WHITE, [side * (porch.w / 2 - 0.1), porch.y / 2 + 0.6, z])
  const steps = 14
  for (let i = 0; i < steps; i++) {
    const y = floor - (i * (floor - 2.25)) / steps
    s.box(10.4, 0.5, 1, i % 2 ? 0x8d958f : 0x9aa29b, [0, y - 0.25, 4 + i * 0.82])
  }
  s.box(10.4, 0.6, 4.6, 0xa4aaa3, [0, floor - 0.3, 1.9])
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      s.box(2.2, 1.5, 3.6, 0xeeeae2, [side * 7.1, floor - 0.9 - i * 0.75, 5.6 + i * 3.7])
      for (let j = 0; j < 4; j++) s.ball(0.55, [0x5f9a3f, 0xc8c24a, 0x9b3038, 0x6fae49][(i + j) % 4], [side * (6.6 + (j % 2)), floor - 0.05 - i * 0.75, 4.4 + i * 3.7 + j * 0.75], undefined, 7)
      for (let j = 0; j < 5; j++) s.ring(0.38, 0.035, WHITE, [side * 6.05, floor - 0.15 - i * 0.75, 4.2 + i * 3.7 + j * 0.72], [0, Math.PI / 2, 0], Math.PI)
    }
  }
  for (let x = left + 2; x < right - 2; x += 1.05) if (Math.abs(x) > 9.5) s.ring(0.5, 0.04, WHITE, [x, floor - 0.9, 4], undefined, Math.PI)
  for (const [i, flag] of [0x2f9a4a, 0xf2f2f2, 0xd8dde6].entries()) {
    const x = -11 - i * 1.5
    s.tube(0.05, 0.07, 9, STEEL, [x, 2.4 + 4.5, 12.5])
    s.box(1.25, 0.8, 0.04, flag, [x + 0.65, 10.8 - (i === 0 ? 0 : 0.5), 12.5], [0, 0.35, 0.06])
    if (i === 0) s.box(0.62, 0.42, 0.05, 0xf3cf3c, [x + 0.65, 10.8, 12.51], [0, 0.35, 0.72]).ball(0.17, 0x23408e, [x + 0.66, 10.8, 12.52], [1, 1, 0.25], 10)
  }
  // back wing and link
  s.box(length, 7.4, depth, 0xdedcdf, [middle, floor + 3.7, -34])
  s.box(length + 0.6, 0.4, depth + 1, 0xc9ccd2, [middle, floor + 7.5, -34])
  s.box(11, 6.6, 18, 0xe3e1e2, [0, floor + 3.3, -20])
  group.add(s.mesh({ receive: true }), panes.mesh({ cast: false, material: glow(0x6f7391, 0xc99a52, { vertexColors: true }) }))

  const lettering = sign('PREFEITURA DE CONTAGEM', porch.w, 1.25, (c, w, h, text) => {
    c.fillStyle = '#f7f5f0'
    c.fillRect(0, 0, w, h)
    c.font = `800 ${h * 0.72}px Arial, Helvetica, sans-serif`
    c.textBaseline = 'middle'
    const span = w * 0.86
    const measured = c.measureText(text).width
    c.save()
    c.translate(w * 0.115, h * 0.54)
    c.scale(span / measured, 1)
    c.fillStyle = '#77787c'
    c.fillText(text, 3, 4)
    c.fillStyle = '#4e5056'
    c.fillText(text, 0, 0)
    c.restore()
    // plain blue shield: the real coat of arms is left out
    c.fillStyle = '#1f6fa8'
    c.beginPath()
    c.moveTo(w * 0.03, h * 0.12)
    c.lineTo(w * 0.095, h * 0.12)
    c.lineTo(w * 0.095, h * 0.6)
    c.quadraticCurveTo(w * 0.0625, h * 1.02, w * 0.03, h * 0.6)
    c.fill()
  })
  lettering.position.set(0, porch.y + 0.6, porch.d + 0.02)
  tint(lettering.material)
  group.add(lettering)
  return group
}

function bandstand() {
  const [x, y, z] = spot(BANDSTAND.at)
  const b = new Batch().from(x, y, z, 0.35)
  const dark = 0x7c2a2e
  const r = 4.1
  b.tube(3.3, 4, 2, 0xb98f5c, [0, 1, 0], undefined, 6)
  for (let i = 0; i < 60; i++) {
    const side = i % 6
    const row = Math.floor(i / 6) % 5
    const a = (side / 6) * Math.PI * 2 + Math.PI / 6 + ((i * 7) % 5 - 2) * 0.13
    const d = (3.75 - row * 0.13) * Math.cos(Math.PI / 6) / Math.cos(((i * 7) % 5 - 2) * 0.13)
    b.box(0.7, 0.3, 0.12, [0xd1a86f, 0xa67c4b, 0xc49a63, 0x95734c][i % 4], [Math.sin(a) * d, 0.25 + row * 0.38, Math.cos(a) * d], [0, a, 0])
  }
  b.tube(r, r, 0.28, WHITE, [0, 2.1, 0], undefined, 6)
  b.cone(5.7, 1.9, 0x9a9ea3, [0, 6.05, 0], undefined, 6)
  b.tube(5.75, 5.75, 0.18, dark, [0, 5.1, 0], undefined, 6)
  b.tube(0.55, 0.6, 0.5, dark, [0, 7.1, 0], undefined, 6).cone(0.85, 0.5, 0x9a9ea3, [0, 7.55, 0], undefined, 6)
  const corner = (i, radius) => [Math.sin((i / 6) * Math.PI * 2) * radius, Math.cos((i / 6) * Math.PI * 2) * radius]
  for (let i = 0; i < 6; i++) {
    const [px, pz] = corner(i, 3.75)
    const [qx, qz] = corner(i + 1, 3.75)
    b.tube(0.09, 0.09, 3, dark, [px, 3.65, pz])
    if (i === 1) continue
    b.bar([px, 3.2, pz], [qx, 3.2, qz], 0.05, dark).bar([px, 2.4, pz], [qx, 2.4, qz], 0.035, dark)
    for (let j = 1; j < 9; j++) b.bar([px + ((qx - px) * j) / 9, 2.4, pz + ((qz - pz) * j) / 9], [px + ((qx - px) * j) / 9, 3.2, pz + ((qz - pz) * j) / 9], 0.025, dark, 4)
  }
  const a = (1.5 / 6) * Math.PI * 2
  for (let i = 0; i < 8; i++) b.box(1.7, 0.27, 0.36, 0xe6e0d4, [Math.sin(a) * (3.6 + i * 0.34), 2.1 - i * 0.27, Math.cos(a) * (3.6 + i * 0.34)], [0, a, 0])
  return b
}

function playground(b) {
  for (const { kind, at } of PLAY_CIRCLES) {
    const [x, y, z] = spot(at)
    b.from(x, y, z, kind === 'swings' ? 0.5 : kind === 'fish' ? 1.2 : 0.9)
    if (kind === 'fish') {
      for (let i = 0; i < 6; i++) {
        const h = 1.2 + Math.sin((i / 5) * Math.PI) * 0.9
        b.bar([-1.1, 0, i * 0.8 - 2], [0, h, i * 0.8 - 1.6], 0.045, STEEL).bar([1.1, 0, i * 0.8 - 2], [0, h, i * 0.8 - 1.6], 0.045, STEEL)
        if (i) b.bar([0, 1.2 + Math.sin(((i - 1) / 5) * Math.PI) * 0.9, i * 0.8 - 2.4], [0, h, i * 0.8 - 1.6], 0.05, STEEL)
      }
      b.tube(0.62, 0.62, 0.07, 0xf08a62, [0, 2.05, -2.5], [0, 0, Math.PI / 2], 16).ball(0.13, 0x2a2a2a, [0.05, 2.2, -2.65]).ball(0.13, 0x2a2a2a, [-0.05, 2.2, -2.65])
      b.bar([0, 1.2, 2.4], [0, 2.4, 3], 0.05, STEEL)
      b.box(0.07, 1.1, 0.4, 0xf08a62, [0, 2.9, 3.05], [0.5, 0, 0]).box(0.07, 1.1, 0.4, 0xf08a62, [0, 2.8, 3.5], [1.1, 0, 0])
    }
    if (kind === 'swings') {
      for (const px of [-2, 2]) {
        for (const pz of [-1, 1]) b.bar([px, 0, pz * 1.1], [px, 2.5, pz * 0.25], 0.06, STEEL)
        for (const pz of [-0.3, 0.3]) for (let i = 0; i < 5; i++) b.tube(0.2, 0.2, 0.08, ORANGE, [px + Math.sin(i * 1.257) * 0.27, 2.9 + Math.cos(i * 1.257) * 0.27, pz], [Math.PI / 2, 0, 0], 10)
      }
      b.bar([-2, 2.45, 0], [2, 2.45, 0], 0.06, STEEL)
      for (const sx of [-0.9, 0.7]) {
        for (const o of [-0.22, 0.22]) b.bar([sx + o, 2.45, 0], [sx + o, 0.65, 0.15], 0.015, 0x888888, 4)
        b.box(0.5, 0.26, 0.32, ORANGE, [sx, 0.6, 0.15])
      }
    }
    if (kind === 'slide') {
      for (const o of [-0.35, 0.35]) {
        b.bar([o, 0, -1.6], [o, 2.3, -0.7], 0.05, STEEL)
        b.tube(0.36, 0.36, 0.08, ORANGE, [o * 1.1, 2.6, -0.6], [0, 0, Math.PI / 2], 14)
      }
      for (let i = 1; i < 6; i++) b.bar([-0.35, i * 0.32, -1.6 + i * 0.125], [0.35, i * 0.32, -1.6 + i * 0.125], 0.03, STEEL)
      b.box(0.62, 0.08, 2.5, ORANGE, [0, 1.05, 0.55], [0.62, 0, 0]).box(0.62, 0.08, 0.7, ORANGE, [0, 0.33, 1.85], [0.05, 0, 0])
      for (const o of [-0.33, 0.33]) b.box(0.07, 0.28, 2.6, 0xd2431f, [o, 1.15, 0.55], [0.62, 0, 0])
    }
    if (kind === 'orbit') {
      for (const turn of [0, Math.PI / 2]) b.ring(1.15, 0.045, 0x2d3a40, [0, 1.35, 0], [0, turn, 0])
      b.tube(0.85, 0.85, 0.1, ORANGE, [0, 0.62, 0], undefined, 18).tube(0.12, 0.2, 0.6, 0x2d3a40, [0, 0.3, 0])
    }
    if (kind === 'springs') for (const o of [-0.8, 0.8]) b.tube(0.13, 0.13, 0.4, ORANGE, [o, 0.2, 0]).box(0.2, 0.1, 0.7, 0x9a6b45, [o, 0.46, 0]).ring(0.22, 0.05, ORANGE, [o, 0.85, 0.2])
  }
  const [gx, gy, gz] = spot(GYM)
  for (let i = 0; i < 4; i++) {
    b.from(gx - 2 + (i % 2) * 2.6, gy, gz - 5 + i * 3, i)
    b.tube(0.08, 0.1, 1.6, 0x2b8f3e, [0, 0.8, 0]).ring(0.4, 0.05, 0x7ccf3a, [0, 1.5, 0]).box(0.4, 0.08, 0.4, 0x23305c, [0.5, 0.6, 0]).bar([0, 0.5, 0], [0.5, 0.6, 0], 0.05, 0x7ccf3a).bar([0, 0.9, 0], [-0.7, 0.4, 0], 0.05, 0x7ccf3a)
  }
}

// The water starts at the top, on the side of the track, and falls away from it into the pool below.
const LAKE_SIDE = [-0.49, 0.87]
const POOL = -1.28

function lake(b) {
  const [cx, , cz] = spot(LAKE_CENTER)
  LAKE.forEach((point, i) => {
    const [x, , z] = spot(point)
    const size = 0.95 + ((i * 17) % 5) * 0.12
    let out = 1.12 + ((i * 31) % 5) * 0.03
    const where = () => [cx + (x - cx) * out, cz + (z - cz) * out]
    while (distanceTo(...where()) < WIDTH / 2 + size * 1.2 + 1.3) out -= 0.02
    const [rx, rz] = where()
    b.from(rx, heightAt(rx, rz), rz, i * 1.3)
    b.rock(size, [0x8b8579, 0x9d978a, 0x787268][i % 3], [0, 0.1, 0], [1.2, 0.75, 0.9])
  })
  b.from(cx + LAKE_SIDE[0] * 5.7, 0, cz + LAKE_SIDE[1] * 5.7, Math.atan2(-LAKE_SIDE[0], -LAKE_SIDE[1]))
  const pile = [[-1.25, -0.1, -0.2, 0.95], [1.25, -0.1, -0.2, 1], [0, -0.55, 0.1, 1.05], [-1.1, -0.9, 1, 0.95], [1.15, -0.95, 1, 0.9], [0, -1.35, 1.1, 0.9]]
  pile.forEach(([x, y, z, r], i) => b.rock(r, [0x8b8579, 0xa39c8e, 0x777166][i % 3], [x, y, z], [1.1, 0.8, 0.9], [i, i * 2, 0]))
}

function water() {
  const shape = new Shape()
  LAKE.forEach((p, i) => {
    const [x, z] = toWorld(p)
    if (i) shape.lineTo(x, -z)
    else shape.moveTo(x, -z)
  })
  const pool = new Mesh(new ShapeGeometry(shape).rotateX(-Math.PI / 2), tint(new MeshBasicMaterial({ color: 0x86d3c4 })))
  pool.position.y = POOL
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 128
  const c = canvas.getContext('2d')
  c.fillStyle = '#c7efe8'
  c.fillRect(0, 0, 64, 128)
  c.fillStyle = '#ffffff'
  for (let i = 0; i < 26; i++) c.fillRect((i * 23) % 64, (i * 41) % 128, 3, 22)
  const map = new CanvasTexture(canvas)
  map.wrapT = RepeatWrapping
  map.colorSpace = SRGBColorSpace
  const falling = tint(new MeshBasicMaterial({ map, side: DoubleSide }))
  const [x, , z] = spot(LAKE_CENTER)
  const fall = new Group()
  fall.position.set(x + LAKE_SIDE[0] * 5.7, 0, z + LAKE_SIDE[1] * 5.7)
  fall.rotation.y = Math.atan2(-LAKE_SIDE[0], -LAKE_SIDE[1])
  const lip = new Mesh(new PlaneGeometry(1, 1.5).rotateX(-Math.PI / 2 + 0.12), falling)
  lip.position.set(0, 0.42, 0.25)
  const drop = new Mesh(new PlaneGeometry(1, 1.75).rotateX(-0.2), falling)
  drop.position.set(0, -0.5, 1.15)
  fall.add(lip, drop)
  const group = new Group()
  group.add(pool, fall)
  group.userData.flow = map
  return group
}

function skate(b) {
  const pale = 0xe2dccf
  for (const [px, pz, r] of SKATE_BOWL) {
    const [x, y, z] = spot([px, pz])
    b.from(x, y, z)
    const radius = metres(r)
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2
      b.box((radius * 6.5) / 22, 0.95, 0.5, i % 2 ? pale : 0xd6cfc0, [Math.sin(a) * radius, 0.47, Math.cos(a) * radius], [0.22, a, 0])
    }
    b.ring(radius, 0.07, 0x7f8588, [0, 0.96, 0], [Math.PI / 2, 0, 0]).tube(radius, radius, 0.05, 0xbfb7a8, [0, 0.05, 0], undefined, 22)
  }
  b.from(...spot([1290, 960]), 0.4).box(6, 0.45, 0.8, 0x5d6468, [0, 0.23, 0]).box(5, 0.3, 0.6, 0x5d6468, [1, 0.15, 2])
  b.from(...spot([1270, 1140]), 0.05).box(5.4, 1, 3, pale, [0, 0.5, 0]).box(5.4, 0.12, 3.2, 0xcfc7b6, [0, 1, 0]).box(5.4, 0.2, 3, pale, [0, 0.45, 2.7], [0.36, 0, 0])
}

function fencesAndCourts(b) {
  const mesh = new Group()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const c = canvas.getContext('2d')
  c.strokeStyle = 'rgba(38,62,50,.85)'
  c.lineWidth = 3
  c.beginPath()
  c.moveTo(0, 32); c.lineTo(32, 0); c.lineTo(64, 32); c.lineTo(32, 64); c.closePath()
  c.stroke()
  const wire = new CanvasTexture(canvas)
  wire.wrapS = wire.wrapT = RepeatWrapping
  wire.anisotropy = 4
  for (const court of COURTS) {
    const corners = court.map(spot)
    corners.forEach((p, i) => {
      const q = corners[(i + 1) % 4]
      const long = Math.hypot(q[0] - p[0], q[2] - p[2])
      const map = wire.clone()
      map.repeat.set(long / 0.6, 4 / 0.6)
      const panel = new Mesh(new PlaneGeometry(long, 4), tint(new MeshBasicMaterial({ map, transparent: true, side: DoubleSide, depthWrite: false })))
      panel.position.set((p[0] + q[0]) / 2, -1.9 + 2, (p[2] + q[2]) / 2)
      panel.rotation.y = -Math.atan2(q[2] - p[2], q[0] - p[0])
      mesh.add(panel)
      b.from()
      const posts = Math.round(long / 3)
      for (let j = 0; j < posts; j++) b.tube(0.05, 0.05, 4, 0x2c4a3c, [p[0] + ((q[0] - p[0]) * j) / posts, 0.1, p[2] + ((q[2] - p[2]) * j) / posts], undefined, 6)
      b.bar([p[0], 2.1, p[2]], [q[0], 2.1, q[2]], 0.04, 0x2c4a3c)
    })
    const mid = (m, n) => [(corners[m][0] + corners[n][0]) / 2, (corners[m][2] + corners[n][2]) / 2]
    const ends = [mid(0, 3), mid(1, 2)]
    ends.forEach(([x, z], i) => {
      const [ox, oz] = ends[1 - i]
      b.from(x + (ox - x) * 0.05, -1.9, z + (oz - z) * 0.05, Math.atan2(ox - x, oz - z))
      b.bar([-1.5, 0, 0], [-1.5, 2, 0], 0.05, WHITE).bar([1.5, 0, 0], [1.5, 2, 0], 0.05, WHITE).bar([-1.5, 2, 0], [1.5, 2, 0], 0.05, WHITE)
      b.bar([0, 0, -0.6], [0, 3, -0.4], 0.07, STEEL).box(1.4, 0.95, 0.06, WHITE, [0, 3.2, -0.1]).ring(0.22, 0.025, ORANGE, [0, 2.95, 0.18], [Math.PI / 2, 0, 0])
    })
  }
  return mesh
}

/** Street lamps: the ones seen in the photos, then one every 24 m so the whole track is lit at night. */
const LAMPS = [[1420, 1180], [1700, 1080], [1650, 1680], [2000, 1560], [2300, 1910], [2300, 2200], [2300, 2450], [2410, 2250], [2470, 2430], [2560, 2600], [2700, 2620], [2620, 2380], [2560, 2180], [2440, 2050], [2380, 2950], [2100, 2100], [1950, 2350]]
  .filter((p) => distanceTo(...toWorld(p)) > 2.4).map((p, i) => [...spot(p), i * 0.9])
{
  const [lakeX, , lakeZ] = spot(LAKE_CENTER)
  const trunks = TREES.map(([, point]) => toWorld(point))
  for (let s = 12, side = 1; s < LENGTH - 8; s += 24, side = -side) {
    for (const lateral of [side * 2.9, side * -2.9]) {
      const p = at(s)
      const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
      const near = (list, far) => list.some(([u, v]) => Math.hypot(u - x, v - z) < far)
      if (distanceTo(x, z) < 2.7 || Math.hypot(x - lakeX, z - lakeZ) < 9 || near(trunks, 1.5)) continue
      if (!near(LAMPS.map(([u, , v]) => [u, v]), 9)) LAMPS.push([x, heightAt(x, z), z, Math.atan2(p.tx, p.tz)])
      break
    }
  }
}

function lamps(b) {
  const bulbs = new Batch()
  LAMPS.forEach(([x, y, z, turn]) => {
    b.from(x, y, z, turn).tube(0.06, 0.09, 6.2, 0x8b9498, [0, 3.1, 0]).bar([-1, 6.35, 0], [1, 6.35, 0], 0.04, 0x8b9498)
    bulbs.from(x, y, z, turn).box(0.55, 0.08, 0.22, 0xffffff, [-1, 6.32, 0]).box(0.55, 0.08, 0.22, 0xffffff, [1, 6.32, 0])
  })
  return bulbs.mesh({ cast: false, material: glow(0xf5f2e2, 0xffe6ad, { vertexColors: true }) })
}

function furniture(b) {
  // benches, stone tables
  const benches = [[1500, 1030, 0], [1650, 1035, 0.3], [1300, 1240, 1.4], [2300, 2260, 1.57], [2300, 2380, 1.57], [2400, 2480, 1.57], [2560, 2520, 1.2], [2510, 2400, 1.2], [2190, 1870, 0.6], [2060, 1700, 0.4], [1880, 1480, 2.6], [2660, 2580, 1.2]]
  benches.filter(([x, z]) => distanceTo(...toWorld([x, z])) > 3).forEach(([x, z, turn]) => {
    b.from(...spot([x, z]), turn)
    b.box(0.35, 0.4, 0.5, 0xcfc7b7, [-0.7, 0.2, 0]).box(0.35, 0.4, 0.5, 0xcfc7b7, [0.7, 0.2, 0])
    for (const z of [-0.16, 0, 0.16]) b.box(1.9, 0.06, 0.13, 0xa06a3e, [0, 0.45, z])
    b.box(1.9, 0.28, 0.06, 0xa06a3e, [0, 0.78, -0.28], [-0.15, 0, 0])
  })
  for (const p of [[2620, 1480], [2690, 1600], [2620, 1700], [2330, 1200]]) {
    b.from(...spot(p))
    b.tube(0.5, 0.5, 0.09, 0xd2cab9, [0, 0.75, 0], undefined, 14).tube(0.13, 0.2, 0.75, 0xc2b9a7, [0, 0.37, 0])
    for (let i = 0; i < 4; i++) b.tube(0.2, 0.16, 0.45, 0xc9c0ae, [Math.sin(i * 1.57) * 0.95, 0.22, Math.cos(i * 1.57) * 0.95])
  }
  // Tancredo Neves bust on its granite plinth
  b.from(...spot(BUST), 1.9)
  b.box(0.95, 1.7, 0.8, 0xa9a8a6, [0, 0.85, 0]).box(0.6, 0.4, 0.03, 0xd9d8d3, [0, 1.1, 0.41]).box(1.8, 0.15, 1.6, 0xc6bfb1, [0, 0.07, 0])
    .pill(0.27, 0.12, 0x5b4a39, [0, 1.95, 0], undefined, [1.3, 1, 0.8]).ball(0.24, 0x5b4a39, [0, 2.4, 0.02], [0.9, 1.15, 1])
  // low flower beds between the two directions of the track
  for (let i = 0; i < 26; i++) {
    const z = 1890 + i * 9
    b.from(...spot([2372 + i * 1.9, z]))
    b.ball(0.3, [0x5f9a3f, 0x74ad49, 0xd9cf55][i % 3], [0, 0.1, 0], [1, 0.8, 1], 7)
  }
  for (let i = 0; i < 40; i++) {
    const a = i * 0.71
    b.from(...spot([LAKE_CENTER[0] + Math.sin(a) * (138 + (i % 4) * 14), LAKE_CENTER[1] + Math.cos(a) * (128 + (i % 3) * 14)]))
    if (distanceTo(b.base.elements[12], b.base.elements[14]) > 3.2) b.ball(0.5, [0x4f8b3a, 0x6aa544, 0x8dbd52, 0x3f7a35][i % 4], [0, 0.25, 0], [1.1, 0.8, 1.1], 7)
  }
}

function street(b) {
  const [p, q] = STREET.map(toWorld)
  const long = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [ux, uz] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const turn = Math.atan2(ux, uz)
  const cars = [0xf2f2f0, 0xc9ccd0, 0x3c4048, 0x9c2b2b, 0x2f4d72, 0xe8e6df, 0x7f858b]
  const car = (d, off, spin, paint) => {
    const x = p[0] + ux * d + uz * off
    const z = p[1] + uz * d - ux * off
    b.from(x, 2.2, z, turn + spin)
    b.box(1.7, 0.6, 4, paint, [0, 0.65, 0]).box(1.5, 0.55, 2.1, 0x2b3238, [0, 1.2, -0.15]).box(1.45, 0.1, 1.9, paint, [0, 1.5, -0.15])
    for (const [wx, wz] of [[-0.8, 1.25], [0.8, 1.25], [-0.8, -1.25], [0.8, -1.25]]) b.tube(0.33, 0.33, 0.22, 0x1c1c1e, [wx, 0.36, wz], [0, 0, Math.PI / 2], 10)
  }
  for (let i = 0; i < 15; i++) if (Math.abs(8 + i * 7.6 - 84) > 10) car(8 + i * 7.6, -3.4, 0, cars[(i * 3) % 7])
  for (let i = 0; i < 18; i++) if (Math.abs(52 + i * 3.6 - 84) > 9) car(52 + i * 3.6, 6.2, 0.95, cars[(i * 5 + 2) % 7])
  // food stalls by the kerb
  const stalls = [[62, 9.5, 0xd9452f], [71, 9.8, 0xf0b23a], [101, 9.8, 0x2f8f6b]]
  stalls.forEach(([d, off, paint]) => {
    const x = p[0] + ux * d + uz * off
    const z = p[1] + uz * d - ux * off
    b.from(x, heightAt(x, z), z, turn + Math.PI / 2)
    b.box(3.2, 1.1, 2, WHITE, [0, 0.75, 0]).box(3.2, 1.1, 0.1, 0x4b4038, [0, 1.8, -0.9]).box(3.5, 0.15, 2.6, paint, [0, 2.45, 0.2])
    for (const o of [-1.5, 1.5]) b.box(0.08, 1.2, 0.08, STEEL, [o, 1.85, 0.9])
  })
  // iron railing at the top of the slope
  for (let d = 12; d < 128; d += 2.2) {
    if (d > 55 && d < 92) continue
    const x = p[0] + ux * d + uz * 7.4
    const z = p[1] + uz * d - ux * 7.4
    const y = heightAt(x, z)
    b.from(x, y, z, turn)
    b.box(0.05, 0.06, 2.2, 0x33383a, [0, 0.95, 0])
    for (let j = 0; j < 5; j++) b.box(0.04, 0.95, 0.04, 0x33383a, [0, 0.47, j * 0.44 - 0.88])
  }
}

function town(b, windows) {
  const walls = [0xf0e3c8, 0xe9cfa4, 0xf4efe6, 0xe5b8a0, 0xd8dcd2, 0xf2d98f, 0xcfd9dd]
  const roofs = [0xc06a43, 0xb35c3a, 0xcd7a50, 0xa95836]
  const inside = (x, z) => PARK.reduce((hit, [ax, az], i) => {
    const [bx, bz] = PARK[(i + 1) % PARK.length]
    return az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax ? !hit : hit
  }, false)
  const placed = []
  let n = 0
  ROADS.forEach(({ points, width }, road) => {
    for (let i = 0; i + 1 < points.length; i++) {
      const [ax, az] = toWorld(points[i])
      const [bx, bz] = toWorld(points[i + 1])
      const long = Math.hypot(bx - ax, bz - az)
      for (let d = 6; d < long; d += 11.5) {
        for (const side of [-1, 1]) {
          for (const row of [0, 1]) {
            const off = side * (width / 2 + 8 + row * 13)
            const x = ax + ((bx - ax) * d) / long + ((bz - az) / long) * off
            const z = az + ((bz - az) * d) / long - ((bx - ax) / long) * off
            const px = [x / metres(1) + 1900, z / metres(1) + 1900]
            const hall = px[0] > 380 && px[0] < 2350 && px[1] > 1300 && px[1] < 3560 && road === 0
            if (hall || inside(...px) || distanceTo(x, z) < 26 || placed.some(([u, v]) => Math.hypot(u - x, v - z) < 10)) continue
            placed.push([x, z])
            n++
            const h = 3.2 + (n % 3) * 1.5
            const y = -1.6 + (n % 4) * 0.4
            b.from(x, Math.max(y, Math.min(2, heightAt(x, z))), z, Math.atan2(bx - ax, bz - az))
            b.box(8.4, h + 2, 9.4, walls[(n * 5) % 7], [0, h / 2 - 1, 0])
            b.cone(7.2, 1.9, roofs[(n * 3) % 4], [0, h + 0.95, 0], [0, Math.PI / 4, 0], 4)
            const face = -side
            for (const o of [2, -2]) {
              const lit = (n * 7 + o) % 5 < 3
              if (lit) windows.base = b.base
              ;(lit ? windows : b).box(0.12, 1.1, 1.4, lit ? 0xffffff : 0x55616b, [face * 4.25, h * 0.55, o])
            }
          }
        }
      }
    }
  })
  // the glass office block across Rua Dona Herculina
  b.from(...spot([3080, 3420]), 0.45)
  b.box(13, 15, 11, 0xe8ecec, [0, 6, 0])
  for (let i = 0; i < 4; i++) b.box(13.2, 1.9, 11.2, 0x4f8d92, [0, 3 + i * 3, 0])
  b.from().tube(345, 345, 0.1, 0x9db387, [0, -3, 0], undefined, 40)
  // hills on the horizon
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2
    b.from(Math.sin(a) * 330, -14, Math.cos(a) * 330)
    b.ball(62, [0x7ea37a, 0x8cad86, 0x74997a][i % 3], [0, 0, 0], [1.3, 0.38 + ((i * 7) % 5) * 0.05, 1], 9)
  }
}

/** A clump of leaves: a sphere pushed in and out by smooth waves, lit from above. */
function blob(radius, detail, seed) {
  const g = mergeVertices(new IcosahedronGeometry(radius, detail).deleteAttribute('uv').deleteAttribute('normal'))
  const p = g.getAttribute('position')
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i) / radius, p.getY(i) / radius, p.getZ(i) / radius]
    const n = 1 + 0.09 * Math.sin(x * 4.3 + seed) * Math.sin(y * 4.9 + seed * 2) + 0.075 * Math.sin(z * 7.1 - seed) * Math.cos(x * 6.3 + seed) + 0.05 * Math.sin(y * 12 + z * 9 + seed * 3)
    p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n)
  }
  g.computeVertexNormals()
  return g
}

function shade(geometry, low, high, from, to) {
  const p = geometry.getAttribute('position')
  const colors = new Float32Array(p.count * 3)
  const a = new Color(low)
  const b = new Color(high)
  const c = new Color()
  for (let i = 0; i < p.count; i++) {
    const fleck = 0.16 * Math.sin(p.getX(i) * 6.7 + p.getZ(i) * 5.9) * Math.sin(p.getY(i) * 7.3 + p.getX(i) * 3.1)
    c.lerpColors(a, b, Math.min(1, Math.max(0, (p.getY(i) - from) / (to - from) + fleck))).toArray(colors, i * 3)
  }
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  return geometry
}

const BARK = 0x6b5140
const species = {
  fig() {
    const b = new Batch()
    b.tube(0.42, 0.7, 3, 0x6e5a4b, [0, 1.5, 0], undefined, 8)
    for (let i = 0; i < 5; i++) b.bar([0, 2.4, 0], [Math.sin(i * 1.26) * 2.3, 6.6, Math.cos(i * 1.26) * 2.3], 0.2, 0x6e5a4b)
    const crown = [[0, 8.6, 0, 3.1], [2.6, 7.8, 0.5, 2.3], [-2.4, 7.9, 1, 2.4], [0.4, 7.7, 2.7, 2.3], [-0.4, 7.8, -2.6, 2.4], [1.6, 9.6, -1, 2]]
    crown.forEach(([x, y, z, r], i) => b.add(shade(blob(r, i ? 2 : 3, i).translate(x, y, z), 0x1e5132, 0x3f8a45, 6, 11), 0, [0, 0, 0], undefined, [1, 1, 1]))
    return b
  },
  round() {
    const b = new Batch()
    b.tube(0.16, 0.27, 3.4, BARK, [0, 1.7, 0], [0, 0, 0.05], 7).bar([0, 2.6, 0], [1.2, 4.6, 0.3], 0.1, BARK).bar([0, 2.6, 0], [-1, 4.7, -0.5], 0.1, BARK)
    const crown = [[0, 6.2, 0, 2.2], [1.5, 5.4, 0.4, 1.5], [-1.4, 5.5, -0.5, 1.6], [0.1, 5.3, 1.5, 1.4], [0.2, 5.4, -1.5, 1.4]]
    crown.forEach(([x, y, z, r], i) => b.add(shade(blob(r, i ? 2 : 3, i + 9).translate(x, y, z), 0x3a7a35, 0x86bf4d, 4.2, 8), 0))
    return b
  },
  flower() {
    const b = new Batch()
    b.bar([0, 0, 0], [0.5, 2.6, 0.2], 0.13, BARK).bar([0, 0, 0], [-0.6, 2.6, -0.2], 0.12, BARK).bar([0, 0, 0], [0, 2.7, 0.6], 0.1, BARK)
    const crown = [[0, 4.1, 0, 1.5], [1.1, 3.6, 0.3, 1.1], [-1.1, 3.6, -0.2, 1.1], [0, 3.5, 1.1, 1]]
    crown.forEach(([x, y, z, r], i) => b.add(shade(blob(r, i ? 2 : 3, i + 20).translate(x, y, z), 0x5d8a45, 0xd58bc8, 2.6, 4.3), 0))
    return b
  },
  palm() {
    const b = new Batch()
    for (let i = 0; i < 6; i++) b.tube(0.15, 0.19, 1.05, i % 2 ? 0x8d7a62 : 0x7f6c56, [Math.sin(i * 0.35) * 0.1, 0.5 + i, 0], undefined, 7)
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2
      const up = i % 2 ? 0.6 : 0.15
      const at = (r, y) => [Math.sin(a) * r, 6 + y, Math.cos(a) * r]
      const pts = [at(0.1, 0), at(1.1, 0.5 + up), at(2.1, 0.35 + up), at(2.9, -0.5 + up)]
      for (let j = 0; j < 3; j++) {
        const [p, q] = [pts[j], pts[j + 1]]
        const pitch = Math.atan2(p[1] - q[1], Math.hypot(q[0] - p[0], q[2] - p[2]))
        const mid = p.map((v, k) => (v + q[k]) / 2)
        const leaf = new PlaneGeometry(0.75 - j * 0.16, 1.22).rotateX(-Math.PI / 2 + pitch).rotateY(a)
        b.add(leaf, i % 2 ? 0x5e9c3f : 0x78b04a, mid)
      }
    }
    return b
  },
}

function trees() {
  const group = new Group()
  const leafy = toon({ vertexColors: true, side: DoubleSide })
  const matrix = new Matrix4()
  for (const kind of Object.keys(species)) {
    const list = TREES.filter(([k, at]) => k === kind && distanceTo(...toWorld(at)) > 2.6)
    const mesh = new InstancedMesh(species[kind]().geometry(), kind === 'palm' ? leafy : painted, list.length)
    list.forEach(([, at, scale], i) => {
      const [x, y, z] = spot(at)
      matrix.compose(new Vector3(x, y - 0.1, z), new Quaternion().setFromAxisAngle(UP, i * 2.4), new Vector3(scale, scale * (0.94 + ((i * 7) % 4) * 0.05), scale))
      mesh.setMatrixAt(i, matrix)
    })
    mesh.castShadow = true
    mesh.receiveShadow = kind !== 'palm'
    mesh.computeBoundingSphere()
    group.add(mesh)
  }
  return group
}

function clouds() {
  const b = new Batch()
  for (let i = 0; i < 13; i++) {
    const a = i * 0.483 * 2.1
    b.from(Math.sin(a) * 260, 74 + ((i * 13) % 5) * 13, Math.cos(a) * 260, a)
    for (let j = 0; j < 5; j++) b.ball(9 + ((i + j * 3) % 4) * 3, 0xffffff, [(j - 2) * 12, Math.sin(j * 2 + i) * 3, 0], [1.3, 0.62, 0.7], 9)
  }
  return b.mesh({ cast: false, material: tint(new MeshBasicMaterial({ color: 0xffffff, fog: false })) })
}

export function scenery() {
  const group = new Group()
  const things = new Batch()
  things.parts.push(...bandstand().parts)
  playground(things)
  lake(things)
  skate(things)
  const wires = fencesAndCourts(things)
  furniture(things)
  const bulbs = lamps(things)
  street(things)
  group.add(things.mesh({ receive: true }))
  const far = new Batch()
  const windows = new Batch()
  town(far, windows)
  group.add(far.mesh({ cast: false }), windows.mesh({ cast: false, material: glow(0x55616b, 0xffd27a, { vertexColors: true }) }), bulbs)
  const pool = water()
  group.add(cityHall(), trees(), pool, wires, clouds())
  group.userData.flow = pool.userData.flow
  group.userData.lamps = LAMPS
  return group
}
