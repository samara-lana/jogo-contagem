// What goes in the picnic basket, drawn once each.
import { blot, C, dot, ink, line, pop, push, within } from './ink.js'

const makers = {
  watermelon() {
    ink('M-36 -10Q-34 26 2 28Q36 26 37 -14Z', '#2f8f4e', 3.6)
    blot('M-31 -10Q-28 20 2 22Q30 20 32 -13Z', C.mint); blot('M-28 -10Q-24 16 2 18Q26 16 28 -12Z', C.red); blot('M-28 -10Q-24 2 0 3Q20 2 28 -12Z', '#ff6a5e')
    for (const [x, y, a] of [[-15, -2, 0.4], [-4, 5, 0], [9, -1, -0.3], [17, 5, -0.6], [2, -4, 0.2]]) within(x, y, 1, 1, a, () => blot('M0 -4Q4 1 0 4Q-4 1 0 -4Z'))
    line('M-36 -10Q0 -15 37 -14M-24 21l4 -4M6 27l0 -5', 2.4)
  },
  apple() {
    ink('M-2 -18Q-22 -30 -30 -8Q-34 18 -12 28Q-2 24 6 28Q30 20 30 -6Q24 -30 -2 -18Z', C.red, 3.5)
    blot('M-26 6Q-20 24 -8 22Q6 20 20 -6Q32 8 14 24L4 27L-12 28Q-28 18 -26 6Z', C.wine); blot('M-22 -6Q-22 -18 -12 -18Q-16 -10 -20 0Z', C.paper)
    line('M-2 -16Q0 -28 7 -34', 4.6); line('M-2 -16Q0 -28 7 -34', 2, C.rust); ink('M3 -26Q12 -42 32 -34Q24 -20 3 -26Z', C.leaf, 2.8); line('M8 -27Q18 -32 26 -33', 1.7)
  },
  cheesebread() {
    for (const [x, y, s] of [[-15, 11, 1], [16, 12, 0.96], [0, -11, 1.05]]) within(x, y, s, s, x * 0.01, () => { ink('M-19 6Q-22 -15 -2 -17Q20 -17 20 4Q18 17 -1 17Q-17 16 -19 6Z', '#ffd98a', 3.2); blot('M-15 -2Q-12 -14 2 -14Q16 -12 16 0Q6 -6 -2 -2Q-8 -6 -15 -2Z', '#e98f35'); blot('M-16 8Q0 14 18 5Q14 15 0 15Q-12 15 -16 8Z', '#e8a95a'); line('M-6 -8l5 2M5 -9l5 3', 2, C.rust) })
  },
  juice() {
    line('M4 -14L16 -42L28 -45', 6.4); line('M4 -14L16 -42L28 -45', 3.2, C.pink)
    ink('M-22 -22L20 -24L13 30Q-2 35 -15 31Z', C.mint, 3.5); blot('M-19 -8L16 -10L11 27Q-2 31 -13 28Z', C.orange); blot('M-17 -8L-6 -9L-6 28L-13 27Z', C.yellow)
    ink('M18 -34Q34 -34 34 -18Q32 -4 18 -6Q4 -8 5 -20Q6 -33 18 -34Z', C.orange, 2.8); dot(19, -20, 9, 9, C.yellow); line('M19 -28v16M11 -21l16 2M13 -27l12 13', 1.8, C.paper)
  },
  cake() {
    ink('M-34 -2L26 -20L36 -4L35 22L-30 27Z', C.orange, 3.5); blot('M-31 12L34 6L34 20L-29 25Z', C.rust)
    ink('M-36 -2L4 -27Q22 -30 28 -21L37 -5Q32 0 30 6Q26 6 24 0Q14 0 12 10Q6 12 5 2Q-6 2 -8 9Q-14 10 -15 3Q-24 4 -36 -2Z', '#5a2436', 3)
    blot('M-22 -6L4 -22Q14 -25 20 -21Q4 -14 -22 -6Z', '#8a4152'); for (const [x, y, k] of [[-8, -9, C.yellow], [4, -13, C.pink], [14, -8, C.mint], [22, -13, C.yellow], [2, -5, C.paper]]) within(x, y, 1, 1, x, () => blot('M-3 -1L3 -2L3 1L-3 2Z', k))
  },
  banana() {
    for (const [a, k] of [[0.5, C.orange], [0.12, '#ffbf2e'], [-0.3, C.yellow]]) within(0, -20, 1, 1, a, () => { ink('M-7 -2Q-18 24 2 46Q8 52 13 47Q4 22 7 0Z', k, 3.2); blot('M4 47Q8 52 13 47L11 41Z'); line('M-3 4Q-10 24 4 42', 1.8, C.rust) })
    ink('M-9 -16L-4 -34L6 -34L8 -16Q0 -10 -9 -16Z', C.stem, 3)
  },
}
export const FOODS = Object.keys(makers)
/** How big each is out on the track; the lists on the page show them all the same size. */
const SIZES = { watermelon: 0.87, apple: 0.65, cheesebread: 0.76, juice: 0.8, cake: 0.55, banana: 0.83 }

/** How each is cast, for the studio. */
export const FOOD_KIND = { clips: { show: 3, track: 3 }, side: () => 0, reach: (kind, clip) => [42, 50, 42, 40].map((v) => (clip === 'track' ? v * SIZES[kind] : v)), draw: (kind, clip) => { if (clip === 'track') push(0, 0, SIZES[kind]); else push(); makers[kind](); pop() } }
