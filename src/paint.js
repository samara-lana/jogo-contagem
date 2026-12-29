// The paint: every surface in the square goes through these materials, which share one light, one haze and one
// box of brushes. Nothing here moves by itself: the marks belong to the things, not to the screen.
import { CanvasTexture, Color, DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, ShaderMaterial, SRGBColorSpace, UniformsLib, UniformsUtils, Vector3, Vector4 } from 'three'
import { C, random } from './ink.js'

/** Tiles of brush: R slow swell, G quick swell, B dry bristles along u, A specks. */
function bristles() {
  const n = 256
  const data = new Uint8Array(n * n * 4)
  const r = random(77)
  const lattice = (cols, rows) => {
    const v = Float32Array.from({ length: cols * rows }, r)
    return (x, y) => {
      const [u, w] = [(x / n) * cols, (y / n) * rows]
      const [i, j] = [Math.floor(u), Math.floor(w)]
      const ease = (t) => t * t * (3 - 2 * t)
      const [f, g] = [ease(u - i), ease(w - j)]
      const at = (a, b) => v[(a % cols) + (b % rows) * cols]
      return (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g
    }
  }
  const [slow, quick, hair, patch] = [lattice(8, 8), lattice(32, 32), lattice(10, 128), lattice(16, 24)]
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4
      data[i] = 255 * slow(x, y)
      data[i + 1] = 255 * quick(x, y)
      data[i + 2] = 255 * (hair(x, y) * 0.65 + patch(x, y) * 0.35)
      data[i + 3] = r() > 0.985 ? 255 : 0
    }
  }
  const map = new DataTexture(data, n, n)
  map.wrapS = map.wrapT = RepeatWrapping
  map.minFilter = LinearMipmapLinearFilter
  map.magFilter = LinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}

/** What the hour does to the paint, shared by every material. */
export const air = {
  uLight: { value: new Color() }, uShade: { value: new Color() }, uHaze: { value: new Color() }, uSun: { value: new Vector3(0, 1, 0) },
  uDark: { value: 0 }, uPixel: { value: 0.002 }, uLamps: { value: [new Vector4(), new Vector4()] }, uReach: { value: [12, 17] },
  uInk: { value: new Color(C.ink) }, uPaper: { value: new Color(C.paper) }, uBrush: { value: bristles() },
}

const COMMON = /* glsl */`
uniform vec3 uLight, uShade, uHaze, uSun, uInk, uPaper;
uniform float uDark, uPixel;
uniform vec4 uLamps[2];
uniform float uReach[2];
uniform sampler2D uBrush;
varying vec3 vWorld;
varying float vDeep;
/** Paint under the hour: violet in the shade, warm under a lamp. Lamplight comes in three washes. */
vec3 under(vec3 paint, float sun, float rough) {
  vec3 c = paint * mix(uShade, uLight, sun);
  if (uDark > .01) for (int i = 0; i < 2; i++) {
    float g = 1. - distance(vWorld, uLamps[i].xyz) / uReach[i] + (rough - .5) * .12;
    g = (smoothstep(.0, .05, g) + smoothstep(.28, .34, g) + smoothstep(.54, .6, g)) / 3.;
    c += paint * vec3(1., .66, .27) * g * uLamps[i].w;
  }
  return c;
}
vec3 haze(vec3 c) { return mix(c, uHaze, smoothstep(70., 340., vDeep) * .82); }
`
const SHADOW_IN = '#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n'
/** Where the point `P` falls on the sun's map. */
const CAST = (point) => `
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(${point}, 1.);
#endif
`
const END = '\n#include <colorspace_fragment>\n'

function material({ vertex, fragment, uniforms = {}, shadow = true, ...options }) {
  const own = shadow ? UniformsUtils.clone(UniformsLib.lights) : {}
  return new ShaderMaterial({ uniforms: Object.assign(own, air, uniforms), vertexShader: vertex, fragmentShader: fragment, lights: shadow, ...options })
}

// ---- built things: walls, benches, pipes

