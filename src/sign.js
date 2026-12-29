// The name of the game, painted the way a street market announces the price of tomatoes.
import { blot, C, letters, on, pop, push } from './ink.js'

/** Paints the sign over `surface`, whatever its size. The drawing is 390 by 214. */
export function sign(surface) {
  const s = Math.min(surface.width / 390, surface.height / 214)
  on(surface.getContext('2d'), (p) => {
    p.translate(surface.width / 2, surface.height / 2)
    p.scale(s, s)
    push(0, -8, 1, 1, -0.085)
    // two coats of shadow under the letters
    for (const [i, dy] of [9, 4, 0].entries()) {
      const [colour, rim, edge] = [[C.ink, C.ink, 1.72], [C.red, C.red, 1.72], [C.paper, C.ink, 1.5]][i]
      letters('VOLTA', -14, -32 + dy, 316, 62, colour, 2.85, { edge, line: rim, lean: 0.44, pitch: 11.3 })
      letters('CELT', 46, 48 + dy, 260, 68, i === 2 ? C.yellow : colour, 3.12, { edge, line: rim, lean: 0.44, pitch: 11.4 })
    }
    push(-122, 50, 1.1, 1.1, -0.2)
    blot('M-48 -6Q-32 -32 8 -22L32 -30L29 -18Q50 -4 30 17L36 23L17 22Q-25 38 -48 15Z')
    letters('NA', -3, 1, 51, 23, C.paper, 2.1, { lean: 0.31 })
    pop()
    blot('M-86 101Q24 84 139 97L117 100L152 105Q36 97 -86 111L-55 103Z', C.red)
    pop()
  })
  return surface
}
