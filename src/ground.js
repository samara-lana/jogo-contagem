import { BufferAttribute, BufferGeometry, CatmullRomCurve3, DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, PlaneGeometry, RepeatWrapping, Vector3 } from 'three'
import { Garden } from './foliage.js'
import { blot, box, C, canvas, line, on, random, rod, within } from './ink.js'
import { drawn, earth, paving, sheet } from './paint.js'
import {
  BANDSTAND, BENCHES, BLEACHERS, BOWL_FLOOR, CITY_HALL, COURT_CORNER, COURT_WALK, COURTS, GROUNDS, HALL_LAWN, HOT_DOG, LAKE, LAKE_CENTER, LEDGES, LOWER, LOWER_FLOOR, LOWER_PATHS,
  OPEN_PLAZA, PARK, PETECA_COURTS, PICNIC, PLAY_CIRCLES, PLAYGROUND, RAISED, RAMP, ROADS, ROUND_PLAZA, SKATE_AREA, SKATE_BOWL, STAIRS, STREET, TERRACE, TREES,
  metres, toWorld,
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
const fromStreet = (x, z) => (x - s0[0]) * across[0] + (z - s0[1]) * across[1]

const [hallX, hallZ] = toWorld(CITY_HALL.entrance)
/** 1 where the city hall steps come down, so the lawn doesn't bury them. */
const onSteps = (x, z) => {
  const side = Math.abs((x - hallX) * 0.598 + (z - hallZ) * 0.802)
  const out = (x - hallX) * 0.802 - (z - hallZ) * 0.598
  return side < 7.6 && out > 3 ? 1 : 0
}

/** Signed distance to a closed outline of [x, z, run] map points, positive inside, over the `run` of its nearest side. */
function region(rows) {
  const points = rows.map(([x, z, run = 1]) => [...toWorld([x, z]), run])
  return (x, z) => {
    let best = Infinity
    let run = 1
    let inside = false
    points.forEach(([ax, az, ar], i) => {
      const [bx, bz, br] = points[(i + 1) % points.length]
      if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside
      const f = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)))
      const d = Math.hypot(ax + (bx - ax) * f - x, az + (bz - az) * f - z)
      if (d < best) { best = d; run = ar + (br - ar) * f }
    })
    return (inside ? best : -best) / run
  }
}

/** A bank from 0 to 1: straight, rounded at the crest and at the foot. */
const bank = (t) => 0.6 * Math.min(1, Math.max(0, t)) + 0.4 * smooth(0, 1, t)

const lower = region(LOWER)
const grounds = region(GROUNDS)
const raised = region(RAISED.outline)
const pool = region(LAKE)
const petecas = PETECA_COURTS.map((court) => region(court.map(([x, z]) => [x, z, 2.5])))
const [slopeStart, slopeEnd] = LOWER_FLOOR.between.map((z) => toWorld([0, z])[1])
export const floorAt = (z) => LOWER_FLOOR.north + (LOWER_FLOOR.south - LOWER_FLOOR.north) * smooth(slopeStart, slopeEnd, z)

const roads = ROADS.map(({ points, heights }) => points.map((p, i) => [...toWorld(p), heights[i]]))
/** Level of the streets around, each one ruling the land next to it. */
export function streetAt(x, z) {
  let sum = 0
  let total = 0
  for (const road of roads) {
    let best = Infinity
    let level = 0
    for (let i = 0; i + 1 < road.length; i++) {
      const [ax, az, ah] = road[i]
      const [bx, bz, bh] = road[i + 1]
      const f = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)))
      const d = (ax + (bx - ax) * f - x) ** 2 + (az + (bz - az) * f - z) ** 2
      if (d < best) { best = d; level = ah + (bh - ah) * f }
    }
    const weight = 1 / (Math.max(0, best - 25) + 4) ** 2
    sum += level * weight
    total += weight
  }
  return sum / total
}