const solidVertex = /* glsl */`
attribute vec3 tone;
attribute vec4 cell;
attribute vec3 form;
varying vec3 vTone, vFacing, vWorld;
varying vec4 vCell;
varying vec3 vForm;
varying float vDeep;
#include <shadowmap_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.);
  vWorld = world.xyz;
  vFacing = normalize(mat3(modelMatrix) * normal);
  vTone = tone; vCell = cell; vForm = form;
  vec4 seen = viewMatrix * world;
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  ${CAST('vWorld + vFacing * .14')}
}`

const solidFragment = /* glsl */`
${SHADOW_IN}
varying vec3 vTone, vFacing;
varying vec4 vCell;
varying vec3 vForm;
${COMMON}
void main() {
  vec3 n = normalize(vFacing);
  vec3 toEye = normalize(cameraPosition - vWorld);
  float seed = vForm.z * 17.;
  vec2 spot = vCell.xz + seed;
  vec4 mark = texture2D(uBrush, vForm.x > 0. ? vWorld.xy * vec2(.31, .37) + vWorld.zx * .23 : spot * vec2(.21, .43));
  float metre = vDeep * uPixel;

  // Lines along the edges. Each wanders, swells and now and then lifts off the wall.
  vec2 px = max(fwidth(vCell.xz), vec2(1e-5));
  vec4 along = vec4(texture2D(uBrush, vec2(vCell.z * .16 + seed, .13)).rg, texture2D(uBrush, vec2(vCell.x * .16 - seed, .61)).rg);
  vec4 swell = vec4(along.x, 1. - along.x, along.z, 1. - along.z);
  vec4 thick = max(vec4(.021), px.xxyy * 1.15) * (.3 + 1.35 * swell);
  vec4 away = vCell - (swell.wzyx - .3) * .03 * step(vec4(.4), vCell.yxwz);
  vec4 cover = (1. - smoothstep(thick - px.xxyy * .6, thick + px.xxyy * .6, away)) * smoothstep(.1, .2, swell);
  vec2 room = (vCell.xz + vCell.yw) / px;
  float line = max(max(cover.x, cover.y), max(cover.z, cover.w)) * smoothstep(3., 12., min(room.x, room.y));
  // Round things have no edges: the line sits where they turn away.
  if (vForm.x > 0.) {
    float g = abs(dot(n, toEye));
    float inward = vForm.x * (1. - sqrt(max(0., 1. - g * g)));
    float w = clamp(max(.017, metre * 1.1), 0., vForm.x * .34) * (.45 + 1.1 * mark.r);
    line = max(line, (1. - smoothstep(w * .7, w * 1.3 + metre * .4, inward)) * smoothstep(2., 6., vForm.x * 2. / metre));
  }

  // Three flat tones, and the brush shows where one meets the next.
  float mask = getShadowMask();
  float facing = dot(n, uSun);
  float sun = smoothstep(.0, .1, facing + (mark.b - .5) * .2) * .72 + smoothstep(.45, .52, facing + (mark.b - .5) * .24) * .28;
  sun *= smoothstep(.36, .6, mask + (mark.b - .5) * .4);
  vec3 paint = vTone * (1. + (mark.b - .5) * .2 + (mark.r - .5) * .12);
  // The colour was laid in a hurry: thicker at the foot of a wall, and it misses the line here and there.
  float foot = smoothstep(.55, .0, vCell.z / max(.01, vCell.z + vCell.w) + (mark.b - .5) * .5) * step(.6, vCell.z + vCell.w) * step(vCell.z, 8.5);
  paint = mix(paint, paint * vec3(.86, .72, .86), foot * .55);
  float miss = (1. - smoothstep(.0, .012, abs(vCell.x - thick.x - .012) - .006)) * smoothstep(.5, .62, along.y) * step(vCell.x, 3.) * smoothstep(9., 3., vDeep);
  paint = mix(paint, uPaper, miss * .75);

  // Bark: short strokes that follow the limb.
  if (vForm.y < -.5) {
    vec2 skin = vec2(atan(n.x, n.z) * 2.4, vCell.z * 1.5 + vWorld.y * .2);
    skin.x += (texture2D(uBrush, vec2(vCell.z * .11, seed)).r - .5) * .5;
    vec2 at = floor(vec2(skin.x * 1.9, skin.y + floor(skin.x * 1.9) * .37));
    vec2 spotted = fract(vec2(skin.x * 1.9, skin.y + at.x * .37));
    float luck = fract(sin(dot(at, vec2(12.99, 78.23))) * 43758.5);
    float w = .1 * sin(clamp((spotted.y - .12) / .7, 0., 1.) * 3.1416);
    float mark2 = (1. - smoothstep(w, w + .05, abs(spotted.x - .3 - luck * .4))) * step(.5, luck) * smoothstep(26., 10., vDeep);
    paint = mix(paint, paint * vec3(.45, .34, .5), mark2 * step(.05, w));
    paint = mix(paint, paint * vec3(1.28, 1.16, 1.02), smoothstep(.55, .62, mark.r) * .6);
  }

  vec3 c = under(paint, sun, mark.b);
  vec3 glowing = mix(paint, vec3(1., .66, .2) * (.8 + .5 * mark.r) * (vTone + .25), .94);
  c = mix(c, glowing, max(0., vForm.y) * uDark);
  vec3 stroke = mix(uInk * (.6 + .4 * uLight), c * vec3(.42, .3, .5), smoothstep(16., 75., vDeep));
  c = mix(c, stroke, line * mix(1., .75, smoothstep(30., 110., vDeep)));
  gl_FragColor = vec4(haze(c), 1.);
  ${END}
}`
export const solid = material({ vertex: solidVertex, fragment: solidFragment })

