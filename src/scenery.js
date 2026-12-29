import { BufferAttribute, BufferGeometry, Group, Mesh, Path, PlaneGeometry, Shape, ShapeGeometry, SphereGeometry, Vector2 } from 'three'
import { Batch } from './batch.js'
import { Garden, plant } from './foliage.js'
import { fountain } from './fountain.js'
import { beside, BOWL, bowlAt, deckAt, flight, floorAt, heightAt } from './ground.js'
import { blot, box, C, canvas, dot, ink, letters, line, mix, on, random, rod } from './ink.js'
import { drawn, sheet } from './paint.js'
import {
  BANDSTAND, BENCHES, BLEACHERS, BOWL_FLOOR, BUST, CITY_HALL, COURTS, LAKE, LAKE_CENTER, LEDGES, LOWER_FLOOR, RAISED, RAMP, SKATE_AREA, STAIRS,
  STREET, TREES, WALLS, WATERFALL, metres, toWorld,
} from './plan.js'
import { playground } from './play.js'
import { shops } from './shops.js'
import { town } from './town.js'
import { at, distanceTo, LENGTH } from './track.js'

const STEEL = '#8fa3c0'
const WHITE = C.paper
const PAPER = '#fbeccb'
const SHADE = '#d9c3d2'
const ORANGE = '#ff6a2b'
const CONCRETE = '#f3dcb8'
const SHADED = '#c9a59a'
const COPING = '#d9b79c'
const RAIL = '#7c3f33'
const spot = (point) => {
  const [x, z] = toWorld(point)
  return [x, heightAt(x, z), z]
}

/** City hall as repainted: white, upright fins, deep porch over the wide steps. */
function cityHall(garden) {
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
  /** From the building's own axes to the square's. */
  const yard = (x, y, z) => [ex + x * Math.cos(turn) + z * Math.sin(turn), y, ez - x * Math.sin(turn) + z * Math.cos(turn)]
  const s = new Batch()
  const panes = new Batch()
  panes.lit = 0.9
  s.box(length, 8.2, depth, PAPER, [middle, floor + 4.1, -depth / 2 - 0.35])
  s.box(length, 3, depth, SHADE, [middle, floor - 1.5, -depth / 2 - 0.35])
  s.box(length + 0.6, 0.5, depth + 1.4, WHITE, [middle, top, -depth / 2 + 0.1])
  s.box(length, 0.7, 0.9, WHITE, [middle, floor + 4.05, 0])
  s.box(length, 0.7, 0.9, WHITE, [middle, floor + 0.35, 0])
  const core = [-7.2, 7.2]
  for (const [from, to] of [[left, core[0]], [core[1], right]]) {
    for (const y of [floor + 0.75, floor + 4.45]) {
      panes.box(to - from, 2.9, 0.1, '#6ec5bb', [(from + to) / 2, y + 1.45, -0.3])
      for (let x = from + 0.3; x < to; x += 0.92) s.box(0.17, 3.2, 0.75, x % 2 > 1 ? '#fffdf0' : WHITE, [x, y + 1.5, 0.05], [0, 0.18, 0])
    }
  }
  for (const x of [-4.8, 0, 4.8]) {
    s.box(4.1, 3.1, 0.12, C.deep, [x, floor + 6.1, 0.02])
    for (const o of [-1, 0, 1]) s.box(0.09, 3.1, 0.18, WHITE, [x + o * 1.02, floor + 6.1, 0.05])
    s.box(4.1, 0.09, 0.18, WHITE, [x, floor + 5.6, 0.05])
  }
  s.box(14.4, 3.2, 0.1, C.deep, [0, floor + 2.3, -0.2])
  for (let x = -6.4; x <= 6.4; x += 1.6) s.box(0.12, 3.2, 0.2, WHITE, [x, floor + 2.3, -0.1])

  const porch = { w: 13, d: 16, y: floor + 3.9 }
  s.box(porch.w, 1.25, porch.d, WHITE, [0, porch.y + 0.6, porch.d / 2])
  s.box(porch.w - 1, 0.06, porch.d - 1, '#e9c9a4', [0, porch.y - 0.04, porch.d / 2])
  for (const side of [-1, 1]) for (const z of [4.2, 9.7, 15.4]) s.box(0.75, porch.y - 0.6, 0.75, WHITE, [side * (porch.w / 2 - 0.1), porch.y / 2 + 0.6, z])
  const steps = 14
  for (let i = 0; i < steps; i++) {
    const y = floor - (i * (floor - 2.25)) / steps
    s.box(10.4, 0.5, 1, i % 2 ? '#c9b3c4' : '#e3cfcf', [0, y - 0.25, 4 + i * 0.82])
  }
  s.box(10.4, 0.6, 4.6, '#e3cfcf', [0, floor - 0.3, 1.9])
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      s.box(2.2, 1.5, 3.6, WHITE, [side * 7.1, floor - 0.9 - i * 0.75, 5.6 + i * 3.7])
      for (let j = 0; j < 4; j++) garden.put(j % 3 ? `bush${(i + j) % 3}` : 'flower0', yard(side * (6.6 + (j % 2)), floor - i * 0.75, 4.4 + i * 3.7 + j * 0.75), 0.72, 0.5, { flip: j % 2 })
      for (let j = 0; j < 5; j++) s.ring(0.38, 0.035, WHITE, [side * 6.05, floor - 0.15 - i * 0.75, 4.2 + i * 3.7 + j * 0.72], [0, Math.PI / 2, 0], Math.PI)
    }
  }
  for (let x = left + 2; x < right - 2; x += 1.05) if (Math.abs(x) > 9.5) s.ring(0.5, 0.04, WHITE, [x, floor - 0.9, 4], undefined, Math.PI)
  for (const [i, flag] of ['#1f9a55', C.paper, C.teal].entries()) {
    const x = -11 - i * 1.5
    s.tube(0.05, 0.07, 9, STEEL, [x, 2.4 + 4.5, 12.5])
    s.box(1.25, 0.8, 0.04, flag, [x + 0.65, 10.8 - (i === 0 ? 0 : 0.5), 12.5], [0, 0.35, 0.06])
    if (i === 0) s.box(0.62, 0.42, 0.05, C.yellow, [x + 0.65, 10.8, 12.51], [0, 0.35, 0.72]).ball(0.17, C.jeans, [x + 0.66, 10.8, 12.52], [1, 1, 0.25], 10)
  }
  // back wing and link
  s.box(length, 7.4, depth, SHADE, [middle, floor + 3.7, -34])
  s.box(length + 0.6, 0.4, depth + 1, WHITE, [middle, floor + 7.5, -34])
  s.box(11, 6.6, 18, PAPER, [0, floor + 3.3, -20])
  // Shade under the porch roof and behind the fins, laid with one pass of violet.
  s.box(13.6, 0.5, 0.3, SHADE, [0, floor + 3.75, 0.1])
  group.add(s.mesh(), panes.mesh({ cast: false }))

  const c = canvas(1664, 176)
  on(c.getContext('2d'), (p) => {
    p.translate(832, 88); p.scale(5.5, 5.5)
    // no line around it: the slab it is painted on has its own
    blot('M-148 -12.500L148 -12.500L148 12.500L-148 12.500Z', WHITE)
    blot('M-147 10L6 9L-57 11L145 8L147 12L15 12.500L-147 12.500Z', '#cdb9d8')
    // a plain blue shield: the real coat of arms is left out
    ink('M-143 -10Q-133 -8 -122 -11Q-121 5 -132 11Q-144 4 -143 -10Z', C.teal, 2.2); blot('M-132 -8L-124 -9Q-124 3 -132 8Z', C.deep)
    letters('PREFEITURA DE CONTAGEM', 14, 0, 254, 14.5, C.ink, 2.5)
  })
  const lettering = new Mesh(new PlaneGeometry(porch.w + 0.1, 1.38), sheet(drawn(c), { lit: 0.35 }))
  lettering.position.set(0, porch.y + 0.6, porch.d + 0.06)
  group.add(lettering)
  return group
}

