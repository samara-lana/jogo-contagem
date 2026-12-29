// The streets round the square: houses with their yards, wherever `shops.js` has nothing real to put. No two neighbours
// share a front, a colour or a roof, and whichever side of a house looks at the square has something on it.
import { BufferAttribute, BufferGeometry, Group, Mesh, PlaneGeometry, Vector3 } from 'three'
import { heightAt } from './ground.js'
import { blot, box, C, canvas, dot, ink, letters, line, mix, on, pop, push, random, rod } from './ink.js'
import { drawn, sheet } from './paint.js'
import { PARK, ROADS, metres, toWorld } from './plan.js'
import { taken } from './shops.js'
import { distanceTo } from './track.js'

const STEEL = '#8fa3c0'
const WHITE = C.paper
const COPING = '#d9b79c'
const WALLS = ['#fee0aa', '#8fd3c0', '#f6a98c', '#fff0cf', '#c9b4e0', '#ffcf7a', '#a9d6e2', '#f0957a', '#cfe0a0', '#f7c4c4']
const FENCES = ['#f3d3a4', '#e9b7a0', '#d8c6e0', '#fbeccb', '#b9d8c8', '#e8a27c']
const ROOFS = ['#d9563f', '#c4443f', '#e8743f', '#b13a4a']
/** Half the depth and half the length of a house, and how far out its garden wall stands. */
const [DEEP, LONG, YARD] = [4.2, 4.7, 1.7]

const inside = (x, z) => PARK.reduce((hit, [ax, az], i) => {
  const [bx, bz] = PARK[(i + 1) % PARK.length]
  return az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax ? !hit : hit
}, false)
const roads = ROADS.map(({ points, width }) => ({ points: points.map(toWorld), width }))
/** Metres from the nearest kerb. */
const fromKerb = (x, z) => Math.min(...roads.flatMap(({ points, width }) => points.slice(1).map(([bx, bz], i) => {
  const [ax, az] = points[i]
  const f = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)))
  return Math.hypot(ax + (bx - ax) * f - x, az + (bz - az) * f - z) - width / 2
})))
/** Places on the track from which the houses are looked at. */
const VIEWS = [[1570, 1305], [2000, 1540], [2350, 2300], [2550, 2900]].map(toWorld)

function houses() {
  const list = []
  roads.forEach(({ points, width }, road) => {
    for (let i = 0; i + 1 < points.length; i++) {
      const [[ax, az], [bx, bz]] = [points[i], points[i + 1]]
      const long = Math.hypot(bx - ax, bz - az)
      for (let d = 6; d < long; d += 11.5) for (const side of [-1, 1]) for (const row of [0, 1]) {
        const off = side * (width / 2 + 8 + row * 13)
        const x = ax + ((bx - ax) * d) / long + ((bz - az) / long) * off
        const z = az + ((bz - az) * d) / long - ((bx - ax) / long) * off
        const px = [x / metres(1) + 1900, z / metres(1) + 1900]
        const hall = px[0] > 380 && px[0] < 2350 && px[1] > 1300 && px[1] < 3560 && road === 0
        if (hall || inside(...px) || distanceTo(x, z) < 26 || taken(x, z, 5.5) || list.some((o) => Math.hypot(o.x - x, o.z - z) < 10)) continue
        list.push({ x, z, row, turn: Math.atan2(bx - ax, bz - az), face: -side })
      }
    }
  })
  return list
}