// ---- painted sheets: signs, cloths, leaves of a palm, water

/** A drawing on a surface that stays put. `lit` is how much it glows at night, `shaded` whether shadows reach it. */
export function sheet(map, { lit = 0, blend = false, side = DoubleSide, shaded = false, bias = 0, cut = 0.5, clear = false, extra = '', declare = '', uniforms = {} } = {}) {
  return material({
    uniforms: { map: { value: map }, uFlow: { value: 0 }, ...uniforms }, shadow: shaded, transparent: blend, depthWrite: !blend, side, alphaToCoverage: !blend,
    polygonOffset: bias !== 0, polygonOffsetFactor: -bias, polygonOffsetUnits: -bias,
    vertex: /* glsl */`
      varying vec2 vUv; varying vec3 vWorld; varying float vDeep; uniform float uFlow;
      ${shaded ? '#include <shadowmap_pars_vertex>' : ''}
      void main() {
        vUv = uv + vec2(0., uFlow);
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        vec4 seen = viewMatrix * world;
        vDeep = -seen.z;
        gl_Position = projectionMatrix * seen;
        ${shaded ? CAST('vWorld + vec3(0., .14, 0.)') : ''}
      }`,
    fragment: /* glsl */`
      ${shaded ? SHADOW_IN : ''}
      uniform sampler2D map; varying vec2 vUv; ${declare}
      ${COMMON}
      void main() {
        vec4 p = texture2D(map, vUv);
        ${blend ? 'if (p.a < .02) discard;' : `p.a = (p.a - ${cut.toFixed(2)}) / max(fwidth(p.a), 1e-3) + .5; if (p.a <= 0.) discard;`}
        vec4 mark = texture2D(uBrush, vWorld.xz * .3 + vWorld.y * .21);
        float sun = ${shaded ? 'smoothstep(.36, .6, getShadowMask() + (mark.b - .5) * .4)' : '.9'};
        vec3 c = mix(under(p.rgb, sun, mark.b), p.rgb * 1.1, ${lit.toFixed(2)} * uDark);
        ${extra}
        gl_FragColor = vec4(${clear ? 'c' : 'haze(c)'}, min(1., p.a));
        ${END}
      }`,
  })
}

// ---- cards that always lie flat to the eye: foliage, tufts, stones

