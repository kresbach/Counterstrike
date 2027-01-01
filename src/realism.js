// Realismus-Schicht: Verwitterung per Shader (Schmutz, Laufspuren, großflächige Farbvariation)
// und Farbkorrektur als Nachbearbeitung (Kontrast, Split-Toning, Vignette, Filmkorn).
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { weatherNodes } from './gpu.js';
import { noiseTexture, NOISE_GLSL } from './noise.js';

const NOISE = `
varying vec3 vWPos;
` + NOISE_GLSL;

const WALL = `
  {
    vec2 hp = vec2(vWPos.x + vWPos.z, vWPos.y);
    float macro = rf(vec2(vWPos.x * 0.9 + vWPos.z * 1.1, vWPos.y * 0.7) * 0.09);
    diffuseColor.rgb *= mix(0.8, 1.1, macro);
    // aufgespritzter Schmutz am Fuß der Wand
    float edge = 0.7 + 0.9 * rn(hp * vec2(0.9, 0.5));
    float grime = 1.0 - smoothstep(0.0, edge, vWPos.y);
    diffuseColor.rgb *= mix(1.0, 0.66, grime * 0.85);
    diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0, 0.92, 0.82), grime * 0.6);
    // Laufspuren von Regen und Rost
    float st = rn(vec2(hp.x * 3.1, hp.y * 0.07 + rn(vec2(hp.x * 3.1, 0.0)) * 3.0));
    st = pow(st, 5.0) * smoothstep(0.8, 3.0, vWPos.y);
    diffuseColor.rgb *= 1.0 - st * 0.35;
    // feine Flecken
    float sp = rn(hp * 6.0);
    diffuseColor.rgb *= 0.96 + 0.08 * sp;
  }
`;

const GROUND = `
  {
    float macro = rf(vWPos.xz * 0.055);
    float pch = smoothstep(0.45, 0.7, rf(vWPos.xz * 0.16 + 13.0));
    diffuseColor.rgb *= mix(0.82, 1.1, macro);
    // dunklere, verdichtete Stellen (Trampelpfade, Öl, Feuchtigkeit)
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.74, 0.7), pch * 0.55);
    float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.85 + 0.25 * macro);
  }
`;

const GENERIC = `
  {
    float macro = rf(vec2(vWPos.x + vWPos.y * 0.7, vWPos.z - vWPos.y * 0.5) * 0.35);
    diffuseColor.rgb *= mix(0.86, 1.08, macro);
  }
`;

const GROUND_ROUGH = `
  {
    float wet = smoothstep(0.55, 0.75, rf(vWPos.xz * 0.16 + 13.0));
    roughnessFactor = clamp(roughnessFactor - wet * 0.18, 0.05, 1.0);
  }
`;

// Parallax-Occlusion-Mapping: verschiebt die Texturkoordinaten entlang des Blickstrahls in die
// Höhenkarte hinein, so dass Fugen, Pflastersteine und Ziegel echte Tiefe bekommen.
// Der Tangentenraum wird über Bildschirmableitungen bestimmt (funktioniert auf jeder Fläche).
const POM = `
  vec2 pomUv = vMapUv;
  {
    vec3 Vw = cameraPosition - vWPos;
    float dist = length(Vw);
    float fade = 1.0 - smoothstep(9.0, 22.0, dist);
    vec3 dp1 = dFdx(vWPos), dp2 = dFdy(vWPos);
    vec2 duv1 = dFdx(vMapUv), duv2 = dFdy(vMapUv);
    vec3 nc = cross(dp1, dp2);
    if (fade > 0.0 && dot(nc, nc) > 1e-16) {
      vec3 V = Vw / dist;
      vec3 N = normalize(nc);
      if (dot(N, V) < 0.0) N = -N;
      vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
      float det = dot(dp1, dp2perp);
      if (abs(det) > 1e-14) {
        vec3 gu = (dp2perp * duv1.x + dp1perp * duv2.x) / det;
        vec3 gv = (dp2perp * duv1.y + dp1perp * duv2.y) / det;
        float vn = max(dot(V, N), 0.18);
        vec2 offMax = vec2(dot(gu, -V), dot(gv, -V)) * (pomDepth * fade / vn);
        float L = mix(12.0, 6.0, vn);
        float dl = 1.0 / L;
        vec2 dOff = offMax * dl;
        vec2 uv = vMapUv;
        float cd = 0.0;
        float hd = 1.0 - textureGrad(pomHeight, uv, duv1, duv2).r;
        for (int i = 0; i < 12; i++) {
          if (cd >= hd || float(i) >= L) break;
          uv += dOff; cd += dl;
          hd = 1.0 - textureGrad(pomHeight, uv, duv1, duv2).r;
        }
        vec2 prevUv = uv - dOff;
        float after = hd - cd;
        float before = (1.0 - textureGrad(pomHeight, prevUv, duv1, duv2).r) - (cd - dl);
        float w = after / (after - before + 1e-5);
        pomUv = mix(uv, prevUv, clamp(w, 0.0, 1.0));
        // Selbstverschattung der Vertiefungen: tiefere Stellen etwas dunkler
        pomAO = 1.0 - (1.0 - textureGrad(pomHeight, pomUv, duv1, duv2).r) * 0.35 * fade;
      }
    }
  }
`;

