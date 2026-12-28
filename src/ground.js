import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import { Batch, painted, toon } from './batch.js'
import { swaying } from './foliage.js'
import {
  BANDSTAND, CITY_HALL, COURT_WALK, COURTS, HALL_LAWN, HOT_DOG, LAKE, LAKE_CENTER, OPEN_PLAZA, PARK, PETECA_COURTS, PICNIC, PLAY_CIRCLES, PLAYGROUND, ROADS,
  ROUND_PLAZA, SKATE_AREA, STREET, TERRACE, TREES, metres, toWorld,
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
  const size = 4096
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
  // under the crowns: bare earth, fallen leaves and, below the quaresmeiras, petals
  const reach = { fig: 4.6, round: 2.7, flower: 2.1, palm: 0.9 }
  TREES.forEach(([kind, [x, z], scale]) => {
    const r = (reach[kind] * scale) / metres(1)
    const g = c.createRadialGradient(x, z, 0, x, z, r)
    g.addColorStop(0, 'rgba(96,74,48,.6)')
    g.addColorStop(0.3, 'rgba(84,84,46,.36)')
    g.addColorStop(1, 'rgba(70,90,44,0)')
    disc(x, z, r, g)
    const fallen = { fig: ['#7d6b35', '#9a7b3c', '#5f7434'], round: ['#a58b3f', '#8d9c44'], flower: ['#a45fc2', '#c889d6', '#8447a4'], palm: ['#9c8a5a'] }[kind]
    for (let i = 0; i < r * 2.4; i++) {
      const a = random() * 6.283
      const d = Math.sqrt(random()) * r * 1.15
      c.globalAlpha = 0.75
      disc(x + Math.cos(a) * d, z + Math.sin(a) * d, 0.7 + random() * 0.9, fallen[i % fallen.length])
    }
    c.globalAlpha = 1
  })
  return canvas
}

const picture = paint()
let pixels

/** The painted colour at this spot, when it is lawn. */
function lawn(x, z) {
  pixels ??= picture.getContext('2d').getImageData(0, 0, picture.width, picture.height).data
  const [u, v] = [[x, MIN[0]], [z, MIN[1]]].map(([value, low]) => Math.round(((value / metres(1) + 1900 - low) / (MAX[0] - MIN[0])) * picture.width))
  const i = (v * picture.width + u) * 4
  return pixels[i + 1] > pixels[i] * 1.12 && pixels[i + 1] > pixels[i + 2] * 1.5 && [pixels[i], pixels[i + 1], pixels[i + 2]]
}