const cardVertex = (shadow) => /* glsl */`
attribute vec3 spot;
attribute vec2 size;
attribute vec4 frame;
attribute vec4 trait;
varying vec2 vUv; varying vec4 vTrait;
varying vec3 vWorld; varying float vDeep;
${shadow ? '#include <shadowmap_pars_vertex>' : ''}
void main() {
  // position.xy goes from -1 to 1; position.z is how far the middle swells, for the depth only.
  float upright = trait.x;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = normalize(mix(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), vec3(0., 1., 0.), upright));
  float tall = position.y + upright;
  vWorld = spot + right * position.x * size.x + up * tall * size.y;
  vUv = frame.xy + frame.zw * (vec2(position.x * trait.y, position.y) * .5 + .5);
  vTrait = trait;
  vec4 seen = viewMatrix * vec4(vWorld, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  vec4 front = projectionMatrix * (seen + vec4(0., 0., position.z * min(size.x, size.y) * trait.z, 0.));
  if (front.w > .1) gl_Position.z = front.z / front.w * gl_Position.w;
  ${shadow ? CAST('spot + uSunAt * size.x * 1.15 + vec3(0., size.y * .4, 0.)') : ''}
}`
export const cardMaterial = (map) => material({
  uniforms: { map: { value: map }, uSunAt: air.uSun }, alphaToCoverage: true, side: DoubleSide,
  vertex: cardVertex(true).replace('attribute vec3 spot;', 'uniform vec3 uSunAt;\nattribute vec3 spot;'),
  fragment: /* glsl */`
    ${SHADOW_IN}
    uniform sampler2D map; varying vec2 vUv; varying vec4 vTrait;
    ${COMMON}
    void main() {
      vec4 p = texture2D(map, vUv);
      p.a = (p.a - .5) / max(fwidth(p.a), 1e-3) + .5;
      if (p.a <= 0.) discard;
      float sun = mix(.45, 1., getShadowMask());
      gl_FragColor = vec4(haze(under(p.rgb * vTrait.w, sun, .5)), min(1., p.a));
      ${END}
    }`,
})
export const cardShadow = (map) => new ShaderMaterial({
  uniforms: { map: { value: map } }, side: DoubleSide, vertexShader: cardVertex(false),
  fragmentShader: 'uniform sampler2D map; varying vec2 vUv; varying vec4 vTrait; void main() { if (texture2D(map, vUv).a < .5) discard; gl_FragColor = vec4(1.); }',
})

// ---- somebody drawn, standing on the ground

