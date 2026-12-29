// Everybody's head, drawn around (0, 0): chin near +28, skull near -33, about 50 wide. A head is asked for from
// one of five sides: 0 is face on, 2 is profile (looking left), 4 is the back of the neck.
import { blot, C, dim, dot, ink, line, mix, pop, push, within } from './ink.js'

const { sin, abs } = Math

const SKULLS = [
  'M-22 -14Q-26 13 -13 24Q1 31 13 23Q26 12 22 -14Q19 -35 -1 -34Q-21 -34 -22 -14Z',
  'M-25 -16Q-27 6 -22 19Q-14 30 2 28Q19 29 24 17Q28 2 24 -17Q17 -34 -2 -33Q-22 -33 -25 -16Z',
  'M-18 -17Q-28 3 -26 13Q-20 29 0 28Q22 28 27 12Q26 0 18 -18Q12 -34 -2 -33Q-15 -33 -18 -17Z',
  'M-20 -16Q-23 8 -13 21Q-7 34 3 33Q12 31 16 19Q25 4 21 -16Q17 -34 0 -34Q-18 -34 -20 -16Z',
]
/** Profile, looking left: the nose is part of the outline. */
const PROFILES = [
  'M-14 -30Q-22 -20 -21 -10L-34 -2Q-38 4 -23 6L-24 11L-20 14Q-22 25 -8 27Q12 28 20 12Q28 -10 16 -26Q2 -38 -14 -30Z',
  'M-14 -31Q-24 -22 -22 -9Q-38 -9 -35 1Q-31 7 -22 5L-25 12Q-24 27 -6 28Q14 29 22 11Q28 -12 15 -27Q0 -38 -14 -31Z',
  'M-12 -31Q-21 -21 -19 -11L-29 -8Q-31 -2 -21 1Q-28 9 -24 17Q-18 29 -2 28Q18 27 23 9Q26 -14 14 -27Q1 -38 -12 -31Z',
  'M-13 -31Q-21 -22 -20 -12L-38 5Q-36 10 -21 7L-19 15Q-20 31 -8 32Q8 30 18 13Q27 -10 15 -27Q1 -38 -13 -31Z',
]

const pick = (list, i) => list[((i % list.length) + list.length) % list.length]

/** Traits not spelled out in a look come from its number, so nobody shares a face. */
function traits(look) {
  const n = look.id ?? 0
  return { skull: pick([0, 2, 1, 3], n), nose: pick([0, 1, 2, 3, 4], n * 3 + 1), eyes: pick(['wide', 'dots', 'half', 'wide', 'uneven'], n), mouth: pick(['grin', 'gap', 'smirk', 'open', 'flat', 'tongue'], n * 5 + 2), brow: pick([-0.2, 0.15, 0, 0.3], n), ...look }
}

function ear(x, side, skin) {
  within(x, 1, side, 1, 0, () => { ink('M-2 -5Q5 -12 9 -4Q9 5 0 8Z', skin, 2.4); line('M3 -4l2 5', 1.5) })
}

function nose(kind, skin, tone) {
  const blush = tone ?? mix(skin, '#ff4a2e', 0.34)
  ink(pick(['M-6 2Q-4 -9 5 -7Q13 -3 7 4Q0 9 -6 2Z', 'M-1 -10Q-9 2 -7 6Q0 9 5 5L1 2', 'M-3 0Q0 -5 4 -1Q5 4 0 4Q-4 4 -3 0Z', 'M-8 1Q-5 -4 -2 -3Q1 -8 5 -3Q11 -2 8 4Q0 8 -8 1Z', 'M-2 -8Q3 -9 4 -1Q8 7 0 7Q-7 6 -2 -8Z'], kind), blush, 2.2)
}

