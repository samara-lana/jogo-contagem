import { AdditiveBlending, BoxGeometry, CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Batch, toon } from './batch.js'
import { heightAt } from './ground.js'
import { glow, halo } from './night.js'
import { FOUNTAIN, toWorld } from './plan.js'

/** Grey slate tiles, a quarter of a metre each. */
function tiles() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const c = canvas.getContext('2d')
  c.fillStyle = '#c3cbc8'
  c.fillRect(0, 0, 256, 256)
  const tones = ['#8b9896', '#7d8b8a', '#95a19d', '#84918d', '#768583', '#8f9b94']
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = tones[(i * 5 + j * 3 + ((i * j) % 4)) % 6]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30) }
  const map = new CanvasTexture(canvas)
  map.wrapS = map.wrapT = RepeatWrapping
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  return map
}

export function streaks(ground = '#c7efe8') {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const c = canvas.getContext('2d')
  c.fillStyle = ground
  c.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 64; i++) { c.fillStyle = i % 3 ? 'rgba(255,255,255,.95)' : 'rgba(120,190,205,.7)'; c.fillRect((i * 47) % 128, (i * 41) % 128, 2 + (i % 3), 16 + (i % 5) * 7) }
  const map = new CanvasTexture(canvas)
  map.wrapT = map.wrapS = RepeatWrapping
  map.colorSpace = SRGBColorSpace
  return map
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
  const stone = new Mesh(mergeGeometries(TRAYS.map(slab)), toon({ map }))
  const core = new Mesh(mergeGeometries(CORE.map(slab)), toon({ map, emissive: 0x0d7fe0, emissiveIntensity: 0 }))
  stone.castShadow = core.castShadow = stone.receiveShadow = core.receiveShadow = true

  const b = new Batch()
  b.box(6.6, 0.05, 6.6, 0x596062, [0, 0.03, 0])
  for (let i = 0; i < 26; i++) b.box(6.4, 0.012, 0.05, 0x747d80, [0, 0.06, -3.15 + i * 0.252])
  const grate = b.mesh({ cast: false, receive: true })

  const shine = glow(0xa6dde6, 0x35b4ff)
  const pools = new Mesh(mergeGeometries([...TRAYS.map((t) => flat(t, undefined, 0.24)), ...[[-2.95, -1, 0, 0, -2.9, -1.2], [1.1, 2.95, 0, 0, 0.9, 2.9], [1.2, 2.95, 0, 0, -2.9, -1.6]].map((t) => flat(t, 0.075, 0))]), shine)
  // the light sits under each tray
  const under = new Mesh(mergeGeometries(TRAYS.slice(0, 7).map((t) => flat(t, t[2] - 0.012, 0.06).rotateX(0))), glow(0x5c6a6a, 0x1c8dff, { side: DoubleSide }))
  const flow = streaks()
  const sheets = new Mesh(mergeGeometries(FALLS.map(([[fx, fz], width, from, to, side]) => {
    const [ox, oz, turn] = SIDES[side]
    return new PlaneGeometry(width, from - to, 1, 4).rotateY(turn).translate(fx + ox * 0.03, (from + to) / 2, fz + oz * 0.03)
  })), glow(0xffffff, 0x8fd4ff, { map: flow, side: DoubleSide, transparent: true, opacity: 0.86 }))
  const foam = new Batch()
  for (const [r, y, o] of [[0.2, 3.98, 0], [0.17, 4.14, 0.05], [0.13, 4.3, -0.03], [0.085, 4.43, 0.02], [0.1, 4, 0.2], [0.1, 4, -0.2]]) foam.ball(r, 0xffffff, [-0.12 + o, y, o * 0.6], [1, 1.2, 1], 10)
  for (const [[fx, fz], width, , to, side] of FALLS) for (let k = 0; k < 5; k++) { const [ox, oz] = SIDES[side]; foam.ball(0.09, 0xffffff, [fx + ox * 0.08 + (k / 4 - 0.5) * width * Math.abs(oz), to + 0.03, fz + oz * 0.08 + (k / 4 - 0.5) * width * Math.abs(ox)], [1.2, 0.55, 1.2], 7) }
  const froth = foam.mesh({ cast: false, material: glow(0xffffff, 0xa8deff) })
  const light = new Mesh(new PlaneGeometry(15, 15).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0x1580ff, map: halo(), transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0 }))
  light.position.y = 0.09
  group.add(stone, core, grate, pools, under, sheets, froth, light)
  group.userData.update = (t, dark) => {
    flow.offset.y = t * 0.9
    froth.scale.y = 1 + Math.sin(t * 17) * 0.012
    core.material.emissiveIntensity = dark * 0.62
    light.material.opacity = dark * 0.5
  }
  return group
}