const [rampTop, rampFoot] = [toWorld(RAMP.top), toWorld(RAMP.foot)]
const rampLong = Math.hypot(rampFoot[0] - rampTop[0], rampFoot[1] - rampTop[1])
/** Height of the ramp here, or null more than `margin` metres outside it. */
export function rampAt(x, z, margin = 0) {
  const [ux, uz] = [(rampFoot[0] - rampTop[0]) / rampLong, (rampFoot[1] - rampTop[1]) / rampLong]
  const out = (x - rampTop[0]) * ux + (z - rampTop[1]) * uz
  if (out < -margin || out > rampLong + margin || Math.abs((x - rampTop[0]) * uz - (z - rampTop[1]) * ux) > RAMP.width / 2 + margin) return null
  return RAMP.from + (RAMP.to - RAMP.from) * Math.min(1, Math.max(0, out / rampLong))
}

// The street end of the concrete rises into the bank. Its last triangle levels off at the steps.
const parkEdge = region(SKATE_AREA)
const [seam, lipEnd] = toWorld([1200, 1140])
export const deckAt = (x, z) => Math.max(0, (seam - x) * 0.186 - Math.max(0, z - lipEnd) * 0.435)

/** The land itself, without the concrete built on it. */
function relief(x, z) {
  const d = fromStreet(x, z)
  const street = 2.2 * (1 - smooth(7.7, 13, d)) + 2.2 * smooth(-7, -21, d) * (1 - onSteps(x, z))
  // The ground mesh has 1.25 m cells: a rise that starts less than a cell from the edge cuts through the pavers.
  const up = Math.max(street, RAISED.height * bank(raised(x, z))) * smooth(3.75, 7.25, distanceTo(x, z))
  const inside = up + (floorAt(z) - up) * bank(lower(x, z))
  const slope = inside + (streetAt(x, z) - inside) * bank(-grounds(x, z)) - 0.7 * smooth(0, 1.4, pool(x, z))
  // the peteca courts lie flat at the foot of the bank
  const level = Math.max(...petecas.map((court) => smooth(-1, 0, court(x, z))))
  const land = slope + (LOWER_FLOOR.north - slope) * level
  if (x < seam && z < lipEnd + 9) {
    const edge = parkEdge(x, z)
    const deck = deckAt(x, z)
    if (edge > -1.2) return deck - 0.05
    if (edge > -6) return land + (deck - land) * smooth(-6, -1.2, edge)
  }
  // the mesh stays under the ramp's slab, a cell further out than its edge
  const slab = rampAt(x, z, 0.9)
  return slab === null ? land : Math.min(land, slab - 0.1)
}

const bowlCurve = new CatmullRomCurve3(SKATE_BOWL.map((p) => new Vector3(toWorld(p)[0], 0, toWorld(p)[1])), true)
/** The lip of the skate bowl, as [x, z] in metres. */
export const BOWL = bowlCurve.getSpacedPoints(56).slice(0, -1).map((p) => [p.x, p.z])
const bowl = region(BOWL.map(([x, z]) => [x / metres(1) + 1900, z / metres(1) + 1900]))
/** Height inside the bowl, `inside` metres from its lip: a quarter pipe that ends on the floor. */
export function bowlAt(x, z, inside) {
  const down = Math.sqrt(1 - Math.max(0, 1 - inside / BOWL_FLOOR.radius) ** 2)
  const [[nearX, deep], [farX, shallow]] = [BOWL_FLOOR.near, BOWL_FLOOR.far]
  const floor = deep + ((shallow - deep) * (x / metres(1) + 1900 - nearX)) / (farX - nearX)
  return deckAt(x, z) - floor * down
}

/** A point `lateral` metres to the right of the track's centre. */
export function beside(s, lateral) {
  const p = at(s)
  return [p.x - p.tz * lateral, p.z + p.tx * lateral]
}
const RIGHT = Array.from({ length: 330 }, (_, i) => { const s = 187 + i * 0.5; return { s, ...at(s) } })
/** Metres along and to the right of the stretch of track that has concrete beside it. */
function along(x, z) {
  let best = Infinity
  let near
  for (const p of RIGHT) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < best) { best = d; near = p } }
  return { s: near.s + (x - near.x) * near.tx + (z - near.z) * near.tz, lateral: (z - near.z) * near.tx - (x - near.x) * near.tz }
}

