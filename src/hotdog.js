import { Group, LatheGeometry, Mesh, PlaneGeometry, Vector2 } from 'three'
import { Actor } from './actor.js'
import { Batch } from './batch.js'
import { heightAt } from './ground.js'
import { blot, C, canvas, ink, letters, line, on, within } from './ink.js'
import { drawn, sheet } from './paint.js'
import { HOT_DOG, STREET, toWorld } from './plan.js'

const QUEUE = 24

/** O LENDÁRIO, and under it the name everybody came for. */
function board() {
  const c = canvas(1440, 440)
  on(c.getContext('2d'), (p) => {
    p.translate(720, 220); p.scale(3.9, 3.9)
    ink('M-178 -46L-60 -51L70 -47L178 -52L181 44L60 50L-80 46L-180 51Z', C.red, 5)
    blot('M-172 34L-40 38L90 36L176 32L176 42L60 46L-80 42L-174 46Z', C.wine)
    line('M-170 -38L-60 -43L70 -39L170 -44L173 36M-170 -38L-172 42', 2.6, C.yellow)
    letters('O LENDÁRIO', 0, -33, 112, 11, C.paper, 1.9)
    letters('HOT DOG', 0, -5, 214, 31, C.yellow, 2.5, { edge: 1.5, lean: 0.2, drop: 0.9 })
    letters('DO TONINHO', 0, 30, 236, 18, C.paper, 2.1, { lean: 0.1 })
    for (const i of [-1, 1]) within(143 * i, -12, 0.62 * i, 0.62, -0.2, () => { ink('M-34 2Q-34 -14 -18 -13L22 -13Q36 -12 34 4Q32 16 18 15L-20 16Q-34 15 -34 2Z', C.yellow, 4); ink('M-42 -3Q-42 -10 -32 -9L32 -10Q42 -10 42 -2Q40 6 30 5L-32 6Q-42 5 -42 -3Z', C.rust, 3.4); line('M-28 -3Q-20 -9 -12 -3T4 -3T20 -3T32 -4', 3, C.paper) })
  })
  const mesh = new Mesh(new PlaneGeometry(3.6, 1.1), sheet(drawn(c), { lit: 0.92 }))
  return mesh
}

