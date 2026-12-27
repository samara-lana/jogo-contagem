/** Metres per second after `s` metres: a jog at the start, a sprint by the tenth lap. */
export const speedAt = (s) => 8.8 + 14 * (1 - Math.exp(-s / 1900))

/** The least time in which anyone can have run `metres`. */
export function fastest(metres) {
  let seconds = 0
  for (let s = 0; s < metres; s += 10) seconds += Math.min(10, metres - s) / speedAt(s + 5)
  return seconds
}
