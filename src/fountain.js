import { AdditiveBlending, BoxGeometry, Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Batch } from './batch.js'
import { heightAt } from './ground.js'
import { blot, box, C, canvas, line, on, random, rod } from './ink.js'
import { drawn, sheet } from './paint.js'
import { FOUNTAIN, toWorld } from './plan.js'
import { halo } from './sky.js'

/** Hand-cut tiles, a quarter of a metre each. */
function tiles() {
  const c = canvas(512, 512)
  on(c.getContext('2d'), () => {
    const r = random(14)
    box(0, 0, 512, 512, '#275a72')
    const tones = ['#6fb3b8', '#5a9fae', '#83c4bd', '#4c8ca3', '#75a9c4']
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const [x, y] = [i * 64, j * 64]; const o = () => r() * 5 - 2.5; blot(`M${x + 4 + o()} ${y + 4 + o()}L${x + 60 + o()} ${y + 4 + o()}L${x + 60 + o()} ${y + 60 + o()}L${x + 4 + o()} ${y + 60 + o()}Z`, tones[(i * 5 + j * 3 + ((i * j) % 4)) % 5]); if (r() < 0.4) rod(`M${x + 14} ${y + 16 + r() * 26}l${18 + r() * 16} -4`, 5, '#c2ebe166') }
  })
  return drawn(c, { repeat: true })
}

function streaks(base = '#8fe0dc') {
  const c = canvas(256, 256)
  on(c.getContext('2d'), () => {
    const r = random(6)
    box(0, 0, 256, 256, base)
    for (let i = 0; i < 30; i++) { const [x, y, h] = [10 + r() * 236, r() * 256, 24 + r() * 60]; for (const o of [0, -256]) rod(`M${x} ${y + o}q${r() * 6 - 3} ${h / 2} 0 ${h}`, 4 + r() * 7, i % 4 ? C.paper : '#2fa9b5') }
    for (const x of [3, 253]) line(`M${x} 0V256`, 6)
  })
  return drawn(c, { repeat: true })
}

// Left, right, bottom, top, back, front in metres, read off photos of 2014 and 2025.
const CORE = [[-0.95, 1, 0, 1.75, -0.85, 0.75], [-0.95, 0.6, 1.75, 3.45, -0.75, 0.75], [0.95, 1.4, 0, 1.25, -0.6, 0.2]]
const TRAYS = [
  [-1.55, 1.3, 3.48, 3.92, -1.3, 1.3], [0.35, 2.45, 3.02, 3.4, -0.15, 1.25], [-2.65, -0.5, 2.22, 2.66, -0.1, 1.3], [-1.75, -0.6, 2.68, 3.08, -1.25, -0.1],
  [-0.95, 1.45, 1.74, 2.12, -1.1, 1.4], [0.85, 2.65, 1.25, 1.7, -1.35, 0.35], [-2.75, -0.9, 0.78, 1.14, -0.75, 0.75], [-2.55, 0.2, 0, 0.55, 0.3, 2.5],
]
// Where water leaves one tray for the next: middle, width, from, to, and the side it falls from.
const FALLS = [
  [[-1.2, 1.32], 0.55, 3.86, 2.62, 'front'], [[0.75, 1.32], 0.7, 3.86, 3.4, 'front'], [[2.47, 0.5], 0.9, 3.34, 1.66, 'right'], [[-2.67, 0.35], 0.6, 2.6, 1.1, 'left'],
  [[-1.7, 1.32], 0.8, 2.6, 0.5, 'front'], [[0.3, 1.42], 0.9, 2.06, 0.04, 'front'], [[2.67, -0.5], 0.8, 1.64, 0.04, 'right'], [[-2.77, 0], 0.7, 1.08, 0.04, 'left'], [[1.75, -1.37], 0.8, 1.64, 0.04, 'back'],
]
const SIDES = { front: [0, 1, 0], back: [0, -1, Math.PI], right: [1, 0, Math.PI / 2], left: [-1, 0, -Math.PI / 2] }

function slab([left, right, bottom, top, back, front]) {
  const [w, h, d] = [right - left, top - bottom, front - back]
  const g = new BoxGeometry(w, h, d)
  const uv = g.getAttribute('uv')
  const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]
  for (let i = 0; i < uv.count; i++) { const [u, v] = faces[Math.floor(i / 4)]; uv.setXY(i, (uv.getX(i) * u) / 2, (uv.getY(i) * v) / 2) }
  return g.translate((left + right) / 2, (bottom + top) / 2, (back + front) / 2)
}
const flat = ([left, right, , top, back, front], y, inset) => new PlaneGeometry(right - left - inset, front - back - inset).rotateX(-Math.PI / 2).translate((left + right) / 2, y ?? top + 0.012, (back + front) / 2)

