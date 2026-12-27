let context
let master
let birds
let crickets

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

function chirps() {
  const rate = context.sampleRate
  const buffer = context.createBuffer(1, rate * 3, rate)
  const data = buffer.getChannelData(0)
  for (const [pitch, every, shift] of [[4300, 0.75, 0], [3850, 1, 0.4]]) {
    for (let i = 0; i < data.length; i++) {
      const t = (i / rate + shift) % every
      if (t < 0.27) data[i] += Math.sin(2 * Math.PI * pitch * (i / rate)) * Math.max(0, Math.sin(t * 2 * Math.PI * 22)) * Math.sin((t / 0.27) * Math.PI) * 0.5
    }
  }
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  const gain = context.createGain()
  gain.gain.value = 0
  source.connect(gain).connect(master)
  source.start()
  return gain
}

const sounds = {
  step: () => hiss(0.06, 0.16, 520 + Math.random() * 160),
  pick: () => { tone(740, { type: 'triangle', length: 0.12, volume: 0.16 }); tone(1110, { type: 'triangle', at: 0.07, length: 0.18, volume: 0.16 }) },
  bell: () => { for (const at of [0, 0.13]) { tone(2100, { at, length: 0.35, volume: 0.09 }); tone(3170, { at, length: 0.25, volume: 0.05 }) } },
  bark: () => { for (const at of [0, 0.2]) { tone(430, { type: 'sawtooth', at, length: 0.11, volume: 0.1, slide: 190 }); hiss(0.09, 0.16, 900, at) } },
  bump: () => { tone(190, { length: 0.22, volume: 0.35, slide: 70 }); hiss(0.18, 0.25, 700) },
  lap: () => [659, 880].forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.1, length: 0.2, volume: 0.15 })),
  lane: () => hiss(0.09, 0.09, 1500),
  finish: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.12, length: i === 3 ? 0.7 : 0.2, volume: 0.17 })),
}

export const audio = {
  muted: localStorage.getItem('muted') === '1',
  /** Browsers only allow sound after a tap, so this runs on the start button. */
  async unlock() {
    if (context) return context.resume()
    context = new AudioContext()
    master = context.createGain()
    master.gain.value = this.muted ? 0 : 1
    master.connect(context.destination)
    crickets = chirps()
    try {
      const response = await fetch('audio/birds.mp3')
      const buffer = await context.decodeAudioData(await response.arrayBuffer())
      birds = context.createBufferSource()
      birds.buffer = buffer
      birds.loop = true
      const gain = context.createGain()
      gain.gain.value = 0.5
      birds.connect(gain).connect(master)
      birds.start()
      birds = gain
    } catch (error) {
      console.warn('birdsong unavailable', error)
    }
  },
  /** Birds go quiet and crickets start as it gets dark, 0 to 1. */
  dusk(dark) {
    if (!context) return
    if (birds?.gain) birds.gain.value = 0.5 * (1 - dark)
    crickets.gain.value = 0.05 * dark
  },
  play(name) { if (context && !this.muted) sounds[name]() },
  toggle() {
    this.muted = !this.muted
    localStorage.setItem('muted', this.muted ? '1' : '0')
    if (master) master.gain.value = this.muted ? 0 : 1
    return this.muted
  },
  suspend() { context?.suspend() },
  resume() { context?.resume() },
}