function eyes(t, shift, mood) {
  const far = 1 - abs(shift) * 0.035
  const look = shift * 0.16
  const scared = mood === 'scared'
  for (const side of [-1, 1]) {
    const x = side * 9.5 * (side * shift < 0 ? far : 1) + shift
    const squeeze = side * shift > 0 ? far : 1
    if (scared) { dot(x, -5, 7.4 * squeeze, 9, C.paper, 2.3); dot(x + look, -4, 1.9, 2.4); continue }
    if (mood === 'laugh') { line(`M${x - 6} -3Q${x} -11 ${x + 6} -3`, 3); continue }
    if (t.eyes === 'dots') dot(x + look, -5, 2.7 * squeeze, 3.8)
    else if (t.eyes === 'half') { within(x, -4, squeeze, 1, 0, () => { ink('M-7 -3Q0 -5 8 -3Q7 6 0 6Q-7 5 -7 -3Z', C.paper, 2); dot(1 + look, 0, 2.6, 3.4); line('M-8 -4Q0 -6 9 -4', 3) }) }
    else {
      const big = t.eyes === 'uneven' && side > 0 ? 1.28 : 1
      dot(x, -5, 6.4 * squeeze * big, 7.6 * big, C.paper, 2.2)
      dot(x + 1.6 * Math.sign(shift || 1) + look, -4.5, 2.4, 3.4)
    }
  }
  for (const side of [-1, 1]) within(9.8 * side + shift, scared ? -20 : -16.5, side, 1, scared ? -0.3 : t.brow * side, () => blot('M-7 2Q-2 -5 8 -2L9 1Q0 -1 -7 2', t.browColor ?? C.ink))
}

function mouth(t, shift, mood) {
  const kind = mood === 'scared' ? 'scream' : mood === 'laugh' ? 'open' : t.mouth
  push(shift * 1.15, 14, 1 - abs(shift) * 0.02, 1)
  if (kind === 'grin') { ink('M-13 -3Q0 3 13 -4Q12 9 1 9Q-11 9 -13 -3Z', '#8a2440', 2); blot('M-10 -1Q0 4 11 -2L10 3Q0 6 -9 3Z', C.paper) }
  if (kind === 'gap') { line('M-13 -2Q-2 8 13 -3', 2.8); ink('M-4 2L2 3L2 9L-4 8Z', C.paper, 1.7) }
  if (kind === 'smirk') line('M-7 3Q3 6 11 -3L13 -5', 2.8)
  if (kind === 'flat') { line('M-8 2Q0 -1 9 2', 2.8); line('M-3 7l6 0', 1.6) }
  if (kind === 'tongue') { line('M-12 -1Q0 7 12 -2', 2.6); ink('M1 2Q11 -1 11 6Q9 13 3 9Z', C.red, 2) }
  if (kind === 'lips') blot('M-9 0Q-5 -6 -1 -3Q4 -7 10 0Q2 10 -9 0Z', C.red)
  if (kind === 'open') { ink('M-13 -4Q0 1 14 -5Q15 13 1 13Q-12 12 -13 -4Z', '#6b1a38', 2); blot('M-10 -2Q0 3 12 -3L11 1Q0 5 -9 2Z', C.paper); blot('M-6 9Q1 3 8 8Q1 14 -6 9Z', C.red) }
  if (kind === 'scream') { dot(0, 3, 8, 9, C.ink, 2); dot(0, 8, 5, 3, C.red) }
  if (kind === 'whistle') dot(2, 2, 3.4, 4, C.ink)
  pop()
}

function specs(t, shift) {
  if (t.shades) {
    push(shift, -5)
    ink('M-24 -7Q-12 -11 -2 -5L2 -5Q12 -11 24 -7Q25 9 11 8Q4 7 0 -1Q-5 9 -13 8Q-25 6 -24 -7Z', C.ink, 1.6)
    line('M-17 -3l5 -2M9 -3l5 -2', 1.8, C.plum)
    pop()
  } else if (t.glasses) {
    line(`M${-24} -4L${24} -5`, 2)
    for (const side of [-1, 1]) dot(side * 9.8 + shift, -4, 9.4, 9.6, null, 2.6)
  }
}

/** Skin, features and whatever hangs from the ears, before the hair. */
function front(t, skin, side, mood) {
  const shift = -8 * sin(side * Math.PI / 4)
  const skull = SKULLS[t.skull]
  if (side === 0 || side === 1) ear(23 + shift * 0.4, 1, skin)
  if (side === 0) ear(-23, -1, skin)
  ink(skull, skin, 3.1)
  blot('M14 -20Q28 6 9 25Q24 20 24 2Q24 -12 14 -20Z', dim(skin, 0.24))
  if (t.beard) ink('M-23 2Q-20 14 -10 11Q0 6 12 11Q21 12 23 0Q28 24 10 31Q-6 35 -18 25Q-26 16 -23 2Z', t.beard, 2.6)
  eyes(t, shift, mood)
  mouth(t, shift, mood)
  if (t.moustache) within(shift, 8, 1, 1, 0, () => ink('M0 -2C-9 -10 -17 8 -26 0Q-22 13 -9 8L0 4Q13 14 25 1Q15 6 9 -4Q3 -7 0 -2Z', t.moustache, 2))
  within(shift * 1.35, 4, 1, 1, 0, () => nose(t.nose, skin, t.noseColor))
  specs(t, shift)
  if (t.freckles) for (const [x, y] of [[-16, 7], [-12, 10], [-18, 11], [14, 7], [18, 10]]) dot(x + shift * 0.5, y, 1.3, 1.3, C.rust)
  if (t.earring) { dot(24 + shift * 0.4, 11, 3.4, 4.4, t.earring, 1.6); if (!side) dot(-24, 11, 3.4, 4.4, t.earring, 1.6) }
}

