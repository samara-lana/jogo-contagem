import {
  BoxGeometry, BufferAttribute, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, DataTexture, Euler, IcosahedronGeometry,
  Matrix4, Mesh, MeshToonMaterial, NearestFilter, Quaternion, RedFormat, SphereGeometry, TorusGeometry, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const ramp = new DataTexture(new Uint8Array([120, 176, 228, 255]), 4, 1, RedFormat)
ramp.minFilter = ramp.magFilter = NearestFilter
ramp.needsUpdate = true

export const toon = (options = {}) => new MeshToonMaterial({ gradientMap: ramp, ...options })
export const painted = toon({ vertexColors: true })

const euler = new Euler()
const quaternion = new Quaternion()
const color = new Color()

/** Collects coloured primitives and merges them into a single mesh. */
export class Batch {
  parts = []
  base = new Matrix4()

  /** Everything added next is placed relative to this spot. */
  from(x = 0, y = 0, z = 0, turn = 0) {
    this.base = new Matrix4().makeRotationY(turn).setPosition(x, y, z)
    return this
  }

  add(geometry, hex, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1]) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    part.deleteAttribute('uv')
    part.applyMatrix4(
      new Matrix4().compose(new Vector3(x, y, z), quaternion.setFromEuler(euler.set(rx, ry, rz)), new Vector3(sx, sy, sz)).premultiply(this.base),
    )
    if (!part.getAttribute('color')) {
      color.set(hex)
      const colors = new Float32Array(part.getAttribute('position').count * 3)
      for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i)
      part.setAttribute('color', new BufferAttribute(colors, 3))
    }
    this.parts.push(part)
    return this
  }

  box(w, h, d, hex, at, turn, scale) { return this.add(new BoxGeometry(w, h, d), hex, at, turn, scale) }
  tube(top, bottom, h, hex, at, turn, sides = 10) { return this.add(new CylinderGeometry(top, bottom, h, sides), hex, at, turn) }
  cone(r, h, hex, at, turn, sides = 10) { return this.add(new ConeGeometry(r, h, sides), hex, at, turn) }
  ball(r, hex, at, scale, detail = 12) { return this.add(new SphereGeometry(r, detail, Math.ceil(detail * 0.7)), hex, at, [0, 0, 0], scale) }
  pill(r, h, hex, at, turn, scale) { return this.add(new CapsuleGeometry(r, h, 4, 10), hex, at, turn, scale) }
  ring(r, thick, hex, at, turn, arc = Math.PI * 2) { return this.add(new TorusGeometry(r, thick, 6, 20, arc), hex, at, turn) }
  rock(r, hex, at, scale, turn = [0, 0, 0]) { return this.add(new IcosahedronGeometry(r, 0), hex, at, turn, scale) }

  /** Straight bar between two points. */
  bar(a, b, r, hex, sides = 6) {
    const from = new Vector3(...a)
    const to = new Vector3(...b)
    const along = to.clone().sub(from)
    const geometry = new CylinderGeometry(r, r, along.length(), sides)
    geometry.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), along.normalize()))
    return this.add(geometry, hex, from.add(to).multiplyScalar(0.5).toArray())
  }

  geometry() {
    const merged = mergeGeometries(this.parts)
    this.parts = []
    return merged
  }

  mesh({ cast = true, receive = false, material = painted } = {}) {
    const mesh = new Mesh(this.geometry(), material)
    mesh.castShadow = cast
    mesh.receiveShadow = receive
    return mesh
  }
}