export function town(b) {
  const cards = []
  const list = houses()
  /** The one of `count` choices that the houses nearby use least, starting from a different one each time. */
  const choose = (key, count, n, near) => {
    const used = Array(count).fill(0)
    for (const [o, d] of near) if (o[key] !== undefined) used[o[key] % count] += 1 / d
    return used.map((v, i) => [v, (i * 7 + n * 3) % count, i]).sort((p, q) => p[0] - q[0] || p[1] - q[1])[0][2]
  }
  list.forEach((house, n) => {
    const { x, z, row, turn, face } = house
    const near = list.slice(0, n).map((o) => [o, Math.hypot(o.x - x, o.z - z)]).filter(([, d]) => d < 45)
    house.colour = choose('colour', WALLS.length, n, near)
    house.roof = choose('roof', 4, n, near)
    house.tall = n % 5 === 1 || n % 5 === 3 ? 0 : 1
    house.front = choose('front', house.tall ? 5 : 4, n + house.tall, near.filter(([o]) => o.tall === house.tall))
    const h = (house.tall ? 5 + (n % 3) * 0.55 : 3.1 + (n % 2) * 0.35)
    const paint = WALLS[house.colour]
    const ground = heightAt(x, z)
    b.from(x, ground, z, turn)
    b.box(DEEP * 2, h + 3, LONG * 2, paint, [0, h / 2 - 1.5, 0])
    roof(b, house.roof, h, ROOFS[(n * 3) % 4], paint, n)
    // [out x, out z]: the front, the back and the two ends
    const sides = [[face, 0], [-face, 0], [0, 1], [0, -1]]
    const world = ([u, v]) => [u * Math.cos(turn) + v * Math.sin(turn), v * Math.cos(turn) - u * Math.sin(turn)]
    sides.forEach((out, k) => {
      const [ox, oz] = world(out)
      const seen = VIEWS.some(([vx, vz]) => { const d = Math.hypot(vx - x, vz - z); return d < 130 && ((vx - x) * ox + (vz - z) * oz) / d > 0.22 })
      if (k && !seen) return
      if (k) {
        house.side = choose('side', 6, n + k * 2, near)
        cards.push([b.base.clone(), out, h, 9 + house.side])
      } else cards.push([b.base.clone(), out, h, house.tall ? 4 + house.front : house.front])
      // the wall and the gate of the yard, unless somebody else's house is there
      const deep = k < 2 ? DEEP : LONG
      const half = k < 2 ? 5.7 : DEEP + 1.4
      const [gx, gz] = [x + ox * (deep + YARD), z + oz * (deep + YARD)]
      const blocked = list.some((o) => o !== house && Math.hypot(o.x - gx - ox * 3, o.z - gz - oz * 3) < 6.4) || inside(gx / metres(1) + 1900, gz / metres(1) + 1900) || fromKerb(gx, gz) < 0.6
      if (row && !seen || blocked) return
      b.from(gx, ground, gz, Math.atan2(ox, oz))
      const tone = FENCES[(n * 5 + k) % FENCES.length]
      const wide = [2.6, 1.3, 3][(n + k) % 3]
      const gate = [-half + 1.4 + wide / 2, half - 1.2 - wide / 2, 0.6][(n * 2 + k) % 3]
      const top = 1.5 + ((n + k) % 3) * 0.18
      for (const [from, to] of [[-half, gate - wide / 2], [gate + wide / 2, half]]) if (to - from > 0.4) b.box(to - from, 2 + top, 0.2, tone, [(from + to) / 2, (top - 2) / 2, 0]).box(to - from + 0.08, 0.12, 0.34, COPING, [(from + to) / 2, top + 0.05, 0])
      const paintOf = [C.jeans, C.rust, C.paper, C.stem, C.plum][(n + k * 2) % 5]
      if ((n + k) % 2) {
        // bars one can see through
        b.box(wide, 0.09, 0.07, paintOf, [gate, top - 0.1, 0]).box(wide, 0.09, 0.07, paintOf, [gate, 0.18, 0])
        for (let i = 0; i <= wide / 0.24; i++) b.box(0.06, top, 0.06, paintOf, [gate - wide / 2 + 0.03 + i * 0.24, top / 2, 0])
      } else b.box(wide, top + 0.6, 0.1, paintOf, [gate, top / 2 - 0.35, 0]).box(0.09, top - 0.2, 0.14, mix(paintOf, C.ink, 0.35), [gate, top / 2, 0])
      b.from(x, ground, z, turn)
    })
  })
  // the glass office block across Rua Dona Herculina
  const [ox, oz] = toWorld([3080, 3420])
  b.from(ox, heightAt(ox, oz), oz, 0.45)
  b.box(13, 18, 11, C.paper, [0, 4.5, 0])
  for (let i = 0; i < 4; i++) b.box(13.2, 1.9, 11.2, C.teal, [0, 3 + i * 3, 0])
  b.from().tube(345, 345, 0.1, '#8dbf44', [0, -9.6, 0], undefined, 40)
  return facades(cards)
}