function bandstand(b) {
  const [x, y, z] = spot(BANDSTAND.at)
  b.from(x, y, z, 0.35)
  const dark = '#b8323c'
  const r = 4.1
  // yellow stone, laid in rows with the mortar showing
  b.tube(3.4, 4, 2, '#a8693f', [0, 1, 0], undefined, 6)
  const stones = ['#f3c46c', '#e6a951', '#fad78f', '#d8964a', '#efb85f']
  for (let side = 0; side < 6; side++) for (let row = 0; row < 5; row++) {
    const y = 0.2 + row * 0.39
    const wide = 4 - y * 0.3
    const turn = ((side + 0.5) / 6) * Math.PI * 2
    const cuts = row % 2 ? [0, 0.17, 0.4, 0.62, 0.86, 1] : [0, 0.24, 0.5, 0.74, 1]
    cuts.slice(1).forEach((to, i) => {
      const [from, k] = [cuts[i], side * 7 + row * 3 + i * 2]
      const [u, d] = [((from + to) / 2 - 0.5) * wide, wide * Math.cos(Math.PI / 6) - 0.02]
      b.box((to - from) * wide - 0.07, 0.33, 0.2, stones[k % 5], [Math.sin(turn) * d + Math.cos(turn) * u, y, Math.cos(turn) * d - Math.sin(turn) * u], [0, turn, 0], 0.07)
    })
  }
  b.tube(r, r, 0.28, WHITE, [0, 2.1, 0], undefined, 6)
  b.cone(5.7, 1.9, '#8fc7bd', [0, 6.05, 0], undefined, 6)
  b.tube(5.75, 5.75, 0.18, dark, [0, 5.1, 0], undefined, 6)
  b.tube(0.55, 0.6, 0.5, dark, [0, 7.1, 0], undefined, 6).cone(0.85, 0.5, '#8fc7bd', [0, 7.55, 0], undefined, 6)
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
  for (let i = 0; i < 8; i++) b.box(1.7, 0.27, 0.36, '#ffe9bd', [Math.sin(a) * (3.6 + i * 0.34), 2.1 - i * 0.27, Math.cos(a) * (3.6 + i * 0.34)], [0, a, 0])
}

// ---- the two floors: concrete, stairs, walls and railings

/** Concrete that follows the track, `inner` to `outer` metres to its right; `top` is a height, or one for each metre along it. */
function strip(b, { from, to, inner, outer }, top, bottom, light = CONCRETE, dark = SHADED) {
  const [start, end] = [Math.min(from, to), Math.max(from, to)]
  const steps = Math.ceil((end - start) / 1.5)
  b.from().course(Array.from({ length: steps + 1 }, (_, i) => {
    const s = start + ((end - start) * i) / steps
    const y = typeof top === 'number' ? top : top(s)
    const [[ax, az], [bx, bz]] = [beside(s, inner), beside(s, outer)]
    return [[ax, y, az], [bx, y, bz], [bx, bottom, bz], [ax, bottom, az]]
  }), light, dark)
}

/** Railing over points on the ground: posts, a hand rail and a lower bar, open enough to see the drop behind it. A
 *  `slim` one, where there are steps to be seen through it, has fewer posts and no lower bar. */
function railing(b, points, { hex = RAIL, height = 1, slim = false, gap = slim ? 2.6 : 1.8 } = {}) {
  b.from()
  points.slice(1).forEach((q, i) => {
    const p = points[i]
    const up = ([x, y, z], h) => [x, y + h, z]
    const between = (f) => p.map((v, k) => v + (q[k] - v) * f)
    const long = Math.hypot(q[0] - p[0], q[2] - p[2])
    b.bar(up(p, height), up(q, height), slim ? 0.034 : 0.042, hex)
    if (!slim) b.bar(up(p, height / 2), up(q, height / 2), 0.026, hex)
    const posts = Math.max(1, Math.round(long / gap))
    for (let j = i ? 1 : 0; j <= posts; j++) b.bar(up(between(j / posts), -0.1), up(between(j / posts), height), slim ? 0.026 : 0.036, hex)
  })
}

/** Points for a railing beside the track; `height` is a number, or one for each metre along it. */
function follow(from, to, lateral, height) {
  const steps = Math.ceil(Math.abs(to - from) / 2)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const s = from + ((to - from) * i) / steps
    const [x, z] = beside(s, lateral)
    return [x, typeof height === 'number' ? height : height(s), z]
  })
}

function wall(b, [x0, z0], [x1, z1], top, bottom, { thick = 0.24, hex = CONCRETE } = {}) {
  const long = Math.hypot(x1 - x0, z1 - z0)
  b.from((x0 + x1) / 2, 0, (z0 + z1) / 2, Math.atan2(x1 - x0, z1 - z0)).box(thick, top - bottom, long, hex, [0, (top + bottom) / 2, 0]).box(thick + 0.12, 0.12, long + 0.06, COPING, [0, top + 0.04, 0])
}

/** Solid staircase; `rails` are the sides that get a kerb and a hand rail, 1 left and -1 right going down. The one next to
 *  the track goes without, or it would hide the steps. */
