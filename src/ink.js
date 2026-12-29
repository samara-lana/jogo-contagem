// The pen every drawing in the game goes through. A line gets fat where it carries weight and lifts off where
// the light hits; the colour is a second, hasty pass that doesn't quite respect the line. Runs in the page and
// in the worker, so nothing here touches the document.
const { sin, cos, PI, min, max, abs, floor, ceil, round, hypot } = Math
const TAU = PI * 2
const clamp = (x, low = 0, high = 1) => max(low, min(x, high))

export const C = {
  ink: '#271732', paper: '#fff6d9', red: '#ff3545', yellow: '#ffcf32', orange: '#ff8518', teal: '#06bfab', plum: '#644995', rust: '#df4b21',
  deep: '#096375', pink: '#ff86a4', wine: '#a62b31', mint: '#c2ebe1', jeans: '#244886', pumpkin: '#ff8b16', leaf: '#97c82c', stem: '#648534', brick: '#753348',
}

let c = null
/** Which of the redrawings is on the table: the same shape never comes out twice the same. */
let take = 0

/** Painted by the processor: a busy graphics card now and then leaves a smear of dots in a large drawing. */
export function canvas(w, h) {
  const surface = typeof OffscreenCanvas === 'undefined' ? Object.assign(document.createElement('canvas'), { width: w, height: h }) : new OffscreenCanvas(w, h)
  surface.getContext('2d', { willReadFrequently: true })
  return surface
}

/** Points the pen at a context for as long as `draw` runs. */
export function on(context, draw, redrawing = 0) {
  const before = [c, take]
  c = context
  take = redrawing % 3
  c.save()
  c.lineJoin = c.lineCap = 'round'
  draw(c)
  c.restore()
  ;[c, take] = before
}

export const random = (n) => () => ((n = (Math.imul(1664525, n) + 1013904223) | 0) >>> 0) / 4294967296
const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (31 * h + s.charCodeAt(i)) | 0; return h }

export function push(x = 0, y = 0, sx = 1, sy = sx, turn = 0) { c.save(); c.translate(x, y); if (turn) c.rotate(turn); if (sx !== 1 || sy !== 1) c.scale(sx, sy) }
export const pop = () => c.restore()
export function within(x, y, sx, sy, turn, draw) { push(x, y, sx, sy, turn); draw(); pop() }
export const pen = () => c

const plain = new Map()
function path(s) {
  if (typeof s !== 'string') return s
  let p = plain.get(s)
  if (!p) { p = new Path2D(s); if (plain.size < 2000) plain.set(s, p) }
  return p
}

/** The same outline, wider or taller, with the line keeping its weight. */
const stretched = new Map()
export function stretch(s, sx, sy = sx) {
  const key = `${sx}|${sy}|${s}`
  let out = stretched.get(key)
  if (out) return out
  let op = ''
  let i = 0
  out = s.replace(/[a-zA-Z]|-?(?:\d*\.)?\d+/g, (token) => {
    if (/[a-z]/i.test(token)) { op = token.toUpperCase(); i = 0; return token }
    const k = op === 'V' || (op !== 'H' && i++ % 2) ? sy : sx
    return `${+(token * k).toFixed(2)} `
  })
  stretched.set(key, out)
  return out
}

// ---- outlines as points

