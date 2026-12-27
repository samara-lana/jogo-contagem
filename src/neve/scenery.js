import { BufferAttribute, BufferGeometry, Color, Group, InstancedMesh, Matrix4, Mesh, Quaternion, SphereGeometry, Vector3 } from 'three'
import { Batch, toon } from '../batch.js'
import { CABLE, cable, GOAL, ground, HALF, height, middle, POST, POSTS, random, SPAN } from './course.js'
import { town } from './dust.js'

const CONCRETE = 0xa9a39a
const WALLS = [0xe9c46a, 0x8ecae6, 0xf4a3a0, 0xa7c99a, 0xf1e3c6, 0xd98f5c, 0xb7a6d6, 0xf7f0df]
const TILE = [0xb5492e, 0xa8432b, 0xc05a37]
const pick = (list) => list[Math.floor(random() * list.length)]

function hill() {
  const columns = [-150, -90, -55, -34, -24, -18, -14, -11, -9, -7.5, -6, -4, -2, 0, 2, 4, 6, 7.5, 9, 11, 14, 18, 24, 34, 55, 90, 150]
  const rows = []
  for (let s = -90; s <= GOAL + 260; s += 3) rows.push(s)
  const points = []
  const colors = []
  const faces = []
  const earth = new Color(0xb8674a)
  const grass = new Color(0x6f9c48)
  const c = new Color()
  rows.forEach((s, i) => columns.forEach((rel, j) => {
    points.push(middle(s) + rel, height(s, rel), -s)
    const edge = Math.min(1, Math.max(0, (Math.abs(rel) - HALF + 0.5) / 2))
    c.copy(earth).lerp(grass, edge).offsetHSL(0, 0, (random() - 0.5) * 0.035).toArray(colors, colors.length)
    if (i && j) {
      const [a, b, d, e] = [(i - 1) * columns.length + j - 1, (i - 1) * columns.length + j, i * columns.length + j - 1, i * columns.length + j]
      faces.push(a, b, d, b, e, d)
    }
  }))
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  const mesh = new Mesh(geometry, town)
  mesh.receiveShadow = true
  return mesh
}

/** Two sloping sheets and the wall triangles that close them. */
function gable(b, w, d, h, y, hex, wall) {
  const slope = Math.atan2(h, w / 2)
  const sheet = Math.hypot(w / 2, h) + 0.45
  for (const side of [-1, 1]) b.box(sheet, 0.14, d + 0.8, hex, [side * (w / 4 + 0.12), y + h / 2 - 0.02, 0], [0, 0, -side * slope])
  const tri = new BufferGeometry()
  const p = []
  for (const z of [d / 2, -d / 2]) {
    const corners = [[-w / 2, y, z], [w / 2, y, z], [0, y + h, z]]
    p.push(...(z > 0 ? corners : corners.reverse()).flat())
  }
  tri.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  tri.computeVertexNormals()
  b.add(tri, wall)
}

function house(b) {
  const w = 5.6 + random() * 2.4
  const d = 6 + random() * 3
  const h = 2.9
  const wall = pick(WALLS)
  b.box(w, h + 4, d, wall, [0, h / 2 - 2, 0])
  b.box(w + 0.06, 0.5, d + 0.06, 0x8b5a44, [0, 0.2, 0])
  gable(b, w, d, 1.3 + random() * 0.5, h, pick(TILE), wall)
  // The front faces local +x, towards the piste.
  const x = w / 2 + 0.02
  b.box(0.08, 2, 0.9, 0x5a3b2a, [x, 1.05, -d * 0.02])
  for (const z of [-d * 0.3, d * 0.28]) {
    b.box(0.1, 1.15, 1.3, 0xfaf6ec, [x, 1.6, z]).box(0.12, 0.95, 1.1, 0x3d6b80, [x + 0.01, 1.6, z]).box(0.16, 0.95, 0.07, 0xfaf6ec, [x + 0.01, 1.6, z])
  }
  if (random() > 0.5) b.tube(0.55, 0.5, 0.9, 0x9aa3a8, [-w * 0.2, h + 1.7, d * 0.2], undefined, 12)
  if (random() > 0.4) b.bar([w * 0.1, h + 0.8, -d * 0.3], [w * 0.1, h + 3.4, -d * 0.3], 0.03, 0x6d7377).bar([w * 0.1, h + 3.2, -d * 0.3 - 0.6], [w * 0.1, h + 3.2, -d * 0.3 + 0.6], 0.025, 0x6d7377)
}

