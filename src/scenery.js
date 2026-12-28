import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  PlaneGeometry, Quaternion, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace, Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { Batch, painted, toon } from './batch.js'
import { heightAt } from './ground.js'
import {
  BANDSTAND, BENCHES, BUST, CITY_HALL, COURTS, LAKE, LAKE_CENTER, PARK, ROADS, SKATE_BOWL, STREET, TREES, metres, toWorld,
} from './plan.js'
import { crown, leaves } from './foliage.js'
import { fountain, streaks } from './fountain.js'
import { glow, tint } from './night.js'
import { playground } from './play.js'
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
    b.rock(size, [0xb28e70, 0xc09c7c, 0x9c7a60][i % 3], [0, 0.1, 0], [1.2, 0.75, 0.9])
  })
  b.from(cx + LAKE_SIDE[0] * 5.7, 0, cz + LAKE_SIDE[1] * 5.7, Math.atan2(-LAKE_SIDE[0], -LAKE_SIDE[1]))
  const pile = [[-1.95, -0.1, -0.1, 1], [1.95, -0.1, -0.1, 1.05], [-0.8, -0.6, 0.1, 1.05], [0.8, -0.6, 0.1, 1.05], [-1.9, -0.85, 1.1, 1], [1.95, -0.9, 1.1, 0.95], [-0.7, -1.4, 1, 0.9], [0.7, -1.4, 1, 0.9]]
  pile.forEach(([x, y, z, r], i) => b.rock(r, [0xb28e70, 0xc5a283, 0x8f6f57][i % 3], [x, y, z], [1.1, 0.8, 0.9], [i, i * 2, 0]))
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
  const map = streaks()
  const falling = tint(new MeshBasicMaterial({ map, side: DoubleSide }))
  const [x, , z] = spot(LAKE_CENTER)
  const fall = new Group()
  fall.position.set(x + LAKE_SIDE[0] * 5.7, 0, z + LAKE_SIDE[1] * 5.7)
  fall.rotation.y = Math.atan2(-LAKE_SIDE[0], -LAKE_SIDE[1])
  const lip = new Mesh(new PlaneGeometry(2.3, 1.5).rotateX(-Math.PI / 2 + 0.12), falling)
  lip.position.set(0, 0.42, 0.25)
  const drop = new Mesh(new PlaneGeometry(2.3, 1.75).rotateX(-0.2), falling)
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
const LAMPS = [[1420, 1180], [1700, 1080], [1650, 1680], [2000, 1560], [2300, 1910], [2300, 2200], [2246, 2450], [2410, 2250], [2470, 2430], [2560, 2600], [2700, 2620], [2620, 2380], [2560, 2180], [2440, 2050], [2380, 2950], [2100, 2100], [1950, 2350]]
  .filter((p) => distanceTo(...toWorld(p)) > 2.4).map((p, i) => [...spot(p), i * 0.9])
{
  const [lakeX, , lakeZ] = spot(LAKE_CENTER)
  const trunks = TREES.map(([, point]) => toWorld(point))
  const seats = BENCHES.map(toWorld)
  const [gym, gymEnd] = [[2250, 2340], [2330, 2660]].map(toWorld)
  for (let s = 12, side = 1; s < LENGTH - 8; s += 24, side = -side) {
    for (const lateral of [side * 2.9, side * -2.9]) {
      const p = at(s)
      const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
      const near = (list, far) => list.some(([u, v]) => Math.hypot(u - x, v - z) < far)
      if (distanceTo(x, z) < 2.7 || Math.hypot(x - lakeX, z - lakeZ) < 9 || near(trunks, 1.5) || near(seats, 1.8)) continue
      if (x > gym[0] && x < gymEnd[0] && z > gym[1] && z < gymEnd[1]) continue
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
  BENCHES.forEach(([x, z, turn]) => {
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
    b.add(new RoundedBoxGeometry(1.7, 0.58, 4, 2, 0.17), paint, [0, 0.66, 0])
    // glass tapers up to the roof
    b.add(new CylinderGeometry(0.86, 1.13, 0.56, 4).rotateY(Math.PI / 4), 0x27303a, [0, 1.2, -0.2], undefined, [0.98, 1, 1.42]).add(new RoundedBoxGeometry(1.2, 0.09, 1.7, 2, 0.04), paint, [0, 1.5, -0.2])
    for (const side of [-1, 1]) b.box(0.34, 0.13, 0.05, 0xfdf6dc, [side * 0.55, 0.74, 1.99]).box(0.34, 0.13, 0.05, 0xc4271f, [side * 0.55, 0.76, -1.99]).bar([side * 0.62, 0.95, 0.62], [side * 0.6, 1.46, 0.5], 0.035, paint, 5).bar([side * 0.66, 0.95, -0.2], [side * 0.61, 1.46, -0.2], 0.04, paint, 5)
    b.box(1.5, 0.12, 0.06, 0x3a3d42, [0, 0.45, 2]).box(1.5, 0.12, 0.06, 0x3a3d42, [0, 0.45, -2])
    for (const [wx, wz] of [[-0.76, 1.22], [0.76, 1.22], [-0.76, -1.22], [0.76, -1.22]]) b.tube(0.33, 0.33, 0.22, 0x1c1c1e, [wx, 0.36, wz], [0, 0, Math.PI / 2], 14).tube(0.17, 0.17, 0.24, 0xb9bfc4, [wx, 0.36, wz], [0, 0, Math.PI / 2], 10)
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

/** A Contagem house: tiled roof or bare slab with its blue water tank, door, gate and a painted skirting. */
function house(b, windows, { n, h, wall, roof, face }) {
  const slab = n % 3 === 0
  const trim = new Color(wall).multiplyScalar(0.7).getHex()
  b.box(8.4, h + 2, 9.4, wall, [0, h / 2 - 1, 0]).box(8.5, 0.9, 9.5, trim, [0, 0.45, 0])
  if (slab) {
    b.box(8.9, 0.22, 9.9, 0xcfc8ba, [0, h + 0.1, 0])
    for (const [x, z, w, d] of [[0, 4.7, 8.4, 0.18], [0, -4.7, 8.4, 0.18], [4.1, 0, 0.18, 9.4], [-4.1, 0, 0.18, 9.4]]) b.box(w, 0.8, d, wall, [x, h + 0.55, z])
    b.box(1.5, 0.9, 1.5, 0xbfb6a6, [2, h + 0.6, -2]).tube(0.85, 0.7, 1, 0x2f6fb4, [2, h + 1.5, -2], undefined, 12).tube(0.9, 0.9, 0.12, 0x3f82c8, [2, h + 2.05, -2], undefined, 12)
  } else {
    // two slopes, the ridge along the street, ribbed like clay tiles
    const pitch = 0.4
    const long = 5.1 / Math.cos(pitch)
    for (const side of [-1, 1]) {
      b.box(long, 0.16, 10.4, roof, [side * 2.5, h + 1, 0], [0, 0, -side * pitch])
      for (let i = 0; i < 9; i++) b.box(long, 0.13, 0.42, new Color(roof).multiplyScalar(i % 3 ? 1.14 : 0.86).getHex(), [side * 2.5, h + 1.1, -4.8 + i * 1.2], [0, 0, -side * pitch])
    }
    b.box(0.4, 0.22, 10.5, trim, [0, h + 2.1, 0])
    for (const z of [-4.62, 4.62]) for (let i = 0; i < 4; i++) b.box(8.2 - i * 2.1, 0.5, 0.16, wall, [0, h + 0.2 + i * 0.44, z])
  }
  const front = face * 4.22
  const floors = h > 5.5 ? [0.28, 0.75] : [0.5]
  for (const level of floors) {
    for (const [i, z] of [2.9, 0, -2.9].entries()) {
      const y = h * level
      if (i === 1 && level === floors[0]) {
        b.box(0.12, 2.1, 1.05, [0x6b4630, 0x3f5d4a, 0x8a8f94][n % 3], [front, 1.05, z]).box(0.7, 0.1, 1.7, trim, [front + face * 0.3, 2.4, z])
        continue
      }
      const lit = (n * 7 + i * 3 + floors.indexOf(level)) % 5 < 3
      b.box(0.1, 1.45, 1.75, 0xf6f2e8, [front, y, z]).box(0.3, 0.1, 1.95, trim, [front + face * 0.08, y - 0.78, z])
      if (lit) windows.base = b.base
      ;(lit ? windows : b).box(0.14, 1.2, 1.5, lit ? 0xffffff : 0x55616b, [front, y, z])
      b.box(0.17, 1.2, 0.07, 0xf6f2e8, [front, y, z]).box(0.17, 0.06, 1.5, 0xf6f2e8, [front, y + 0.15, z])
    }
    if (floors.length > 1 && level === floors[1]) b.box(1.1, 0.12, 7.6, 0xcfc8ba, [front + face * 0.5, h * 0.5, 0]).box(0.07, 0.7, 7.6, trim, [front + face * 1, h * 0.5 + 0.4, 0])
  }
  // side windows, which is what the square sees of a corner house
  for (const side of [-1, 1]) for (const x of [-2, 2]) {
    b.box(1.35, 1.25, 0.1, 0xf6f2e8, [x, h * 0.55, side * 4.72]).box(1.1, 1, 0.14, 0x55616b, [x, h * 0.55, side * 4.72]).box(0.07, 1, 0.17, 0xf6f2e8, [x, h * 0.55, side * 4.72])
  }
  // garden wall and gate
  const yard = face * 7
  b.box(0.2, 1.5, 6.2, wall, [yard, 0.5, 2.1]).box(0.26, 0.12, 6.3, trim, [yard, 1.3, 2.1])
  for (let i = 0; i < 9; i++) b.box(0.06, 1.7, 0.06, 0x4a4f55, [yard, 0.6, -1.3 - i * 0.4])
  b.box(0.07, 0.08, 3.5, 0x4a4f55, [yard, 1.4, -2.9])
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
            house(b, windows, { n, h, wall: walls[(n * 5) % 7], roof: roofs[(n * 3) % 4], face: -side })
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
    const tall = 0.38 + ((i * 7) % 5) * 0.05
    b.ball(62, [0x7ea37a, 0x8cad86, 0x74997a][i % 3], [0, 0, 0], [1.3, tall, 1], 18)
    // the neighbourhoods that climb them
    for (let j = 0; j < 26; j++) {
      const u = (((j * 37 + i * 11) % 29) / 14.5 - 1) * 0.86
      const v = ((j * 17 + i * 5) % 23) / 23
      const over = Math.sqrt(Math.max(0, 1 - u * u)) * Math.sin(0.25 + v * 0.75)
      const back = -Math.sqrt(Math.max(0, 1 - u * u - over * over))
      const size = 2.2 + (j % 3) * 0.7
      b.from(Math.sin(a) * 330, -14, Math.cos(a) * 330, a)
      b.box(size * 1.5, size, size * 1.3, walls[(i + j * 3) % 7], [u * 80, over * 62 * tall + 0.4, back * 62]).box(size * 1.7, size * 0.3, size * 1.5, roofs[j % 4], [u * 80, over * 62 * tall + size * 0.65, back * 62])
    }
  }
  // blocks of flats downtown, towards the big avenue
  for (let i = 0; i < 17; i++) {
    const a = 0.5 + i * 0.075 + (i > 8 ? 2.3 : 0)
    const up = 16 + ((i * 11) % 7) * 4
    b.from(Math.sin(a) * 258, 0, Math.cos(a) * 258, a)
    b.box(9 + (i % 3) * 2, up, 8, [0xdfe3e4, 0xe8d9c2, 0xcdd6dc, 0xe6c9b4][i % 4], [0, up / 2, 0])
    for (let k = 0; k < up / 3.2 - 1; k++) b.box(9.2 + (i % 3) * 2, 1, 8.2, 0x7d93a3, [0, 2.6 + k * 3.2, 0])
  }
}

const BARK = 0x6b5140
const dark = (lobes, hex) => {
  const b = new Batch()
  // A dim core, so the sky never shows through the middle of the crown.
  lobes.forEach(([x, y, z, r]) => b.ball(r * 0.62, hex, [x, y, z], undefined, 9))
  return b
}
/** Trunk that forks low into bent limbs, each reaching for one lobe of the crown. */
function limbs(b, lobes, { fork, r, hex, stems = 1 }) {
  for (let i = 0; i < stems; i++) {
    const a = (i / stems) * 6.283 + 0.4
    const foot = stems > 1 ? 0.24 : 0
    b.bar([Math.sin(a) * foot, -0.2, Math.cos(a) * foot], [Math.sin(a) * foot * 2.4, fork, Math.cos(a) * foot * 2.4], r, hex, 7)
    if (stems === 1) b.cone(r * 1.75, r * 3.4, hex, [0, r * 1.2, 0], undefined, 8)
  }
  lobes.forEach(([x, y, z, size], i) => {
    const a = ((i % stems) / stems) * 6.283 + 0.4
    const foot = stems > 1 ? 0.58 : 0
    const from = [Math.sin(a) * foot, fork - 0.1, Math.cos(a) * foot]
    const elbow = [x * 0.62 + from[0] * 0.2, fork + (y - fork) * 0.42, z * 0.62 + from[2] * 0.2]
    b.bar(from, elbow, r * 0.62, hex, 6).bar(elbow, [x, y - size * 0.1, z], r * 0.4, hex, 5).ball(r * 0.62, hex, elbow, undefined, 6)
  })
  return b
}
const species = {
  fig() {
    const lobes = [[0, 8.9, 0, 2.7], [2.9, 7.7, 0.5, 2.2], [-2.7, 7.9, 1, 2.3], [0.5, 7.5, 3, 2.1], [-0.5, 7.7, -2.9, 2.2], [2.2, 8.8, -1.9, 1.9], [-2, 8.9, -1.6, 1.8]]
    const b = limbs(dark(lobes, 0x16351f), lobes, { fork: 2.5, r: 0.42, hex: 0x5f5044, stems: 2 })
    return [b, crown(lobes, [0x1b4527, 0x2b6533, 0x4a8a3c, 0x7bab4c], { cards: 30, size: 1.5, seed: 2 })]
  },
  round() {
    const lobes = [[0, 6.3, 0, 1.75], [1.6, 5.4, 0.4, 1.35], [-1.5, 5.6, -0.5, 1.45], [0.1, 5.2, 1.6, 1.25], [0.2, 5.5, -1.6, 1.3]]
    const b = limbs(dark(lobes, 0x2b5a2b), lobes, { fork: 2.3, r: 0.2, hex: BARK })
    return [b, crown(lobes, [0x2f6a30, 0x4c8f39, 0x7cb346, 0xb1cf5e], { cards: 31, size: 1.5, seed: 4 })]
  },
  // Quaresmeira, purple as in the photos of the square
  flower() {
    const lobes = [[0, 4.2, 0, 1.25], [1.1, 3.6, 0.3, 0.95], [-1.1, 3.7, -0.2, 0.95], [0, 3.5, 1.1, 0.9], [0.1, 3.6, -1, 0.85]]
    const b = limbs(dark(lobes, 0x3c5230), lobes, { fork: 1.5, r: 0.13, hex: 0x75614f, stems: 3 })
    return [b, crown(lobes, [0x46703a, 0x7c4f9b, 0xa35bc4, 0xd596dd], { cards: 62, size: 1.12, seed: 6 })]
  },
  palm() {
    const b = new Batch()
    for (let i = 0; i < 6; i++) b.tube(0.15, 0.19, 1.05, i % 2 ? 0x8d7a62 : 0x7f6c56, [Math.sin(i * 0.35) * 0.1, 0.5 + i, 0], undefined, 7)
    const FRONDS = 13
    for (let i = 0; i < FRONDS; i++) {
      const a = i * 2.4
      const up = 0.95 - (i / FRONDS) * 1.05
      const spine = (f) => [Math.sin(a) * f * 2.9, 6.05 + f * (1.3 * up + 0.55) - f * f * (1.7 + (1 - up) * 0.5), Math.cos(a) * f * 2.9]
      const points = []
      const triangle = (...corners) => corners.forEach((p) => points.push(...p))
      for (let j = 1; j < 15; j++) {
        const f = j / 15
        const [p, q] = [spine(f), spine(f + 0.085)]
        const long = 0.86 * Math.sin(Math.PI * (0.16 + f * 0.8))
        for (const side of [-1, 1]) triangle(p, q, [q[0] + Math.cos(a) * side * long + Math.sin(a) * 0.3, q[1] - long * 0.52, q[2] - Math.sin(a) * side * long + Math.cos(a) * 0.3])
      }
      const leaf = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
      leaf.computeVertexNormals()
      // lit from above whichever way a leaflet folds
      const n = leaf.getAttribute('normal')
      for (let k = 0; k < n.count; k++) if (n.getY(k) < 0) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k))
      b.add(leaf, [0x5e9c3f, 0x78b04a, 0x4f8d3a][i % 3])
      for (let j = 0; j < 4; j++) b.bar(spine(j / 4), spine((j + 1) / 4), 0.03, 0x8aa84f, 4)
    }
    return [b]
  },
}

function trees() {
  const group = new Group()
  const leafy = toon({ vertexColors: true, side: DoubleSide })
  const matrix = new Matrix4()
  for (const kind of Object.keys(species)) {
    const list = TREES.filter(([k, at]) => k === kind && distanceTo(...toWorld(at)) > 2.6)
    const [wood, foliage] = species[kind]()
    const tone = new Color()
    for (const [geometry, material] of [[wood.geometry(), kind === 'palm' ? leafy : painted], ...(foliage ? [[foliage, leaves]] : [])]) {
      const mesh = new InstancedMesh(geometry, material, list.length)
      list.forEach(([, at, scale], i) => {
        const [x, y, z] = spot(at)
        matrix.compose(new Vector3(x, y - 0.1, z), new Quaternion().setFromAxisAngle(UP, i * 2.4), new Vector3(scale, scale * (0.94 + ((i * 7) % 4) * 0.05), scale))
        mesh.setMatrixAt(i, matrix)
        // no two trees of the same green
        if (geometry === foliage) mesh.setColorAt(i, tone.setRGB(0.9 + ((i * 37) % 11) / 44, 0.92 + ((i * 17) % 7) / 44, 0.84 + ((i * 29) % 9) / 40))
      })
      // Only the big figs hang over the track; for the others the shadow of the core is enough.
      mesh.castShadow = geometry !== foliage || kind === 'fig'
      mesh.receiveShadow = kind !== 'palm' && geometry !== foliage
      mesh.computeBoundingSphere()
      group.add(mesh)
    }
  }
  return group
}

/** Cumulus with a lit top and a blue-grey belly, painted once per shape. */
function cumulus(seed) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const c = canvas.getContext('2d')
  let n = seed * 7919 + 11
  const next = () => (n = (n * 16807) % 2147483647) / 2147483647
  const puffs = Array.from({ length: 54 }, () => {
    const x = (next() + next()) / 2
    const tall = Math.sin(Math.PI * x) ** 0.8
    return [40 + x * 432, 196 - next() * tall * 128, 14 + tall * 34 * (0.5 + next() * 0.7)]
  }).sort((p, q) => p[1] - q[1])
  for (const [ox, oy, tone, alpha] of [[0, 7, '#9db7d6', 0.95], [-2, -1, '#dbe7f3', 0.8], [-7, -9, '#ffffff', 0.72]]) {
    for (const [x, y, r] of puffs) {
      const size = r * (tone === '#ffffff' ? 0.78 : 1)
      const g = c.createRadialGradient(x + ox, y + oy, size * 0.35, x + ox, y + oy, size)
      g.addColorStop(0, tone)
      g.addColorStop(1, `${tone}00`)
      c.globalAlpha = alpha
      c.fillStyle = g
      c.fillRect(x + ox - size, y + oy - size, size * 2, size * 2)
    }
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function clouds() {
  const group = new Group()
  const shapes = [1, 2, 3, 4].map((seed) => tint(new MeshBasicMaterial({ map: cumulus(seed), transparent: true, depthWrite: false, fog: false })))
  const spread = [0, 1.7, 2.9, 4.3, 5.4, 0.9, 3.6, 2.2, 5.9, 4.9, 1.3, 3.2]
  spread.forEach((a, i) => {
    const far = i < 7
    const wide = far ? 150 + (i % 3) * 45 : 230
    const cloud = new Mesh(new PlaneGeometry(wide, wide * (far ? 0.4 : 0.34)), shapes[i % 4])
    const up = far ? 62 + ((i * 13) % 4) * 12 : 170 + (i % 3) * 30
    cloud.position.set(Math.sin(a) * 390, up, Math.cos(a) * 390)
    cloud.lookAt(0, up * 0.3, 0)
    cloud.renderOrder = 11
    group.add(cloud)
  })
  return group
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
  // in wedges round the square, so what is behind the runner is not drawn
  const wedges = Array.from({ length: 8 }, () => [])
  const centre = new Vector3()
  for (const part of far.parts) {
    part.computeBoundingSphere()
    centre.copy(part.boundingSphere.center)
    wedges[part.boundingSphere.radius > 200 ? 0 : Math.floor(((Math.atan2(centre.x, centre.z) + Math.PI) / (Math.PI * 2)) * 7.999)].push(part)
  }
  for (const parts of wedges) if (parts.length) { far.parts = parts; group.add(far.mesh({ cast: false })) }
  group.add(windows.mesh({ cast: false, material: glow(0x55616b, 0xffd27a, { vertexColors: true }) }), bulbs)
  const pool = water()
  const spring = fountain()
  group.add(cityHall(), trees(), pool, spring, wires, clouds())
  group.userData.fountain = spring.userData.update
  group.userData.flow = pool.userData.flow
  group.userData.lamps = LAMPS
  return group
}