const parsed = new Map()
function outlines(s) {
  const known = parsed.get(s)
  if (known) return known
  const a = s.match(/[a-z]|-?(?:\d*\.)?\d+(?:e-?\d+)?/gi)
  const out = []
  let [x, y, i, op, v] = [0, 0, 0, '', null]
  while (i < a.length) {
    if (/[a-z]/i.test(a[i])) op = a[i++]
    const own = op === op.toLowerCase()
    const X = () => Number(a[i++]) + (own ? x : 0)
    const Y = () => Number(a[i++]) + (own ? y : 0)
    const z = op.toUpperCase()
    if (z === 'M') { x = X(); y = Y(); v = [[x, y]]; out.push(v); op = own ? 'l' : 'L'; continue }
    let [u, b, j, h, k, m] = [x, y]
    if (z === 'Z') { [u, b] = v[0]; v.closed = true } else if (z === 'H') u = X()
    else if (z === 'V') b = Y()
    else {
      if (z === 'Q' || z === 'C') { j = X(); h = Y() }
      if (z === 'C') { k = X(); m = Y() }
      u = X(); b = Y()
    }
    const length = j === undefined ? hypot(x - u, y - b) : hypot(j - x, h - y) + hypot(j - u, h - b) + (k === undefined ? 0 : hypot(j - k, h - m))
    if (!Number.isFinite(length)) throw Error(`Bad path: ${s}`)
    const mix = (t, p, q, r, e) => { const w = 1 - t; return q === undefined ? w * p + t * e : r === undefined ? w * w * p + 2 * w * t * q + t * t * e : w * w * w * p + 3 * w * w * t * q + 3 * w * t * t * r + t * t * t * e }
    for (let f = 1, n = ceil(length / 2.7); f <= n; f++) v.push([mix(f / n, x, j, k, u), mix(f / n, y, h, m, b)])
    x = u; y = b
  }
  if (parsed.size < 3000) parsed.set(s, out)
  return out
}

/** The shake of a hand: broad, never a saw edge. */
function shaken(points, seed, force = 1) {
  const r = random(seed)
  const [a, b] = [r() * 7, r() * 7]
  const v = take * 2.1 + r()
  const n = points.length - 1
  const k = min(1, n / 16) * force
  const f = points.closed ? TAU / max(n, 1) : 0
  const q = f ? max(1, round(n / 21)) * f : 0.29
  const z = f ? max(2, round(n / 11)) * f : 0.55
  return points.map(([x, y], i) => [x + k * (0.82 * sin(i * q + a + v) + 0.42 * sin(i * z + b - v)), y + k * (0.82 * cos(i * q + b + v) + 0.42 * sin(i * z + a + 2 * v))])
}

function smooth(target, points, closed, step = 3) {
  const q = []
  for (let i = 0; i < points.length; i += step) q.push(points[i])
  if (!closed && q.at(-1) !== points.at(-1)) q.push(points.at(-1))
  const n = q.length
  if (n < 3) { q.forEach((k, i) => target[i ? 'lineTo' : 'moveTo'](...k)); return }
  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  target.moveTo(...middle(q[n - 1], q[0]))
  for (let i = 0; i < n; i++) target.quadraticCurveTo(...q[i], ...middle(q[i], q[(i + 1) % n]))
  target.closePath()
}

const drawn = new Map()
function keep(key, make) {
  let takes = drawn.get(key)
  if (!takes) { takes = []; if (drawn.size < 1500) drawn.set(key, takes) }
  return takes[take] ??= make()
}

/** A patch with no outline: same hand, corners rounded by the finger. */
const patch = (s) => keep(`p${s}`, () => {
  const out = new Path2D()
  const seed = hash(s)
  for (const points of outlines(s)) {
    const n = points.length
    if (n < 2) continue
    if (n < 9) { points.forEach((k, i) => out[i ? 'lineTo' : 'moveTo'](...k)); out.closePath(); continue }
    smooth(out, shaken(points, seed, 0.8), true, n > 40 ? 3 : 2)
  }
  return out
})

