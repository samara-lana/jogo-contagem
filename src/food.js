import { CylinderGeometry, ExtrudeGeometry, Group, Shape } from 'three'
import { Batch } from './batch.js'
import { tr } from './language.js'

/** Half a disc standing on its rind, cut side up. */
function halfDisc(r, thick) {
  const shape = new Shape()
  shape.absarc(0, 0, r, Math.PI, Math.PI * 2, false)
  shape.closePath()
  return new ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 22 }).translate(0, 0, -thick / 2)
}

function wedge(width, long, height) {
  const shape = new Shape()
  shape.moveTo(0, -long / 2)
  shape.lineTo(width / 2, long / 2)
  shape.quadraticCurveTo(0, long * 0.62, -width / 2, long / 2)
  shape.closePath()
  return new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 8 }).rotateX(-Math.PI / 2)
}

const makers = {
  watermelon(b) {
    const up = [0, 0.13, 0]
    b.add(halfDisc(0.31, 0.12), 0x2c7a3c, up).add(halfDisc(0.285, 0.126), 0x9fcf74, [0, 0.131, 0]).add(halfDisc(0.27, 0.132), 0xf6f3df, [0, 0.132, 0]).add(halfDisc(0.25, 0.138), 0xe8413f, [0, 0.133, 0])
    for (const [x, y] of [[-0.14, 0.05], [-0.05, 0.03], [0.05, 0.05], [0.14, 0.04], [-0.09, -0.04], [0.01, -0.05], [0.1, -0.04]]) for (const z of [-0.07, 0.07]) b.ball(0.017, 0x2a1a18, [x, y, z], [0.8, 1.4, 0.5], 8)
  },
  apple(b) {
    b.spun([[0, -0.15], [0.07, -0.165], [0.13, -0.13], [0.175, -0.03], [0.185, 0.05], [0.16, 0.125], [0.1, 0.155], [0.04, 0.135], [0, 0.11]], 0xd8302b)
      .bar([0, 0.11, 0], [0.025, 0.24, 0], 0.013, 0x5b3a22).ball(0.075, 0x5ea33c, [0.095, 0.215, 0], [1.25, 0.28, 0.65], 10).ball(0.035, 0xf8a79a, [-0.085, 0.07, 0.125], [0.8, 1.4, 0.5], 8)
  },
  cheesebread(b) {
    for (const [x, y, z, r] of [[-0.13, -0.05, 0.03, 0.135], [0.13, -0.05, 0.03, 0.13], [0, 0.1, 0, 0.14]]) {
      b.ball(r, 0xf5d68e, [x, y, z], [1, 0.84, 1], 16).ball(r * 0.86, 0xd58f35, [x, y + r * 0.21, z], [0.95, 0.78, 0.95], 14)
      for (const a of [0.4, 2.3, 4.4]) b.ball(r * 0.2, 0xf3cf82, [x + Math.sin(a) * r * 0.5, y + r * 0.72, z + Math.cos(a) * r * 0.5], [1.2, 0.5, 1], 8)
    }
  },
  juice(b) {
    b.spun([[0, -0.2], [0.1, -0.19], [0.13, 0.1], [0, 0.105]], 0xf79a24).spun([[0, -0.225], [0.1, -0.22], [0.102, -0.185]], 0xe4f3f6).spun([[0.128, 0.09], [0.136, 0.17], [0.124, 0.17], [0.118, 0.1]], 0xe4f3f6).ball(0.035, 0xffd58a, [0.03, 0.135, 0.02], [1.2, 0.4, 1], 8)
      .bar([0.0, 0.05, 0], [-0.09, 0.36, 0], 0.016, 0xe85a7a, 8).bar([-0.09, 0.36, 0], [-0.17, 0.39, 0], 0.016, 0xe85a7a, 8)
    b.add(new CylinderGeometry(0.095, 0.095, 0.028, 20), 0xf08a1c, [0.13, 0.2, 0], [Math.PI / 2, 0, 0]).add(new CylinderGeometry(0.078, 0.078, 0.034, 20), 0xffc65c, [0.13, 0.2, 0], [Math.PI / 2, 0, 0])
    for (let i = 0; i < 3; i++) b.box(0.15, 0.007, 0.038, 0xfff0c8, [0.13, 0.2, 0], [0, 0, (i * Math.PI) / 3])
  },
  // carrot cake with chocolate on top
  cake(b) {
    b.add(wedge(0.34, 0.44, 0.17), 0xe58a2e, [0, -0.14, 0]).add(wedge(0.35, 0.452, 0.05), 0x4a2618, [0, 0.03, 0])
    for (const [x, z, h] of [[-0.12, 0.235, 0.09], [-0.03, 0.262, 0.05], [0.07, 0.255, 0.1], [0.14, 0.23, 0.05], [0.085, 0.0, 0.07], [-0.085, 0.0, 0.05], [0.13, 0.12, 0.05], [-0.13, 0.12, 0.09], [0.035, -0.13, 0.05]]) b.pill(0.02, h, 0x4a2618, [x, 0.045 - h / 2, -z])
    for (let i = 0; i < 12; i++) b.box(0.012, 0.012, 0.04, [0xf6c645, 0xe85a7a, 0xf6f4ee, 0x5ec0b0][i % 4], [Math.sin(i * 2.1) * 0.09, 0.087, -0.09 + Math.cos(i * 1.7) * 0.09], [0, i, 0])
  },
  banana(b) {
    for (const [n, turn] of [-0.42, 0, 0.42].entries()) {
      for (let i = 0; i <= 34; i++) {
        const a = -0.15 + (i / 34) * 1.75
        const r = 0.062 * Math.min(1, 0.42 + Math.sin((i / 34) * Math.PI) * 0.85)
        const out = 0.3 - Math.cos(a) * 0.3
        b.ball(r, i > 32 ? 0x4a3420 : i < 2 ? 0x9a9a3a : [0xf7d23c, 0xf4c92e, 0xf7d23c][n], [Math.sin(turn) * out * 1.3 + turn * 0.12, 0.2 - Math.sin(a) * 0.36, out * Math.cos(turn) - 0.1], [1, 1, 1], 12)
      }
    }
    b.tube(0.03, 0.05, 0.1, 0x8a8a34, [0, 0.27, -0.1])
  },
}
export const FOODS = Object.keys(makers)
export const NAMES = tr(
  { watermelon: 'melancia', apple: 'maçã', cheesebread: 'pão de queijo', juice: 'suco', cake: 'bolo', banana: 'banana' },
  { watermelon: 'watermelon', apple: 'apple', cheesebread: 'cheese bread', juice: 'juice', cake: 'cake', banana: 'banana' },
)

export function food(kind) {
  const b = new Batch()
  makers[kind](b)
  const group = new Group()
  group.add(b.mesh())
  return group
}