function staircase(b, plan, rails = [-1, 1], slim = false) {
  const { a, long, ux, uz, width, from, to, count, tread, rise } = flight(plan)
  b.from(a[0], 0, a[1], Math.atan2(ux, uz))
  const bright = plan === STAIRS.east || plan === STAIRS.plaza || plan === STAIRS.street
  for (let i = 1; i < count; i++) {
    const y = from - rise * i
    if (bright) {
      b.box(width, y - to + 0.6, tread, '#764356', [0, (y + to - 0.6) / 2, tread * (i - 0.5)], undefined, 0)
      if (plan === STAIRS.east) b.box(width + 0.08, 0.105, tread, '#fff1c7', [0, y - 0.03, tread * (i - 0.5)], undefined, 0)
      else b.box(width, 0.04, tread, '#dba987', [0, y, tread * (i - 0.5)], undefined, 0)
      b.box(width + 0.03, 0.073, 0.12, '#fffbe0', [0, y + 0.016, tread * i - 0.03], undefined, 0.006)
      continue
    }
    b.box(width, y - to + 0.6, tread, '#96647c', [0, (y + to - 0.6) / 2, tread * (i - 0.5)], undefined, 0.012)
    b.box(width - 0.02, 0.07, tread + 0.04, i % 2 ? '#fff3d6' : '#fbe3bb', [0, y + 0.005, tread * (i - 0.5) + 0.02], undefined, 0.012)
  }
  const slope = Math.atan2(from - to, long)
  for (const side of rails) {
    b.from(a[0], 0, a[1], Math.atan2(ux, uz)).box(0.2, 1.5, Math.hypot(long, from - to) + 0.2, SHADED, [side * (width / 2 + 0.09), (from + to) / 2 - 0.53, long / 2], [slope, 0, 0])
    const at = (out, y) => [a[0] + ux * out - uz * side * -(width / 2 + 0.1), y, a[1] + uz * out + ux * side * -(width / 2 + 0.1)]
    if (plan === STAIRS.bandstand) railing(b, [at(0, from), at(long, to + 0.1)], { slim: true, gap: 4 })
    else railing(b, [at(-0.5, from), at(0, from), at(long, to + 0.1), at(long + 0.5, to)], { slim })
  }
}

/** Seats between the track and the courts, a landing and stairs down along the drop. */
function bleachers(b) {
  const { stretches, inner, tread, rise, tiers } = BLEACHERS
  const base = LOWER_FLOOR.south - 0.6
  LEDGES.forEach((ledge) => strip(b, ledge, 0.02, base))
  const landing = LEDGES[1]
  for (let i = 0; i < 8; i++) strip(b, { ...landing, from: landing.from - 0.03, to: landing.to + 0.03, outer: landing.outer + 0.03 }, i ? -0.52 * i : 0.05, i ? -0.52 * i - 0.05 : -0.08, i ? SHADED : WHITE, i ? '#7d5670' : WHITE)
  for (const [from, to] of stretches) {
    strip(b, { from, to, inner: inner - 0.14, outer: inner + 0.03 }, 0.045, -0.12, WHITE, WHITE)
    for (let i = 0; i < tiers; i++) {
      const [near, y] = [inner + tread * i, -rise * (i + 1)]
      // darker towards the bottom, or the drop would not read from the track
      strip(b, { from, to, inner: near, outer: near + tread }, y, base, mix('#efd0a8', '#a97f86', i / (tiers - 1)), mix('#c59d8e', '#80566e', i / (tiers - 1)))
      strip(b, { from, to, inner: near + tread - 0.1, outer: near + tread + 0.012 }, y + 0.012, y - 0.06, WHITE, WHITE)
    }
  }
}

function stairs(b) {
  staircase(b, STAIRS.east, [1], true)
  staircase(b, STAIRS.courts, [1], true)
  staircase(b, STAIRS.bandstand, [1], true)
  staircase(b, STAIRS.plaza, [-1], true)
  staircase(b, STAIRS.street)
  staircase(b, STAIRS.skate)
  // where the ledge has no seats under it, only the drop
  railing(b, follow(214.7, 227, 2.8, 0.03), { slim: true })
}

/** The wall that holds up the round plaza, and the ramp that comes down along it. */
function rampAndWall(b, garden) {
  strip(b, { from: 332, to: 350.6, inner: 4.5, outer: 4.76 }, 0.24, LOWER_FLOOR.north - 0.5, COPING)
  railing(b, follow(332.2, 350.4, 4.63, 0.24), { height: 0.85, slim: true })
  // the bed along its foot, over the ragged line where the lawn meets it
  const bed = (inner, outer, up, hex) => b.course(Array.from({ length: 19 }, (_, i) => {
    const s = 332.6 + (17.6 * i) / 18
    const [near, far] = [beside(s, inner), beside(s, outer)]
    const top = LOWER_FLOOR.north + up
    return [[near[0], top, near[1]], [far[0], top, far[1]], [far[0], top - 1.4, far[1]], [near[0], top - 1.4, near[1]]]
  }), hex, hex)
  bed(4.7, 6.1, 0.46, '#8a5a3c')
  bed(5.96, 6.16, 0.54, COPING)
  for (let i = 0; i < 22; i++) {
    const [x, z] = beside(333.2 + i * 0.77, 5.3 + (i % 3) * 0.13)
    garden.put(i % 4 === 2 ? 'flower1' : `bush${i % 5 === 4 ? 2 : i % 2}`, [x, LOWER_FLOOR.north + 0.78 + (i % 3) * 0.05, z], 0.62, 0.42, { flip: i % 3 === 0 })
  }

  const { top, foot, width, from, to } = RAMP
  const [a, z] = [toWorld(top), toWorld(foot)]
  const long = Math.hypot(z[0] - a[0], z[1] - a[1])
  const [ux, uz] = [(z[0] - a[0]) / long, (z[1] - a[1]) / long]
  const point = (out, side, lift = 0) => [a[0] + ux * out - uz * side, from + ((to - from) * out) / long + lift, a[1] + uz * out + ux * side]
  const low = ([x, , y]) => [x, to - 0.5, y]
  const slab = (start, end, left, right, lift, light, dark) => b.from().course([start, end].map((d) => {
    const [p, q] = [point(d, left, lift), point(d, right, lift)]
    return [p, q, low(q), low(p)]
  }), light, dark)
  const half = width / 2
  slab(0, long, -half, half, 0.02, '#fffcdc', '#ad7b73')
  for (const side of [-1, 1]) {
    const edge = side * (half + 0.1)
    slab(0, long, edge - 0.1, edge + 0.1, 0.16, COPING, COPING)
    if (side < 0) railing(b, [point(0, edge, 0.16), point(long, edge, 0.16)], { height: 0.85, slim: true, gap: 4.5 })
  }
}