/** Grass and small flowers on the lawn beside the track, where the runner sees it up close. */
export function meadow(tufts) {
  const blanket = toWorld(PICNIC)
  const blade = new BufferGeometry()
  const position = []
  const color = []
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4
    const d = 0.03 + (i % 4) * 0.045
    const [x, z] = [Math.sin(a) * d, Math.cos(a) * d]
    const tall = 0.13 + ((i * 7) % 5) * 0.034
    const [lx, lz] = [Math.sin(a + 0.6) * tall * 0.55, Math.cos(a + 0.6) * tall * 0.55]
    const [wx, wz] = [Math.cos(a * 1.7) * 0.022, Math.sin(a * 1.7) * 0.022]
    const [mx, mz] = [x + lx * 0.35, z + lz * 0.35]
    const mid = tall * 0.6
    position.push(x - wx, 0, z - wz, x + wx, 0, z + wz, mx + wx * 0.8, mid, mz + wz * 0.8)
    position.push(x - wx, 0, z - wz, mx + wx * 0.8, mid, mz + wz * 0.8, mx - wx * 0.8, mid, mz - wz * 0.8)
    position.push(mx - wx * 0.8, mid, mz - wz * 0.8, mx + wx * 0.8, mid, mz + wz * 0.8, x + lx, tall, z + lz)
    for (const up of [0, 0, 1, 0, 1, 1, 1, 1, 2]) color.push(...[[0.78, 0.84, 0.7], [1.08, 1.1, 0.86], [1.5, 1.42, 0.95]][up])
  }
  blade.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  blade.setAttribute('color', new BufferAttribute(new Float32Array(color), 3))
  // Lit like the lawn it grows from, whichever way it leans.
  blade.setAttribute('normal', new BufferAttribute(new Float32Array(position.map((_, i) => (i % 3 === 1 ? 1 : 0))), 3))
  const bloom = new Batch()
  bloom.bar([0, 0, 0], [0, 0.2, 0], 0.01, 0x5f9a3f, 4).ball(0.05, 0xffffff, [0, 0.22, 0], [1, 0.6, 1], 7).ball(0.022, 0xf6c645, [0, 0.25, 0], undefined, 5)
  const spots = [[], []]
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 40000 && spots[0].length < tufts; i++) {
    const p = at(random() * LENGTH)
    const lateral = (random() < 0.5 ? -1 : 1) * (WIDTH / 2 + 0.16 + random() ** 1.9 * 7)
    const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
    if (Math.hypot(x - blanket[0], z - blanket[1]) < 2.4) continue
    const here = lawn(x, z)
    if (distanceTo(x, z) > WIDTH / 2 + 0.12 && here) spots[i % 45 ? 0 : 1].push([x, heightAt(x, z), z, random() * 6, 0.65 + random() * 0.75, here])
  }
  const group = new Group()
  const matrix = new Matrix4()
  const tone = new Color()
  const grass = swaying(toon({ vertexColors: true, side: DoubleSide }), 0.12)
  const flowers = bloom.geometry()
  const plots = new Map()
  spots.forEach((list, k) => list.forEach((spot) => {
    const plot = `${k}/${Math.floor(spot[0] / 22)}/${Math.floor(spot[2] / 22)}`
    plots.set(plot, [...(plots.get(plot) ?? []), spot])
  }))
  plots.forEach((list, plot) => {
    const k = Number(plot[0])
    const mesh = new InstancedMesh(k ? flowers : blade, k ? painted : grass, list.length)
    list.forEach(([x, y, z, turn, size, here], i) => {
      mesh.setMatrixAt(i, matrix.makeRotationY(turn).scale({ x: size, y: size, z: size }).setPosition(x, y, z))
      if (!k) mesh.setColorAt(i, tone.setRGB(...here.map((v) => v / 255), SRGBColorSpace))
    })
    mesh.receiveShadow = true
    mesh.computeBoundingSphere()
    group.add(mesh)
  })
  return group
}

/** Fine grain laid over the painted ground: blades on the lawn, grit on sand and concrete. */
function grain() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  c.fillStyle = '#808080'
  c.fillRect(0, 0, size, size)
  let seed = 23
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  // red carries the lawn, green the hard floors; strokes wrap round the edges
  for (let i = 0; i < 2600; i++) {
    const [x, y, a, long] = [random() * size, random() * size, -1.57 + (random() - 0.5) * 1.5, 5 + random() * 12]
    c.globalCompositeOperation = random() < 0.5 ? 'lighter' : 'multiply'
    c.strokeStyle = c.globalCompositeOperation === 'lighter' ? `rgb(${20 + random() * 40},0,0)` : `rgb(${150 + random() * 80},255,255)`
    c.lineWidth = 1 + random() * 1.4
    for (const ox of [0, -size, size]) for (const oy of [0, -size, size]) {
      if (x + ox < -20 || x + ox > size + 20 || y + oy < -20 || y + oy > size + 20) continue
      c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + ox + Math.cos(a) * long, y + oy + Math.sin(a) * long); c.stroke()
    }
  }
  for (let i = 0; i < 5200; i++) {
    c.globalCompositeOperation = random() < 0.5 ? 'lighter' : 'multiply'
    c.fillStyle = c.globalCompositeOperation === 'lighter' ? `rgb(0,${10 + random() * 34},0)` : `rgb(255,${185 + random() * 60},255)`
    const r = 0.6 + random() ** 3 * 3
    c.fillRect(random() * size, random() * size, r, r)
  }
  const map = new CanvasTexture(canvas)
  map.wrapS = map.wrapT = RepeatWrapping
  map.anisotropy = 8
  return map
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
  const material = toon({ map })
  const fine = { value: grain() }
  material.onBeforeCompile = (shader) => {
    shader.uniforms.fine = fine
    shader.fragmentShader = `uniform sampler2D fine;\n${shader.fragmentShader}`.replace('#include <map_fragment>', `#include <map_fragment>
      vec2 near = texture2D(fine, vMapUv * 110.0).rg;
      vec2 wide = texture2D(fine, vMapUv * 17.0 + 0.31).rg;
      float grass = smoothstep(1.05, 1.3, diffuseColor.g / max(0.02, diffuseColor.r));
      vec2 rough = (near - 0.5) * 1.5 + (wide - 0.5) * 0.8;
      diffuseColor.rgb *= 1.0 + mix(rough.g * 0.8, rough.r, grass);`)
  }
  const mesh = new Mesh(geometry, material)
  mesh.receiveShadow = true
  return mesh
}

