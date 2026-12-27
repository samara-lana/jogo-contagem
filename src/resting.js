import { Group } from 'three'
import { Batch } from './batch.js'
import { heightAt } from './ground.js'
import { person, still } from './people.js'
import { BENCHES, toWorld } from './plan.js'

/** Sits someone on a bench at `x` along it. `arms` are [forward, out, bend] for the left and the right arm. */
function seated(look, x, { turn = 0, arms = [[0.5, 0.12, -0.7], [0.5, 0.12, -0.7]], lean = 0, cross = false } = {}) {
  const p = person({ h: 1.66, ...look })
  p.root.position.set(x, 0.53 - p.leg, -0.04)
  p.root.rotation.y = turn
  p.body.rotation.set(-0.04, 0, lean)
  p.legs.forEach(({ hip, knee }, i) => { hip.rotation.set(-1.45, 0, (i ? 1 : -1) * 0.12); knee.rotation.x = 1.4 })
  if (cross) { p.legs[1].hip.rotation.set(-1.72, 0, -0.3); p.legs[1].knee.rotation.x = 1.25 }
  p.arms.forEach(({ shoulder, elbow }, i) => { const [forward, out, bend] = arms[i]; shoulder.rotation.set(-forward, 0, (i ? 1 : -1) * out); elbow.rotation.x = bend })
  return p
}

const talk = [[0.4, 0.15, -0.8], [0.6, 0.75, -1.5]]
const phone = [[0.75, -0.12, -1.3], [0.75, -0.12, -1.3]]
const company = {
  couple: (a, b) => [seated(a, -0.24, { turn: 0.12, lean: -0.1, arms: [[0.5, 0.1, -0.6], [0.3, 1.25, -0.5]] }), seated(b, 0.24, { turn: -0.12, lean: 0.14 })],
  friends: (a, b) => [seated(a, -0.42, { turn: 0.75, arms: talk, cross: true }), seated(b, 0.42, { turn: -0.75, arms: [[0.4, 0.15, -0.8], [0.45, 0.3, -1]] })],
  alone: (a) => [seated(a, 0.3, { arms: phone, cross: true })],
}

const HER = [
  { skin: 0, hairStyle: 'curly', top: 0xf6c645, bottom: 0x2f4f8f }, { skin: 1, hairStyle: 'long', hairColor: 0x3a2016, top: 0xe85a7a, bottom: 0x24272e }, { skin: 4, hairStyle: 'bun', hairColor: 0x9a5a2a, top: 0x35847a, bottom: 0x3d4a63 },
  { skin: 3, hairStyle: 'curly', top: 0xf6f4ee, bottom: 0x7a4fb0 }, { skin: 2, hairStyle: 'long', top: 0x6d4fa0, bottom: 0x4b6fb0, trousers: false },
]
const HIM = [
  { h: 1.76, skin: 1, top: 0x2f6fae, bottom: 0x3d4a63 }, { h: 1.78, skin: 0, hairStyle: 'curly', top: 0xe8502a, bottom: 0x24272e }, { h: 1.7, skin: 2, hairColor: 0xd8d5cf, top: 0xd9d3c4, bottom: 0x5b4a39, glasses: true, belly: 1.25 },
  { h: 1.75, skin: 3, cap: 0x1f2a44, top: 0x49b27a, bottom: 0x8a8578, trousers: false },
]
// Every bench gets somebody else when the faces change; a gap is an empty bench.
const TURNS = [['couple', 'friends', 'alone', null], ['friends', 'alone', null, 'couple'], ['alone', 'couple', 'friends', 'couple']]

/** People resting on the benches: couples, friends, someone alone. They stay a few laps, then others come. */
export function resting() {
  const group = new Group()
  Batch.coarse = true
  const benches = BENCHES.map(([px, pz, turn], i) => {
    const [x, z] = toWorld([px, pz])
    const seat = new Group()
    seat.position.set(x, heightAt(x, z), z)
    seat.rotation.y = turn
    group.add(seat)
    const parties = TURNS.map((list, shift) => {
      const kind = list[(i * 3 + (i >> 2)) % 4]
      if (!kind) return null
      const her = HER[(i + shift * 2) % HER.length]
      const him = HIM[(i * 3 + shift) % HIM.length]
      const mesh = still(company[kind](...(kind === 'couple' ? [him, her] : kind === 'friends' ? [her, HER[(i + shift * 2 + 2) % HER.length]] : [i % 2 ? her : him])))
      mesh.castShadow = true
      seat.add(mesh)
      return mesh
    })
    return { x, z, parties, shown: -1 }
  })
  Batch.coarse = false
  group.userData.update = (shift, at) => {
    for (const bench of benches) {
      const far = Math.hypot(bench.x - at.x, bench.z - at.z) > 45
      if (bench.shown === shift || (bench.shown >= 0 && !far)) continue
      bench.shown = shift
      bench.parties.forEach((party, i) => { if (party) party.visible = i === shift })
    }
  }
  return group
}