function edges(b) {
  for (const { from, to, height, railing: iron } of WALLS) {
    const [p, q] = [toWorld(from), toWorld(to)]
    const top = floorAt((p[1] + q[1]) / 2) + height
    wall(b, p, q, top, -8.2, { thick: 0.3, hex: '#f0cfa0' })
    if (iron) railing(b, [[p[0], top, p[1]], [q[0], top, q[1]]], { hex: C.ink, height: 0.9 })
    // buttresses, as in the long wall behind the bandstand
    const long = Math.hypot(q[0] - p[0], q[1] - p[1])
    b.from(p[0], 0, p[1], Math.atan2(q[0] - p[0], q[1] - p[1]))
    for (let d = 0; d <= long; d += 5) b.box(0.42, top + 8.3, 0.4, COPING, [0, (top - 8.1) / 2, d])
  }
  // Coping on the drop to the lower walk, broken at the stairs.
  const brink = [[2182, 1568], [2240, 1608], [2287, 1641], [2374, 1746]].map(toWorld)
  for (let i = 1; i < brink.length; i++) wall(b, brink[i - 1], brink[i], 0.2, -3.7, { thick: 0.48, hex: '#885367' })
  railing(b, [[2300, 1657], [2332, 1695], [2374, 1746]].map((p) => {
    const [x, z] = toWorld(p)
    return [x, 0.29, z]
  }), { slim: true, height: 0.7 })
  // low wall of the raised half of the open plaza, open where the stairs are
  const [p, q, gap] = [toWorld(RAISED.from), toWorld(RAISED.to), toWorld(STAIRS.plaza.top)]
  const long = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [ux, uz] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const middle = (gap[0] - p[0]) * ux + (gap[1] - p[1]) * uz
  const half = STAIRS.plaza.width / 2 + 0.2
  const point = (d) => [p[0] + ux * d, p[1] + uz * d]
  wall(b, q, toWorld([2158, 2262]), RAISED.height + 0.05, -0.4)
  wall(b, point(-0.6), point(middle - half), RAISED.height + 0.05, -0.4)
  wall(b, point(middle + half), point(long + 0.4), RAISED.height + 0.05, -0.4)
  b.from((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(ux, uz)).box(2.3, 0.5, long + 0.8, '#e09468', [-1.15, RAISED.height - 0.23, 0])
}

// ---- waterfall and pool

const POOL = -3.12

/** Where the water springs and the turn that makes z point the way it runs: back along the bank, so it faces whoever comes. */
const [springX, springZ] = toWorld(WATERFALL.top)
const spring = (() => { const [x, z] = toWorld(WATERFALL.towards); return [springX, 0, springZ, Math.atan2(x - springX, z - springZ)] })()
/** The stream from the spring to the pool: [metres out, height, half width]. */
const STREAM = [
  [-0.7, 0.2, 0.75], [0.1, 0.2, 1], [0.55, 0.15, 1.25], [0.76, -0.05, 1.32], [0.86, -0.5, 1.4], [0.92, -0.92, 1.46], [1.3, -0.95, 1.7], [1.85, -0.98, 1.85], [2.06, -1.15, 1.92],
  [2.17, -1.6, 2], [2.23, -2.02, 2.06], [2.6, -2.05, 2.3], [3.15, -2.08, 2.45], [3.36, -2.25, 2.5], [3.46, -2.7, 2.58], [3.5, POOL + 0.03, 2.62], [3.9, POOL + 0.03, 2.9],
]

function lake(b, garden) {
  const tones = ['#b0704f', '#c98a5e', '#96605c']
  const [cx, , cz] = spot(LAKE_CENTER)
  const foot = [springX + Math.sin(spring[3]) * 4.4, springZ + Math.cos(spring[3]) * 4.4]
  LAKE.forEach((point, i) => {
    const [x, z] = toWorld(point)
    const [rx, rz] = [cx + (x - cx) * 1.1, cz + (z - cz) * 1.1]
    if (distanceTo(rx, rz) < 6 || Math.hypot(rx - foot[0], rz - foot[1]) < 3.6) return
    const size = 0.8 + ((i * 17) % 5) * 0.12
    garden.put(`stone${i % 3}`, [rx, floorAt(rz) + 0.15, rz], size * 1.2, size * 0.78, { flip: i % 2, swell: 0.7 })
  })
  b.from(...spring)
  // three ledges of cut rock under the water
  for (const [out, top, wide] of [[-0.2, 0.12, 3], [1.1, -1.03, 4.1], [2.4, -2.13, 5.3]]) b.box(wide, 3.4 + top, 1.85, tones[0], [0, (top - 3.4) / 2, out], undefined, 0.16)
  // Shoulders: boulders that go down with it. The side of the track (x > 0 is away from it) stays lower than the water.
  const pile = [
    // behind the spring
    [-0.9, 0.18, -1.15, 0.62], [0.15, 0.32, -1.4, 0.72], [1.15, 0.36, -1.1, 0.78], [2, 0.1, -0.5, 0.75],
    // the far side, a wall for the water to shine against
    [1.75, 0.02, 0.35, 0.72], [2.35, -0.5, 1.1, 0.85], [2.5, -0.9, 1.9, 0.8], [3, -1.5, 2.6, 0.9], [3.2, -2.3, 3.4, 0.85], [3.5, -2.9, 4.3, 0.7],
    // the near side
    [-1.65, -0.15, 0.1, 0.5], [-1.9, -0.75, 0.9, 0.55], [-2.2, -1.4, 1.6, 0.6], [-2.5, -1.95, 2.3, 0.6], [-2.9, -2.5, 3.1, 0.62], [-3.2, -3, 4, 0.55],
    // under all of it
    [-2, -2.3, 0.2, 1], [2.2, -2.2, 0.4, 1.1], [-1.4, -2.4, -1, 1], [1.2, -2.2, -1.3, 1.1],
  ]
  pile.forEach(([x, y, z, r], i) => b.rock(r, tones[i % 3], [x, y, z], [1.15, 0.82, 1], [0, i, 0]))
  // stones the water parts around
  for (const [x, y, z, r] of [[-0.55, -0.98, 1.6, 0.26], [0.95, -2.06, 2.9, 0.3], [-1.3, -2.08, 3, 0.24]]) b.rock(r, tones[1], [x, y, z], [1.2, 0.8, 1])
}

/** Water in a hurry: thick white strokes that all go the same way, over two blues. */
function rush() {
  const c = canvas(512, 512)
  on(c.getContext('2d'), () => {
    const r = random(6)
    box(0, 0, 512, 512, '#57cfd6')
    const fall = (x, h, w, tone) => { const y = r() * 512; const bend = r() * 10 - 5; for (const o of [0, -512]) rod(`M${x} ${y + o}q${bend} ${h / 2} 0 ${h}`, w, tone) }
    for (let i = 0; i < 16; i++) fall(20 + r() * 472, 60 + r() * 120, 10 + r() * 14, '#239db0')
    for (let i = 0; i < 46; i++) fall(26 + r() * 460, 50 + r() * 150, 8 + r() * 15, i % 5 ? C.paper : '#c9f6ee')
    for (const x of [14, 498]) { rod(`M${x} -20V540`, 26, C.paper); for (let k = 0; k < 8; k++) dot(x + (x < 99 ? 13 : -13), k * 64 + 20, 15, 22, C.paper) }
    for (const x of [3, 509]) rod(`M${x} -20V540`, 7, C.ink)
  })
  return drawn(c, { repeat: true })
}

/** Foam on the pool where the water lands: heaps close in, broken rings further out. */
function froth() {
  const c = canvas(512, 384)
  on(c.getContext('2d'), () => {
    const r = random(12)
    for (const [reach, n, size] of [[330, 15, 30], [235, 14, 34]]) for (let i = 0; i < n; i++) {
      const a = 0.12 + (i / (n - 1)) * 2.9
      if (reach > 300 && i % 3 === 1) continue
      const [x, y, s] = [256 + Math.cos(a) * reach * 0.7, 26 + Math.sin(a) * reach * 0.95, size * (0.7 + r() * 0.6)]
      dot(x, y, s * 1.25, s * 0.62, C.paper, 0, r() - 0.5)
      dot(x + 3, y + s * 0.22, s * 0.7, s * 0.2, '#a5ebe2', 0, r() - 0.5)
    }
    ink('M40 6Q24 60 66 74Q70 118 118 108Q140 156 190 134Q222 176 266 142Q312 172 340 130Q392 146 402 98Q452 92 448 54Q486 34 470 6Z', C.paper, 5, '#2d8f9f')
    for (let i = 0; i < 9; i++) { const x = 80 + i * 44; line(`M${x} ${40 + (i % 3) * 18}q10 -16 24 0`, 5, '#8fe0dc') }
  })
  return drawn(c)
}

function water() {
  const shape = new Shape(LAKE.map((p) => new Vector2(toWorld(p)[0], -toWorld(p)[1])))
  const surface = new ShapeGeometry(shape).rotateX(-Math.PI / 2)
  const uv = surface.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 5, uv.getY(i) / 5)
  const c = canvas(512, 512)
  on(c.getContext('2d'), () => {
    const r = random(3)
    box(0, 0, 512, 512, '#35bdb7')
    for (let i = 0; i < 26; i++) { const [x, y, w] = [r() * 420 + 30, r() * 480 + 16, 24 + r() * 50]; line(`M${x} ${y}q${w * 0.25} -9 ${w * 0.5} 0t${w * 0.5} 0`, 5, i % 3 ? '#8fe3d6' : '#0f8a94') }
  })
  const pool = new Mesh(surface, sheet(drawn(c, { repeat: true }), { shaded: true }))
  pool.receiveShadow = true
  pool.position.y = POOL

  // one ribbon from the spring to the pool, with an eave of foam at the foot of every step
  const falling = sheet(rush(), {})
  const [position, along, index] = [[], [], []]
  let run = 0
  const ACROSS = 6
  STREAM.forEach(([out, y, half], i) => {
    if (i) run += Math.hypot(out - STREAM[i - 1][0], y - STREAM[i - 1][1])
    for (let k = 0; k <= ACROSS; k++) {
      const u = (k / ACROSS) * 2 - 1
      // each lip bows out in the middle
      position.push(u * half, y + 0.02, out + 0.34 * (1 - u * u) * Math.min(1, Math.max(0, out)))
      along.push(k / ACROSS, -run / 2.6)
      if (i && k) { const o = i * (ACROSS + 1) + k; index.push(o - ACROSS - 2, o - 1, o - ACROSS - 1, o - ACROSS - 1, o - 1, o) }
    }
  })
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(along), 2))
  g.setIndex(index)
  const foam = new Batch()
  for (const [i, big] of [[6, 0.17], [11, 0.2], [15, 0.3]]) {
    const [out, y, half] = STREAM[i]
    const n = Math.round(half * 7)
    for (let k = 0; k <= n; k++) {
      const u = (k / n) * 2 - 1
      const size = big * (0.75 + ((k * 7) % 5) * 0.12)
      // no line round each of them: together they are one heap
      foam.add(new SphereGeometry(size, 9, 7), k % 4 === 2 ? '#c4f1ea' : '#fbfff6', [u * half, y + size * 0.25, out + 0.34 * (1 - u * u) + ((k * 3) % 4) * 0.07 - 0.05], undefined, [1.35, 0.85, 1])
    }
  }
  const spread = new Mesh(new PlaneGeometry(6.4, 3.5).rotateX(-Math.PI / 2).translate(0, POOL + 0.03, 5.25), sheet(froth()))
  const fall = new Group()
  fall.position.set(...spring.slice(0, 3))
  fall.rotation.y = spring[3]
  fall.add(new Mesh(g, falling), spread, foam.mesh({ cast: false }))
  const group = new Group()
  group.add(pool, fall)
  group.userData.flow = falling.uniforms.uFlow
  return group
}