/** Terracotta pavers with the yellow tactile strip down the middle, as rebuilt in 2025. */
function pavers() {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  let seed = 41
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  c.fillStyle = '#7d5245'
  c.fillRect(0, 0, size, size)
  const columns = 20
  const w = size / columns
  const tall = size / 8
  const tones = ['#b9705c', '#ad6552', '#c67f69', '#a55e4c', '#bb7a63', '#b56a58', '#cf8d74']
  for (let i = 0; i < columns; i++) {
    const first = Array.from({ length: 8 }, () => [tones[Math.floor(random() * 7)], random()])
    for (let j = -1; j < 8; j++) {
      const [tone, luck] = first[(j + 8) % 8]
      const [x, y] = [i * w + 2, j * tall + (i % 2) * (tall / 2) + 2]
      c.fillStyle = tone
      c.beginPath()
      c.roundRect(x, y, w - 4, tall - 4, 4)
      c.fill()
      // worn edge towards the sun, shade on the other side
      c.fillStyle = 'rgba(255,225,200,.22)'
      c.fillRect(x + 2, y, w - 8, 3)
      c.fillStyle = 'rgba(70,30,22,.2)'
      c.fillRect(x + 2, y + tall - 8, w - 8, 4)
      if (luck > 0.8) { c.fillStyle = 'rgba(60,34,28,.13)'; c.fillRect(x, y, w - 4, tall - 4) }
    }
  }
  for (let i = 0; i < 5200; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,220,195,.13)' : 'rgba(62,28,20,.15)'
    const r = 1 + random() * 3
    c.fillRect(random() * size, random() * size, r, r)
  }
  c.fillStyle = '#c9982f'
  c.fillRect(460, 0, 104, size)
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    const [x, y] = [468 + i * 24, j * tall + 6]
    c.fillStyle = '#a87a1f'
    c.fillRect(x + 2, y + 3, 14, tall - 12)
    c.fillStyle = '#ecc055'
    c.beginPath()
    c.roundRect(x, y, 14, tall - 12, 6)
    c.fill()
  }
  // concrete kerb, with earth and moss gathered against it
  for (const [x, inner] of [[0, 22], [size - 22, size - 22]]) {
    c.fillStyle = '#cfc6b4'
    c.fillRect(x, 0, 22, size)
    for (let i = 0; i < 260; i++) {
      c.fillStyle = ['rgba(96,110,52,.4)', 'rgba(92,66,44,.35)', 'rgba(255,250,235,.3)'][i % 3]
      c.beginPath()
      c.ellipse(inner + (random() - 0.5) * 14, random() * size, 1 + random() * 3, 1 + random() * 4, 0, 0, 6.283)
      c.fill()
    }
  }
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