// Feine Normalen in der Ferne abflachen: verhindert Glitzern/Flimmern feiner Strukturen
const NORMAL_FADE = `
  normal = normalize(mix(normal, nonPerturbedNormal, smoothstep(14.0, 55.0, length(cameraPosition - vWPos)) * 0.75));
`;

let POM_ON = true;
export function setRealismQuality(q) { POM_ON = q !== 'low'; }

// kind: 'wall' | 'ground' | 'generic'; pom: { tex: Höhenkarte, depth: Tiefe in Metern }
// wet: zusätzliche Glätte feuchter Stellen (spiegelnde Böden auf Ultra)
let GPU_ON = false;
export function setRealismGpu(v) { GPU_ON = v; }
export function weather(mat, kind = 'generic', pom = null, wet = 0) {
  const prev = mat.onBeforeCompile;
  const usePom = !!(pom && pom.tex && POM_ON && mat.map);
  if (usePom) {
    mat.userData.pomUniforms = { pomHeight: { value: pom.tex }, pomDepth: { value: pom.depth } };
  }
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  {
    vec4 wp = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    vWPos = (modelMatrix * wp).xyz;
  }`);
    const look = kind === 'wall' ? WALL : kind === 'ground' ? GROUND : GENERIC;
    let fs = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE + (usePom ? '\nuniform sampler2D pomHeight; uniform float pomDepth;' : ''));
    sh.uniforms.noiseTex = { value: noiseTexture() };
    if (usePom) {
      Object.assign(sh.uniforms, mat.userData.pomUniforms);
      const mapCode = THREE.ShaderChunk.map_fragment.replaceAll('vMapUv', 'pomUv');
      const nrmCode = THREE.ShaderChunk.normal_fragment_maps.replaceAll('vNormalMapUv', '(pomUv + vNormalMapUv - vMapUv)');
      fs = fs
        .replace('#include <map_fragment>', 'float pomAO = 1.0;\n' + POM + mapCode + '\ndiffuseColor.rgb *= pomAO;\n' + look)
        .replace('#include <normal_fragment_maps>', nrmCode + NORMAL_FADE);
    } else {
      fs = fs.replace('#include <map_fragment>', '#include <map_fragment>\n' + look);
      if (mat.normalMap) fs = fs.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + NORMAL_FADE);
    }
    if (kind === 'ground') fs = fs.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + GROUND_ROUGH.replace('wet * 0.18', 'wet * ' + (0.18 + wet).toFixed(2)));
    sh.fragmentShader = fs;
  };
  mat.customProgramCacheKey = () => (GPU_ON && mat.userData.gpuKey) || 'weather-' + kind + (usePom ? '-pom' : '') + wet;
  // dieselbe Verwitterung als Node-Shader für den WebGPU-Renderer (von WebGL ignoriert)
  weatherNodes(mat, kind, GPU_ON && usePom ? pom : null, wet);
  mat.needsUpdate = true;
  return mat;
}

// Farbkorrektur im Ausgaberaum (nach Tone-Mapping)
export function createGradePass(sharp = 0.9) {
  const pass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, time: { value: 0 }, res: { value: new THREE.Vector2(1280, 720) }, sharp: { value: sharp } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float time, sharp; uniform vec2 res; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        // Kontrastadaptives Nachschärfen (gegen weiches, verwaschenes Bild)
        vec2 px = 1.0 / res;
        vec3 a = texture2D(tDiffuse, vUv + vec2(0.0, -px.y)).rgb, b = texture2D(tDiffuse, vUv + vec2(-px.x, 0.0)).rgb;
        vec3 d2 = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb, e = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
        vec3 mn = min(min(min(a, b), min(d2, e)), c), mx = max(max(max(a, b), max(d2, e)), c);
        vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0);
        vec3 w = -sqrt(amp) * sharp * 0.2;
        c = clamp((c + (a + b + d2 + e) * w) / (1.0 + 4.0 * w), 0.0, 1.0);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        // Dunstschleier entfernen: Schwarzpunkt leicht absenken, Sättigung leicht anheben
        c = max(c - 0.012, 0.0) * 1.03;
        c = mix(vec3(l), c, 1.06);
        c += vec3(0.025, 0.012, -0.02) * smoothstep(0.45, 1.0, l);
        c += vec3(-0.012, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.35, l));
        // sanfte S-Kurve
        c = clamp(c, 0.0, 1.0);
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
        // Vignette
        vec2 d = vUv - 0.5; d.x *= res.x / res.y;
        c *= 1.0 - smoothstep(0.35, 1.15, length(d)) * 0.32;
        // feines, ruhendes Dithering gegen Farbstufen (nicht animiert -> kein Flimmern)
        c += (h(vUv * res) - 0.5) * 0.004;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  return pass;
}

// ---------------- Lichtstrahlen (God Rays) + Linsenreflexe ----------------
// 1) Verdeckungsmaske in Viertel-Auflösung aus dem Alphakanal des Bildes (Himmel schreibt Alpha 0),
// 2) radial zur Sonne hin verwischen, 3) zum Bild addieren, dazu Blendenflecke und Sonnenhof.
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

export class SunPass extends Pass {
  constructor(scene, camera, sky, sunDir) {
    super();
    this.scene = scene; this.camera = camera; this.sky = sky; this.sunDir = sunDir;
    this.needsSwap = true;
    this.occRT = new THREE.WebGLRenderTarget(320, 180);
    this.rayRT = new THREE.WebGLRenderTarget(320, 180, { type: THREE.HalfFloatType });
    this.maskMat = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() } },
      vertexShader: QUAD_VS,
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform vec2 px; varying vec2 vUv;
        void main(){
          float a = texture2D(tDiffuse, vUv + px).a + texture2D(tDiffuse, vUv - px).a
            + texture2D(tDiffuse, vUv + vec2(px.x, -px.y)).a + texture2D(tDiffuse, vUv + vec2(-px.x, px.y)).a;
          gl_FragColor = vec4(vec3(clamp(1.0 - a * 0.25, 0.0, 1.0)), 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.maskQuad = new FullScreenQuad(this.maskMat);
    this.sunUv = new THREE.Vector2(0.5, 0.5);
    this.rayMat = new THREE.ShaderMaterial({
      uniforms: { tOcc: { value: null }, sunPos: { value: this.sunUv }, aspect: { value: 16 / 9 } },
      vertexShader: QUAD_VS,
      fragmentShader: `
        uniform sampler2D tOcc; uniform vec2 sunPos; uniform float aspect; varying vec2 vUv;
        void main(){
          vec2 stepv = (vUv - sunPos) / 56.0;
          vec2 uv = vUv;
          float decay = 1.0, sum = 0.0;
          for (int i = 0; i < 56; i++) {
            uv -= stepv;
            vec2 d = (uv - sunPos) * vec2(aspect, 1.0);
            float sunMask = exp(-dot(d, d) * 7.0);
            sum += texture2D(tOcc, uv).r * sunMask * decay;
            decay *= 0.962;
          }
          gl_FragColor = vec4(vec3(sum / 22.0), 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.compMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null }, tRays: { value: null }, tOcc: { value: null },
        sunPos: { value: this.sunUv }, aspect: { value: 16 / 9 }, strength: { value: 0 },
      },
      vertexShader: QUAD_VS,
      fragmentShader: `
        uniform sampler2D tDiffuse, tRays, tOcc; uniform vec2 sunPos; uniform float aspect, strength; varying vec2 vUv;
        float ring(vec2 uv, vec2 c, float r, float soft){ float d = length((uv - c) * vec2(aspect, 1.0)); return 1.0 - smoothstep(r * soft, r, d); }
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          // ungültige Werte entfernen (sonst schwarze Blöcke durch das Bloom)
          if (!(c.r >= 0.0) || !(c.g >= 0.0) || !(c.b >= 0.0) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4) c = vec3(0.5, 0.45, 0.4);
          c = min(c, vec3(64.0));
          if (strength > 0.001) {
            // Sichtbarkeit der Sonne (nicht von Wänden verdeckt)
            float vis = 0.0;
            for (int i = 0; i < 9; i++) {
              vec2 o = vec2(float(i % 3) - 1.0, float(i / 3) - 1.0) * 0.012;
              vis += texture2D(tOcc, sunPos + o).r;
            }
            vis /= 9.0;
            float onScreen = smoothstep(-0.15, 0.1, min(min(sunPos.x, sunPos.y), min(1.0 - sunPos.x, 1.0 - sunPos.y)));
            vis *= onScreen;
            vec3 rays = vec3(1.0, 0.84, 0.6) * texture2D(tRays, vUv).r;
            c += rays * strength * 0.45;
            // Sonnenhof und anamorpher Streifen
            vec2 d = (vUv - sunPos) * vec2(aspect, 1.0);
            float ds = length(d);
            c += vec3(1.0, 0.9, 0.72) * (exp(-ds * ds * 22.0) * 0.25 + exp(-ds * 7.0) * 0.06) * vis * strength;
            c += vec3(0.85, 0.9, 1.0) * exp(-abs(d.y) * 220.0) * exp(-abs(d.x) * 2.2) * 0.25 * vis * strength;
            // Blendenflecke entlang der Linie Sonne -> Bildmitte
            vec2 axis = vec2(0.5) - sunPos;
            vec3 g = vec3(0.0);
            g += vec3(0.9, 0.6, 0.3) * ring(vUv, sunPos + axis * 0.55, 0.035, 0.4) * 0.5;
            g += vec3(0.4, 0.7, 1.0) * ring(vUv, sunPos + axis * 0.95, 0.06, 0.8) * 0.25;
            g += vec3(0.5, 1.0, 0.6) * ring(vUv, sunPos + axis * 1.25, 0.02, 0.3) * 0.45;
            g += vec3(1.0, 0.5, 0.8) * ring(vUv, sunPos + axis * 1.6, 0.11, 0.9) * 0.18;
            g += vec3(0.7, 0.8, 1.0) * ring(vUv, sunPos + axis * 2.0, 0.045, 0.6) * 0.3;
            float hoop = 1.0 - smoothstep(0.0, 0.012, abs(length((vUv - (sunPos + axis * 1.0)) * vec2(aspect, 1.0)) - 0.32));
            g += vec3(0.6, 0.75, 1.0) * hoop * 0.06;
            c += g * vis * strength * 0.5;
          }
          gl_FragColor = vec4(c, 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.rayQuad = new FullScreenQuad(this.rayMat);
    this.compQuad = new FullScreenQuad(this.compMat);
    this._v = new THREE.Vector3(); this._f = new THREE.Vector3();
  }
  setSize(w, h) {
    this.occRT.setSize(Math.max(64, w >> 2), Math.max(36, h >> 2));
    this.rayRT.setSize(Math.max(64, w >> 2), Math.max(36, h >> 2));
    this.rayMat.uniforms.aspect.value = this.compMat.uniforms.aspect.value = w / h;
  }
  render(renderer, writeBuffer, readBuffer) {
    const cam = this.camera;
    const p = this._v.copy(this.sunDir).multiplyScalar(500).add(cam.position);
    cam.getWorldDirection(this._f);
    const facing = this._f.dot(this.sunDir);
    p.project(cam);
    let strength = 0;
    if (facing > 0.05 && this.sky) {
      this.sunUv.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
      strength = Math.min(1, (facing - 0.05) / 0.5);
      // Verdeckungsmaske (kein zweiter Szenendurchgang nötig)
      this.maskMat.uniforms.tDiffuse.value = readBuffer.texture;
      this.maskMat.uniforms.px.value.set(1 / readBuffer.width, 1 / readBuffer.height);
      renderer.setRenderTarget(this.occRT);
      this.maskQuad.render(renderer);
      // Strahlen
      this.rayMat.uniforms.tOcc.value = this.occRT.texture;
      renderer.setRenderTarget(this.rayRT); renderer.clear();
      this.rayQuad.render(renderer);
    }
    const u = this.compMat.uniforms;
    u.tDiffuse.value = readBuffer.texture; u.tRays.value = this.rayRT.texture; u.tOcc.value = this.occRT.texture;
    u.strength.value = strength;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.compQuad.render(renderer);
  }
}