/** Toninho's cart as it stands in the square at night: steel, yellow scalloped awning, and the queue. */
export function hotDog() {
  const [x, z] = toWorld(HOT_DOG)
  const [p, q] = STREET.map(toWorld)
  const group = new Group()
  // Local z looks at the track, local x back along the queue.
  group.position.set(x, heightAt(x, z) + 0.02, z)
  group.rotation.y = Math.atan2(q[1] - p[1], -(q[0] - p[0]))

  const b = new Batch()
  const steel = '#c9d2dc'
  b.box(1.9, 0.72, 0.85, steel, [0, 0.68, 0]).box(2.05, 0.06, 1, C.paper, [0, 1.06, 0])
  for (const o of [-0.46, 0.46]) b.box(0.8, 0.56, 0.02, C.red, [o, 0.68, 0.44]).box(0.04, 0.2, 0.03, C.yellow, [o + 0.3, 0.7, 0.46])
  b.box(0.7, 0.16, 0.5, C.mint, [0.52, 1.16, 0]).box(0.75, 0.05, 0.6, C.ink, [-0.4, 1.11, 0.05])
  for (let i = 0; i < 4; i++) b.pill(0.035, 0.26, C.red, [-0.64 + i * 0.15, 1.16, 0.08], [Math.PI / 2, 0, 0])
  for (const px of [-1, 1]) b.bar([px, 0, -1.42], [px, 2.3, -1.42], 0.03, C.brick)
  for (const [i, paint] of [C.red, C.yellow, C.red, C.leaf].entries()) b.tube(0.045, 0.055, 0.24, paint, [0.42 + i * 0.13, 1.34, 0.2]).cone(0.03, 0.08, paint, [0.42 + i * 0.13, 1.49, 0.2])
  for (const wx of [-0.75, 0.75]) b.ring(0.2, 0.045, C.ink, [wx, 0.22, 0.4])
  for (const px of [-0.92, 0.92]) for (const pz of [-0.4, 0.4]) b.bar([px, 1.05, pz], [px, 2.3, pz], 0.025, C.paper)
  // crate, buckets and bin beside the cart
  b.box(0.7, 0.32, 0.45, C.brick, [-1.6, 0.5, -0.3]).tube(0.17, 0.14, 0.34, C.paper, [-1.75, 0.17, -0.3]).tube(0.17, 0.14, 0.34, C.paper, [-1.4, 0.17, -0.3])
    .tube(0.16, 0.14, 0.3, C.red, [-1.45, 0.15, 0.25]).tube(0.26, 0.22, 0.7, C.plum, [-2.1, 0.35, 0.4], undefined, 12)
  group.add(b.mesh({ receive: true }))

  // Three swells of striped cloth with a scalloped hem, lit from below. No line but where each turns away.
  const awning = new Batch()
  awning.lit = 0.8
  const swell = [[0.86, 2.28], [0.83, 2.45], [0.72, 2.64], [0.5, 2.8], [0.24, 2.89], [0.01, 2.92]].map(([x, y]) => new Vector2(x, y))
  for (const [i, o] of [-0.72, 0, 0.72].entries()) for (let k = 0; k < 12; k++) awning.add(new LatheGeometry(swell, 2, (k / 12) * Math.PI * 2, Math.PI / 6), (k + i) % 2 ? C.yellow : C.paper, [o, 0, 0], undefined, [1, 1, 1.12], 0.8)
  // the glow of the stove on the cloth hung behind him
  awning.box(2, 1.12, 0.05, '#ffb84a', [0, 1.72, -1.42])
  awning.box(2.9, 0.05, 1.7, '#ffe2a0', [0, 2.27, 0])
  for (let i = 0; i < 17; i++) for (const side of [-1, 1]) awning.ball(0.1, i % 2 ? C.paper : C.yellow, [-1.44 + i * 0.18, 2.22, side * 0.88], [1, 1.2, 0.3], 8)
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) awning.ball(0.1, i % 2 ? C.paper : C.yellow, [side * 1.48, 2.22, -0.72 + i * 0.18], [0.3, 1.2, 1], 8)
  group.add(awning.mesh())
  // a string of lights from the cart to two poles, over the whole queue
  const poles = new Batch()
  const bulbs = new Batch()
  bulbs.lit = 1
  for (const px of [9.2, 17.6]) poles.bar([px, 0, 1.45], [px + 0.06, 3.5, 1.45], 0.05, C.plum, 8, 0.035)
  for (const [from, to] of [[1.4, 9.2], [9.2, 17.6]]) {
    const rope = (t) => [from + (to - from) * t, 3.45 - Math.sin(t * Math.PI) * 0.55, 1.45 - (from < 2 ? (1 - t) * 0.9 : 0)]
    for (let i = 0; i < 12; i++) poles.bar(rope(i / 12), rope((i + 1) / 12), 0.012, C.ink, 4)
    for (let i = 1; i < 14; i++) { const [bx, by, bz] = rope(i / 14); bulbs.ball(0.085, C.paper, [bx, by - 0.09, bz], undefined, 8) }
  }
  bulbs.ball(0.1, C.paper, [0, 2.05, 0.1])
  group.add(poles.mesh({ cast: false }), bulbs.mesh({ cast: false }))
  const name = board()
  name.position.set(0, 3.42, 0.3)
  group.add(name)

  const put = (one, px, pz, turn = 0) => { one.position.set(px, 0, pz); one.rotation.y = turn; group.add(one); return one }
  const toninho = put(new Actor('toninho', 'cook'), -0.36, -0.75)
  const helper = put(new Actor('helper', 'stand', { scale: 130 }), 0.56, -0.95)
  // on the crate he works from, or the counter would hide him
  toninho.position.y = 0.26
  helper.position.y = 0.16
  toninho.treads = helper.treads = false
  for (let i = 0; i < QUEUE; i++) put(new Actor(`line${i % 12}`, 'stand', { scale: 130 }), 1.2 + i * 0.7, i ? 0.95 + Math.sin(i * 1.9) * 0.18 : 0.8, i ? -Math.PI / 2 + Math.sin(i * 2.7) * 0.5 : -2.2)
  // The old couple comes here once they stop walking.
  const couple = new Group()
  for (const [i, who] of ['grandma', 'grandpa'].entries()) couple.add(put(new Actor(who, 'stand', { scale: 130 }), 1.05 + QUEUE * 0.7 + i * 0.1, 0.75 + i * 0.62, -Math.PI / 2 + (i ? 0.45 : -0.45)))
  couple.visible = false
  group.add(couple)
  group.userData.couple = couple
  group.userData.update = (t) => toninho.show('cook', (t * 5) / (Math.PI * 2))
  return group
}