function profile(t, skin, mood) {
  ink(PROFILES[t.skull], skin, 3.1)
  blot('M10 -24Q24 -6 14 14Q6 26 -10 27Q12 30 21 11Q28 -12 10 -24Z', dim(skin, 0.24))
  if (t.beard) ink('M-22 9Q-14 4 -2 6Q6 2 9 -4Q18 10 8 24Q-6 34 -20 27Q-28 20 -22 9Z', t.beard, 2.6)
  if (mood === 'laugh') line('M-19 -7Q-14 -13 -8 -7', 3)
  else if (t.eyes === 'dots') dot(-14, -8, 2.5, 3.6)
  else { dot(-13, -8, 5.4, 7, C.paper, 2.1); dot(-15.5, -7.5, 2.2, 3.2) }
  line('M-20 -18Q-13 -22 -6 -17', 3)
  const open = ['open', 'grin'].includes(t.mouth) || mood
  if (open) { ink('M-24 11Q-14 14 -7 9Q-7 20 -17 20Q-23 18 -24 11Z', '#6b1a38', 1.8); blot('M-22 12Q-14 15 -9 11L-10 14Q-16 17 -21 15Z', C.paper) } else if (t.mouth === 'lips') blot('M-27 10Q-20 7 -14 12Q-21 18 -26 15Z', C.red)
  else line('M-24 13Q-16 17 -9 11', 2.6)
  if (t.moustache) ink('M-25 6Q-15 2 -4 9Q-12 15 -27 12Z', t.moustache, 2)
  if (t.shades) { ink('M-27 -13L-5 -13Q-3 2 -14 2Q-24 1 -27 -13Z', C.ink, 1.6); line('M-6 -11L10 -6', 3) } else if (t.glasses) { dot(-14, -8, 8.4, 9.4, null, 2.6); line('M-6 -8L10 -6', 2.2) }
  within(8, 0, 1, 1, 0.1, () => { ink('M-5 -6Q3 -13 7 -4Q7 7 -1 8Q-7 4 -5 -6Z', skin, 2.4); line('M0 -5q4 3 0 7', 1.6) })
  if (t.earring) dot(8, 13, 3.4, 4.6, t.earring, 1.6)
}

/** From behind: a neck, two ears, and hair does the rest. */
function rear(t, skin, side) {
  ink('M-9 14L-10 34L11 34L10 14Z', skin, 2.6)
  if (side === 4) { ear(-23, -1, skin); ear(23, 1, skin) } else ear(4, 1, skin)
  ink(SKULLS[t.skull], skin, 3.1)
  if (side === 3) {
    ink('M-20 -8L-28 0Q-29 5 -21 5Z', skin, 2.4)
    if (t.shades || t.glasses) line('M-21 -9L2 -5', 3)
    ear(2, 1, skin)
  }
}

/** Curls on the nape, in staggered rows all over: two arcs above a third would look like a face asleep. */
const ringlets = (color) => {
  for (const [x, y] of [[-22, -20], [-3, -25], [16, -21], [-31, -5], [-12, -8], [7, -9], [24, -5], [-20, 7], [0, 5], [17, 7]]) line(`M${x - 4} ${y + 3}q0 -8 7 -7q6 3 2 8q-5 3 -6 -2`, 1.8, color)
}

// ---- hair. `back` is what hangs behind the head, `over` what grows on it.

const strands = (color, marks, w = 1.9) => line(marks, w, mix(color, color === C.ink ? C.plum : C.paper, 0.62))