const actorVertex = (shadow) => /* glsl */`
uniform vec4 uReachOut; // the card: left, up, right, down in metres
uniform vec4 uBox; // the same for the cell of the drawing on it
uniform vec4 uTurn; // mirror, rim light, bias, tilt
uniform vec3 uSunAt;
varying vec2 vCell; varying vec3 vWorld; varying float vDeep;
${shadow ? '#include <shadowmap_pars_vertex>' : ''}
void main() {
  vec3 spot = modelMatrix[3].xyz;
  vec3 up = modelMatrix[1].xyz;
  vec3 toEye = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 right = normalize(cross(up, toEye)) * length(up);
  vec2 at = vec2(mix(-uReachOut.x, uReachOut.z, uv.x), mix(-uReachOut.w, uReachOut.y, uv.y));
  vCell = vec2((at.x * uTurn.x + uBox.x) / (uBox.x + uBox.z), (uBox.y - at.y) / (uBox.y + uBox.w));
  float s = sin(uTurn.w), k = cos(uTurn.w);
  vWorld = spot + right * (at.x * k - at.y * s) + up * (at.x * s + at.y * k);
  vec4 seen = viewMatrix * vec4(vWorld, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  vec4 front = projectionMatrix * (seen + vec4(0., 0., uTurn.z, 0.));
  if (front.w > .1) gl_Position.z = front.z / front.w * gl_Position.w;
  ${shadow ? CAST('spot + uSunAt * .7 + vec3(0., .55, 0.)') : ''}
}`
/** One drawing out of a sheet, empty outside its cell. */
const PICK = /* glsl */`
varying vec2 vCell;
uniform vec4 uFrame; // u, v, du, dv
vec4 pick(sampler2D page) {
  vec4 p = texture2D(page, uFrame.xy + uFrame.zw * clamp(vCell, .004, .996));
  vec2 within = step(vec2(0.), vCell) * step(vCell, vec2(1.));
  return p * within.x * within.y;
}`
const actorFragment = /* glsl */`
${SHADOW_IN}
uniform vec4 uTurn;
uniform sampler2D map;
${PICK}
${COMMON}
void main() {
  vec4 p = pick(map);
  p.a = clamp((p.a - .5) / max(fwidth(p.a), 1e-3) + .5, 0., 1.);
  // A sliver of lamplight on the silhouette of low obstacles, before the runner reaches them.
  float light = uTurn.y * uDark * smoothstep(6., 12., vDeep) * (1. - smoothstep(28., 46., vDeep));
  float rim = 0.;
  if (light > .01) {
    vec2 at = uFrame.xy + uFrame.zw * clamp(vCell, .01, .99);
    vec2 dx = dFdx(at) * 1.55, dy = dFdy(at) * 1.55;
    float edge = max(texture2D(map, at - dx).a, texture2D(map, at + dx).a);
    rim = smoothstep(.25, .72, max(edge, texture2D(map, at - dy).a)) * light;
  }
  if (max(p.a, rim) <= .01) discard;
  float sun = mix(.5, 1., getShadowMask());
  // People stay readable after dark: the pen kept their colours a little brighter than the square's.
  vec3 c = under(p.rgb, sun, .5);
  c = mix(c, p.rgb * (.3 + .7 * uLight), .3 * uDark);
  c += p.rgb * light * .34;
  c = mix(c, vec3(.98, .68, .26), rim * (1. - p.a) * .82);
  gl_FragColor = vec4(haze(c), max(p.a, rim * .87));
  ${END}
}`
export function actorMaterials() {
  const own = {
    map: { value: null }, uReachOut: { value: new Vector4() }, uBox: { value: new Vector4(1, 1, 1, 1) }, uFrame: { value: new Vector4(0, 0, 1, 1) },
    uTurn: { value: new Vector4(1, 1, 0.12, 0) }, uSunAt: air.uSun,
  }
  return {
    own,
    // Blended after everything solid, so an outline is as smooth as the pen left it.
    face: material({ uniforms: own, vertex: actorVertex(true), fragment: actorFragment, transparent: true, depthWrite: true, side: DoubleSide }),
    shadow: new ShaderMaterial({
      uniforms: own, vertexShader: actorVertex(false), side: DoubleSide,
      fragmentShader: `uniform sampler2D map; ${PICK} void main() { if (pick(map).a < .5) discard; gl_FragColor = vec4(1.); }`,
    }),
  }
}

/** Where a foot or a wheel meets the ground: a dab of ink, one instance each. `tread` is ahead (x, z), half sizes; `weight` how much it bears (negative for wheels). */
export const treadMaterial = material({
  shadow: false, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
  vertex: /* glsl */`
    attribute vec4 spot; attribute vec4 tread;
    varying vec2 vAt; varying float vWeight; varying vec3 vWorld; varying float vDeep;
    void main() {
      vAt = position.xz; vWeight = spot.w;
      vWorld = spot.xyz + vec3(tread.x, 0., tread.y) * position.z * tread.w + vec3(tread.y, 0., -tread.x) * position.x * tread.z;
      vec4 seen = viewMatrix * vec4(vWorld, 1.);
      vDeep = -seen.z;
      gl_Position = projectionMatrix * seen;
    }`,
  fragment: /* glsl */`
    varying vec2 vAt; varying float vWeight;
    ${COMMON}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * .9);
      float edge = length(vAt);
      float a = vWeight < 0. ? (1. - smoothstep(.71, .98, edge)) * -vWeight
                            : (1. - smoothstep(.62, 1., length(vAt) + (mark.b - .5) * .22)) * vWeight;
      if (a < .01) discard;
      gl_FragColor = vec4(vWeight < 0. ? vec3(.095, .015, .052) : uInk * (.35 + .4 * uLight), a);
      ${END}
    }`,
})

// ---- the ground and the track

