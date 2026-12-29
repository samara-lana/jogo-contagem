import { paintSheet } from './studio.js'

onmessage = ({ data: { key, name, clip, side, scale } }) => {
  const sheet = paintSheet(name, clip, side, scale).transferToImageBitmap()
  postMessage({ key, sheet }, [sheet])
}