/** Ends, direction and steps of a staircase from the plan, in metres. */
export function flight({ top, foot, width, from, to, landing = 0 }) {
  const [a, b] = [toWorld(top), toWorld(foot)]
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  const count = Math.round((from - to) / 0.175)
  // Where the map starts on the centre line, the first few metres are a level landing, clear of the lanes.
  const [ux, uz] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  return { a: [a[0] + ux * landing, a[1] + uz * landing], long: long - landing, ux, uz, width, from, to, count, tread: (long - landing) / (count - 1), rise: (from - to) / count }
}
const flights = Object.values(STAIRS).map(flight)

/** Height of the concrete at this spot, or null where there is only ground. */
function built(x, z) {
  for (const { a, long, ux, uz, width, from, count, tread, rise } of flights) {
    const out = (x - a[0]) * ux + (z - a[1]) * uz
    if (out < 0 || out >= long || Math.abs((x - a[0]) * uz - (z - a[1]) * ux) > width / 2) continue
    return from - rise * (Math.min(count - 2, Math.floor(out / tread)) + 1)
  }
  const inside = bowl(x, z)
  if (inside > 0) return bowlAt(x, z, inside)
  const slab = rampAt(x, z)
  if (slab !== null) return slab
  if (distanceTo(x, z) > 9) return null
  const { s, lateral } = along(x, z)
  if (lateral < 0) return null
  if (LEDGES.some((l) => s >= l.from && s <= l.to && lateral >= l.inner && lateral < l.outer)) return 0
  const tier = Math.floor((lateral - BLEACHERS.inner) / BLEACHERS.tread)
  if (tier >= 0 && tier < BLEACHERS.tiers && BLEACHERS.stretches.some(([from, to]) => s >= from && s <= to)) return -BLEACHERS.rise * (tier + 1)
  return null
}

/** Height of what one stands on: stairs, bleachers, ramp and bowl, or else the ground. */
export const heightAt = (x, z) => built(x, z) ?? relief(x, z)