function tree(b, x, y, z, size) {
  b.from(0, 0, 0).tube(0.12 * size, 0.2 * size, 1.9 * size, 0x74503a, [x, y + 0.9 * size, z], undefined, 7)
  for (const [dx, dy, dz, r] of [[0, 2.5, 0, 1.15], [0.75, 2.1, 0.3, 0.8], [-0.65, 2.15, -0.35, 0.85]]) b.rock(r * size, random() > 0.5 ? 0x4e8b3c : 0x5d9a44, [x + dx * size, y + dy * size, z + dz * size], [1, 0.86, 1], [random() * 3, random() * 3, 0])
}

function neighbourhood() {
  const group = new Group()
  let b = new Batch()
  for (let s = -40, n = 0; s < GOAL - 55; s += 11, n++) {
    for (const side of [-1, 1]) {
      for (const [row, chance] of [[13.5, 0.86], [27, 0.75], [42, 0.55]]) {
        const rel = side * (row + random() * 2)
        const at = s + random() * 3
        const [x, y, z] = [middle(at) + rel, height(at, rel), -at]
        if (random() < chance) { b.from(x, y, z, side > 0 ? Math.PI : 0); house(b) } else tree(b, x, y, z, 1.1 + random() * 0.7)
      }
      if (random() > 0.62) { const rel = side * 8.6; tree(b, middle(s + 6) + rel, height(s + 6, rel), -(s + 6), 0.9 + random() * 0.4) }
    }
    if (n % 9 === 8) { b.from(); group.add(b.mesh({ material: town, receive: true })); b = new Batch() }
  }
  // The rest of the town, down on the flat.
  const floor = height(GOAL + 200, 0)
  b.from()
  for (let i = 0; i < 240; i++) {
    const a = random() * Math.PI * 2
    const far = 130 + random() * 420
    const [x, z] = [Math.cos(a) * far, -GOAL - 90 + Math.sin(a) * far * 0.8]
    if (z > -GOAL - 10) continue
    const w = 8 + random() * 14
    const h = 4 + random() * 7
    b.box(w, h, w * 0.8, pick(WALLS), [x, floor + h / 2, z]).box(w + 0.8, 0.8, w * 0.8 + 0.8, pick(TILE), [x, floor + h, z])
  }
  group.add(b.mesh({ material: town, cast: false }))
  const far = new Batch()
  far.box(3200, 1, 2200, 0x86a765, [0, floor - 0.9, -GOAL - 1100])
  for (let i = 0; i < 11; i++) far.ball(160 + random() * 120, i % 2 ? 0x7ba06a : 0x6f9668, [-900 + i * 180, floor - 60, -GOAL - 760 - random() * 160], [1.5, 0.62, 0.7], 14)
  group.add(far.mesh({ material: town, cast: false }))
  return group
}