const stroke = (s, w) => keep(`${w}:${s}`, () => {
  const seed = hash(s)
  const r = random(seed)
  const [colour, ink] = [new Path2D(), new Path2D()]
  let large = 0
  for (const raw of outlines(s)) {
    const n = raw.length - 1
    if (n < 1) continue
    const { closed } = raw
    large = max(large, n)
    const points = shaken(raw, seed)
    const k = min(1, n / 34)
    const [dx, dy, grow] = [(r() * 1.7 + 0.75) * k * (r() > 0.3 ? 1 : -1), (r() * 1.6 - 0.4) * k, 1 + 0.012 * k]
    let [mx, my] = [0, 0]
    for (const [x, y] of raw) { mx += x; my += y }
    mx /= n + 1; my /= n + 1
    smooth(colour, shaken(raw, seed + 7, 1.35).map(([x, y]) => [mx + (x - mx) * grow + dx, my + (y - my) * grow + dy]), closed, n > 44 ? 4 : n > 18 ? 3 : 1)
    let area = 0
    for (let i = 0; i < n; i++) area += points[i][0] * points[i + 1][1] - points[i + 1][0] * points[i][1]
    const out = area > 0 ? 1 : -1
    const normal = points.map((_, i) => {
      const [a, b] = [points[max(0, i - 1)], points[min(n, i + 1)]]
      const [u, v] = [b[0] - a[0], b[1] - a[1]]
      const m = hypot(u, v) || 1
      return [(v / m) * out, (-u / m) * out]
    })
    // Where the pen lifts: on the side of the light, along a straight stretch.
    const gaps = []
    if (closed && n > 26) {
      for (let z = 0; z < (n > 95 ? 3 : n > 50 ? 2 : 1); z++) {
        let [best, mark] = [0, 9]
        for (let j = 0; j < 7; j++) { const i = floor(r() * n); const v = normal[i][0] * 0.5 + normal[i][1] * 0.86 + r() * 0.35; if (v < mark) { mark = v; best = i } }
        gaps.push([best, 2.2 + r() * (n > 70 ? 4.6 : 2.4)])
      }
    }
    const [off, beat] = [r() * 7, 0.13 + r() * 0.09]
    const weight = (i) => {
      const e = normal[clamp(i, 0, n)]
      let x = 0.74 + (closed ? 0.46 * (e[0] * 0.42 + e[1] * 0.9) : 0) + 0.3 * sin(i * beat + off) + 0.12 * sin(i * 0.47 + off + take)
      if (closed) x *= min(1, 0.35 + i * 0.22)
      else x = (0.8 + 0.34 * sin(i * beat + off)) * min(1, 0.42 + i * 0.2, 0.2 + (n - i) * 0.26)
      for (const [v, a] of gaps) { const q = abs(i - v) / a; if (q < 1.8) x *= clamp((q - 0.75) * 1.1) }
      return clamp(x, 0, 1.62)
    }
    let [left, right] = [[], []]
    const lift = () => {
      if (left.length > 1) { left.forEach((q, i) => ink[i ? 'lineTo' : 'moveTo'](...q)); right.reverse().forEach((q) => ink.lineTo(...q)); ink.closePath() }
      left = []; right = []
    }
    for (let i = 0; i <= n; i++) {
      const [[x, y], e, q] = [points[i], normal[i], w * 0.62 * weight(i)]
      if (q < 0.07) { lift(); continue }
      left.push([x + e[0] * q, y + e[1] * q]); right.push([x - e[0] * q * 0.8, y - e[1] * q * 0.8])
    }
    lift()
    // The loop never closes neatly: it overshoots and gets away.
    if (closed && n > 20) {
      const [a, b, e] = [points[n - 1], points[n], normal[n]]
      let [u, v] = [b[0] - a[0], b[1] - a[1]]
      const m = hypot(u, v) || 1
      u /= m; v /= m
      const [long, q, t] = [min(6.5, 1.4 + n * 0.05), w * 0.4 * max(0.45, weight(n)), (r() - 0.5) * 2.4]
      ink.moveTo(b[0] + e[0] * q, b[1] + e[1] * q)
      ink.quadraticCurveTo(b[0] + u * long * 0.6, b[1] + v * long * 0.6, b[0] + u * long + e[0] * t, b[1] + v * long + e[1] * t)
      ink.lineTo(b[0] - e[0] * q, b[1] - e[1] * q)
      ink.closePath()
    }
  }
  return [colour, ink, large]
})

// ---- marks left by the tool: a comb in the hair, veins in a rind, dashes in cloth, scrapes in plaster