const MIN = [400, 250]
const MAX = [3600, 3450]
const GRID = 180
const CONCRETE = '#e6cba6'
const CIRCLES = { 0x3d5573: '#2f6fa8', 0x8d4238: '#d6533f', 0x54417e: '#8054a4', 0xb9ad52: '#c9c23c' }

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

  c.fillStyle = '#d9b48c'
  c.fillRect(MIN[0], MIN[1], 3200, 3200)
  poly(PARK, '#8cbd3f')
  c.save()
  c.clip()
  for (let i = 0; i < 900; i++) disc(500 + random() * 2900, 400 + random() * 3000, 8 + random() * 34, ['#78ad3b', '#9bc944', '#aad24a', '#6fa53d'][i % 4])
  c.restore()
  poly(PARK, null, '#ecd0a2', 44)

  poly(HALL_LAWN, '#8cbd3f')
  poly([[2880, 1960], [2960, 1930], [3330, 2900], [3200, 3010], [2920, 3040], [2590, 2090]], '#e6bd8d')
  poly(OPEN_PLAZA, '#e09468')
  c.save()
  poly(OPEN_PLAZA)
  c.clip()
  for (let i = -8; i < 14; i++) line([[1700 + i * 90, 2560 - 0], [1700 + i * 90 - 520, 1900]], 'rgba(117,49,66,.42)', 4)
  for (const o of [0, 62, 124]) line([[1880 + o, 2200 - o * 0.85], [2110 + o, 2470 - o * 0.85]], '#ffd36b', 9)
  c.restore()
  const strip = (from, to, inner, outer, fill) => {
    const side = (lateral) => Array.from({ length: 24 }, (_, i) => beside(from + ((to - from) * i) / 23, lateral).map((v) => v / metres(1) + 1900))
    poly([...side(inner), ...side(outer).reverse()], fill)
  }
  // The grass banks between the floors, darker than the lawn above them.
  strip(243, 329, 1.9, 8.6, '#6fa53d')
  poly(TERRACE, '#e2a273')
  // brick on the terrace, in bands a stride wide with darker courses between them
  c.save()
  poly(TERRACE)
  c.clip()
  for (let i = 0; i < 34; i++) { line([[2300 + i * 17, 1240], [2130 + i * 17, 1900]], i % 5 ? 'rgba(150,66,60,.3)' : 'rgba(255,232,190,.75)', i % 5 ? 2.5 : 5) }
  for (let i = 0; i < 40; i++) line([[2200, 1290 + i * 16], [2800, 1445 + i * 16]], 'rgba(150,66,60,.26)', 2.5)
  c.restore()
  poly(COURT_CORNER, '#cf7a63')
  poly(COURT_WALK, '#efd3a4')
  poly([[2250, 2330], [2325, 2330], [2330, 2660], [2250, 2660]], '#f1d5a8')
  poly([[2130, 2380], [2185, 2370], [2190, 2700], [2120, 2720]], '#f3dbb2')
  poly(PLAYGROUND, '#f4cb7f')
  PLAY_CIRCLES.forEach(({ at: [x, z], radius, color }) => disc(x, z, radius, CIRCLES[color] ?? '#7a4d92'))

  poly(SKATE_AREA, '#eac7a2')
  const { center, radius } = ROUND_PLAZA
  disc(center[0], center[1], radius + 62, '#f0d2a0')
  for (let i = -5; i < 6; i++) line([[center[0] + i * 40 - 130, center[1] - 150], [center[0] + i * 40 + 130, center[1] + 150]], 'rgba(166,43,49,.28)', 3)
  poly([[1530, 1185], [1580, 1160], [1610, 1240], [1720, 1390], [1650, 1450], [1490, 1260]], '#dda377')
  disc(...BANDSTAND.at, BANDSTAND.yard, '#efcf9f')
  poly([[1680, 800], [2190, 1010], [2170, 1060], [1650, 850]], '#d9705a')
  PETECA_COURTS.forEach((court) => {
    poly(court, '#2fa38f', '#fff6d9', 5)
    line([[(court[0][0] + court[1][0]) / 2, (court[0][1] + court[1][1]) / 2], [(court[2][0] + court[3][0]) / 2, (court[2][1] + court[3][1]) / 2]], '#fff6d9', 4)
  })
  poly([[1400, 530], [1545, 470], [1520, 610], [1490, 660], [1420, 640]], '#efcf9f')
  line([[1650, 830], [1330, 800], [1130, 850]], '#efcf9f', 28)
  poly(LAKE.map(([x, z]) => [x + (x - LAKE_CENTER[0]) * 0.3, z + (z - LAKE_CENTER[1]) * 0.3]), '#a8784f')
  line([[HOT_DOG[0] - 200, HOT_DOG[1] - 254], [HOT_DOG[0] + 60, HOT_DOG[1] + 74]], '#e8c79c', 46)

  line([RAMP.foot, [1880, 1000], BANDSTAND.at], '#efcf9f', 70)
  LOWER_PATHS.forEach((path, i) => line(path, i === 1 ? '#fff1be' : '#e2a273', 36))
  // Bare ground where concrete stands, so no grass grows through it.
  LEDGES.forEach(({ from, to, inner, outer }) => strip(from, to, inner, outer + 0.3, CONCRETE))
  BLEACHERS.stretches.forEach(([from, to]) => strip(from, to, BLEACHERS.inner, BLEACHERS.inner + BLEACHERS.tread * BLEACHERS.tiers + 0.2, CONCRETE))
  c.lineCap = 'butt'
  line([RAMP.top, RAMP.foot], '#427e41', 154)
  line([RAMP.top, RAMP.foot], CONCRETE, (RAMP.width + 0.5) / metres(1))
  Object.values(STAIRS).forEach(({ top, foot, width }) => line([top, foot], CONCRETE, (width + 0.8) / metres(1)))
  c.lineCap = 'round'

  COURTS.forEach((q) => {
    const mix = (u, v) => [0, 1].map((n) => (q[0][n] * (1 - u) + q[1][n] * u) * (1 - v) + (q[3][n] * (1 - u) + q[2][n] * u) * v)
    poly(q, '#23a08c')
    poly([mix(0.05, 0.06), mix(0.95, 0.06), mix(0.95, 0.94), mix(0.05, 0.94)], null, '#fff6d9', 6)
    poly([mix(0.2, 0.27), mix(0.8, 0.27), mix(0.8, 0.73), mix(0.2, 0.73)], '#e2714f', '#fff6d9', 5)
    line([mix(0.5, 0.06), mix(0.5, 0.94)], '#fff6d9', 5)
    const [x, z] = mix(0.5, 0.5)
    c.beginPath(); c.arc(x, z, 38, 0, Math.PI * 2); c.stroke()
    for (const end of [0.05, 0.95]) {
      const arc = Array.from({ length: 13 }, (_, i) => mix(end + (end < 0.5 ? 1 : -1) * Math.sin((i / 12) * Math.PI) * 0.17, 0.2 + (i / 12) * 0.6))
      line(arc, '#fff6d9', 5)
    }
  })

  ROADS.forEach(({ points, width }) => line(points, '#e6c39a', (width + 4) / metres(1)))
  // petals under the ipês
  for (const [kind, [x, z], scale] of TREES) if (kind === 'flower') for (let i = 0; i < 46; i++) { const [a, d] = [random() * 6.3, 8 + random() * 34 * scale]; disc(x + Math.cos(a) * d, z + Math.sin(a) * d, 0.7 + random() * 1.3, i % 3 ? '#e272bd' : '#ffbcd8') }
  ROADS.forEach(({ points, width }) => line(points, '#6a5578', width / metres(1)))
  c.setLineDash([40, 50])
  ROADS.filter(({ width }) => width > 8).forEach(({ points }) => line(points, '#ffcf32', 3))
  c.setLineDash([])
  for (let i = 0; i < 6; i++) {
    const [x, z] = [1476 + i * 13, 2080 + i * -10]
    line([[x, z], [x + 42, z + 54]], '#fff6d9', 7)
  }
  poly([[1450, 2500], [1640, 2350], [1700, 2425], [1510, 2580]], '#dcb68e')
  return canvas
}