/** Concrete T of the cableway, with the row of openings the real ones still have. */
function post(b, s) {
  b.from(0, ground(s, 0), -s)
  for (const side of [-1, 1]) b.bar([side * 0.5, -1.5, 0], [side * 0.3, POST - 0.5, 0], 0.2, CONCRETE, 5)
  for (let i = 0; i < 9; i++) b.box(0.95 - i * 0.045, 0.34, 0.36, CONCRETE, [0, 0.5 + i * 1.35, 0])
  b.box(0.9, 4.2, 0.4, CONCRETE, [0, POST - 2.4, 0])
  b.box(3, 0.5, 0.55, CONCRETE, [0, POST - 0.25, 0])
  for (const side of [-1, 1]) b.box(1.3, 0.42, 0.55, CONCRETE, [side * 1.95, POST - 0.12, 0], [0, 0, side * 0.16]).tube(0.22, 0.22, 0.3, 0x51575c, [side * CABLE, POST + 0.14, 0], [Math.PI / 2, 0, 0], 10)
}

export function bucket(full) {
  const b = new Batch()
  const rust = 0x8f4f33
  b.add(trough(), rust)
  b.box(0.1, 0.12, 2.1, 0x6f3b26, [0.78, -2.02, 0]).box(0.1, 0.12, 2.1, 0x6f3b26, [-0.78, -2.02, 0])
  for (const z of [-1, 1]) b.bar([0, -0.55, 0], [0, -2.1, z], 0.06, 0x474d52)
  b.bar([0, 0.1, 0], [0, -0.6, 0], 0.08, 0x474d52).tube(0.24, 0.24, 0.16, 0x3c4146, [0, 0.12, 0], [0, 0, Math.PI / 2], 10)
  if (full) for (const [x, y, z, r] of [[0, -2, 0, 0.6], [0.3, -1.95, 0.6, 0.42], [-0.3, -1.95, -0.55, 0.45], [0.25, -1.85, -0.3, 0.38]]) b.rock(r, 0xd9d3c4, [x, y, z], [1, 0.75, 1], [x * 4, z * 3, 0])
  return b
}
function trough() {
  const [t, l, d] = [0.8, 1.05, 0.45]
  const [top, low] = [-2, -3.1]
  const v = [[-t, top, l], [t, top, l], [t, top, -l], [-t, top, -l], [-d, low, l * 0.75], [d, low, l * 0.75], [d, low, -l * 0.75], [-d, low, -l * 0.75]]
  const quads = [[4, 5, 1, 0], [5, 6, 2, 1], [6, 7, 3, 2], [7, 4, 0, 3], [7, 6, 5, 4], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(quads.flatMap(([a, b, c, e]) => [a, b, c, a, c, e].flatMap((i) => v[i]))), 3))
  g.computeVertexNormals()
  return g
}

const GAP = 23
const COUNT = Math.floor((SPAN * (POSTS.length - 1)) / GAP)
function cableway() {
  const group = new Group()
  const b = new Batch()
  for (const s of POSTS) post(b, s)
  b.from()
  for (const side of [-CABLE, CABLE]) {
    for (let s = POSTS[0]; s < POSTS.at(-1); s += SPAN / 8) b.bar([side, cable(s), -s], [side, cable(s + SPAN / 8 - 0.001), -s - SPAN / 8], 0.045, 0x3c4146, 4)
  }
  group.add(b.mesh({ material: town }))
  const lines = [[CABLE, 1, true], [-CABLE, -1, false]].map(([x, way, full]) => {
    const mesh = new InstancedMesh(bucket(full).geometry(), town, COUNT)
    mesh.castShadow = true
    mesh.frustumCulled = false
    group.add(mesh)
    return { mesh, x, way }
  })
  const total = COUNT * GAP
  const m = new Matrix4()
  group.userData.run = (t) => {
    for (const { mesh, x, way } of lines) {
      for (let i = 0; i < COUNT; i++) {
        const s = POSTS[0] + ((((i * GAP + way * t * 5) % total) + total) % total)
        mesh.setMatrixAt(i, m.makeTranslation(x, cable(s), -s))
      }
      mesh.instanceMatrix.needsUpdate = true
    }
  }
  return group
}

