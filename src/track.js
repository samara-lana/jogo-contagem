import { CatmullRomCurve3, Vector3 } from 'three'
import { TRACK, toWorld } from './plan.js'

// Real path is about 2.4 m wide; widened so three lanes fit.
export const WIDTH = 3.7
export const LANES = [-1.17, 0, 1.17]

const SAMPLES = 1600
const curve = new CatmullRomCurve3(
  TRACK.map((point) => {
    const [x, z] = toWorld(point)
    return new Vector3(x, 0, z)
  }),
  true,
  'centripetal',
)
curve.arcLengthDivisions = 4000
export const LENGTH = curve.getLength()
const points = curve.getSpacedPoints(SAMPLES)

export const outline = points.filter((_, i) => i % 16 === 0).map((p) => [p.x, p.z])

/** Position and heading at `s` metres from the start line; laps wrap. */
export function at(s) {
  const t = ((((s % LENGTH) + LENGTH) % LENGTH) / LENGTH) * SAMPLES
  const i = Math.floor(t) % SAMPLES
  const f = t - Math.floor(t)
  const a = points[i]
  const b = points[i + 1]
  const before = points[(i - 6 + SAMPLES) % SAMPLES]
  const after = points[(i + 7) % SAMPLES]
  const dx = after.x - before.x
  const dz = after.z - before.z
  const length = Math.hypot(dx, dz)
  return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, tx: dx / length, tz: dz / length }
}

/** Puts an object `lateral` metres to the right of the centre line, facing along the track. */
export function place(object, s, lateral, turn = 0) {
  const p = at(s)
  object.position.x = p.x - p.tz * lateral
  object.position.z = p.z + p.tx * lateral
  object.rotation.y = Math.atan2(p.tx, p.tz) + turn
}

export function distanceTo(x, z) {
  let best = Infinity
  for (let i = 0; i < SAMPLES; i += 4) {
    const d = (points[i].x - x) ** 2 + (points[i].z - z) ** 2
    if (d < best) best = d
  }
  return Math.sqrt(best)
}