const grains = new Map()
function grain(kind) {
  if (grains.has(kind)) return grains.get(kind)
  const el = canvas(160, 160)
  const x = el.getContext('2d')
  const r = random(77)
  x.lineCap = 'round'
  for (let i = 0; i < (kind === 'cloth' ? 410 : 177); i++) {
    const [a, b, m] = [r() * 160, r() * 160, 6 + r() * 24]
    x.strokeStyle = r() < 0.5 ? `rgba(60,16,54,${0.045 + r() * 0.115})` : `rgba(255,240,190,${0.05 + r() * 0.1})`
    x.lineWidth = 0.6 + r() * 1.6
    x.beginPath()
    x.moveTo(a, b)
    if (kind === 'cloth') x.lineTo(a + 1 + r() * 2, b + r() * 0.7)
    if (kind === 'comb') x.quadraticCurveTo(a + 1, b - m * 0.35, a + m * 0.52, b - m * 0.46)
    if (kind === 'plaster') { x.lineTo(a + m * 0.69, b - 1); x.moveTo(a + 4, b + 2); x.lineTo(a + m * 0.31, b + 1) }
    if (kind === 'rind') x.quadraticCurveTo(a + m * 0.56, b - m * 0.42 + r() * 2, a + m, b - m * 0.59)
    if (kind === 'bark') x.quadraticCurveTo(a - 4, b - m * 0.36, a + 1, b - m)
    x.stroke()
  }
  const pattern = c.createPattern(el, 'repeat')
  grains.set(kind, pattern)
  return pattern
}

// ---- what drawings are made of

/** An outlined shape. `tooth` names the grain laid over the colour. */
export function ink(s, fill = C.paper, w = 2.7, line = C.ink, tooth = null) {
  if (!w) return blot(s, fill)
  const [colour, edge, large] = stroke(s, w)
  if (fill) {
    c.fillStyle = fill
    c.fill(colour)
    if (tooth && large > 24) { c.fillStyle = grain(tooth); c.fill(colour) }
  }
  c.fillStyle = line
  c.fill(edge)
}

/** Colour with no line around it. */
export function blot(s, fill = C.ink) { c.fillStyle = fill; c.fill(typeof s === 'string' ? patch(s) : s) }
export const line = (s, w = 1.6, colour = C.ink) => ink(s, null, w, colour)

/** A plain round-ended stroke, for limbs and pipes built in two passes. */
export function rod(s, w, colour = C.ink) { c.lineWidth = w; c.strokeStyle = colour; c.stroke(path(s)) }

export function dot(x, y, a, b = a, fill = C.ink, w = 0, turn = 0, edge = C.ink) {
  if (w && a > 4) return within(x, y, 1, 1, turn, () => ink(stretch('M-10 1C-11 -14 10 -14 10 -1C11 13 -10 14 -10 1Z', +(a / 10).toFixed(2), +(b / 10).toFixed(2)), fill, w, edge))
  c.beginPath()
  c.ellipse(x, y, a, b, turn, 0, TAU)
  if (fill) { c.fillStyle = fill; c.fill() }
  if (w) { c.lineWidth = w; c.strokeStyle = edge; c.stroke() }
}

export function clip(s, draw) { c.save(); c.clip(path(s)); draw(); c.restore() }
export const box = (x, y, w, h, fill) => { c.fillStyle = fill; c.fillRect(x, y, w, h) }

/** A colour pushed towards another: `mix('#ffffff', '#000000', .5)`. */
export function mix(a, b, t) {
  const [p, q] = [a, b].map((hex) => parseInt(hex.slice(1), 16))
  return `#${[16, 8, 0].map((s) => round(((p >> s) & 255) * (1 - t) + ((q >> s) & 255) * t).toString(16).padStart(2, '0')).join('')}`
}
/** The side away from the light goes violet, not grey. */
export const dim = (hex, t = 0.42) => mix(hex, '#5b2358', t)

// ---- lettering: one skeleton of an alphabet for every sign in the square