/** The tiled fountain in the middle of the square: stacked trays that spill into each other, lit blue at night. */
export function fountain() {
  const [x, z] = toWorld(FOUNTAIN)
  const group = new Group()
  group.position.set(x, heightAt(x, z), z)
  group.rotation.y = -0.25
  const map = tiles()
  const stone = new Mesh(mergeGeometries(TRAYS.map(slab)), sheet(map, { shaded: true }))
  const core = new Mesh(mergeGeometries(CORE.map(slab)), sheet(map, { shaded: true, extra: 'c = mix(c, p.rgb * vec3(.35, .85, 1.6), uDark * .8);' }))
  stone.castShadow = core.castShadow = stone.receiveShadow = core.receiveShadow = true

  const b = new Batch()
  b.box(6.6, 0.05, 6.6, '#4b5f86', [0, 0.03, 0])
  for (let i = 0; i < 26; i++) b.box(6.4, 0.012, 0.05, '#7f93b8', [0, 0.06, -3.15 + i * 0.252])
  const grate = b.mesh({ cast: false, receive: true })

  // Ink along every tray, so the tiles hold together.
  const rims = new Batch()
  for (const [left, right, , top, back, front] of [...TRAYS, ...CORE]) { const [w, d] = [right - left, front - back]; for (const [x, z, long, turn] of [[(left + right) / 2, front, w, 0], [(left + right) / 2, back, w, 0], [left, (back + front) / 2, d, 1], [right, (back + front) / 2, d, 1]]) rims.box(turn ? 0.07 : long + 0.07, 0.07, turn ? long + 0.07 : 0.07, C.mint, [x, top, z]) }
  const bright = (off, on) => ({ extra: `c = mix(p.rgb * ${off} * uLight, vec3(${on}), uDark);` })
  const surface = canvas(8, 8)
  on(surface.getContext('2d'), () => box(0, 0, 8, 8, '#fff'))
  const plain = drawn(surface)
  const pools = new Mesh(mergeGeometries([...TRAYS.map((t) => flat(t, undefined, 0.24)), ...[[-2.95, -1, 0, 0, -2.9, -1.2], [1.1, 2.95, 0, 0, 0.9, 2.9], [1.2, 2.95, 0, 0, -2.9, -1.6]].map((t) => flat(t, 0.075, 0))]), sheet(plain, bright('vec3(.3, .78, .8)', '.05, .42, .95')))
  // the light sits under each tray
  const under = new Mesh(mergeGeometries(TRAYS.slice(0, 7).map((t) => flat(t, t[2] - 0.012, 0.06).rotateX(0))), sheet(plain, bright('vec3(.12, .3, .42)', '.02, .3, .95')))
  const falling = sheet(streaks(), { lit: 0.5 })
  const sheets = new Mesh(mergeGeometries(FALLS.map(([[fx, fz], width, from, to, side]) => {
    const [ox, oz, turn] = SIDES[side]
    return new PlaneGeometry(width, from - to, 1, 4).rotateY(turn).translate(fx + ox * 0.03, (from + to) / 2, fz + oz * 0.03)
  })), falling)
  const foam = new Batch()
  foam.lit = 0.35
  for (const [r, y, o] of [[0.2, 3.98, 0], [0.17, 4.14, 0.05], [0.13, 4.3, -0.03], [0.085, 4.43, 0.02], [0.1, 4, 0.2], [0.1, 4, -0.2]]) foam.ball(r, C.paper, [-0.12 + o, y, o * 0.6], [1, 1.2, 1], 10)
  for (const [[fx, fz], width, , to, side] of FALLS) for (let k = 0; k < 5; k++) { const [ox, oz] = SIDES[side]; foam.ball(0.09, C.paper, [fx + ox * 0.08 + (k / 4 - 0.5) * width * Math.abs(oz), to + 0.03, fz + oz * 0.08 + (k / 4 - 0.5) * width * Math.abs(ox)], [1.2, 0.55, 1.2], 7) }
  const froth = foam.mesh({ cast: false })
  const light = new Mesh(new PlaneGeometry(15, 15).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0x1580ff, map: halo(), transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0 }))
  light.position.y = 0.09
  group.add(stone, core, rims.mesh(), grate, pools, under, sheets, froth, light)
  group.userData.update = (t, dark) => {
    falling.uniforms.uFlow.value = t * 0.9
    light.material.opacity = dark * 0.5
  }
  return group
}