const HAIR = {
  none: {},
  short: {
    over(color, side) {
      if (side < 2) { ink(side ? 'M-24 -10Q-30 -28 -14 -36Q-8 -44 2 -38Q18 -44 24 -28Q29 -18 24 -4L20 -14Q12 -22 0 -19Q-10 -16 -18 -20Z' : 'M-25 -6Q-31 -28 -15 -36Q-7 -44 3 -38Q19 -42 25 -26Q28 -16 24 -5L20 -16Q9 -24 -3 -18Q-13 -15 -20 -18Z', color, 2.8); strands(color, 'M-14 -30Q-6 -36 2 -31M10 -33Q18 -30 19 -23') }
      if (side === 2) { ink('M-19 -23Q-25 -35 -10 -38Q6 -45 18 -33Q30 -20 24 2Q20 14 13 12L12 -2Q8 -12 2 -12L-2 -19Q-10 -17 -19 -23Z', color, 2.8); strands(color, 'M-8 -31Q4 -38 14 -28M18 -16q3 8 0 14') }
      if (side > 2) { ink('M-24 -4Q-30 -27 -14 -36Q0 -46 16 -36Q30 -25 24 -3Q22 12 13 18L8 14L2 20L-5 14L-11 18Q-22 10 -24 -4Z', color, 2.8); strands(color, 'M-12 -30Q-18 -20 -15 -8M2 -36Q-2 -22 1 -8M13 -30Q18 -18 14 -6M-2 6l1 6') }
    },
  },
  curly: {
    back(color, side) { ink(side === 2 ? 'M-20 -20Q-30 -34 -18 -44Q-12 -60 6 -55Q24 -62 32 -46Q48 -42 44 -24Q54 -8 40 4Q38 20 22 18Q4 20 2 4Z' : 'M-26 12Q-44 10 -40 -8Q-52 -22 -38 -34Q-38 -52 -20 -50Q-6 -64 10 -52Q30 -58 36 -40Q52 -32 42 -14Q48 6 30 12Q20 20 0 16Q-16 22 -26 12Z', color, 3.2) },
    over(color, side) {
      if (side < 2) ink('M-25 -8Q-33 -22 -24 -30Q-22 -42 -8 -38Q4 -46 14 -37Q28 -38 28 -24Q33 -14 24 -6Q24 -18 14 -17Q6 -24 -4 -18Q-14 -21 -18 -14Q-24 -14 -25 -8Z', color, 2.6)
      if (side === 2) ink('M-20 -20Q-26 -34 -12 -38Q2 -48 16 -36Q30 -28 24 -6Q22 6 14 4Q14 -8 4 -10Q2 -20 -8 -18Z', color, 2.4)
      if (side > 2) ink('M-26 10Q-42 6 -38 -10Q-48 -24 -34 -34Q-32 -50 -16 -46Q-2 -58 12 -47Q30 -50 34 -34Q48 -26 38 -10Q42 8 26 12Q14 22 0 16Q-14 22 -26 10Z', color, 3)
      strands(color, side < 2 ? 'M-34 -28q4 -12 14 -10M-4 -52q10 -5 16 2M34 -30q7 8 2 16M-40 -4q0 6 5 8' : 'M-22 -34q6 -9 14 -4M10 -38q10 -3 13 6M-28 -10q-2 9 6 12M4 -10q8 -6 12 2M22 -8q7 6 2 13M-10 -16q-8 4 -4 12', 2.4)
    },
  },
  long: {
    back(color, side) { ink(side === 2 ? 'M-4 -34Q24 -44 32 -18Q38 14 34 46Q22 56 6 50Q-2 24 2 0Z' : 'M-24 -24Q-38 -4 -36 26Q-38 42 -30 50L-12 44L14 46L30 50Q40 38 35 20Q38 -6 24 -26Z', color, 3) },
    over(color, side) {
      if (side < 2) { ink('M-26 10Q-34 -26 -12 -37Q4 -44 17 -35Q34 -24 27 10L22 6Q24 -14 8 -26Q-2 -16 -20 -14Q-22 0 -26 10Z', color, 2.8); strands(color, 'M8 -26Q-6 -32 -16 -24M12 -32Q24 -24 25 -10') }
      if (side === 2) { ink('M-19 -22Q-24 -36 -8 -39Q12 -44 24 -28Q36 -10 34 24L30 46L16 48Q20 22 12 8Q10 -10 -2 -16Z', color, 2.8); strands(color, 'M0 -32Q22 -32 26 0M22 14q4 14 1 26') }
      if (side > 2) { ink('M-27 0Q-32 -30 -12 -38Q2 -45 16 -37Q33 -27 29 2Q34 30 29 52L18 47L6 54L-6 48L-18 54L-29 48Q-32 24 -27 0Z', color, 3); strands(color, 'M-14 -28Q-20 0 -16 38M2 -36Q-4 4 0 42M16 -28Q22 4 16 40', 2.2) }
    },
  },
  bun: {
    back(color, side) { if (side < 2) ink('M-13 -34Q-18 -54 2 -55Q20 -53 14 -34Z', color, 3); if (side === 2) ink('M12 -34Q14 -54 32 -48Q46 -36 34 -22Q22 -18 14 -24Z', color, 3) },
    over(color, side) {
      HAIR.short.over(color, side)
      if (side > 2) { ink('M-14 -30Q-20 -50 0 -52Q20 -50 15 -30Q0 -20 -14 -30Z', color, 3); strands(color, 'M-8 -36Q0 -48 9 -38M-4 -30q5 -8 9 -1'); line('M-12 -27Q0 -20 13 -27', 4, C.red) }
    },
  },
  pigtails: {
    back(color, side) {
      const tuft = (x, turn) => within(x, -8, turn, 1, 0, () => { ink('M0 0Q10 -18 24 -8Q34 6 24 22L18 12L10 18Q4 10 0 0Z', color, 3); dot(3, -2, 4, 5, C.yellow, 2) })
      if (side !== 2) tuft(-22, -1)
      if (side !== 2) tuft(22, 1)
    },
    over(color, side) {
      HAIR.short.over(color, side)
      if (side === 2) within(16, -6, 1, 1, 0.3, () => { ink('M0 0Q12 -14 26 -4Q34 10 22 26L17 14L8 18Z', color, 3); dot(3, 1, 4, 5, C.yellow, 2) })
      if (side > 2) line('M1 -38Q-3 -10 0 14', 2.2, mix(color, C.paper, 0.5))
    },
  },
  pony: {
    back(color, side) { if (side < 2) within(18, -28, 1, 1, 0, () => ink('M-6 2Q-2 -20 20 -18Q38 -10 30 30Q24 16 16 14Q18 2 -4 4Z', color, 3)) },
    over(color, side) {
      if (side === 2) within(20, -22, 1, 1, 0, () => { ink('M-6 2Q-2 -22 22 -18Q46 -6 30 44Q26 26 18 22Q22 2 -4 4Z', color, 3); strands(color, 'M8 -8Q24 -12 28 14') })
      HAIR.short.over(color, side)
      if (side === 2) ink('M14 -28Q22 -30 22 -22L18 -14L13 -18Z', C.yellow, 2)
      if (side > 2) { ink('M-7 -24Q0 -30 8 -24Q16 0 9 34Q2 26 -4 30Q-12 4 -7 -24Z', color, 3); strands(color, 'M0 -18Q5 4 2 22'); ink('M-8 -26L9 -27L8 -19L-8 -18Z', C.yellow, 2) }
    },
  },
  bowl: {
    over(color, side) {
      if (side < 2) { ink('M-29 0Q-36 -40 1 -43Q36 -40 29 -1L22 -2L20 -12L-19 -10L-22 0Z', color, 3.2); strands(color, 'M-18 -32Q-24 -24 -23 -14M-4 -38Q-8 -26 -7 -14M10 -37Q14 -26 11 -14') }
      if (side === 2) { ink('M-23 -10Q-26 -38 0 -42Q32 -38 28 2L6 2L5 -9Z', color, 3.2); strands(color, 'M-10 -30Q-14 -20 -12 -13M4 -36Q4 -24 6 -13M18 -28q6 12 4 22') }
      if (side > 2) { ink('M-28 2Q-34 -40 0 -43Q34 -40 28 2Q14 10 0 7Q-14 10 -28 2Z', color, 3.2); strands(color, 'M-16 -32Q-22 -16 -18 0M0 -38Q-4 -18 0 2M15 -33Q22 -16 17 0') }
    },
  },
  // white curls with a pale blue band: the lady in the dark glasses
  curls: {
    back(color, side) { ink(side === 2 ? 'M4 -28Q26 -44 34 -24Q46 -10 34 6Q34 20 18 16Z' : 'M-27 -8Q-42 -26 -26 -40Q-22 -60 2 -54Q24 -60 27 -40Q42 -26 26 -6Z', side === 2 ? color : C.mint, 3) },
    over(color, side) {
      if (side < 2) { ink('M-30 6Q-46 -10 -32 -20Q-28 -36 -10 -33Q6 -42 20 -32Q40 -30 34 -14Q42 -2 30 6L22 -14Q10 -8 -4 -16Q-16 -8 -22 -14Z', color, 3); line('M-24 -36Q-10 -44 20 -38', 5, C.red); line('M-30 -14q4 -8 11 -7M24 -22q8 2 6 10', 2, C.plum) }
      if (side === 2) { ink('M-22 -18Q-28 -34 -10 -38Q4 -50 18 -38Q36 -34 34 -16Q44 -2 32 8Q26 20 14 12Q18 -4 8 -10Q0 -16 -8 -14Z', color, 3); ink('M-6 -44Q6 -58 22 -44Q34 -34 32 -22Q14 -40 -8 -36Z', C.mint, 2.8); line('M-8 -36Q14 -40 33 -21', 4.4, C.red); line('M-14 -28q6 -7 12 -4M24 -6q8 3 5 10', 2, C.plum) }
      if (side > 2) { ink('M-28 8Q-44 -6 -32 -20Q-34 -36 -16 -38Q0 -46 16 -38Q36 -34 33 -18Q44 -4 28 8Q16 20 2 13Q-14 20 -28 8Z', color, 3); ink('M-28 -26Q-22 -58 2 -55Q26 -56 28 -26Q2 -42 -28 -26Z', C.mint, 3); line('M-29 -25Q2 -42 29 -25', 5, C.red); ringlets(mix(color, C.plum, 0.55)) }
    },
  },
  // bald on top, tufts over the ears: the old man
  tufts: {
    over(color, side, { tone: skin } = {}) {
      const tuft = (hand) => within(hand * 23, -3, hand, 1, 0, () => ink('M-3 6Q-5 -8 1 -10Q9 -9 7 -3L10 2L5 3L6 8Z', color, 2.2))
      if (side < 2) { ink('M-23 6Q-42 -4 -34 -20Q-28 -31 -19 -25L-24 -17L-19 -12L-22 6Z', color, 2.6); ink('M23 4Q40 -4 34 -19Q29 -28 20 -24L24 -16L20 -10Z', color, 2.6); line('M-8 -33l-6 -7M1 -35l1 -8', 1.7) }
      if (side === 2) { ink('M-2 -20Q12 -30 24 -20Q36 -8 26 10L14 13Q16 0 6 -8Z', color, 2.8); line('M-6 -34l2 -8M4 -35l6 -6M10 -16l12 4M14 -4l10 2', 1.7) }
      // from behind: a short fringe low on the nape, from ear to ear, and a shine on the crown
      if (side > 2) {
        ink('M-26 -13Q-20 -14 -18 -6Q-12 5 0 5Q13 5 19 -6Q21 -14 27 -13Q30 4 21 15Q17 21 11 18Q6 23 0 19Q-6 23 -11 18Q-17 21 -21 15Q-29 4 -26 -13Z', color, 2.4)
        line('M-20 0q0 6 3 11M-12 7l1 8M-4 9l0 7M5 9l0 7M13 7l-1 8M21 0q0 6 -3 11M-4 -33l-4 -7M3 -34l3 -8', 1.6, color === C.ink ? '#6b5a78' : C.ink)
        blot('M-13 -14Q-12 -26 1 -28Q-6 -22 -8 -13Q-11 -11 -13 -14Z', '#fff6d9b0')
        if (side === 4) { tuft(-1); ear(-24, -1, skin) } else ear(3, 1, skin)
        if (side === 4) { tuft(1); ear(24, 1, skin) }
      }
    },
  },
  // a haystack
  mop: {
    over(color, side) {
      if (side < 2) { ink('M-24 0Q-42 -8 -32 -22Q-38 -40 -16 -40Q-8 -56 10 -46Q34 -50 32 -28Q44 -16 28 -6Q24 -20 10 -14Q2 -24 -6 -14Q-18 -18 -24 0Z', color, 3.2); line('M-24 -22Q-22 -34 -10 -34M-2 -38Q4 -28 0 -20M14 -40Q22 -32 18 -20', 2.2, C.rust) }
      if (side === 2) { ink('M-22 -10Q-36 -22 -20 -36Q-14 -52 6 -46Q28 -50 32 -28Q42 -10 26 6Q18 14 12 6Q14 -8 2 -12Q-10 -22 -22 -10Z', color, 3.2); line('M-12 -28Q0 -38 10 -30M18 -26Q26 -14 20 0', 2.2, C.rust) }
      if (side > 2) { ink('M-26 4Q-42 -8 -32 -24Q-36 -42 -14 -42Q0 -56 14 -44Q36 -44 33 -24Q44 -8 28 6Q18 18 8 12Q-4 22 -12 12Q-20 14 -26 4Z', color, 3.2); ringlets(mix(color, C.rust, 0.5)) }
    },
  },
}

