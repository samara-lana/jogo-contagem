// One sheet per clip and view, or all five views together on small sheets.
import { cell, draw, drawnSide, frames } from './cast.js'
import { canvas, on } from './ink.js'
import { UNIT } from './figures.js'

/** How a sheet is laid out. `k` picks one drawing instead of the whole clip. */
export function layout(name, clip, side, scale, k = null) {
  const reach = cell(name, clip, Math.max(0, side))
  if (side === -1) for (let i = 1; i < 5; i++) {
    cell(name, clip, i).forEach((v, j) => { reach[j] = Math.max(reach[j], v) })
  }
  const n = k === null ? frames(name, clip) : 1
  const views = side === -1 ? 5 : 1
  const cols = views === 5 ? (n >= 8 ? 10 : 5) : Math.ceil(Math.sqrt(n))
  const rows = Math.ceil(n * views / cols)
  const [w, h] = [Math.ceil((reach[0] + reach[2]) * scale), Math.ceil((reach[1] + reach[3]) * scale)]
  return { reach, n, cols, rows, w, h, views }
}

export function paintSheet(name, clip, side, scale, k = null) {
  const { reach, n, cols, rows, w, h, views } = layout(name, clip, side, scale, k)
  const surface = canvas(w * cols, h * rows)
  const pen = surface.getContext('2d')
  for (let i = 0; i < n * views; i++) {
    const view = views === 5 ? Math.floor(i / n) : side
    paintCell(pen, name, clip, view, k ?? (i % n), (i % cols) * w, Math.floor(i / cols) * h, reach, w, h)
  }
  return surface
}

function paintCell(pen, name, clip, side, k, x, y, [left, up, right, down], w, h) {
  on(pen, (p) => {
    p.beginPath()
    p.rect(x, y, w, h)
    p.clip()
    p.translate(x + (w * left) / (left + right), y + (h * up) / (up + down))
    p.scale(w / (left + right) / UNIT, h / (up + down) / UNIT)
    draw(name, clip, drawnSide(name, side), k)
  }, k)
}

/** One drawing on its own, for the lists on the page. */
export function portrait(name, clip, side, k, size) {
  const [left, up, right, down] = cell(name, clip, side)
  const surface = Object.assign(document.createElement('canvas'), { width: size, height: size })
  const s = size / Math.max(left + right, up + down)
  on(surface.getContext('2d'), (p) => {
    p.translate(size / 2 + ((left - right) / 2) * s, size / 2 + ((up - down) / 2) * s)
    p.scale(s / UNIT, s / UNIT)
    draw(name, clip, side, k)
  }, k)
  return surface
}