const picture = paint()
let pixels

/** What colour the painted ground is at this spot. */
function colourAt(x, z) {
  pixels ??= picture.getContext('2d').getImageData(0, 0, picture.width, picture.height).data
  const [u, v] = [[x, MIN[0]], [z, MIN[1]]].map(([value, low]) => Math.min(picture.width - 1, Math.max(0, Math.round(((value / metres(1) + 1900 - low) / (MAX[0] - MIN[0])) * picture.width))))
  const i = (v * picture.width + u) * 4
  return pixels.subarray(i, i + 3)
}
const lawn = (x, z) => { const [r, g, b] = colourAt(x, z); return g > r * 1.12 && g > b * 1.5 }

/** Tufts of grass and small flowers on the lawn beside the track, where the runner sees it up close. */
export function meadow() {
  const blanket = toWorld(PICNIC)
  const garden = new Garden()
  const seats = BENCHES.map(toWorld)
  const random = random16(11)
  let [s, out, left] = [0, 0, 0]
  for (let i = 0; i < 9000 && garden.list.length < 1250; i++) {
    // They come up in clumps, with plain lawn between one and the next.
    if (left-- <= 0) { s = random() * LENGTH; out = (random() < 0.5 ? -1 : 1) * (WIDTH / 2 + 0.7 + random() ** 1.5 * 6); left = 2 + Math.floor(random() ** 2 * 9) }
    const p = at((s + (random() - 0.5) * 1.5 + LENGTH) % LENGTH)
    const lateral = out + (random() - 0.5) * 1.1
    const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
    if (Math.hypot(x - blanket[0], z - blanket[1]) < 2.4 || seats.some((b) => Math.hypot(x - b[0], z - b[1]) < 1.45)) continue
    if (distanceTo(x, z) <= WIDTH / 2 + 0.4 || !lawn(x, z)) continue
    const size = 0.7 + random() * 0.7
    if (i % 9) garden.put(`tuft${Math.floor(random() * 3)}`, [x, surface(x, z) - 0.03, z], 0.25 * size, 0.17 * size, { upright: 1, flip: i % 2 })
    else garden.put(`flower-${i % 3}`, [x, surface(x, z) - 0.02, z], 0.14 * size, 0.16 * size, { upright: 1, flip: i % 2 })
  }
  const mesh = garden.mesh({ cast: false, round: false })
  mesh.frustumCulled = false
  return mesh
}
const random16 = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** Four tiles in one: R dark blades, G sunny blades, B trowel sweeps, A scratches. */
function strokes() {
  const n = 512
  const layer = (draw) => {
    const c = canvas(n, n)
    const pen = c.getContext('2d', { willReadFrequently: true })
    on(pen, () => {
      box(0, 0, n, n, '#000')
      // every stroke is laid nine times, so the tile has no seam
      draw((x, y, path) => { for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) if (x + dx > -90 && x + dx < n + 90 && y + dy > -90 && y + dy < n + 90) within(x + dx, y + dy, 1, 1, 0, path) })
    })
    return pen.getImageData(0, 0, n, n).data
  }
  const blades = (seed, count) => (stamp) => {
    const r = random(seed)
    for (let i = 0; i < count; i++) {
      const [x, y, a, s] = [r() * n, r() * n, (r() - 0.5) * 1.5 + (r() < 0.3 ? 1.6 : 0), 0.5 + r() * 0.9]
      const grey = `rgba(255,255,255,${(0.45 + r() * 0.55).toFixed(2)})`
      stamp(x, y, () => within(0, 0, s, s, a, () => blot('M-24 3Q-6 -7 20 -5L26 -1L8 1L22 5Q-4 7 -24 3Z', grey)))
    }
  }
  const [dark, sunny] = [layer(blades(5, 330)), layer(blades(23, 250))]
  const sweep = layer((stamp) => {
    const r = random(41)
    box(0, 0, n, n, '#808080')
    for (let i = 0; i < 260; i++) {
      const [x, y, a, tone] = [r() * n, r() * n, r() * 0.9 - 0.45, r() < 0.5 ? '#ffffff30' : '#00000026']
      const [long, w] = [30 + r() * 70, 5 + r() * 16]
      stamp(x, y, () => within(0, 0, 1, 1, a, () => rod(`M${-long} 0Q0 ${(-w * 0.8).toFixed(1)} ${long.toFixed(1)} 3`, w, tone)))
    }
  })
  const scratch = layer((stamp) => {
    const r = random(67)
    for (let i = 0; i < 34; i++) { const [x, y, a] = [r() * n, r() * n, r() * 6]; stamp(x, y, () => within(0, 0, 1, 1, a, () => line('M-14 0Q0 -4 16 1M8 5L17 6', 2.2, '#fff'))) }
  })
  const data = new Uint8Array(n * n * 4)
  for (let i = 0; i < data.length; i += 4) { data[i] = dark[i]; data[i + 1] = sunny[i]; data[i + 2] = sweep[i]; data[i + 3] = scratch[i] }
  const map = new DataTexture(data, n, n)
  map.wrapS = map.wrapT = RepeatWrapping
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 8
  map.needsUpdate = true
  return map
}