/** A haystack under a cap, from behind: straight locks that end on the neck, with skin showing below them. */
function nape(color) {
  ink('M-27 -12Q-33 2 -28 12L-23 8L-20 17L-14 11L-9 20L-3 13L3 21L8 12L14 18L18 9L24 13Q32 2 27 -12Z', color, 2.8)
  line('M-20 -4L-21 6M-11 -4L-10 9M0 -4L-1 9M10 -4L10 8M19 -4L20 5', 1.9, mix(color, C.rust, 0.5))
}

function hat(t, side) {
  if (t.helmet) {
    const [one, two] = [t.helmet, dim(t.helmet)]
    push(0, -4)
    if (side === 2) { ink('M-30 -10Q-34 -48 2 -51Q36 -48 34 -6Q10 -14 -30 -10Z', one, 3.6); blot('M8 -49Q34 -44 32 -8Q26 -14 18 -12Q24 -34 8 -49Z', two); line('M-18 -34Q0 -46 20 -34M-20 -24Q2 -36 26 -22', 4, t.helmetStripe ?? C.yellow); line('M7 12Q5 25 -9 32', 2.8) } else {
      ink('M-32 -4Q-38 -48 0 -52Q38 -48 32 -5Q16 -12 0 -12Q-18 -12 -32 -4Z', one, 3.6)
      blot('M12 -48Q34 -40 30 -8Q24 -12 18 -12Q24 -32 12 -48Z', two)
      blot('M-7 -51Q0 -54 8 -51L13 -13Q0 -15 -12 -13Z', t.helmetStripe ?? C.yellow)
      if (side < 2) line('M-14 27Q0 35 14 26', 2.8)
      else ink('M-10 -20Q0 -24 10 -20L8 -13L-8 -13Z', C.ink, 1)
    }
    pop()
    return
  }
  if (!t.cap) return
  const [one, two] = [t.cap, dim(t.cap)]
  if (t.paper) { ink(side === 2 ? 'M-22 -20L-26 -46L14 -50L22 -22Z' : 'M-24 -20L-20 -48L20 -49L25 -19Z', C.paper, 2.8); for (const y of [-41, -29]) line(`M-20 ${y}L18 ${y - 1}`, 5, C.red); return }
  if (side < 2) { ink('M-26 -14Q-30 -44 0 -45Q30 -44 26 -14Z', one, 3.2); blot('M10 -43Q28 -38 24 -16L16 -16Q20 -32 10 -43Z', two); ink(side ? 'M-34 -11Q-14 -24 22 -15Q10 -7 -10 -6Q-28 -4 -34 -11Z' : 'M-28 -10Q-14 -23 14 -21Q28 -18 28 -10Q0 -16 -28 -10Z', one, 3); dot(0, -45, 3, 2.4, two, 1.6) }
  if (side === 2) { ink('M-20 -17Q-24 -44 4 -46Q32 -42 27 -10Q8 -18 -20 -17Z', one, 3.2); ink('M-14 -24Q-32 -24 -45 -13Q-30 -8 -12 -15Z', one, 3); blot('M12 -44Q30 -36 25 -12L16 -14Q24 -30 12 -44Z', two) }
  if (side > 2) { ink('M-27 -4Q-32 -44 0 -47Q32 -44 27 -4Q14 -10 0 -10Q-14 -10 -27 -4Z', one, 3.2); blot('M10 -45Q32 -38 26 -6L16 -9Q22 -30 10 -45Z', two); ink('M-8 -10Q0 -18 8 -10Z', t.tone, 2); line('M-9 -10Q0 -8 9 -10', 3.4, two); line('M0 -46L0 -22', 1.6); dot(0, -46, 3, 2.4, two, 1.6) }
}

