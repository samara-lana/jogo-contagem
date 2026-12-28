import { Mesh, MeshBasicMaterial, SphereGeometry, Group } from 'three'
import { Batch, toon } from './batch.js'
import { heightAt } from './ground.js'
import { OLD_COUPLE } from './obstacles.js'
import { person, still } from './people.js'
import { HOT_DOG, STREET, toWorld } from './plan.js'
import { sign } from './scenery.js'

const QUEUE = [
  { h: 1.74, skin: 1, top: 0xf2efe6, bottom: 0x3f5f8f }, { h: 1.62, skin: 2, hairStyle: 'long', top: 0x7a4f86, bottom: 0x9b7348, trousers: false },
  { h: 1.12, head: 0.19, skin: 1, hairStyle: 'curly', top: 0xf0b23a, bottom: 0x2f6fae, trousers: false }, { h: 1.78, skin: 0, top: 0xb9322f, bottom: 0x24272e, cap: 0x1f2a44 },
  { h: 1.66, skin: 4, hairStyle: 'bun', hairColor: 0x6b3d1e, top: 0x2f8f6b, bottom: 0x2e3440 }, { h: 1.7, skin: 3, hairStyle: 'curly', top: 0x23252b, bottom: 0x4b5b7a },
  { h: 1.76, skin: 1, hairColor: 0x8c8c8c, top: 0xd9d3c4, bottom: 0x5b4a39 }, { h: 1.6, skin: 2, hairStyle: 'long', hairColor: 0x3a2016, top: 0xe85a7a, bottom: 0x24272e },
  { h: 1.2, head: 0.19, skin: 3, hairStyle: 'pigtails', top: 0xf6f4ee, bottom: 0x1f4f8f, trousers: false }, { h: 1.8, skin: 0, top: 0x2f6fae, bottom: 0x8a8578, trousers: false },
  { h: 1.68, skin: 4, hairStyle: 'short', top: 0x4c8f3f, bottom: 0x3d4a63 },
]

const SHIRTS = [0xf08a62, 0x3aa0a0, 0xf6f4ee, 0x6d4fa0, 0xd8b23a, 0x35506e, 0xc23a35]