const [x0, z0] = toWorld(MIN)
const [x1, z1] = toWorld(MAX)
const heights = new Float32Array((GRID + 1) ** 2)
for (let i = 0; i < heights.length; i++) {
  const x = x0 + ((i % (GRID + 1)) / GRID) * (x1 - x0)
  const z = z0 + (Math.floor(i / (GRID + 1)) / GRID) * (z1 - z0)
  const edge = x < x0 + 1 || x > x1 - 1 || z < z0 + 1 || z > z1 - 1
  // Sunk under the skate slab, round the bowl, and at the rim, where it meets the plain.
  heights[i] = edge ? -9.6 : bowl(x, z) > -1 ? -2.8 : relief(x, z) - 0.03 * (1 - smooth(1.5, 3.5, distanceTo(x, z)))
}
/** Height of the ground as it is actually meshed, so that what lies on it neither floats nor sinks. */
export function surface(x, z) {
  const [u, v] = [((x - x0) / (x1 - x0)) * GRID, ((z - z0) / (z1 - z0)) * GRID]
  const [i, j] = [u, v].map((n) => Math.min(GRID - 1, Math.max(0, Math.floor(n))))
  const [f, g] = [u - i, v - j]
  const h = (a, b) => heights[(j + b) * (GRID + 1) + i + a]
  return f + g < 1 ? h(0, 0) + (h(1, 0) - h(0, 0)) * f + (h(0, 1) - h(0, 0)) * g : h(1, 1) + (h(0, 1) - h(1, 1)) * (1 - f) + (h(1, 0) - h(1, 1)) * (1 - g)
}