function roof(b, kind, h, tiles, paint, n) {
  if (kind === 0 || kind === 2) {
    b.cone(7.2, 1.9, tiles, [0, h + 0.95, 0], [0, Math.PI / 4, 0], 4)
    if (kind === 2) b.box(0.7, 1.5, 0.7, paint, [1.9, h + 1.2, -1.6]).box(0.95, 0.14, 0.95, COPING, [1.9, h + 1.98, -1.6])
    // a television aerial
    else b.bar([-1.2, h + 1, 1.4], [-1.2, h + 3.4, 1.4], 0.045, C.ink).bar([-1.9, h + 3.1, 1.4], [-0.5, h + 3.1, 1.4], 0.03, C.ink).bar([-1.7, h + 2.7, 1.4], [-0.7, h + 2.7, 1.4], 0.03, C.ink)
  } else if (kind === 1) {
    // two slopes, with the lines of the tiles going down them
    const [half, rise] = [DEEP + 0.55, 1.7]
    const slope = Math.atan2(rise, half)
    for (const s of [-1, 1]) {
      b.box(Math.hypot(half, rise) + 0.1, 0.17, LONG * 2 + 0.9, tiles, [(s * half) / 2, h + rise / 2 + 0.05, 0], [0, 0, -s * slope])
      for (let i = 0; i < 7; i++) b.box(Math.hypot(half, rise), 0.07, 0.1, mix(tiles, C.wine, 0.45), [(s * half) / 2, h + rise / 2 + 0.16, -LONG + 0.2 + i * 1.5], [0, 0, -s * slope])
    }
    b.bar([0, h + rise + 0.12, -LONG - 0.45], [0, h + rise + 0.12, LONG + 0.45], 0.15, mix(tiles, C.paper, 0.2))
    b.panel([-DEEP, h - 0.02, LONG], [DEEP, h - 0.02, LONG], [0, h + rise - 0.1, LONG], paint).panel([DEEP, h - 0.02, -LONG], [-DEEP, h - 0.02, -LONG], [0, h + rise - 0.1, -LONG], paint)
  } else {
    // a flat slab behind a parapet, with the blue water tank every house has
    b.box(DEEP * 2 + 0.5, 0.2, LONG * 2 + 0.5, COPING, [0, h + 0.06, 0])
    for (const s of [-1, 1]) b.box(DEEP * 2, 0.75, 0.2, paint, [0, h + 0.5, s * (LONG - 0.1)]).box(0.2, 0.75, LONG * 2, paint, [s * (DEEP - 0.1), h + 0.5, 0])
    const [x, z] = [n % 2 ? 1.6 : -1.5, n % 3 ? -2 : 1.8]
    b.box(1.9, 0.9, 1.9, COPING, [x, h + 0.6, z]).tube(0.72, 0.85, 0.95, '#2f7fd0', [x, h + 1.52, z], undefined, 14).tube(0.5, 0.8, 0.2, '#4b9be6', [x, h + 2.08, z], undefined, 14)
  }
}

