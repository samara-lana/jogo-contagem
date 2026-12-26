import { Group } from 'three'
import { Batch } from './batch.js'
import { SCRIPT } from './obstacles.js'

const makers = {
  cheesebread: (b) => b.ball(0.2, 0xe9b654, [0, 0, 0], [1, 0.82, 1]).ball(0.12, 0xf3cd7c, [0.05, 0.1, 0.05], [1, 0.6, 1], 8),
  apple: (b) => b.ball(0.18, 0xd8342c, [0, 0, 0], [1, 0.92, 1]).tube(0.012, 0.018, 0.12, 0x5b3a22, [0, 0.2, 0]).ball(0.06, 0x5ea33c, [0.07, 0.21, 0], [1.4, 0.4, 0.8], 8),
  watermelon: (b) => b.tube(0.27, 0.27, 0.09, 0x2f7d3b, [0, 0, 0], [Math.PI / 2, 0, 0], 18).tube(0.225, 0.225, 0.1, 0xf2f2dc, [0, 0, 0], [Math.PI / 2, 0, 0], 18).tube(0.2, 0.2, 0.11, 0xe5443f, [0, 0, 0], [Math.PI / 2, 0, 0], 18),
  juice: (b) => b.tube(0.11, 0.09, 0.3, 0xf39a2d, [0, 0, 0], undefined, 12).tube(0.115, 0.115, 0.04, 0xfaf6ea, [0, 0.16, 0], undefined, 12).bar([0.02, 0.1, 0], [0.09, 0.36, 0], 0.014, 0xe85a7a),
  cake: (b) => b.box(0.36, 0.2, 0.26, 0xd99a4e, [0, 0, 0]).box(0.37, 0.05, 0.27, 0x5a3320, [0, 0.12, 0]).ball(0.045, 0xd8342c, [0, 0.18, 0], undefined, 8),
  banana: (b) => b.ring(0.2, 0.05, 0xf4cf35, [0, -0.1, 0], [0, 0, 0.5], 2).ball(0.04, 0x6b4a22, [0.17, 0, 0], undefined, 6),
}
export const FOODS = Object.keys(makers)

export function food(kind) {
  const b = new Batch()
  makers[kind](b)
  const group = new Group()
  group.add(b.mesh())
  return group
}

/** Where the food sits: a short row after each pair of obstacles, never beside one. */
export const PICKUPS = SCRIPT.slice(0, -1).flatMap((entry, i) => {
  const next = SCRIPT[i + 1]
  const middle = (entry.at + next.at) / 2 + 1
  const lane = (i * 2 + 1 + (i % 4 === 3 ? 1 : 0)) % 3
  return [{ s: middle, lane, kind: FOODS[i % FOODS.length] }]
})