// ---- skate park

function skate(b) {
  const floor = '#f4d9b0'
  const block = '#e2b995'
  // the slab, with a hole where the bowl is
  const flat = ([x, z]) => new Vector2(x, -z)
  const outline = SKATE_AREA.map((p) => flat(toWorld(p)))
  // Split at the two changes of grade so no long triangle bridges a slope.
  const joint = flat(toWorld([1200, 1140]))
  const slab = new Shape([...outline.slice(0, 3), joint, ...outline.slice(11)])
  const apron = new Shape([...outline.slice(2, 11), joint])
  const landing = new Shape([joint, outline[10], outline[11]])
  // A flush stripe wide enough to read even on the foreshortened near side.
  const rim = BOWL.map(([x, z], i) => {
    const [[ax, az], [cx, cz]] = [BOWL.at(i - 1), BOWL[(i + 1) % BOWL.length]]
    const width = (0.245 + 0.025 * Math.sin(i * 1.7)) / Math.hypot(cx - ax, cz - az)
    return flat([x + (cz - az) * width, z - (cx - ax) * width])
  })
  const stripe = new Shape(rim)
  stripe.holes.push(new Path(BOWL.map(flat)))
  slab.holes.push(new Path(rim))
  for (const [shape, paint] of [[stripe, '#311e39'], [slab, floor], [apron, floor], [landing, floor]]) {
    const mesh = new ShapeGeometry(shape).rotateX(-Math.PI / 2)
    const p = mesh.getAttribute('position')
    for (let i = 0; i < p.count; i++) p.setY(i, deckAt(p.getX(i), p.getZ(i)))
    mesh.computeVertexNormals()
    b.from().add(mesh, paint, [0, 0.045, 0])
  }
  // Solid bank: a short flat, two triangular cheeks and a feather edge at the foot.
  const section = (z, y, w = 3.7) => [[w, y, z], [-w, y, z], [-w, -0.09, z], [w, -0.09, z]]
  b.from(...spot([1263, 1164]), 0.52)
  b.course([section(-2.3, 0.059, 3.92), section(2.23, 0.059, 3.92)], '#aa7370', '#aa7370')
  b.course([section(-2.2, 1.49), section(-1.25, 1.49), section(2.08, 0.06)], '#ffebc5', '#cc9677')
  b.from(...spot([1300, 950]), 0.4).box(5, 0.42, 0.9, block, [0, 0.23, 0]).box(5.1, 0.09, 1, C.brick, [0, 0.45, 0])
  b.from(...spot([1395, 1020]), 0.2).box(1, 0.42, 3.6, block, [0, 0.23, 0]).box(1.1, 0.09, 3.7, C.brick, [0, 0.45, 0])
  b.from(...spot([1300, 1090]), 0.4).bar([-2.6, 0.5, 0], [2.6, 0.5, 0], 0.05, C.red)
  for (const x of [-2.4, 0, 2.4]) b.bar([x, 0, 0], [x, 0.5, 0], 0.045, C.red)
}

