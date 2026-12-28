import {
  BufferAttribute, BufferGeometry, CanvasTexture, ConeGeometry, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import { Batch, painted, toon } from './batch.js'
import {
  BANDSTAND, CITY_HALL, COURT_WALK, COURTS, HALL_LAWN, HOT_DOG, LAKE, LAKE_CENTER, OPEN_PLAZA, PARK, PETECA_COURTS, PICNIC, PLAY_CIRCLES, PLAYGROUND, ROADS,
  ROUND_PLAZA, SKATE_AREA, STREET, TERRACE, metres, toWorld,
} from './plan.js'
import { at, distanceTo, LENGTH, WIDTH } from './track.js'

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

const [s0, s1] = STREET.map(toWorld)
const streetLength = Math.hypot(s1[0] - s0[0], s1[1] - s0[1])
const across = [(s1[1] - s0[1]) / streetLength, -(s1[0] - s0[0]) / streetLength]
/** Metres from the city hall street, positive towards the park. */
export const fromStreet = (x, z) => (x - s0[0]) * across[0] + (z - s0[1]) * across[1]

const [c0, c1] = [toWorld([2520, 1960]), toWorld([2880, 3000])]
const courtLength = Math.hypot(c1[0] - c0[0], c1[1] - c0[1])
const fromCourts = (x, z) => {
  const along = ((x - c0[0]) * (c1[0] - c0[0]) + (z - c0[1]) * (c1[1] - c0[1])) / courtLength
  const side = ((x - c0[0]) * (c1[1] - c0[1]) - (z - c0[1]) * (c1[0] - c0[0])) / courtLength
  return { along, side }
}

const [hallX, hallZ] = toWorld(CITY_HALL.entrance)
/** 1 where the city hall steps come down, so the lawn doesn't bury them. */
const onSteps = (x, z) => {
  const side = Math.abs((x - hallX) * 0.598 + (z - hallZ) * 0.802)
  const out = (x - hallX) * 0.802 - (z - hallZ) * 0.598
  return side < 7.6 && out > 3 ? 1 : 0
}

const [lakeX, lakeZ] = toWorld(LAKE_CENTER)

/** Ground height: the street and city hall sit above the track, the courts below it. */
export function heightAt(x, z) {
  const d = fromStreet(x, z)
  const high = 2.2 * (1 - smooth(7.7, 13, d)) + 2.2 * smooth(-7, -21, d) * (1 - onSteps(x, z))
  // The ground mesh has 1.25 m cells: a rise that starts less than a cell from the edge cuts through the pavers.
  const rise = smooth(3.75, 7.25, distanceTo(x, z))
  const { along, side } = fromCourts(x, z)
  const low = 1.9 * smooth(1, 5, side) * smooth(-9, -3, along) * (1 - smooth(courtLength + 2, courtLength + 9, along))
  const pit = 1.5 * (1 - smooth(5.6, 8.4, Math.hypot(x - lakeX, z - lakeZ)))
  return high * rise - low - pit
}

const MIN = [400, 250]
const MAX = [3600, 3450]
const GRID = 180

function paint() {
  const size = 2048
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  const k = size / (MAX[0] - MIN[0])
  c.setTransform(k, 0, 0, k, -MIN[0] * k, -MIN[1] * k)
  const poly = (points, fill, stroke, width) => {
    c.beginPath()
    points.forEach(([x, z], i) => (i ? c.lineTo(x, z) : c.moveTo(x, z)))
    c.closePath()
    if (fill) { c.fillStyle = fill; c.fill() }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke() }
  }
  const line = (points, stroke, width) => {
    c.beginPath()
    points.forEach(([x, z], i) => (i ? c.lineTo(x, z) : c.moveTo(x, z)))
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke()
  }
  const disc = (x, z, r, fill) => { c.beginPath(); c.arc(x, z, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill() }
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  c.lineJoin = c.lineCap = 'round'

  c.fillStyle = '#a9a295'
  c.fillRect(MIN[0], MIN[1], 3200, 3200)
  poly(PARK, '#78ab48')
  c.save()
  c.clip()
  for (let i = 0; i < 900; i++) disc(500 + random() * 2900, 400 + random() * 3000, 8 + random() * 34, ['#6fa242', '#83b552', '#8fbb5a', '#709c44'][i % 4])
  c.restore()
  poly(PARK, null, '#cfc4b0', 44)

  poly(HALL_LAWN, '#78ab48')
  poly(TERRACE, '#cbb194')
  poly(COURT_WALK, '#d5cfc2')
  poly([[2880, 1960], [2960, 1930], [3330, 2900], [3200, 3010], [2920, 3040], [2590, 2090]], '#c9c0ae')
  poly(OPEN_PLAZA, '#c3a88e')
  c.save()
  poly(OPEN_PLAZA)
  c.clip()
  for (let i = -8; i < 14; i++) line([[1700 + i * 90, 2560 - 0], [1700 + i * 90 - 520, 1900]], 'rgba(120,88,66,.28)', 4)
  for (const o of [0, 62, 124]) line([[1880 + o, 2200 - o * 0.85], [2110 + o, 2470 - o * 0.85]], '#ead9ae', 9)
  c.restore()
  poly([[2250, 2330], [2325, 2330], [2330, 2660], [2250, 2660]], '#d9cfbb')
  poly([[2130, 2380], [2185, 2370], [2190, 2700], [2120, 2720]], '#ddd6c6')
  poly(PLAYGROUND, '#dccbab', '#cbb891', 6)
  PLAY_CIRCLES.forEach(({ at: [x, z], radius, color }) => disc(x, z, radius, `#${color.toString(16).padStart(6, '0')}`))

  poly(SKATE_AREA, '#d8d1c2', '#c2b9a6', 8)
  const { center, radius } = ROUND_PLAZA
  disc(center[0], center[1], radius + 62, '#dcd4c5')
  for (let i = -5; i < 6; i++) line([[center[0] + i * 40 - 130, center[1] - 150], [center[0] + i * 40 + 130, center[1] + 150]], 'rgba(150,140,122,.45)', 3)
  poly([[1530, 1185], [1580, 1160], [1610, 1240], [1720, 1390], [1650, 1450], [1490, 1260]], '#c0ab8e')
  disc(...BANDSTAND.at, BANDSTAND.yard, '#d9cfbd')
  poly([[1680, 800], [2190, 1010], [2170, 1060], [1650, 850]], '#c08872')
  PETECA_COURTS.forEach((court) => {
    poly(court, '#7fa88f', '#eef0e6', 5)
    line([[(court[0][0] + court[1][0]) / 2, (court[0][1] + court[1][1]) / 2], [(court[2][0] + court[3][0]) / 2, (court[2][1] + court[3][1]) / 2]], '#eef0e6', 4)
  })
  line([[1650, 830], [1490, 700], [1390, 520]], '#d9cfbd', 42)
  line([[1650, 830], [1330, 800], [1130, 850]], '#d9cfbd', 28)
  poly(LAKE.map(([x, z]) => [x + (x - LAKE_CENTER[0]) * 0.3, z + (z - LAKE_CENTER[1]) * 0.3]), '#8f8468')
  line([[HOT_DOG[0] - 200, HOT_DOG[1] - 254], [HOT_DOG[0] + 60, HOT_DOG[1] + 74]], '#cdc6b8', 46)

  COURTS.forEach((q) => {
    const mix = (u, v) => [0, 1].map((n) => (q[0][n] * (1 - u) + q[1][n] * u) * (1 - v) + (q[3][n] * (1 - u) + q[2][n] * u) * v)
    poly(q, '#5fa083')
    poly([mix(0.05, 0.06), mix(0.95, 0.06), mix(0.95, 0.94), mix(0.05, 0.94)], null, '#f4f3ea', 6)
    poly([mix(0.2, 0.27), mix(0.8, 0.27), mix(0.8, 0.73), mix(0.2, 0.73)], '#bdb4c6', '#f4f3ea', 5)
    line([mix(0.5, 0.06), mix(0.5, 0.94)], '#f4f3ea', 5)
    const [x, z] = mix(0.5, 0.5)
    c.beginPath(); c.arc(x, z, 38, 0, Math.PI * 2); c.stroke()
    for (const end of [0.05, 0.95]) {
      const arc = Array.from({ length: 13 }, (_, i) => mix(end + (end < 0.5 ? 1 : -1) * Math.sin((i / 12) * Math.PI) * 0.17, 0.2 + (i / 12) * 0.6))
      line(arc, '#f4f3ea', 5)
    }
  })

  ROADS.forEach(({ points, width }) => line(points, '#c8c1b3', (width + 4) / metres(1)))
  ROADS.forEach(({ points, width }) => line(points, '#63636b', width / metres(1)))
  c.setLineDash([40, 50])
  ROADS.filter(({ width }) => width > 8).forEach(({ points }) => line(points, '#e4bd4a', 3))
  c.setLineDash([])
  for (let i = 0; i < 6; i++) {
    const [x, z] = [1476 + i * 13, 2080 + i * -10]
    line([[x, z], [x + 42, z + 54]], '#f1efe8', 7)
  }
  poly([[1450, 2500], [1640, 2350], [1700, 2425], [1510, 2580]], '#b8b1a4')
  return canvas
}

const picture = paint()
let pixels

/** Whether the painted ground is lawn at this spot. */
function lawn(x, z) {
  pixels ??= picture.getContext('2d').getImageData(0, 0, picture.width, picture.height).data
  const [u, v] = [[x, MIN[0]], [z, MIN[1]]].map(([value, low]) => Math.round(((value / metres(1) + 1900 - low) / (MAX[0] - MIN[0])) * picture.width))
  const i = (v * picture.width + u) * 4
  return pixels[i + 1] > pixels[i] * 1.12 && pixels[i + 1] > pixels[i + 2] * 1.5
}

/** Tufts of grass and small flowers on the lawn beside the track, where the runner sees it up close. */
export function meadow() {
  const blanket = toWorld(PICNIC)
  const blades = new Batch()
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05
    const lean = 0.35 + (i % 3) * 0.16
    blades.add(new ConeGeometry(0.028, 0.26 + (i % 2) * 0.09, 3, 1, true), i % 2 ? 0x7db548 : 0x629a3a, [Math.sin(a) * 0.07, 0.12, Math.cos(a) * 0.07], [Math.cos(a) * lean, 0, -Math.sin(a) * lean])
  }
  const bloom = new Batch()
  bloom.bar([0, 0, 0], [0, 0.2, 0], 0.01, 0x5f9a3f, 4).ball(0.05, 0xffffff, [0, 0.22, 0], [1, 0.6, 1], 7).ball(0.022, 0xf6c645, [0, 0.25, 0], undefined, 5)
  const spots = [[], []]
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 9000 && spots[0].length < 1900; i++) {
    const p = at(random() * LENGTH)
    const lateral = (random() < 0.5 ? -1 : 1) * (WIDTH / 2 + 0.3 + random() ** 1.7 * 6)
    const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
    if (Math.hypot(x - blanket[0], z - blanket[1]) < 2.4) continue
    if (distanceTo(x, z) > WIDTH / 2 + 0.25 && lawn(x, z)) spots[i % 11 ? 0 : 1].push([x, heightAt(x, z), z, random() * 6, 0.7 + random() * 0.7])
  }
  const group = new Group()
  const matrix = new Matrix4()
  spots.forEach((list, k) => {
    const mesh = new InstancedMesh((k ? bloom : blades).geometry(), painted, list.length)
    list.forEach(([x, y, z, turn, size], i) => mesh.setMatrixAt(i, matrix.makeRotationY(turn).scale({ x: size, y: size, z: size }).setPosition(x, y, z)))
    mesh.receiveShadow = true
    mesh.frustumCulled = false
    group.add(mesh)
  })
  return group
}