export const LETTERS = {
  A: 'M0 10L2.9 .2L4 .1L6 10M1.4 6.7L5 6', B: 'M.4 9.6L.2 .3Q6 -.6 5.2 2.6Q5 4.7 .6 5Q6 4.5 5.7 7.4Q5.6 10 .4 9.6', C: 'M5.8 2.3C5 -1 .2 -1 .3 5.4Q.6 12 5.8 8.5',
  D: 'M.3 10L.2 .3Q5.7 -.3 5.7 4.7Q5.7 9.5 .3 10', E: 'M5.9 0L.3 .3L.5 9.7L6 9.3M.8 5L4.7 4.7', F: 'M5.8 .1L.5 .4L.4 10M1 5L5 4.7', G: 'M5.5 2Q4 -.9 1.6 1Q-.1 2.7 .5 7Q1.4 11 5.4 9L5.7 5.3L3.8 5.4',
  H: 'M.2 .1L.5 10M5.6 0L5.7 10M1 5.3L5 4.9', I: 'M3 .2L2.9 9.9', J: 'M5.3 .2L5.5 6.7Q5 12 .1 8', K: 'M.4 .1L.1 10M5.7 .2L.4 5.1L6 10', L: 'M.3 0L.5 9.9L5.9 9.6',
  M: 'M0 10L.6 0L3 5.8L5.7 0L6.4 10', N: 'M.3 10L.1 0L5.8 9.8L5.7 .1', O: 'M3 .2C-1 0 -.8 10.7 3.1 9.8C7.2 9.6 6.5 -.6 3 .2Z', P: 'M.1 10L.3 .3Q6.3 -.7 5.6 3Q5.5 5.6 .8 5.5',
  Q: 'M3 .2C-1 0 -.8 10.7 3.1 9.8C7.2 9.6 6.5 -.6 3 .2ZM4 7l2.5 4', R: 'M.3 10L.1 .3Q5.4 -.7 5.6 2.4Q5.7 5.2 .7 5.5M2.3 5.7L6 9.9', S: 'M5.4 1.2C2 -1.6 -2 2.3 2 4.5L4.5 5.6C8 7.8 4.3 12 .3 8.6',
  T: 'M-.2 .5L6.2 .1M3 .7L3.1 10', U: 'M.2 .4L.3 6.5Q.5 10.1 3 9.8Q6 9.9 5.7 5.9L5.6 0', V: 'M.1 0L2.8 10L3.4 10L5.9 0', W: 'M0 0L1 10L3 4L5 10L6 0', X: 'M0 .1L6 10M.1 10L6 .1',
  Y: 'M0 0L3 5L6 .1M3 5L2.8 10', Z: 'M0 .4L6 0L.2 9.9L6 9.7',
}

export const ACCENTS = { '\u0301': 'M2.6 -2.2L4.4 -4.2', '\u0300': 'M3.6 -2.2L1.6 -4', '\u0302': 'M.9 -2L3 -4L5.1 -2.2', '\u0303': 'M.6 -2.3Q1.8 -4.2 3 -3T5.5 -3.7', '\u0327': 'M3.4 10.4Q5 12.4 2 12.8' }

/** Paints `text` centred on x, y inside w by h. `lean` makes the letters hop. */
export function letters(text, x, y, w, h, fill = C.paper, weight = 1.8, { edge = 0, line: rim = C.ink, lean = 0, drop = 0, pitch = 9.3 } = {}) {
  const chars = [...text]
  const wide = (a) => (a === ' ' ? pitch * 0.59 : a === 'I' ? pitch * 0.62 : pitch)
  const size = chars.reduce((sum, a) => sum + wide(a), 0)
  const pass = (colour, z, dy = 0) => {
    let at = -size / 2
    chars.forEach((a, i) => {
      const shape = LETTERS[a.normalize('NFD')[0]]
      if (shape) {
        push(at + wide(a) / 2, dy + lean * sin(2.2 * i + 0.1), 1, 1 + 0.08 * lean * cos(5 * i), lean * 0.1 * sin(4 * i + 0.6))
        c.transform(1, 0, -0.07 * lean, 1, -3, -5)
        rod(shape, z, colour)
        for (const mark of a.normalize('NFD').slice(1)) if (ACCENTS[mark]) rod(ACCENTS[mark], z * 0.86, colour)
        pop()
      }
      at += wide(a)
    })
  }
  push(x, y, w / size, h / 10)
  if (drop) pass(rim, weight + edge, drop)
  if (edge) pass(rim, weight + edge)
  pass(fill, weight)
  pop()
}
