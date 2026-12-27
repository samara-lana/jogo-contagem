// Talks to the leaderboard. The game works the same when it can't be reached.
const API = import.meta.env.VITE_BOARD ?? 'https://jogo-contagem-placar.samara1380.workers.dev'

function me() {
  const known = localStorage.getItem('player')
  if (known) return known
  const id = crypto.randomUUID()
  localStorage.setItem('player', id)
  return id
}

async function call(path, body) {
  try {
    const response = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(7000) })
    return await response.json()
  } catch {
    return { error: 'offline' }
  }
}

let run = null

export const board = {
  get name() { return localStorage.getItem('nickname') ?? '' },
  set name(value) { localStorage.setItem('nickname', value) },
  begin() { run = call('/start', {}) },
  top: () => call('/top', { player: me() }),
  async send(name, metres, seconds) {
    const started = await run
    if (!started?.run) return { error: 'offline' }
    return call('/score', { run: started.run, player: me(), name, metres, seconds })
  },
}