function phones(side) {
  if (side < 2) { ink('M-7 -50Q-33 -44 -29 -4L-22 -4Q-26 -36 1 -46Q28 -38 24 -4L30 -4Q34 -46 -7 -50Z', C.red, 2.2); for (const x of [-26, 26]) { dot(x, 2, 8, 13, C.red, 2.8); dot(x, 2, 4, 8, C.pink, 1.6) } }
  if (side === 2) { ink('M-2 -50Q14 -52 14 -8L6 -8Q6 -44 -6 -46Z', C.red, 2.2); dot(9, 1, 11, 14, C.red, 2.8); dot(9, 1, 6, 9, C.pink, 1.8) }
  if (side > 2) { ink('M-31 -4Q-36 -50 0 -52Q36 -50 31 -4L24 -4Q27 -42 0 -45Q-27 -42 -24 -4Z', C.red, 2.4); for (const x of [-28, 28]) dot(x, 2, 7, 13, C.red, 2.8) }
}

/** Under two: a round head, cheeks, a button of a nose, one curl and two teeth. */
function infant(t, side, mood) {
  const skin = t.tone
  const curl = () => { ink('M-8 -31Q-10 -46 2 -46Q14 -44 10 -35Q5 -30 2 -36Q8 -38 4 -41Q-3 -41 -1 -30Z', t.hairColor, 2.4); ink('M-16 -28Q-8 -36 0 -33Q12 -37 18 -27Q8 -31 1 -28Q-8 -31 -16 -28Z', t.hairColor, 2) }
  if (side > 2) {
    ink('M-9 16L-9 32L10 32L9 16Z', skin, 2.6)
    if (side === 4) { ear(-26, -1, skin); ear(26, 1, skin) } else ear(8, 1, skin)
    ink('M-28 -4Q-28 -33 0 -33Q29 -33 28 -3Q28 26 0 27Q-28 26 -28 -4Z', skin, 3.1)
    ink('M-22 -14Q-20 -34 0 -34Q21 -34 23 -14Q12 -4 2 -9Q-10 -3 -22 -14Z', t.hairColor, 2.6)
    if (!t.toddler) curl()
    return
  }
  const shift = [0, -8, -15][side]
  if (side < 2) ear(28 + shift * 0.3, 1, skin)
  if (!side) ear(-28, -1, skin)
  ink(side === 2 ? 'M-25 -10Q-22 -33 2 -33Q29 -32 29 -4Q28 25 2 27Q-16 28 -22 17Q-33 12 -28 3Q-31 -2 -25 -10Z' : 'M-28 -6Q-28 -33 0 -33Q29 -33 28 -5Q33 12 20 21Q0 31 -20 21Q-33 12 -28 -6Z', skin, 3.1)
  if (side === 2) ear(10, 1, skin)
  for (const i of side === 2 ? [-0.1] : [-1, 1]) {
    const x = i * 11 * (side ? 0.88 : 1) + shift
    if (mood === 'laugh') line(`M${x - 4} -1q4 -7 8 0`, 2.8)
    else { dot(x, -3, 4.6, 6, C.ink); dot(x - 1.4, -5.4, 1.7, 2, C.paper) }
    line(`M${x - 5} -15Q${x} -19 ${x + 5} -15`, 2, t.hairColor)
    dot(x + i * 7 + (side === 2 ? 5 : 0), 8, 5, 3.8, '#ff7a5c')
  }
  dot(shift * 1.25, 4, 3.4, 2.6, mix(skin, '#ff4a2e', 0.4))
  within(shift * 1.05, 12, side === 2 ? 0.7 : 1, 1, 0, () => { ink('M-9 -2Q0 2 9 -2Q8 9 0 9Q-8 9 -9 -2Z', '#7a2140', 2); if (t.toddler) blot('M-5 5Q0 1 5 5Q0 10 -5 5Z', C.red); else blot('M-4 -1L0 0L4 -1L3.500 3L-3.500 3Z', C.paper) })
  if (!t.toddler) curl()
}

/** The whole head. `mood` is null, 'laugh' or 'scared'. */
export function head(look, side, mood = null) {
  if (look.infant) { infant(look, side); return }
  const t = traits(look)
  const style = HAIR[t.hair ?? 'short'] ?? HAIR.short
  const color = t.hairColor ?? C.ink
  const topped = t.helmet || t.cap
  if (!(t.helmet && t.hair === 'curly')) style.back?.(color, side)
  if (t.toddler) infant(t, side, mood)
  else if (side < 2) front(t, t.tone, side, mood)
  else if (side === 2) profile(t, t.tone, mood)
  else rear(t, t.tone, side)
  if (t.cap && side > 2 && t.hair === 'mop') nape(color)
  else if (!(topped && side > 2 && t.hair === 'none')) style.over?.(color, side, t)
  hat(t, side)
  if (t.phones) phones(side)
  if (t.gum && side < 3) dot(side === 2 ? -36 : side ? -12 : 2, 15, 12 + t.gum * 3, 13 + t.gum * 3, C.pink, 2.6)
}