/** All the coping is ink on the inside face. The slab itself goes right up to the cut. */
function bowlInside() {
  const [W, H] = [2048, 512]
  const c = canvas(W, H)
  on(c.getContext('2d'), () => {
    const r = random(31)
    const wavy = (y) => { let d = `M-20 ${y}`; for (let x = 0; x <= W; x += 128) d += `Q${x + 32} ${y + (x % 256 ? 15 : -15)} ${x + 128} ${y}`; return d }
    box(0, 0, W, H, '#b9715d')
    // one coat over another, from the shade of the coping out into the light
    const coats = ['#f6be85', '#ffe3a8', '#fff3cd']
    coats.forEach((tone, i) => blot(`${wavy(62 + i * 160)}V${H + 20}H-20Z`, tone))
    // trowel marks, all of them going down
    for (let i = 0; i < 110; i++) { const [x, y, h] = [r() * W, 10 + r() * 400, 30 + r() * 80]; rod(`M${x} ${y}q${r() * 16 - 8} ${h / 2} ${r() * 10 - 5} ${h}`, 4 + r() * 9, r() < 0.5 ? '#fff2cf38' : '#6b355030') }
    for (let i = 0; i < 15; i++) { const x = (i + r() * 0.7) * (W / 15); line(`M${x} 14Q${x + (i % 2 ? 14 : -14)} 230 ${x + r() * 24 - 12} ${i % 4 ? 190 + r() * 120 : 500}`, i % 4 ? 5 : 7, i % 4 ? '#7d4a5c' : '#4a2b4c') }
    // where wheels have been
    for (let i = 0; i < 12; i++) { const x = r() * W; line(`M${x} ${140 + r() * 120}q70 ${-90 - r() * 40} 160 ${10 + r() * 20}`, 4.5, '#5a3350') }
    box(0, 0, W, 39, '#40283e')
    rod(wavy(6), 5, '#a99384')
  })
  const map = drawn(c, { repeat: true })
  const n = BOWL.length
  const area = BOWL.reduce((sum, [x, z], i) => { const [u, v] = BOWL[(i + 1) % n]; return sum + x * v - u * z }, 0)
  const position = []
  const uv = []
  const index = []
  const insets = [0, 0.02, 0.09, 0.2, 0.36, 0.56, 0.78, 1].map((f) => f * BOWL_FLOOR.radius)
  const run = [0]
  for (let i = 0; i < n; i++) { const [p, q] = [BOWL[i], BOWL[(i + 1) % n]]; run.push(run[i] + Math.hypot(q[0] - p[0], q[1] - p[1])) }
  const turns = Math.round(run[n] / 14)
  for (let i = 0; i <= n; i++) {
    const [[ax, az], [cx, cz], [x, z]] = [BOWL[(i + n - 1) % n], BOWL[(i + 1) % n], BOWL[i % n]]
    const long = Math.hypot(cx - ax, cz - az) * Math.sign(area)
    insets.forEach((inside, k) => {
      const f = inside / BOWL_FLOOR.radius
      const down = Math.sqrt(1 - (1 - f) ** 2)
      const [u, v] = [x - ((cz - az) / long) * inside, z + ((cx - ax) / long) * inside]
      position.push(u, 0.045 + bowlAt(u, v, inside), v)
      uv.push((run[i] / run[n]) * turns, 0.997 - 0.974 * (down * 0.8 + f * 0.2))
      if (i < n && k + 1 < insets.length) { const o = i * insets.length + k; index.push(o, o + 1, o + insets.length, o + 1, o + insets.length + 1, o + insets.length) }
    })
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  // A crescent of shade cast by the near lip, continuous from the transition to the floor.
  const shade = `
    float reach = vWorld.x + vWorld.z * .77 + (mark.b - .5) * .14;
    float lipShade = smoothstep(-104.3, -103.8, reach + .026 * pow(abs(vWorld.z + 60.25), 2.));
    c *= mix(vec3(1.), vec3(.44, .3, .38), lipShade);`
  const wall = new Mesh(g, sheet(map, { lit: 0.23, extra: `
    vec3 face = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float turn = smoothstep(-.32, .26, -face.x + .24 * face.z + (mark.b - .5) * .22);
    c *= mix(vec3(1.), vec3(.34, .23, .35), turn);
    ${shade}` }))
  const flat = new Shape(Array.from({ length: n }, (_, i) => new Vector2(position[(i * insets.length + insets.length - 1) * 3], -position[(i * insets.length + insets.length - 1) * 3 + 2])))
  const floor = new ShapeGeometry(flat).rotateX(-Math.PI / 2)
  // each corner of it where the wall ends
  const corner = floor.getAttribute('position')
  for (let i = 0; i < corner.count; i++) corner.setY(i, position[(i * insets.length + insets.length - 1) * 3 + 1])
  const at = floor.getAttribute('uv')
  for (let i = 0; i < at.count; i++) at.setXY(i, at.getX(i) / 9, at.getY(i) / 9)
  const lit = canvas(512, 512)
  on(lit.getContext('2d'), () => {
    const r = random(8)
    box(0, 0, 512, 512, '#ffedc4')
    for (let i = 0; i < 40; i++) rod(`M${r() * 460} ${r() * 512}q${30 + r() * 40} ${r() * 20 - 10} ${60 + r() * 90} ${r() * 16 - 8}`, 6 + r() * 14, r() < 0.5 ? '#fff8e2' : '#f3d3a266')
    for (let i = 0; i < 7; i++) line(`M${r() * 300} ${40 + r() * 430}q90 ${r() * 90 - 45} 200 ${r() * 30 - 15}`, 4, '#c08d84')
    for (const v of [6, 262]) line(`M${v} 0V512M0 ${v}H512`, 4, '#b98679')
  })
  return new Group().add(wall, new Mesh(floor, sheet(drawn(lit, { repeat: true }), { lit: 0.12, extra: shade })))
}

function fencesAndCourts(b) {
  const mesh = new Group()
  // Slack wire, drawn mesh by mesh; no two diamonds agree.
  const n = 256
  const c = canvas(n, n)
  on(c.getContext('2d'), () => {
    const r = random(29)
    const knot = Array.from({ length: 25 }, () => [r() * 8 - 4, r() * 8 - 4])
    const at = (i, j) => { const [u, v] = knot[(i % 4) + (j % 4) * 5]; return `${(i * 64 + u).toFixed(1)} ${(j * 64 + v).toFixed(1)}` }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [u, v] = [r() * 6 - 3, r() * 6 - 3]; const mid = `${(i * 64 + 32 + u).toFixed(1)} ${(j * 64 + 32 + v).toFixed(1)}`; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) rod(`M${mid}L${at(i + a, j + b)}`, 5.5, '#2f6b4e') }
  })
  const map = drawn(c, { repeat: true, anisotropy: 4 })
  const wire = sheet(map, { blend: true })
  for (const court of COURTS) {
    const corners = court.map(spot)
    corners.forEach((p, i) => {
      const q = corners[(i + 1) % 4]
      const long = Math.hypot(q[0] - p[0], q[2] - p[2])
      const plane = new PlaneGeometry(long, 4)
      const uv = plane.getAttribute('uv')
      for (let k = 0; k < uv.count; k++) uv.setXY(k, (uv.getX(k) * long) / 1.3, (uv.getY(k) * 4) / 1.3)
      const panel = new Mesh(plane, wire)
      panel.position.set((p[0] + q[0]) / 2, LOWER_FLOOR.south + 2, (p[2] + q[2]) / 2)
      panel.rotation.y = -Math.atan2(q[2] - p[2], q[0] - p[0])
      mesh.add(panel)
      b.from()
      const posts = Math.round(long / 3)
      for (let j = 0; j < posts; j++) b.tube(0.05, 0.05, 4, '#2a6547', [p[0] + ((q[0] - p[0]) * j) / posts, LOWER_FLOOR.south + 2, p[2] + ((q[2] - p[2]) * j) / posts], undefined, 6)
      for (const y of [2, 4]) b.bar([p[0], LOWER_FLOOR.south + y, p[2]], [q[0], LOWER_FLOOR.south + y, q[2]], 0.04, '#2a6547')
    })
    const mid = (m, n) => [(corners[m][0] + corners[n][0]) / 2, (corners[m][2] + corners[n][2]) / 2]
    const ends = [mid(0, 3), mid(1, 2)]
    ends.forEach(([x, z], i) => {
      const [ox, oz] = ends[1 - i]
      b.from(x + (ox - x) * 0.05, LOWER_FLOOR.south, z + (oz - z) * 0.05, Math.atan2(ox - x, oz - z))
      b.bar([-1.5, 0, 0], [-1.5, 2, 0], 0.05, WHITE).bar([1.5, 0, 0], [1.5, 2, 0], 0.05, WHITE).bar([-1.5, 2, 0], [1.5, 2, 0], 0.05, WHITE)
      b.bar([0, 0, -0.6], [0, 3, -0.4], 0.07, STEEL).box(1.4, 0.95, 0.06, WHITE, [0, 3.2, -0.1]).ring(0.22, 0.025, ORANGE, [0, 2.95, 0.18], [Math.PI / 2, 0, 0])
    })
  }
  return mesh
}