/** Fronts, four with one floor and five with two, then six sides with one design each for low and tall houses alike. */
const TRIMS = [C.rust, C.jeans, C.teal, C.brick, C.red, C.plum, C.stem, C.jeans, C.wine]
function facades(cards) {
  const [W, H] = [512, 256]
  const c = canvas(W * 3, H * 10)
  // These are seen from afar: a finer nib than the one for people.
  const edge = (s, fill, w = 2.7, tone) => ink(s, fill, w * 0.62, tone)
  const thin = (s, w = 1.6, tone = C.ink) => line(s, w * 0.72, tone)
  /** Panes, glowing or not, and iron bars over them: most windows on these streets have some. */
  const pane = (x, y, w, h, lit, bars = 0) => {
    const s = `M${x} ${y + 1}L${x + w} ${y - 1}L${x + w - 1} ${y + h}L${x + 1} ${y + h + 1}Z`
    if (lit) { edge(s, '#ffb93f', 2); blot(`M${x + 2} ${y + 2}h${w * 0.4}v${h * 0.5}h${-w * 0.4}Z`, '#ffe58a') } else { edge(s, '#1f6f86', 2.6); blot(`M${x + 3} ${y + 3}L${x + w * 0.6} ${y + 2}L${x + 3} ${y + h * 0.7}Z`, '#7fd0d6') }
    thin(`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.45}h${w}`, 1.8)
    for (let k = 1; k < bars; k++) thin(`M${(x + (w * k) / bars).toFixed(1)} ${y}v${h}`, 1.1)
  }
  const shutters = (x, y, w, h, trim) => { for (const o of [x - 9, x + w]) { edge(`M${o} ${y - 1}h9v${h + 2}h-9Z`, trim, 2); for (let k = 1; k < 5; k++) thin(`M${o + 2} ${y + (h * k) / 5}h5`, 1.3) } }
  const sill = (x, y, w, tone) => edge(`M${x - 3} ${y}L${x + w + 3} ${y - 1}L${x + w + 2} ${y + 4}L${x - 2} ${y + 4}Z`, tone, 1.8)
  const door = (x, y, w, h, trim) => { edge(`M${x} ${y + 1}L${x + w} ${y}L${x + w + 1} ${y + h}L${x - 1} ${y + h}Z`, trim, 2.6); blot(`M${x + 3} ${y + 4}h${w / 2 - 5}v${h * 0.36}h${5 - w / 2}ZM${x + w / 2 + 2} ${y + 4}h${w / 2 - 5}v${h * 0.36}h${5 - w / 2}Z`, mix(trim, C.ink, 0.42)); dot(x + w - 4, y + h * 0.55, 1.7, 1.7, C.yellow) }
  const garage = (x, y, w, h, tone) => { edge(`M${x} ${y}L${x + w} ${y - 1}L${x + w} ${y + h}L${x} ${y + h}Z`, tone, 2.6); for (let k = 1; k < 6; k++) thin(`M${x + 2} ${(y + (h * k) / 6).toFixed(1)}l${w - 4} -1`, 1.4, mix(tone, C.ink, 0.5)) }
  const hollow = (x, y, cols, rows, tone) => { for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { edge(`M${x + i * 7} ${y + j * 7}h6.4v6.4h-6.4Z`, tone, 1.4); dot(x + i * 7 + 3.2, y + j * 7 + 3.2, 1.5, 1.8, C.brick) } }
  const plant = (x, y, s) => { push(x, y, s); edge('M-6 -12L6 -12L4 0L-4 0Z', C.rust, 2); edge('M0 -11Q-14 -16 -13 -27Q-6 -25 -2 -18Q-4 -32 3 -36Q8 -28 4 -18Q10 -27 16 -24Q14 -14 0 -11Z', C.leaf, 2.2); pop() }
  const railingAt = (x, y, w, tone) => { rod(`M${x} ${y}h${w}M${x} ${y + 11}h${w}`, 2.4, tone); for (let k = 0; k <= w / 5; k++) rod(`M${x + k * 5} ${y}v11`, 1.3, tone) }
  const grille = (x, y, w) => {
    line(`M${x} ${y + 1}h${w}v7h${-w}Z`, 1.8, C.ink)
    for (let k = 4; k < w; k += 5) line(`M${x + k} ${y + 1}v7`, 1.1, C.ink)
  }
  const bare = (s, tone = '#c9685c') => { edge(s, tone, 1.6, mix(tone, C.wine, 0.5)) }
  const bricks = (x, y, w, h) => { for (let j = 0; j < h / 5; j++) for (let i = 0; i < w / 10; i++) rod(`M${x + i * 10 + (j % 2) * 5} ${y + j * 5}h7`, 3, j % 3 ? '#e08a6c' : '#b9574f') }
  const pipe = (x, y, y2) => { rod(`M${x} ${y}V${y2}`, 3.6, C.ink); rod(`M${x} ${y}V${y2}`, 2, '#c9d3dd') }
  const vine = (x, y, w, h) => { const r = random(Math.round(x * 7 + y)); for (let i = 0; i < 46; i++) { const [u, v] = [r(), r()]; dot(x + u * w * (1 - v * 0.4), y + v * h, 4 + r() * 3, 3.4 + r() * 2, i % 3 ? C.stem : C.leaf) } }
  const washing = (x, y, w) => { thin(`M${x} ${y}Q${x + w / 2} ${y + 5} ${x + w} ${y}`, 1.6); [C.red, C.paper, C.teal, C.yellow, C.pink].slice(0, Math.floor(w / 13)).forEach((tone, i) => edge(`M${x + 4 + i * 13} ${y + 2}h9l${i % 2 ? 0 : 2} 13h${i % 2 ? -9 : -13}Z`, tone, 1.8)) }
  // Each takes `lit`: on the second pass only what glows is drawn. Nothing is painted where the wall itself shows.
  const designs = [
    (lit, t) => { if (!lit) { shutters(26, 34, 30, 28, t); sill(26, 63, 30, C.paper); door(86, 36, 22, 56, t); grille(80, 27, 34); hollow(134, 26, 7, 3, C.paper); plant(124, 92, 0.8) } pane(26, 34, 30, 28, lit, 5); if (!lit) { pane(140, 54, 34, 18, false, 6); sill(140, 73, 34, C.paper) } },
    (lit, t) => { if (!lit) { garage(18, 38, 62, 54, C.paper); door(98, 38, 20, 54, t); sill(136, 62, 38, C.paper); grille(134, 24, 42); plant(184, 92, 0.9) } pane(136, 34, 38, 27, lit, 6) },
    (lit, t) => {
      // a deep porch on three posts
      if (!lit) { edge('M16 24L112 23L112 92L16 92Z', '#a27a94', 2); door(30, 40, 20, 52, t); for (const x of [14, 62, 110]) edge(`M${x} 23h6V92h-6Z`, C.paper, 2); railingAt(68, 78, 40, C.ink); sill(138, 62, 34, t); shutters(138, 34, 34, 27, t) }
      pane(70, 40, 28, 24, lit, 4); if (!lit) pane(138, 34, 34, 27, false, 5)
    },
    (lit, t) => { if (!lit) { bare('M0 62L200 61V94H0Z'); bricks(4, 67, 190, 24); door(118, 36, 22, 56, C.paper); sill(30, 60, 26, C.paper); sill(66, 60, 26, C.paper); vine(158, 22, 38, 40); plant(156, 92, 1) } pane(30, 32, 26, 27, lit, 4); pane(66, 32, 26, 27, lit, 4) },
    (lit, t) => { if (!lit) { garage(20, 60, 60, 33, t); door(102, 60, 17, 33, C.brick); edge('M98 43L188 42L190 47L97 48Z', C.paper, 2); railingAt(102, 31, 82, C.ink); sill(24, 39, 36, C.paper); plant(132, 93, 0.7) } pane(24, 18, 36, 20, lit, 6); pane(126, 14, 34, 27, lit, 2); if (!lit) pane(146, 62, 34, 18, false, 5) },
    (lit, t) => { if (!lit) { for (const x of [26, 86, 146]) { shutters(x, 18, 24, 20, t); sill(x, 39, 24, C.paper) } door(88, 62, 20, 31, t); grille(80, 52, 38); hollow(22, 64, 6, 3, C.paper); sill(138, 82, 36, C.paper) } for (const [k, x] of [26, 86, 146].entries()) pane(x, 18, 24, 20, lit && k !== 1, 0); if (!lit) pane(138, 62, 36, 19, false, 6) },
    (lit, t) => {
      if (!lit) { bare('M108 9L190 8L190 93L108 93Z', '#d98a68'); bricks(112, 14, 74, 76); garage(18, 60, 54, 33, C.jeans); sill(22, 40, 62, C.paper); door(134, 60, 22, 33, t); grille(16, 49, 60) }
      pane(22, 18, 62, 21, lit, 8); pane(126, 22, 40, 22, lit, 5)
    },
    (lit, t) => { if (!lit) { edge('M14 46L128 45L130 51L13 52Z', C.paper, 2); railingAt(18, 33, 108, t); door(46, 17, 18, 28, t); for (const x of [24, 74]) edge(`M${x} 93V70Q${x + 18} 56 ${x + 36} 70V93Z`, '#8a6f9c', 2); door(146, 60, 22, 33, t); sill(146, 40, 30, C.paper); vine(168, 8, 28, 30) } pane(84, 18, 32, 22, lit, 3); if (!lit) pane(146, 18, 30, 21, false, 4) },
    (lit, t) => { if (!lit) { shutters(34, 18, 30, 22, C.paper); sill(34, 41, 30, C.paper); shutters(128, 18, 30, 22, C.paper); sill(128, 41, 30, C.paper); door(30, 60, 20, 33, C.jeans); plant(62, 93, 0.8); garage(104, 62, 74, 31, '#e8d3b8'); grille(98, 53, 86) } pane(34, 18, 30, 22, lit, 0); if (!lit) pane(128, 18, 30, 22, false, 0) },
    // ---- backs and ends
    (lit) => { if (!lit) { door(120, 34, 20, 59, C.teal); grille(114, 25, 32); washing(18, 66, 66); sill(34, 50, 30, C.paper); pipe(190, 10, 92) } pane(34, 26, 30, 23, lit, 5); if (!lit) pane(162, 26, 16, 12, false, 3) },
    (lit) => { if (!lit) { bare('M0 58Q22 50 40 62Q62 60 72 76L70 94H0Z'); bricks(4, 66, 54, 24); sill(98, 46, 40, C.paper); shutters(98, 22, 40, 23, C.jeans); door(158, 48, 20, 45, C.rust) } pane(98, 22, 40, 23, lit, 0); if (!lit) pane(30, 22, 24, 18, false, 4) },
    (lit) => { if (!lit) { vine(6, 8, 52, 84); sill(80, 48, 28, C.paper); sill(142, 48, 28, C.paper); grille(76, 16, 36); grille(138, 16, 36); door(112, 54, 20, 39, C.brick); plant(150, 93, 0.9); plant(170, 93, 0.7) } pane(80, 26, 28, 21, lit, 4); pane(142, 26, 28, 21, lit, 4) },
    (lit) => {
      // stairs up the outside to the door above
      if (!lit) { let d = 'M30 94'; for (let i = 0; i < 9; i++) d += `V${94 - (i + 1) * 5}H${30 + (i + 1) * 9}`; edge(`${d}V94Z`, '#e2c3a4', 2); edge('M111 48H158V54H111Z', C.paper, 2); rod('M32 80L112 36M112 36H156M156 36V48M112 36V48M72 58V70', 2, C.ink); door(126, 16, 20, 32, C.jeans); door(132, 60, 20, 33, C.rust) }
      pane(40, 18, 34, 22, lit, 6); if (!lit) pane(168, 60, 20, 16, false, 4)
    },
    (lit) => { if (!lit) { garage(22, 33, 66, 60, C.paper); grille(16, 24, 78); pipe(104, 8, 92); sill(126, 40, 44, C.paper); hollow(122, 66, 8, 2, C.paper); plant(184, 93, 0.9) } pane(126, 18, 44, 21, lit, 7) },
    (lit) => { if (!lit) { edge('M20 8H98V93H20Z', '#b98aa0', 2); for (const x of [18, 94]) edge(`M${x} 8h6V93h-6Z`, C.paper, 2); railingAt(26, 80, 66, C.ink); door(34, 44, 20, 49, C.stem); washing(118, 58, 66); sill(134, 40, 32, C.paper) } pane(62, 44, 26, 22, lit, 4); pane(134, 18, 32, 21, lit, 5) },
  ]
  const pen = c.getContext('2d')
  designs.forEach((design, i) => {
    for (const lit of [false, true]) on(pen, (p) => {
      p.translate((i % 3) * W, Math.floor(i / 3) * H + (lit ? H * 5 : 0))
      p.beginPath(); p.rect(0, 0, W, H); p.clip()
      p.scale(W / 200, H / 100)
      if (!lit) {
        // the shade of the eaves, a skirting against the damp, and plaster that has seen some rain
        blot('M-4 -4H204V6Q150 9 100 7T-4 8Z', '#9a6f8c'); blot('M-4 104V93L70 92L140 94L204 92V104Z', '#94596a')
        const r = random(50 + i)
        for (let k = 0; k < 5; k++) rod(`M${r() * 180} ${14 + r() * 70}q9 -2 ${14 + r() * 16} ${r() * 3}`, 2, '#a9788a')
      }
      design(lit, TRIMS[i] ?? C.rust)
    })
  })
  const position = []
  const uv = []
  const index = []
  const v = new Vector3()
  cards.forEach(([base, [ox, oz], h, i], n) => {
    const o = position.length / 3
    const [out, half] = ox ? [DEEP + 0.05, LONG - 0.04] : [LONG + 0.05, DEEP - 0.04]
    // every other end is its own mirror image, so two alike never read alike
    const flip = i > 8 && n % 2 ? -1 : 1
    for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) {
      v.set(ox * out + oz * s * half, -0.25 + t * (h + 0.2), oz * out - ox * s * half).applyMatrix4(base)
      position.push(v.x, v.y, v.z)
      uv.push(((i % 3) + 0.004 + (s * flip * 0.5 + 0.5) * 0.992) / 3, 1 - (Math.floor(i / 3) + 1 - t * 0.99) / 10)
    }
    index.push(o, o + 1, o + 2, o, o + 2, o + 3)
  })
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  return new Mesh(g, sheet(drawn(c), { extra: 'vec4 lamp = texture2D(map, vUv - vec2(0., .5)); c = mix(c, lamp.rgb, lamp.a * uDark);' }))
}
