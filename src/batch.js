// Everything built in the square is made of these: boxes, pipes and balls whose faces know how far each point is
// from an edge, so the paint can draw the line there. Corners are never quite square.
import { BufferAttribute, BufferGeometry, CapsuleGeometry, Color, Euler, LatheGeometry, Matrix4, Mesh, Quaternion, SphereGeometry, TorusGeometry, Vector2, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { solid } from './paint.js'

const { sin, cos, PI, hypot, min } = Math
/** Further from an edge than any line reaches. */
const FAR = 9
const euler = new Euler()
const quaternion = new Quaternion()
const color = new Color()
const crooked = (x, y, z) => { const s = sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s) - 0.5 }

/** Collects corners: position, normal and cell of each. */
class Faces {
  position = []
  normal = []
  cell = []
  corner(p, n, cell) { this.position.push(...p); this.normal.push(...n); this.cell.push(...cell) }
  /** Four corners, anticlockwise from the lower left, `w` by `h`. `x` and `y` push the lines off those ends. */
  quad(p, n, w, h, x = 0, y = 0) {
    const cells = [[x, w + x, y, h + y], [w + x, x, y, h + y], [w + x, x, h + y, y], [x, w + x, h + y, y]]
    for (const i of [0, 1, 2, 0, 2, 3]) this.corner(p[i], n, cells[i])
  }
  build() {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.position), 3))
    g.setAttribute('normal', new BufferAttribute(new Float32Array(this.normal), 3))
    g.setAttribute('cell', new BufferAttribute(new Float32Array(this.cell), 4))
    return g
  }
}

/** Collects painted shapes and merges them into a single mesh. */
export class Batch {
  parts = []
  base = new Matrix4()
  /** 1 while adding things that light up at night, -1 for bark. */
  lit = 0
  count = 0

  /** Everything added next is placed relative to this spot. */
  from(x = 0, y = 0, z = 0, turn = 0) {
    this.base = new Matrix4().makeRotationY(turn).setPosition(x, y, z)
    return this
  }