/** Street lamps: the ones seen in the photos, then one every 24 m so the whole track is lit at night. */
const LAMPS = [[1420, 1180], [1727, 1100], [1602, 1693], [2000, 1560], [2300, 1910], [2300, 2200], [2246, 2450], [2410, 2250], [2470, 2430], [2560, 2600], [2440, 2050], [2380, 2950], [2100, 2100], [1950, 2350],
  // on the lower floor
  [2659, 2288], [2814, 2729], [2560, 1800], [2470, 1560], [2300, 1360], [2140, 1200], [1905, 1040], [1850, 740], [2230, 1010], [2840, 2580], [2640, 1740], [2790, 1700]]
  .filter((p) => distanceTo(...toWorld(p)) > 2.4).map((p, i) => [...spot(p), i * 0.9])
{
  const trunks = TREES.map(([, point]) => toWorld(point))
  const seats = BENCHES.map(toWorld)
  const [gym, gymEnd] = [[2250, 2340], [2330, 2660]].map(toWorld)
  for (let s = 12, side = 1; s < LENGTH - 8; s += 24, side = -side) {
    for (const lateral of [side * 2.9, side * -2.9]) {
      const p = at(s)
      const [x, z] = [p.x - p.tz * lateral, p.z + p.tx * lateral]
      const near = (list, far) => list.some(([u, v]) => Math.hypot(u - x, v - z) < far)
      if (distanceTo(x, z) < 2.7 || heightAt(x, z) < -0.05 || Math.abs(s - 297) < 5 || near(trunks, 1.5) || near(seats, 1.8)) continue
      if (x > gym[0] && x < gymEnd[0] && z > gym[1] && z < gymEnd[1]) continue
      if (!near(LAMPS.map(([u, , v]) => [u, v]), 9)) LAMPS.push([x, heightAt(x, z), z, Math.atan2(p.tx, p.tz)])
      break
    }
  }
}

function lamps(b) {
  LAMPS.forEach(([x, y, z, turn], i) => {
    b.from(x, y, z, turn).pipe([[0, 0, 0], [0.03 - (i % 3) * 0.03, 3, 0], [0, 6.3, 0]], 0.1, '#67415c', 0.06).tube(0.13, 0.17, 0.3, '#67415c', [0, 0.15, 0])
    for (const o of [-1, 1]) b.pipe([[0, 6.15, 0], [o * 0.5, 6.42, 0], [o, 6.4, 0]], 0.045, '#67415c')
    b.lit = 1
    for (const o of [-1, 1]) b.box(0.55, 0.13, 0.26, '#fff0b8', [o, 6.3, 0])
    b.lit = 0
  })
}

