import { BANDSTAND, COURTS, FOUNTAIN, HOT_DOG, LAKE_CENTER, OPEN_PLAZA, PLAYGROUND, ROUND_PLAZA, SKATE_AREA, toWorld } from './plan.js'

let context
let master
const loops = {}
const takes = {}

const now = () => context.currentTime

function tone(frequency, { type = 'sine', at = 0, length = 0.2, volume = 0.2, slide = 0 } = {}) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const start = now() + at
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, start)
  if (slide) oscillator.frequency.exponentialRampToValueAtTime(slide, start + length)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(master)
  oscillator.start(start)
  oscillator.stop(start + length + 0.02)
}

function hiss(length, volume, frequency, at = 0) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2
  const source = context.createBufferSource()
  source.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  const gain = context.createGain()
  gain.gain.value = volume
  source.connect(filter).connect(gain).connect(master)
  source.start(now() + at)
}

const centre = (points) => toWorld([0, 1].map((k) => points.reduce((sum, p) => sum + p[k], 0) / points.length))

// What is heard from where: [loop, place, metres it carries, volume by day, volume at night].
const SPOTS = [
  ['kids', centre(PLAYGROUND), 72, 1.5, 0.7],
  ['skate', centre(SKATE_AREA), 74, 1.5, 1.2],
  ['court', centre(COURTS.flat()), 58, 1.2, 1.2],
  ['water', toWorld(LAKE_CENTER), 26, 1, 1],
  ['water', toWorld(FOUNTAIN), 30, 0.7, 0.7],
  ['crowd', centre(OPEN_PLAZA), 60, 0.55, 0.55],
  ['crowd', toWorld(ROUND_PLAZA.center), 50, 0.45, 0.45],
  ['crowd', toWorld(HOT_DOG), 40, 0, 1],
  // the bars on the street below, past the waterfall and down the steps
  ['music', toWorld([BANDSTAND.at[0] - 60, BANDSTAND.at[1] - 420]), 105, 0, 1.5],
]
const EVERYWHERE = { crowd: [0.42, 0.34], birds: [0.4, 0], night: [0, 0.7] }

async function fetchSound(name) {
  const response = await fetch(`audio/${name}.mp3`)
  return context.decodeAudioData(await response.arrayBuffer())
}

/** Loops were cut so that 0.1 s in and 0.3 s before the end are the same instant: no gap, no click. */
async function openLoop(name) {
  const gain = context.createGain()
  const pan = context.createStereoPanner()
  gain.gain.value = 0
  gain.connect(pan).connect(master)
  loops[name] = { gain: gain.gain, pan: pan.pan }
  const source = context.createBufferSource()
  source.buffer = await fetchSound(name)
  source.loop = true
  if (name !== 'birds') { source.loopStart = 0.1; source.loopEnd = source.buffer.duration - 0.3 }
  source.connect(gain)
  source.start(0, Math.random() * source.buffer.duration * 0.8)
}

function take(name, volume = 1, pan = 0, rate = 1) {
  if (!takes[name]) return
  const source = context.createBufferSource()
  const gain = context.createGain()
  const side = context.createStereoPanner()
  source.buffer = takes[name]
  source.playbackRate.value = rate
  gain.gain.value = volume
  side.pan.value = pan
  source.connect(gain).connect(side).connect(master)
  source.start()
}

const either = (a, b) => (Math.random() < 0.5 ? a : b)
const sounds = {
  step: () => { hiss(0.07, 0.1, 260 + Math.random() * 90); hiss(0.03, 0.03, 1900) },
  pick: () => { tone(740, { type: 'triangle', length: 0.12, volume: 0.12 }); tone(1110, { type: 'triangle', at: 0.07, length: 0.18, volume: 0.12 }) },
  bell: () => { take('bell', 0.5); setTimeout(() => context && take('bell', 0.4), 170) },
  bark: (pan) => take(either('bark1', 'bark2'), 0.9, pan, 0.95 + Math.random() * 0.15),
  far: () => take(either('bark1', 'bark2'), 0.09, Math.random() * 1.6 - 0.8, 0.8 + Math.random() * 0.3),
  laugh: (pan) => take(either('laugh1', 'laugh2'), 0.55, pan, 0.96 + Math.random() * 0.1),
  trick: (pan) => take('trick', 0.8, pan),
  bump: () => { tone(150, { length: 0.2, volume: 0.35, slide: 60 }); hiss(0.2, 0.25, 480) },
  lap: () => [659, 880].forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.1, length: 0.2, volume: 0.12 })),
  lane: () => hiss(0.1, 0.05, 900),
  finish: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.12, length: i === 3 ? 0.7 : 0.2, volume: 0.15 })),
}

let nextFar = 6

export const audio = {
  muted: localStorage.getItem('muted') === '1',
  /** Browsers only allow sound after a tap, so this runs on the start button. */
  async unlock() {
    if (context) return context.resume()
    context = new AudioContext()
    const limit = context.createDynamicsCompressor()
    master = context.createGain()
    master.gain.value = this.muted ? 0 : 1
    master.connect(limit).connect(context.destination)
    const opening = ['crowd', 'birds', 'skate', 'kids', 'water', 'roll', 'bike', 'court', 'music', 'night'].map(openLoop)
    const shots = ['bell', 'bark1', 'bark2', 'laugh1', 'laugh2', 'trick'].map(async (name) => { takes[name] = await fetchSound(name) })
    for (const { status, reason } of await Promise.allSettled([...opening, ...shots])) if (status === 'rejected') console.warn('sound unavailable', reason)
  },
  /**
   * Mixes the square for whoever stands at `x`, `z` looking along `tx`, `tz`. `dark` runs from 0 to 1;
   * `wheels` holds how close, 0 to 1, the nearest skateboard (`roll`) and bicycle (`bike`) are, and their side.
   */
  hear({ x, z, tx, tz, dark, wheels, t }) {
    if (!context || context.state !== 'running') return
    const level = {}
    const lean = {}
    for (const [name, [day, night]] of Object.entries(EVERYWHERE)) { level[name] = day + (night - day) * dark; lean[name] = 0 }
    for (const [name, [sx, sz], reach, day, night] of SPOTS) {
      const [dx, dz] = [sx - x, sz - z]
      const far = Math.hypot(dx, dz)
      const loud = Math.max(0, 1 - far / reach) ** 1.6 * (day + (night - day) * dark)
      level[name] = (level[name] ?? 0) + loud
      lean[name] = (lean[name] ?? 0) + loud * ((dz * tx - dx * tz) / Math.max(far, 8))
    }
    for (const name of ['roll', 'bike']) { level[name] = wheels[name][0] ** 1.5 * 0.9; lean[name] = level[name] * wheels[name][1] }
    for (const [name, { gain, pan }] of Object.entries(loops)) {
      gain.setTargetAtTime(level[name] ?? 0, context.currentTime, 0.12)
      pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, (lean[name] ?? 0) / Math.max(level[name] ?? 0, 0.01))), context.currentTime, 0.12)
    }
    if (t > nextFar) { nextFar = t + 9 + Math.random() * 14; this.play('far') }
  },
  play(name, pan = 0) { if (context && !this.muted) sounds[name](pan) },
  toggle() {
    this.muted = !this.muted
    localStorage.setItem('muted', this.muted ? '1' : '0')
    if (master) master.gain.value = this.muted ? 0 : 1
    return this.muted
  },
  levels: () => Object.fromEntries(Object.entries(loops).map(([name, { gain }]) => [name, gain.value])),
  suspend() { context?.suspend() },
  resume() { context?.resume() },
}