  /** `round` is the radius of a shape that turns away smoothly, 0 when it has edges instead. */
  add(geometry, hex, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1], round = 0) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry
    for (const name of Object.keys(part.attributes)) if (!['position', 'normal', 'cell'].includes(name)) part.deleteAttribute(name)
    const { count } = part.getAttribute('position')
    if (!part.getAttribute('cell')) part.setAttribute('cell', new BufferAttribute(new Float32Array(count * 4).fill(FAR), 4))
    part.applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), quaternion.setFromEuler(euler.set(rx, ry, rz)), new Vector3(sx, sy, sz)).premultiply(this.base))
    color.set(hex)
    const tone = new Float32Array(count * 3)
    const form = new Float32Array(count * 3)
    const seed = (this.count++ * 0.618) % 1
    for (let i = 0; i < count; i++) { color.toArray(tone, i * 3); form[i * 3] = (round * (sx + sy + sz)) / 3; form[i * 3 + 1] = this.lit; form[i * 3 + 2] = seed }
    part.setAttribute('tone', new BufferAttribute(tone, 3))
    part.setAttribute('form', new BufferAttribute(form, 3))
    this.parts.push(part)
    return this
  }

  /** With `run`, one piece of something longer: no line across its two ends. */
  box(w, h, d, hex, at, turn, wonk = min(0.035, min(w, h, d) * 0.12), run = false) {
    const past = run ? FAR : 0
    const f = new Faces()
    const v = (i, j, k) => {
      const p = [(i * w) / 2, (j * h) / 2, (k * d) / 2]
      const s = this.count * 1.7
      return [p[0] + crooked(i + s, j, k) * wonk, p[1] + crooked(j, k + s, i) * wonk, p[2] + crooked(k, i, j + s) * wonk]
    }
    f.quad([v(-1, -1, 1), v(1, -1, 1), v(1, 1, 1), v(-1, 1, 1)], [0, 0, 1], w, h)
    f.quad([v(1, -1, -1), v(-1, -1, -1), v(-1, 1, -1), v(1, 1, -1)], [0, 0, -1], w, h)
    f.quad([v(1, -1, 1), v(1, -1, -1), v(1, 1, -1), v(1, 1, 1)], [1, 0, 0], d, h, past)
    f.quad([v(-1, -1, -1), v(-1, -1, 1), v(-1, 1, 1), v(-1, 1, -1)], [-1, 0, 0], d, h, past)
    f.quad([v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1), v(-1, 1, -1)], [0, 1, 0], w, d, 0, past)
    f.quad([v(-1, -1, -1), v(1, -1, -1), v(1, -1, 1), v(-1, -1, 1)], [0, -1, 0], w, d, 0, past)
    return this.add(f.build(), hex, at, turn)
  }

  /** Up to six sides it is a prism with drawn edges; more, and it is round. The last pair is how much further the
   * same piece goes on past each end, so no line is drawn at a joint. */
  tube(top, bottom, h, hex, at, turn, sides = 10, [below, above] = [0, 0]) {
    const f = new Faces()
    const smooth = sides > 6
    const slope = (bottom - top) / h
    const flat = hypot(1, slope)
    const rim = (i, r, y) => [sin((i / sides) * PI * 2) * r, y, cos((i / sides) * PI * 2) * r]
    const out = (i) => [sin((i / sides) * PI * 2) / flat, slope / flat, cos((i / sides) * PI * 2) / flat]
    const lap = 2 * sin(PI / sides)
    for (let i = 0; i < sides; i++) {
      const p = [rim(i, bottom, -h / 2), rim(i + 1, bottom, -h / 2), rim(i + 1, top, h / 2), rim(i, top, h / 2)]
      if (smooth) {
        const n = [out(i), out(i + 1), out(i + 1), out(i)]
        const long = h * flat
        const cells = [[FAR, FAR, below, above + long], [FAR, FAR, below, above + long], [FAR, FAR, below + long, above], [FAR, FAR, below + long, above]]
        for (const k of [0, 1, 2, 0, 2, 3]) f.corner(p[k], n[k], cells[k])
      } else {
        const n = out(i + 0.5)
        const [w, u] = [bottom * lap, top * lap]
        const cells = [[0, w, 0, h], [w, 0, 0, h], [u, 0, h, 0], [0, u, h, 0]]
        for (const k of [0, 1, 2, 0, 2, 3]) f.corner(p[k], n, cells[k])
      }
      const face = cos(PI / sides)
      if (top > 0.06) for (const [q, d] of [[[0, h / 2, 0], top * face], [rim(i, top, h / 2), 0], [rim(i + 1, top, h / 2), 0]]) f.corner(q, [0, 1, 0], [d, FAR, FAR, FAR])
      if (bottom > 0.3) for (const [q, d] of [[[0, -h / 2, 0], bottom * face], [rim(i + 1, bottom, -h / 2), 0], [rim(i, bottom, -h / 2), 0]]) f.corner(q, [0, -1, 0], [d, FAR, FAR, FAR])
    }
    return this.add(f.build(), hex, at, turn, undefined, smooth ? (top + bottom) / 2 : 0)
  }

  cone(r, h, hex, at, turn, sides = 10) { return this.tube(0, r, h, hex, at, turn, sides) }
  ball(r, hex, at, scale, detail = 12) { return this.add(new SphereGeometry(r, detail, Math.ceil(detail * 0.7)), hex, at, [0, 0, 0], scale, r) }
  pill(r, h, hex, at, turn, scale) { return this.add(new CapsuleGeometry(r, h, 4, 10), hex, at, turn, scale, r) }
  ring(r, thick, hex, at, turn, arc = PI * 2, scale) { return this.add(new TorusGeometry(r, thick, 6, 20, arc), hex, at, turn, scale, thick) }
  /** Spun profile, [radius, height] pairs from the bottom up. */
  spun(profile, hex, at, turn, scale) { return this.add(new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 16), hex, at, turn, scale, Math.max(...profile.map(([x]) => x))) }

  /** A flat three-cornered piece of cloth. */
  panel(p, q, r, hex) {
    const [a, b, c] = [p, q, r].map((v) => new Vector3(...v))
    const n = b.clone().sub(a).cross(c.clone().sub(a))
    const twice = n.length()
    n.normalize()
    const f = new Faces()
    f.corner(p, n.toArray(), [twice / b.distanceTo(c), 0, 0, FAR]); f.corner(q, n.toArray(), [0, twice / c.distanceTo(a), 0, FAR]); f.corner(r, n.toArray(), [0, 0, twice / a.distanceTo(b), FAR])
    return this.add(f.build(), hex)
  }

  /** Straight bar between two points, `end` thick where it finishes. */
  bar(a, b, r, hex, sides = 8, end = r, more) {
    const from = new Vector3(...a)
    const along = new Vector3(...b).sub(from)
    const long = along.length()
    const before = this.base
    this.base = before.clone().multiply(new Matrix4().compose(from.addScaledVector(along, 0.5), new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), along.normalize()), new Vector3(1, 1, 1)))
    this.tube(end, r, long, hex, undefined, undefined, max7(sides), more)
    this.base = before
    return this
  }

  /** A pipe bent through several points. */
  pipe(points, r, hex, end = r) {
    const n = points.length - 1
    const lengths = points.slice(1).map((p, i) => hypot(...p.map((v, k) => v - points[i][k])))
    const all = lengths.reduce((a, b) => a + b)
    let run = 0
    points.slice(1).forEach((p, i) => { this.bar(points[i], p, r + ((end - r) * i) / n, hex, 8, r + ((end - r) * (i + 1)) / n, [run, all - run - lengths[i] + (this.lit < 0 ? FAR : 0)]); run += lengths[i] })
    points.slice(1, -1).forEach((p, i) => this.add(new SphereGeometry(r + ((end - r) * (i + 1)) / n, 8, 6), hex, p, undefined, undefined, r))
    return this
  }

  /** Bare faces, four corners each, anticlockwise from outside. No lines. */
  quads(list, hex) {
    const f = new Faces()
    for (const four of list) {
      const [a, b, c] = four.map((v) => new Vector3(...v))
      const n = b.sub(a).cross(c.sub(a)).normalize().toArray()
      for (const i of [0, 1, 2, 0, 2, 3]) f.corner(four[i], n, [FAR, FAR, FAR, FAR])
    }
    return this.add(f.build(), hex)
  }

  /** A long piece of masonry that may bend: `rows` are slices of it, [near top, far top, far foot, near foot]. */
  course(rows, top, side) {
    const [tops, sides] = [new Faces(), new Faces()]
    const span = (p, q) => hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
    const run = [0]
    rows.slice(1).forEach((q, i) => run.push(run[i] + span(q[0], rows[i][0])))
    const all = run.at(-1)
    const face = (f, four, cells) => {
      const [a, b, c] = four.map((v) => new Vector3(...v))
      const n = b.sub(a).cross(c.sub(a)).normalize().toArray()
      for (const i of [0, 1, 2, 0, 2, 3]) f.corner(four[i], n, cells[i])
    }
    rows.slice(1).forEach((q, i) => {
      const p = rows[i]
      const [s, e] = [run[i], run[i + 1]]
      const wide = span(p[0], p[1])
      const at = (d, up, tall) => [d, all - d, up, tall - up]
      face(tops, [p[0], p[1], q[1], q[0]], [at(s, 0, wide), at(s, wide, wide), at(e, wide, wide), at(e, 0, wide)])
      const [hp, hq] = [span(p[1], p[2]), span(q[1], q[2])]
      face(sides, [p[1], p[2], q[2], q[1]], [at(s, hp, hp), at(s, 0, hp), at(e, 0, hq), at(e, hq, hq)])
      face(sides, [p[0], q[0], q[3], p[3]], [at(s, hp, hp), at(e, hq, hq), at(e, 0, hq), at(s, 0, hp)])
    })
    for (const [four, k] of [[rows[0].toReversed(), 0], [rows.at(-1), 1]]) {
      const [w, h] = [span(rows.at(-k)[0], rows.at(-k)[1]), span(rows.at(-k)[1], rows.at(-k)[2])]
      face(sides, four, k ? [[0, w, h, 0], [w, 0, h, 0], [w, 0, 0, h], [0, w, 0, h]] : [[0, w, 0, h], [w, 0, 0, h], [w, 0, h, 0], [0, w, h, 0]])
    }
    return this.add(tops.build(), top).add(sides.build(), side)
  }

  /** A boulder: a ball pushed about by slow waves. */
  rock(r, hex, at, scale, turn) {
    const g = new SphereGeometry(r, 11, 8)
    const p = g.getAttribute('position')
    const s = this.count * 2.4
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i) / r, p.getY(i) / r, p.getZ(i) / r]
      const k = 1 + 0.13 * sin(x * 2.6 + s) + 0.12 * sin(y * 3.1 + z * 2.2 + s) + 0.07 * sin(z * 5 + x * 4 - s)
      p.setXYZ(i, x * r * k, y * r * k, z * r * k)
    }
    return this.add(g, hex, at, turn, scale, r)
  }

  geometry() {
    const merged = mergeGeometries(this.parts)
    this.parts = []
    return merged
  }

  mesh({ cast = true, receive = true, material = solid } = {}) {
    const mesh = new Mesh(this.geometry(), material)
    mesh.castShadow = cast
    mesh.receiveShadow = receive
    return mesh
  }
}
const max7 = (n) => Math.max(7, n)