/** Toninho's cart as it stands in the square at night: steel, yellow scalloped awning, and the queue. */
export function hotDog() {
  const [x, z] = toWorld(HOT_DOG)
  const [p, q] = STREET.map(toWorld)
  const group = new Group()
  // Local z looks at the track, local x back along the queue.
  group.position.set(x, heightAt(x, z) + 0.02, z)
  group.rotation.y = Math.atan2(q[1] - p[1], -(q[0] - p[0]))

  const b = new Batch()
  const steel = 0xc3c8cc
  b.box(1.9, 0.72, 0.85, steel, [0, 0.68, 0]).box(2.05, 0.06, 1, 0xe3e6e8, [0, 1.06, 0])
  for (const o of [-0.46, 0.46]) b.box(0.8, 0.56, 0.02, 0xa9afb4, [o, 0.68, 0.44]).box(0.04, 0.2, 0.03, 0x6d7378, [o + 0.3, 0.7, 0.46])
  b.box(0.95, 0.5, 0.05, 0xd9c48a, [-0.42, 1.36, 0.42], [-0.35, 0, 0]).box(0.6, 0.2, 0.5, 0xeef1f2, [0.55, 1.18, 0])
  for (const [i, paint] of [0xd3261f, 0xe9b21c, 0xd3261f, 0x5c9a3a].entries()) b.tube(0.045, 0.055, 0.24, paint, [0.3 + i * 0.16, 1.4, 0.1]).cone(0.03, 0.08, paint, [0.3 + i * 0.16, 1.55, 0.1])
  for (const wx of [-0.75, 0.75]) b.ring(0.2, 0.045, 0x24262a, [wx, 0.22, 0.4])
  for (const px of [-0.92, 0.92]) for (const pz of [-0.4, 0.4]) b.bar([px, 1.05, pz], [px, 2.3, pz], 0.025, 0x8d9398)
  // crate, buckets and bin beside the cart
  b.box(0.7, 0.32, 0.45, 0x24221f, [-1.6, 0.5, -0.3]).tube(0.17, 0.14, 0.34, 0xf2ead0, [-1.75, 0.17, -0.3]).tube(0.17, 0.14, 0.34, 0xf2ead0, [-1.4, 0.17, -0.3])
    .tube(0.16, 0.14, 0.3, 0xc9302a, [-1.45, 0.15, 0.25]).tube(0.26, 0.22, 0.7, 0x6b675f, [-2.1, 0.35, 0.4], undefined, 12)
  group.add(b.mesh({ receive: true }))

  const awning = new Batch()
  for (const [i, o] of [-0.72, 0, 0.72].entries()) awning.add(new SphereGeometry(0.78, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), i === 1 ? 0xffc21a : 0xf7b40e, [o, 2.28, 0], undefined, [1, 0.78, 1.18])
  awning.tube(0.92, 0.92, 0.04, 0xffdf80, [-0.6, 2.27, 0], undefined, 16).tube(0.92, 0.92, 0.04, 0xffdf80, [0.6, 2.27, 0], undefined, 16)
  for (let i = 0; i < 17; i++) for (const side of [-1, 1]) awning.ball(0.095, 0xffd34d, [-1.44 + i * 0.18, 2.24, side * 0.86], [1, 1, 0.3], 8)
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) awning.ball(0.095, 0xffd34d, [side * 1.48, 2.24, -0.72 + i * 0.18], [0.3, 1, 1], 8)
  group.add(awning.mesh({ material: toon({ vertexColors: true, emissive: 0xffb01a, emissiveIntensity: 0.3 }) }))
  // a string of lights from the cart to two poles, over the whole queue
  const poles = new Batch()
  const bulbs = new Batch()
  for (const px of [9.2, 17.6]) poles.tube(0.035, 0.045, 3.5, 0x6d7378, [px, 1.75, 1.45], undefined, 8)
  for (const [from, to] of [[1.4, 9.2], [9.2, 17.6]]) {
    const rope = (t) => [from + (to - from) * t, 3.45 - Math.sin(t * Math.PI) * 0.55, 1.45 - (from < 2 ? (1 - t) * 0.9 : 0)]
    for (let i = 0; i < 12; i++) poles.bar(rope(i / 12), rope((i + 1) / 12), 0.012, 0x2a2c30, 4)
    for (let i = 1; i < 14; i++) { const [bx, by, bz] = rope(i / 14); bulbs.ball(0.085, 0xffffff, [bx, by - 0.09, bz], undefined, 8) }
  }
  group.add(poles.mesh({ cast: false }), bulbs.mesh({ cast: false, material: new MeshBasicMaterial({ color: 0xffdf94 }) }))
  const lamp = new Mesh(new SphereGeometry(0.08, 10, 8), new MeshBasicMaterial({ color: 0xfff2c4 }))
  lamp.position.set(0, 2.05, 0.1)
  group.add(lamp)

  const board = sign('Hot Dog do Toninho', 3.9, 1.16, (c, w, h, text) => {
    c.fillStyle = '#c8201c'
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#ffd34d'
    c.lineWidth = 10
    c.strokeRect(8, 8, w - 16, h - 16)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = `italic 900 ${h * 0.29}px Sansita, Arial, sans-serif`
    c.fillStyle = '#ffd34d'
    c.fillText('O lendário', w / 2, h * 0.25)
    c.font = `italic 900 ${h * 0.46}px Sansita, Arial, sans-serif`
    c.fillStyle = '#7d0f10'
    c.fillText(text, w / 2 + 5, h * 0.64 + 6, w * 0.92)
    c.fillStyle = '#fff6da'
    c.fillText(text, w / 2, h * 0.64, w * 0.92)
  })
  board.position.set(0, 3.42, 0.3)
  group.add(board)

  const toninho = person({ h: 1.72, skin: 1, hairStyle: 'short', cap: 0x1c1c1f, top: 0xf5f1e6, bottom: 0x6f6350 })
  toninho.root.position.set(-0.35, 0, -0.85)
  group.add(toninho.root)
  Batch.coarse = true
  const helper = person({ h: 1.68, skin: 2, hairColor: 0x9a9a9a, top: 0xf5f1e6, bottom: 0x3a3d44 })
  helper.root.position.set(0.6, 0, -0.9)
  const line = Array.from({ length: 24 }, (_, i) => {
    const look = { ...QUEUE[i % QUEUE.length], skin: (i * 3 + 1) % 5, ...(i >= QUEUE.length && { top: SHIRTS[i % SHIRTS.length] }) }
    const someone = person(look)
    someone.root.position.set(i ? 1.05 + i * 0.7 : 0.5, 0, i ? 0.95 + Math.sin(i * 1.9) * 0.18 : 1.1)
    someone.root.rotation.y = i ? -Math.PI / 2 + Math.sin(i * 2.7) * 0.5 : Math.PI
    someone.arms.forEach(({ shoulder, elbow }, side) => { shoulder.rotation.x = -0.15 - ((i + side) % 3) * 0.2; elbow.rotation.x = -((i * 2 + side) % 3) * 0.6 })
    return someone
  })
  Batch.coarse = false
  group.add(still([helper, ...line]))
  // The old couple comes here once they stop walking.
  const couple = still(OLD_COUPLE.map((look, i) => {
    const p = person(look)
    p.root.position.set(1.05 + 24 * 0.7 + i * 0.1, 0, 0.75 + i * 0.62)
    p.root.rotation.y = -Math.PI / 2 + (i ? 0.45 : -0.45)
    return p
  }))
  couple.visible = false
  group.add(couple)
  group.userData.couple = couple
  group.userData.update = (t) => {
    toninho.arms.forEach(({ shoulder, elbow }, i) => { shoulder.rotation.x = -0.75 - Math.sin(t * 5 + i * 2.4) * 0.22; elbow.rotation.x = -0.75 })
  }
  return group
}