export function ground() {
  const [x0, z0] = toWorld(MIN)
  const [x1, z1] = toWorld(MAX)
  const geometry = new PlaneGeometry(x1 - x0, z1 - z0, GRID, GRID).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2)
  const position = geometry.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const z = position.getZ(i)
    const nearTrack = 1 - smooth(1.5, 3.5, distanceTo(x, z))
    position.setY(i, heightAt(x, z) * (1 - nearTrack) - nearTrack * 0.03)
  }
  geometry.computeVertexNormals()
  const map = new CanvasTexture(picture)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  const mesh = new Mesh(geometry, toon({ map }))
  mesh.receiveShadow = true
  return mesh
}

/** Terracotta pavers with the yellow tactile strip down the middle, as rebuilt in 2025. */
function pavers() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const c = canvas.getContext('2d')
  c.fillStyle = '#8f5a4c'
  c.fillRect(0, 0, 512, 512)
  const columns = 20
  const w = 512 / columns
  const tones = ['#c98573', '#bf7b69', '#d19080', '#b97463', '#c58270']
  for (let i = 0; i < columns; i++) {
    for (let j = -1; j < 8; j++) {
      c.fillStyle = tones[(i * 7 + j * 3 + 21) % 5]
      if (j === 7 && i % 2) c.fillStyle = tones[(i * 7 - 3 + 21) % 5]
      c.fillRect(i * w + 1.2, j * 64 + (i % 2) * 32 + 1.2, w - 2.4, 64 - 2.4)
    }
  }
  c.fillStyle = '#d9a936'
  c.fillRect(230, 0, 52, 512)
  c.fillStyle = '#f0c65a'
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) c.fillRect(234 + i * 12, j * 64 + 3, 7, 58)
  c.fillStyle = '#d8d0c0'
  c.fillRect(0, 0, 10, 512)
  c.fillRect(502, 0, 10, 512)
  const map = new CanvasTexture(canvas)
  map.wrapS = map.wrapT = RepeatWrapping
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 16
  return map
}

export function trackMesh() {
  const steps = 700
  const repeat = Math.round(LENGTH / WIDTH)
  const position = new Float32Array((steps + 1) * 6)
  const uv = new Float32Array((steps + 1) * 4)
  const index = []
  for (let i = 0; i <= steps; i++) {
    const p = at((i / steps) * LENGTH)
    for (const side of [0, 1]) {
      const lateral = (side - 0.5) * (WIDTH + 0.2)
      position.set([p.x - p.tz * lateral, 0.03, p.z + p.tx * lateral], (i * 2 + side) * 3)
      uv.set([side, (i / steps) * repeat], (i * 2 + side) * 2)
    }
    if (i < steps) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  geometry.setAttribute('uv', new BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  const mesh = new Mesh(geometry, toon({ map: pavers() }))
  mesh.receiveShadow = true
  return mesh
}