/** Left to right as seen from Avenida General David Sarnoff: tall, short, short, tall. */
export const CHIMNEYS = [[-20, 0, 78, 3.6], [-6, 9, 58, 2.7], [6, 2, 61, 2.7], [27, 6, 72, 3.2]].map(([x, z, h, r]) => ({ x: middle(GOAL) + x, z: -GOAL - 92 - z, y: height(GOAL + 92, 0), h, r }))

function factory() {
  const b = new Batch()
  const y = CHIMNEYS[0].y
  const cx = middle(GOAL)
  for (const { x, z, h, r } of CHIMNEYS) {
    b.from(x, y, z)
    b.tube(r * 0.66, r, h, 0xd2944f, [0, h / 2, 0], undefined, 20)
    for (let i = 1; i < 9; i++) b.tube(r * (1 - 0.34 * (i / 9)) + 0.05, r * (1 - 0.34 * (i / 9)) + 0.05, 0.35, 0xb97a3d, [0, (h * i) / 9, 0], undefined, 20)
    b.tube(r * 0.82, r * 0.7, 1.4, 0xb97a3d, [0, h - 0.7, 0], undefined, 20).tube(r * 0.6, r * 0.6, 0.1, 0x2b2422, [0, h + 0.03, 0], undefined, 16)
    b.box(r * 2.6, 5, r * 2.6, 0xe7dcc6, [0, 2.5, 0])
  }
  b.from(cx, y, -GOAL - 92)
  b.box(64, 9, 16, 0xe2d6bd, [4, 4.5, -26]).box(66, 0.8, 18, 0xa8432b, [4, 9.2, -26])
  for (let x = -26; x <= 34; x += 5) b.box(2.6, 2.4, 0.3, 0x4a6470, [x, 5.6, -17.9])
  for (const x of [-46, -36]) b.tube(4.6, 4.6, 21, 0xd8d0c0, [x, 10.5, -10], undefined, 18).cone(4.9, 3, 0xbdb4a4, [x, 22.4, -10], undefined, 18)
  b.box(9, 15, 9, 0xcfc4ac, [44, 7.5, -12]).box(10, 0.8, 10, 0x8c8577, [44, 15.3, -12])
  b.tube(1.9, 1.9, 34, 0x8a5a44, [-6, 7, 12], [0, 0, 1.5], 14)
  for (const x of [-20, -6, 8]) b.box(1.6, 6.4, 3.4, 0xb7ad9c, [x, 3, 12])
  b.box(8, 8, 8, CONCRETE, [-middle(GOAL), 4, 26])
  return b.mesh({ material: town })
}

const PUFFS = 26
export function smoke() {
  const mesh = new InstancedMesh(new SphereGeometry(1, 10, 8), toon({ color: 0xe9e4da }), PUFFS * CHIMNEYS.length)
  mesh.frustumCulled = false
  const m = new Matrix4()
  const q = new Quaternion()
  const at = new Vector3()
  const scale = new Vector3()
  /** `flow[i]` is how much chimney i still smokes, 1 to 0. */
  mesh.userData.run = (t, flow) => {
    CHIMNEYS.forEach((c, i) => {
      for (let k = 0; k < PUFFS; k++) {
        const life = (t * 0.075 + k / PUFFS + i * 0.013) % 1
        const wobble = Math.sin(k * 5.1 + i * 2)
        at.set(c.x + life * 52 + wobble * 5 * life, c.y + c.h + 2 + life * 46 + Math.cos(k * 3.7) * 4 * life, c.z + life * 60 + Math.sin(k * 2.3) * 6 * life)
        const gone = flow[i]
        scale.setScalar(Math.max(0.001, (2.2 + life * 11) * gone * Math.min(1, (1 - life) * 4)))
        mesh.setMatrixAt(i * PUFFS + k, m.compose(at, q, scale))
      }
    })
    mesh.instanceMatrix.needsUpdate = true
  }
  return mesh
}

export function scenery() {
  const group = new Group()
  const line = cableway()
  group.add(hill(), neighbourhood(), line, factory())
  group.userData.run = line.userData.run
  return group
}
