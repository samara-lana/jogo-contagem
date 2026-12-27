import { Color } from 'three'
import { toon } from '../batch.js'

/** 1 is the white town under the cement, 0 is the town after the filters. Shared by every dusty material. */
export const dust = { value: 1 }
const white = { value: new Color(0xf3f1ea) }

/** Vertex-coloured material that turns white wherever a face looks up. */
export function dusty(options = {}) {
  const material = toon({ vertexColors: true, ...options })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDust = dust
    shader.uniforms.uWhite = white
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vUp;')
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        #ifdef USE_INSTANCING
          vUp = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal).y;
        #else
          vUp = normalize(mat3(modelMatrix) * objectNormal).y;
        #endif`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vUp;\nuniform float uDust;\nuniform vec3 uWhite;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float covered = smoothstep(0.25, 0.6, vUp) * uDust;
        diffuseColor.rgb = mix(diffuseColor.rgb, uWhite, covered * 0.97);
        diffuseColor.rgb = mix(diffuseColor.rgb, uWhite, uDust * 0.16);`)
  }
  return material
}
export const town = dusty()