export function ground() {
  const geometry = new PlaneGeometry(x1 - x0, z1 - z0, GRID, GRID).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2)
  const position = geometry.getAttribute('position')
  for (let i = 0; i < position.count; i++) position.setY(i, heights[i])
  geometry.computeVertexNormals()
  const mesh = new Mesh(geometry, earth(drawn(picture), strokes()))
  mesh.receiveShadow = true
  mesh.add(kerbs())
  return mesh
}

/** A cream kerb, inked on both sides, wherever one kind of ground meets another. */
function kerbs() {
  const c = canvas(1024, 64)
  on(c.getContext('2d'), () => {
    const r = random(19)
    box(0, 13, 1024, 38, '#ffe9bd')
    for (let i = 0; i < 26; i++) rod(`M${r() * 1024} ${20 + r() * 26}l${20 + r() * 60} ${r() * 4 - 2}`, 3 + r() * 5, r() < 0.5 ? '#e9b98a' : '#fff6d9')
    box(0, 40, 1024, 9, '#c98a78')
    for (const y of [12, 51]) line(`M0 ${y}Q120 ${y - 4} 256 ${y}T512 ${y}T768 ${y}T1024 ${y}`, y > 30 ? 7 : 4.6)
    for (let i = 0; i < 6; i++) rod(`M${60 + i * 168 + r() * 40} 14l${r() * 6 - 3} 34`, 3, C.ink)
  })
  const map = drawn(c, { repeat: true })
  const position = []
  const uv = []
  const index = []
  const trace = (points, closed, lift = 0, onLawn = false) => {
    const path = points.map(toWorld)
    if (closed) path.push(path[0])
    let run = 0
    let strip = []
    // A stretch of a few strides is a corner of the map, not a kerb.
    const lay = () => {
      if (strip.length > 9) strip.forEach(([x, z, nx, nz, at], i) => {
        const o = position.length / 3
        for (const side of [-1, 1]) { const [u, v] = [x + nx * side * 0.17, z + nz * side * 0.17]; position.push(u, surface(u, v) + 0.012 + lift, v); uv.push(at / 5, side * 0.5 + 0.5) }
        if (i) index.push(o - 2, o, o - 1, o - 1, o, o + 1)
      })
      strip = []
    }
    for (let i = 0; i + 1 < path.length; i++) {
      const [[ax, az], [bx, bz]] = [path[i], path[i + 1]]
      const long = Math.hypot(bx - ax, bz - az)
      const n = Math.max(1, Math.round(long / 0.6))
      const [nx, nz] = [-(bz - az) / long, (bx - ax) / long]
      for (let k = i && strip.length ? 1 : 0; k <= n; k++) {
        const [x, z] = [ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]
        const [p, q] = [colourAt(x + nx * 0.55, z + nz * 0.55), colourAt(x - nx * 0.55, z - nz * 0.55)]
        if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) > 60 && distanceTo(x, z) > WIDTH / 2 + 0.5 && built(x, z) === null && (!onLawn || lawn(x + nx * 0.7, z + nz * 0.7) || lawn(x - nx * 0.7, z - nz * 0.7))) strip.push([x, z, nx, nz, run])
        else lay()
        run += long / n
      }
    }
    lay()
  }
  const circle = ([x, z], r) => Array.from({ length: 40 }, (_, i) => [x + Math.cos((i / 40) * Math.PI * 2) * r, z + Math.sin((i / 40) * Math.PI * 2) * r])
  for (const polygon of [HALL_LAWN, TERRACE, COURT_CORNER, COURT_WALK, OPEN_PLAZA, PLAYGROUND, ...COURTS, ...PETECA_COURTS]) trace(polygon, true)
  trace(SKATE_AREA, true, 0.05)
  for (const path of LOWER_PATHS) for (const side of [-18, 18]) trace(shifted(path, side), false, 0, true)
  for (const inside of [-22, 22]) trace(offset(PARK, inside), true)
  PLAY_CIRCLES.forEach(({ at: spot, radius }) => trace(circle(spot, radius), true))
  trace(circle(ROUND_PLAZA.center, ROUND_PLAZA.radius + 62), true)
  trace(circle(BANDSTAND.at, BANDSTAND.yard), true)
  ROADS.forEach(({ points, width }) => { for (const side of [-1, 1]) trace(shifted(points, (side * width) / 2 / metres(1)), false) })
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  const mesh = new Mesh(g, sheet(map, { shaded: true, bias: 2 }))
  mesh.receiveShadow = true
  return mesh
}
/** The same line, `d` map pixels to one side. */
const shifted = (points, d) => points.map(([x, z], i) => {
  const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]]
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [x - ((b[1] - a[1]) / long) * d, z + ((b[0] - a[0]) / long) * d]
})
const offset = (points, d) => shifted([points.at(-1), ...points, points[0]], d).slice(1, -1)