function furniture(b, garden) {
  // benches, stone tables
  BENCHES.forEach(([x, z, turn]) => {
    b.from(...spot([x, z]), turn)
    b.box(0.35, 0.4, 0.5, '#f0c9a0', [-0.7, 0.2, 0]).box(0.35, 0.4, 0.5, '#f0c9a0', [0.7, 0.2, 0])
    for (const z of [-0.16, 0, 0.16]) b.box(1.9, 0.06, 0.13, C.rust, [0, 0.45, z])
    b.box(1.9, 0.28, 0.06, C.rust, [0, 0.78, -0.28], [-0.15, 0, 0])
  })
  for (const p of [[2620, 1480], [2690, 1600], [2560, 1620], [2330, 1200]]) {
    b.from(...spot(p))
    b.tube(0.5, 0.5, 0.09, C.paper, [0, 0.75, 0], undefined, 14).tube(0.13, 0.2, 0.75, '#d9a98a', [0, 0.37, 0])
    for (let i = 0; i < 4; i++) b.tube(0.2, 0.16, 0.45, C.yellow, [Math.sin(i * 1.57) * 0.95, 0.22, Math.cos(i * 1.57) * 0.95])
  }
  // Tancredo Neves bust on its granite plinth
  b.from(...spot(BUST), 1.9)
  b.box(0.95, 1.7, 0.8, '#b9a2c4', [0, 0.85, 0]).box(0.6, 0.4, 0.03, C.yellow, [0, 1.1, 0.41]).box(1.8, 0.15, 1.6, '#e9c9a4', [0, 0.07, 0])
    .pill(0.27, 0.12, '#8a5a3c', [0, 1.95, 0], undefined, [1.3, 1, 0.8]).ball(0.24, '#8a5a3c', [0, 2.4, 0.02], [0.9, 1.15, 1])
  // low flower beds between the two directions of the track
  for (let i = 0; i < 26; i++) {
    const z = 1890 + i * 9
    const [x, y, w] = spot([2372 + i * 1.9, z])
    garden.put(`bush${i % 3}`, [x, y + 0.17, w], 0.42, 0.29, { flip: i % 2 })
  }
  for (let i = 0; i < 40; i++) {
    const a = i * 0.71
    b.from(...spot([LAKE_CENTER[0] + Math.sin(a) * (138 + (i % 4) * 14), LAKE_CENTER[1] + Math.cos(a) * (128 + (i % 3) * 14)]))
    const [x, y, w] = [b.base.elements[12], b.base.elements[13], b.base.elements[14]]
    // none on the side of the track, where they would hide the pool
    if (distanceTo(x, w) > 11) garden.put(`bush${i % 7 ? i % 2 : 2}`, [x, y + 0.3, w], 0.78, 0.52, { flip: i % 3 === 0 })
  }
}

function street(b) {
  const [p, q] = STREET.map(toWorld)
  const long = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [ux, uz] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const turn = Math.atan2(ux, uz)
  const cars = [C.paper, C.mint, C.plum, C.red, C.jeans, C.yellow, C.teal]
  const car = (d, off, spin, paint) => {
    const x = p[0] + ux * d + uz * off
    const z = p[1] + uz * d - ux * off
    b.from(x, 2.2, z, turn + spin)
    b.box(1.7, 0.58, 4, paint, [0, 0.66, 0], undefined, 0.12)
    // glass tapers up to the roof
    b.box(1.36, 0.54, 2.1, '#7fd0d6', [0, 1.2, -0.2], undefined, 0.16).box(1.34, 0.1, 1.8, paint, [0, 1.5, -0.2])
    for (const side of [-1, 1]) b.box(0.34, 0.13, 0.05, C.yellow, [side * 0.55, 0.74, 1.99]).box(0.34, 0.13, 0.05, C.red, [side * 0.55, 0.76, -1.99]).bar([side * 0.62, 0.95, 0.62], [side * 0.6, 1.46, 0.5], 0.035, paint, 5).bar([side * 0.66, 0.95, -0.2], [side * 0.61, 1.46, -0.2], 0.04, paint, 5)
    b.box(1.5, 0.12, 0.06, C.ink, [0, 0.45, 2]).box(1.5, 0.12, 0.06, C.ink, [0, 0.45, -2])
    for (const [wx, wz] of [[-0.76, 1.22], [0.76, 1.22], [-0.76, -1.22], [0.76, -1.22]]) b.tube(0.33, 0.33, 0.22, C.ink, [wx, 0.36, wz], [0, 0, Math.PI / 2], 14).tube(0.17, 0.17, 0.24, C.paper, [wx, 0.36, wz], [0, 0, Math.PI / 2], 10)
  }
  for (let i = 0; i < 15; i++) if (Math.abs(8 + i * 7.6 - 84) > 10) car(8 + i * 7.6, -3.4, 0, cars[(i * 3) % 7])
  for (let i = 0; i < 18; i++) if (Math.abs(52 + i * 3.6 - 84) > 9) car(52 + i * 3.6, 6.2, 0.95, cars[(i * 5 + 2) % 7])
  // food stalls by the kerb
  const stalls = [[62, 9.5, C.red], [71, 9.8, C.yellow], [101, 9.8, C.teal]]
  stalls.forEach(([d, off, paint]) => {
    const x = p[0] + ux * d + uz * off
    const z = p[1] + uz * d - ux * off
    b.from(x, heightAt(x, z), z, turn + Math.PI / 2)
    b.box(3.2, 1.1, 2, WHITE, [0, 0.75, 0]).box(3.2, 1.1, 0.1, C.brick, [0, 1.8, -0.9]).box(3.5, 0.15, 2.6, paint, [0, 2.45, 0.2])
    for (const o of [-1.5, 1.5]) b.box(0.08, 1.2, 0.08, STEEL, [o, 1.85, 0.9])
  })
  // iron railing at the top of the slope
  for (let d = 12; d < 128; d += 2.2) {
    if (d > 55 && d < 92) continue
    const x = p[0] + ux * d + uz * 7.4
    const z = p[1] + uz * d - ux * 7.4
    const y = heightAt(x, z)
    b.from(x, y, z, turn)
    b.box(0.05, 0.06, 2.2, C.ink, [0, 0.95, 0])
    for (let j = 0; j < 5; j++) b.box(0.04, 0.95, 0.04, C.ink, [0, 0.47, j * 0.44 - 0.88])
  }
}

/** The two trees between the track and the bowl have slender trunks, so that it shows. */
const inFrontOfBowl = (x, z) => [[1240, 924], [1330, 1130]].map(toWorld).some(([u, w]) => Math.hypot(x - u, z - w) < 1)

function trees(b, garden) {
  const list = []
  for (const kind of ['fig', 'round', 'flower', 'palm']) {
    TREES.filter(([k, where]) => k === kind && distanceTo(...toWorld(where)) > 2.6).forEach(([, where, scale], i) => {
      const [x, y, z] = spot(where)
      list.push([kind, x, y - 0.1, z, scale, 0.94 + ((i * 7) % 4) * 0.05, i * 2.4, inFrontOfBowl(x, z) ? 0.5 : 1])
    })
  }
  return plant(list, b, garden)
}

export function scenery() {
  const group = new Group()
  const things = new Batch()
  const garden = new Garden()
  bandstand(things)
  playground(things)
  lake(things, garden)
  skate(things)
  bleachers(things)
  stairs(things)
  rampAndWall(things, garden)
  edges(things)
  const wires = fencesAndCourts(things)
  furniture(things, garden)
  lamps(things)
  street(things)
  const hall = cityHall(garden)
  const leaves = trees(things, garden)
  const far = new Batch()
  const fronts = town(far)
  const signs = shops(far)
  group.add(things.mesh(), far.mesh({ cast: false }), fronts, garden.mesh(), leaves)
  const pool = water()
  const jets = fountain()
  group.add(hall, signs, pool, jets, wires, bowlInside())
  group.userData.fountain = jets.userData.update
  group.userData.flow = pool.userData.flow
  group.userData.lamps = LAMPS
  return group
}
