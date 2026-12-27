// Leaderboard. Keeps a nickname and the best run, nothing else about the player.
import { DurableObject } from 'cloudflare:workers'
import { fastest } from './pace.js'

const GOAL = 3719
const OPEN_FOR = 3 * 3600
const HEADERS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store' }
const RUDE = /caralh|porra|buceta|puta|viad|arromb|cuza|foder|foda|merda|piroca|xoxota|bosta|nazi|hitler|estupr|macac|retardad|fuck|nigg|bitch|penis|^(cu|rola|pinto)$/
const reply = ([body, status = 200]) => Response.json(body, { status, headers: HEADERS })
const plain = (name) => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '')

export class Board extends DurableObject {
  constructor(state, env) {
    super(state, env)
    this.sql = state.storage.sql
    this.sql.exec(`CREATE TABLE IF NOT EXISTS players (
      player TEXT PRIMARY KEY, name TEXT NOT NULL, handle TEXT NOT NULL UNIQUE, metres INTEGER NOT NULL, seconds REAL NOT NULL, at INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS players_rank ON players (metres DESC, seconds, at);
      CREATE TABLE IF NOT EXISTS runs (run TEXT PRIMARY KEY, at INTEGER NOT NULL)`)
  }

  /** Remembers when a run began, so nobody can claim one longer than the time that went by. */
  start() {
    const run = crypto.randomUUID()
    this.sql.exec('DELETE FROM runs WHERE at < ?', Date.now() - OPEN_FOR * 1000)
    this.sql.exec('INSERT INTO runs VALUES (?, ?)', run, Date.now())
    return [{ run }]
  }

  top(player) {
    const top = this.sql.exec('SELECT name, metres, seconds, player = ? AS you FROM players ORDER BY metres DESC, seconds, at LIMIT 10', player).toArray()
    const { total } = this.sql.exec('SELECT COUNT(*) AS total FROM players').one()
    const [you = null] = this.sql.exec(`SELECT name, metres, seconds, 1 + (SELECT COUNT(*) FROM players q
      WHERE (-q.metres, q.seconds, q.at) < (-p.metres, p.seconds, p.at)) AS rank FROM players p WHERE player = ?`, player).toArray()
    return [{ top, total, you }]
  }

  score(player, body) {
    const name = String(body.name ?? '').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14)
    const handle = plain(name)
    if (!player || handle.length < 2 || RUDE.test(handle)) return [{ error: 'name' }, 400]
    const metres = Math.floor(Number(body.metres))
    const seconds = Math.round(Number(body.seconds) * 10) / 10
    const [run] = this.sql.exec('SELECT at FROM runs WHERE run = ?', String(body.run)).toArray()
    const possible = run && metres >= 0 && metres <= GOAL && seconds >= fastest(metres) * 0.98 && (Date.now() - run.at) / 1000 >= seconds - 2
    if (!possible) return [{ error: 'run' }, 400]
    if (this.sql.exec('SELECT 1 FROM players WHERE handle = ? AND player <> ?', handle, player).toArray().length) return [{ error: 'taken' }, 409]
    this.sql.exec(`INSERT INTO players VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT (player) DO UPDATE SET name = ?2, handle = ?3`, player, name, handle, metres, seconds, Date.now())
    this.sql.exec('UPDATE players SET metres = ?2, seconds = ?3, at = ?4 WHERE player = ?1 AND (?2 > metres OR (?2 = metres AND ?3 < seconds))', player, metres, seconds, Date.now())
    return this.top(player)
  }
}

export default {
  async fetch(request, { BOARD, LIMIT }) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: HEADERS })
    if (request.method !== 'POST') return reply([{ error: 'method' }, 405])
    const { success } = await LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' })
    if (!success) return reply([{ error: 'slow' }, 429])
    const body = (await request.json().catch(() => null)) ?? {}
    const player = /^[0-9a-f-]{36}$/.test(body.player) ? body.player : ''
    const board = BOARD.get(BOARD.idFromName('celt'))
    switch (new URL(request.url).pathname) {
      case '/start': return reply(await board.start())
      case '/top': return reply(await board.top(player))
      case '/score': return reply(await board.score(player, body))
      default: return reply([{ error: 'path' }, 404])
    }
  },
}
