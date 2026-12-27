/**
 * The hill. `s` is metres down the slope (towards -z), `rel` metres to the right of the middle of the piste.
 * The cableway is a straight line at x = 0 and the piste snakes around its posts.
 */
export const GOAL = 640
export const HALF = 6
export const SPAN = 46
export const CABLE = 2.1
export const POST = 12.5
const STEEP = 0.125
const LEVEL = GOAL - 24

export const middle = (s) => (s < 0 ? 2 : s > GOAL ? middle(GOAL) : 2 + 7.2 * Math.sin(s / 45))

function drop(s) {
  if (s < LEVEL) return -STEEP * s
  return -STEEP * (LEVEL + 45 * (1 - Math.exp(-(s - LEVEL) / 45)))
}
const bumps = (s) => (s < 12 || s > LEVEL ? 0 : 0.28 * Math.sin(s / 9) * Math.min(1, (s - 12) / 25, (LEVEL - s) / 25))

export function height(s, rel) {
  const side = Math.max(0, Math.abs(rel) - HALF - 0.6)
  const flat = Math.max(0, Math.min(1, (GOAL - s) / 60))
  return drop(s) + bumps(s) * Math.max(0, 1 - side / 6) + Math.min(2.6, side * 0.34) * flat
}
export const ground = (s, x) => height(s, x - middle(s))
export const heading = (s) => Math.atan2(-(middle(s + 1) - middle(s - 1)) / 2, 1)

export function place(object, s, rel, lift = 0) {
  object.position.set(middle(s) + rel, height(s, rel) + lift, -s)
  return object
}

export const POSTS = Array.from({ length: 17 }, (_, i) => -70 + i * SPAN)
/** Point on the cable: posts hold it up, and it sags between them. */
export function cable(s) {
  const u = (((s - POSTS[0]) % SPAN) + SPAN) % SPAN
  const from = s - u
  const a = ground(from, 0) + POST
  const b = ground(from + SPAN, 0) + POST
  const t = u / SPAN
  return a + (b - a) * t - 1.5 * 4 * t * (1 - t)
}

let seed = 7
export function random() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