const floorVertex = /* glsl */`
uniform vec3 uSunAt;
varying vec2 vUv; varying vec3 vWorld, vFacing; varying float vDeep;
#include <shadowmap_pars_vertex>
void main() {
  vUv = uv; vWorld = position; vFacing = normal;
  vec4 seen = viewMatrix * vec4(position, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  // Nothing of the ground casts, so its shadows can start right at the foot of things: this undoes the light's bias.
  ${CAST('vWorld - uSunAt * .13')}
}`
/** The painted map, with strokes of the right brush over it: blades on the lawns, trowel marks on everything else. */
export const earth = (map, strokes) => material({
  uniforms: { map: { value: map }, strokes: { value: strokes }, uSunAt: air.uSun }, vertex: floorVertex,
  fragment: /* glsl */`
    ${SHADOW_IN}
    uniform sampler2D map, strokes; varying vec2 vUv; varying vec3 vFacing;
    ${COMMON}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * .11);
      // The edge between two colours is dragged about by the bristles, so it never reads as a blur.
      vec2 drag = (texture2D(uBrush, vWorld.xz * .37).rg - .5) * .0011;
      vec3 base = texture2D(map, vUv + drag).rgb;
      float grass = smoothstep(1.06, 1.2, base.g / max(base.r, .001)) * smoothstep(1.5, 2., base.g / max(base.b, .001));
      vec2 q = vWorld.xz;
      vec4 near = texture2D(strokes, q * .19);
      vec4 wide = texture2D(strokes, mat2(.8, .6, -.6, .8) * q * .063);
      vec3 blades = base;
      blades = mix(blades, base * vec3(.42, .72, .75), max(near.r * .75, wide.r * .5));
      blades = mix(blades, base * vec3(1.65, 1.3, .7) + vec3(.03, .03, 0.), max(near.g * .8, wide.g * .55));
      vec3 plaster = base * (1. + (near.b - .5) * .3 + (wide.b - .5) * .3);
      plaster = mix(plaster, base * vec3(.62, .48, .62), near.a * .55 * smoothstep(40., 10., vDeep));
      vec3 paint = mix(plaster, blades, grass) * (1. + (mark.r - .5) * .16);
      float mask = getShadowMask();
      float sun = smoothstep(.3, .66, mask + (mix(near.b, near.r, grass) - .4) * .45);
      sun *= .86 + .14 * smoothstep(.62, .8, dot(normalize(vFacing), uSun) + (mark.b - .5) * .2);
      gl_FragColor = vec4(haze(under(paint, sun, mark.b)), 1.);
      ${END}
    }`,
})
export const paving = (map) => material({
  uniforms: { map: { value: map }, uSunAt: air.uSun }, vertex: floorVertex,
  fragment: /* glsl */`
    ${SHADOW_IN}
    uniform sampler2D map; varying vec2 vUv; varying vec3 vFacing;
    ${COMMON}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * vec2(.13, .17));
      vec4 wide = texture2D(uBrush, vWorld.zx * .031);
      // Further off the bricks run together, as they do to the eye.
      float brick = smoothstep(.06, .09, vUv.x) * smoothstep(.06, .09, 1. - vUv.x) * smoothstep(.06, .1, abs(vUv.x - .5));
      float soften = mix(.62 * smoothstep(11., 30., vDeep), .75 * smoothstep(8., 21., vDeep), uDark * brick);
      vec3 paint = mix(texture2D(map, vUv).rgb, texture2D(map, vUv, 3.2).rgb, soften);
      // Worn by feet: paler patches and damp ones, bigger than any brick, so the pattern never repeats.
      paint = mix(paint, paint * vec3(1.18, 1.08, .92), smoothstep(.52, .7, wide.r + (mark.b - .5) * .3) * .7);
      paint = mix(paint, paint * vec3(.8, .68, .82), smoothstep(.58, .74, 1. - wide.g + (mark.b - .5) * .4) * .6);
      float sun = smoothstep(.34, .62, getShadowMask() + (mark.b - .5) * .4);
      gl_FragColor = vec4(haze(under(paint, sun, mark.b)), 1.);
      ${END}
    }`,
})

/** A drawing turned into a texture. */
export function drawn(surface, { repeat = false, anisotropy = 8 } = {}) {
  const map = new CanvasTexture(surface)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = anisotropy
  if (repeat) map.wrapS = map.wrapT = RepeatWrapping
  return map
}
export const custom = material
export const GLSL = { COMMON, END }
