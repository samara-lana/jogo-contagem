import { Group } from 'three'
import { Actor } from './actor.js'
import { beside, heightAt } from './ground.js'
import { BENCHES, BLEACHERS, toWorld } from './plan.js'
import { FRUTO } from './shops.js'

/** Sits somebody on a bench at `x` along it. */
function seated(name, clip, x, turn = 0) {
  const one = new Actor(name, clip, { scale: 120, seat: true })
  one.position.set(x, 0.56, 0)
  one.rotation.y = turn
  return one
}
const company = {
  couple: (a, b) => [seated(a, 'cuddle', -0.27, 0.12), seated(b, 'rest', 0.27, -0.12)],
  friends: (a, b) => [seated(a, 'chat', -0.42, 0.75), seated(b, 'chat', 0.42, -0.75)],
  alone: (a) => [seated(a, 'phone', 0.3)],
}
const HER = ['her0', 'her1', 'her2', 'her3', 'her4']
const HIM = ['him0', 'him1', 'him2', 'him3']
// Every bench gets somebody else when the faces change; a gap is an empty bench.
const TURNS = [['couple', 'friends', 'alone', null], ['friends', 'alone', null, 'couple'], ['alone', 'couple', 'friends', 'couple']]

/** People resting on the benches: couples, friends, someone alone. They stay a few laps, then others come. */
export function resting() {
  const group = new Group()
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
      const party = new Group().add(...company[kind](...(kind === 'couple' ? [him, her] : kind === 'friends' ? [her, HER[(i + shift * 2 + 2) % HER.length]] : [i % 2 ? her : him])))
      seat.add(party)
      return party
    })
    return { x, z, parties, shown: -1 }
  })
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

// On the bleachers: metres along the track, tier from the top, and who.
const WATCHING = [[196, 1, 'friends'], [203.5, 3, 'alone'], [209, 0, 'couple'], [234, 1, 'couple'], [239, 3, 'friends']]
// Standing about on the lower floor: map position and turn.
const BELOW = [
  [[2740, 2230], 0.9], [[2810, 2330], -1.8], [[2900, 2260], -2.4], [[2860, 2160], 2.6], [[2960, 2720], 0.6], [[3060, 2660], -1.2], [[3040, 2790], -2.2],
  [[2540, 1660], 1.2], [[2556, 1668], 1.2], [[1905, 1120], -1.6], [[1915, 1098], -1.9], [[2240, 1306], 1.5], [[1880, 850], 0.4], [[2090, 880], 2.4],
]

/** People on the lower floor and at Fruto Açaí, always there: they show from the track how far down it is. */
export function downstairs() {
  const group = new Group()
  const party = (people, x, y, z, turn) => {
    const place = new Group().add(...people)
    place.position.set(x, y, z)
    place.rotation.y = turn
    group.add(place)
  }
  WATCHING.forEach(([s, tier, kind], i) => {
    const [x, z] = beside(s, BLEACHERS.inner + BLEACHERS.tread * (tier + 1) - 0.24)
    const [ox, oz] = beside(s, 20)
    const [her, him] = [HER[i % HER.length], HIM[(i * 3 + 1) % HIM.length]]
    const people = company[kind](...(kind === 'friends' ? [her, HER[(i + 2) % HER.length]] : [him, her]))
    party(people, x, -BLEACHERS.rise * (tier + 1) - 0.44, z, Math.atan2(ox - x, oz - z))
  })
  BELOW.forEach(([point, turn], i) => {
    const [x, z] = toWorld(point)
    party([new Actor(i % 2 ? HER[(i * 2) % HER.length] : HIM[i % HIM.length], 'stand', { scale: 90 })], x, heightAt(x, z), z, turn)
  })
  // at the tables of Fruto Açaí
  const guests = [[-5.18, 1.57], [-3.62, -1.57], [0.58, -1.57]].map(([at, turn], i) => {
    const one = seated(i % 2 ? HIM[1] : HER[i], 'chat', 0, turn)
    one.position.set(at, 0.02, 1.8)
    return one
  })
  party(guests, FRUTO.x, FRUTO.y, FRUTO.z, FRUTO.turn)
  return group
}