/** Terracotta pavers with the yellow tactile strip down the middle, each brick cut by hand. */
function pavers() {
  const n = 1024
  const c = canvas(n, n)
  on(c.getContext('2d'), () => {
    const r = random(88)
    box(0, 0, n, n, '#7c2f43')
    const w = n / 20
    const tones = ['#dc6a50', '#cf5b49', '#e47d59', '#c4504a', '#e98f66']
    const brick = (x, y, tone) => {
      const j = () => r() * 5 - 2.5
      const [l, t, e, b] = [x + 3, y + 3, x + w - 3, y + 125]
      blot(`M${l + j()} ${t + j()}L${e + j()} ${t + j()}L${e + j()} ${(t + b) / 2}L${e + j()} ${b + j()}L${l + j()} ${b + j()}L${l + j()} ${(t + b) / 2}Z`, tone)
      if (r() < 0.55) rod(`M${x + 12 + r() * 8} ${y + 14 + r() * 30}q${r() * 6 - 3} 20 ${r() * 8 - 4} ${30 + r() * 40}`, 3 + r() * 7, r() < 0.5 ? '#f4a57560' : '#a62b3148')
    }
    for (let i = 0; i < 20; i++) {
      for (let j = 0; j < 8; j++) {
        const y = j * 128 + (i % 2) * 64
        const tone = tones[(i * 7 + j * 3 + 21) % 5]
        brick(i * w, y, tone)
        // the brick that crosses the seam is the same one above and below
        if (y + 128 > n) { box(i * w, 0, w, 64, '#7c2f43'); blot(`M${i * w + 3} -4L${(i + 1) * w - 3} -4L${(i + 1) * w - 4} 61L${i * w + 4} 60Z`, tone); blot(`M${i * w + 3} ${y + 3}L${(i + 1) * w - 3} ${y + 4}L${(i + 1) * w - 3} ${n + 4}L${i * w + 3} ${n + 4}Z`, tone) }
      }
    }
    // the tactile strip
    box(456, 0, 112, n, '#d98a1f')
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const [x, y] = [468 + i * 24, j * 128 + 6]; blot(`M${x + r() * 2} ${y + r() * 3}L${x + 15 + r() * 2} ${y + r() * 3}L${x + 14 + r() * 2} ${y + 114 + r() * 3}L${x + r() * 2} ${y + 114 + r() * 3}Z`, r() < 0.3 ? '#ffe071' : '#ffcf32') }
    for (const x of [455, 569]) rod(`M${x} 0C${x + 3} 170 ${x - 3} 340 ${x} 512S${x + 3} 850 ${x} ${n}`, 5, C.ink)
    // cream borders, inked on both sides
    for (const [x, inner] of [[0, 25], [n - 25, n - 25]]) {
      box(x, 0, 25, n, '#ffeabf')
      for (let k = 0; k < 9; k++) rod(`M${x + 6 + r() * 14} ${r() * n}l0 ${20 + r() * 60}`, 4, '#e7b88b')
      rod(`M${inner} 0C${inner + 3} 170 ${inner - 3} 340 ${inner} 512S${inner + 3} 850 ${inner} ${n}`, 6.5, C.ink)
      rod(`M${x ? n - 2 : 2} 0V${n}`, 7, C.ink)
    }
  })
  return drawn(c, { repeat: true, anisotropy: 16 })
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
  const mesh = new Mesh(geometry, paving(pavers()))
  mesh.receiveShadow = true
  return mesh
}

