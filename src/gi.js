// Vorberechnetes indirektes Licht: Ein grobes 3D-Gitter über der Karte speichert je Punkt, wie viel Himmel
// zu sehen ist und welches Licht farbig von Wänden und Böden zurückgeworfen wird. Im Spiel kostet das
// nur einen Texturzugriff je Bildpunkt (sampler3D), für WebGL (GLSL) und WebGPU (TSL).
import * as THREE from 'three';
import { uniform, texture3D, vec3, mix, clamp, positionWorld, normalWorld } from 'three/tsl';
import { CELL } from './config.js';
import { W, H, raycastWorld, pointInSolid } from './map.js';
import { SUN_DIR, skyLook } from './env.js';

const Y0 = 0.6, DY = 1.9, NY = 5;      // Ebenen bei 0,6 / 2,5 / 4,4 / 6,3 / 8,2 m
const SCALE = 2.4, OFF = 1.2;          // Wertebereich der Textur; Abstand des Abtastpunkts von der Fläche
const RAYS = 56;
const BOUNCE = 1.9;                    // Verstärkung: ersetzt die weiteren, nicht berechneten Abpraller
export const giTex = { value: null };
export const giSize = { value: new THREE.Vector3(1, 1, 1) };
export const giEye = { value: new THREE.Vector4(0, 0, 0, 0) };   // w = 1: Ego-Waffe, Licht am Auge ablesen
let vol = null;                        // Float32: r, g, b, Himmelsanteil

// gleichmäßig verteilte Richtungen (Fibonacci-Kugel)
const DIRS = Array.from({ length: RAYS }, (_, i) => {
  const y = 1 - (i + 0.5) / RAYS * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

// color(hit) → Rückstrahlfarbe (linear) der getroffenen Fläche
export function bakeGI(color, lamps = []) {
  const t0 = performance.now(), L = skyLook();
  const sun = new THREE.Color(L.sun).multiplyScalar(L.sunI), hs = new THREE.Color(L.hemiSky).multiplyScalar(L.hemiI), hg = new THREE.Color(L.hemiGround).multiplyScalar(L.hemiI);
  const N = W * H * NY, cur = new Float32Array(N * 4), ok = new Uint8Array(N);
  // Sonne je Fläche und halbem Meter merken: viele Strahlen treffen dieselbe Stelle
  const lit = new Map();
  const sunAt = (h) => {
    const c = h.nx * SUN_DIR.x + h.ny * SUN_DIR.y + h.nz * SUN_DIR.z;
    if (c <= 0) return 0;
    const f = h.ny ? 0 : h.nx ? 1 : 2, k = ((Math.floor(h.x) * 512 + Math.floor(h.z)) * 32 + Math.floor(h.y)) * 3 + f;
    let v = lit.get(k);
    if (v === undefined) {
      const s = raycastWorld(h.x + h.nx * 0.05, h.y + h.ny * 0.05, h.z + h.nz * 0.05, SUN_DIR.x, SUN_DIR.y, SUN_DIR.z, 90);
      lit.set(k, v = !s || s.sky ? 1 : 0);
    }
    return v * c;
  };
  // Lampen: Licht auf der getroffenen Fläche
  const LP = lamps.map((l) => ({ p: l.position, r: l.distance || 12, c: [l.color.r, l.color.g, l.color.b].map((v) => v * (l.userData.base || l.intensity)) }));
  const e = [0, 0, 0];
  const lampAt = (h) => {
    e[0] = e[1] = e[2] = 0;
    for (const l of LP) {
      const dx = l.p.x - h.x, dy = l.p.y - 0.25 - h.y, dz = l.p.z - h.z, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > l.r * l.r) continue;
      const d = Math.sqrt(d2) || 0.1, c = (dx * h.nx + dy * h.ny + dz * h.nz) / d;
      if (c <= 0 || raycastWorld(h.x + h.nx * 0.05, h.y + h.ny * 0.05, h.z + h.nz * 0.05, dx / d, dy / d, dz / d, d - 0.2)) continue;
      const k = c / Math.max(1, d2) * (1 - d / l.r);
      for (let i = 0; i < 3; i++) e[i] += l.c[i] * k * 3; // Lampenlicht füllt den Raum
    }
    return e;
  };
  for (let y = 0; y < NY; y++) for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const px = (x + 0.5) * CELL, py = Y0 + y * DY, pz = (z + 0.5) * CELL, o = ((y * H + z) * W + x);
    if (pointInSolid(px, py, pz)) continue;
    ok[o] = 1;
    let r = 0, g = 0, b = 0, sky = 0, up = 0;
    for (const d of DIRS) {
      const h = raycastWorld(px, py, pz, d[0], d[1], d[2], 45), w = Math.max(0, d[1]);
      up += w;
      if (!h || h.sky) { sky += w; continue; }
      const c = color(h), s = sunAt(h), near = Math.min(1, h.dist / 4), k = 0.25 + 0.3 * near, m = 0.5 + 0.5 * h.ny, q = LP.length ? lampAt(h) : e;
      r += c[0] * (q[0] + sun.r * s + (hs.r * m + hg.r * (1 - m)) * k);
      g += c[1] * (q[1] + sun.g * s + (hs.g * m + hg.g * (1 - m)) * k);
      b += c[2] * (q[2] + sun.b * s + (hs.b * m + hg.b * (1 - m)) * k);
    }
    const bk = BOUNCE / RAYS; cur[o * 4] = r * bk; cur[o * 4 + 1] = g * bk; cur[o * 4 + 2] = b * bk; cur[o * 4 + 3] = sky / up;
  }
  // Punkte in Wänden aus den Nachbarn füllen (sonst dunkle Ränder beim weichen Ablesen)
  for (let pass = 0; pass < 3; pass++) {
    const add = [];
    for (let y = 0; y < NY; y++) for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const o = (y * H + z) * W + x;
      if (ok[o]) continue;
      let n = 0; const s = [0, 0, 0, 0];
      const take = (q, w) => { if (ok[q]) { n += w; for (let i = 0; i < 4; i++) s[i] += cur[q * 4 + i] * w; } };
      if (x) take(o - 1, 1); if (x < W - 1) take(o + 1, 1); if (z) take(o - W, 1); if (z < H - 1) take(o + W, 1);
      if (!n && y < NY - 1) take(o + W * H, 1);
      if (n) add.push([o, s.map((v) => v / n)]);
    }
    for (const [o, s] of add) { cur.set(s, o * 4); ok[o] = 1; }
  }
  vol = cur;
  const px = new Uint8Array(N * 4);
  for (let i = 0; i < N; i++) {
    for (let c = 0; c < 3; c++) px[i * 4 + c] = Math.min(255, Math.round(Math.sqrt(Math.min(1, cur[i * 4 + c] / SCALE)) * 255)); // Wurzel: feinere Stufen im Dunkeln
    px[i * 4 + 3] = Math.round(cur[i * 4 + 3] * 255);
  }
  if (giTex.value) giTex.value.dispose();
  const t = new THREE.Data3DTexture(px, W, H, NY);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  giTex.value = t; giSize.value.set(W * CELL, H * CELL, NY * DY);
  return performance.now() - t0;
}

// Ablesen auf der CPU (Rauch): schreibt [r, g, b, Himmel]
export function giAt(x, y, z, out) {
  if (!vol) { out[0] = out[1] = out[2] = 0.2; out[3] = 0.8; return out; }
  const cx = Math.max(0, Math.min(W - 1, Math.floor(x / CELL))), cz = Math.max(0, Math.min(H - 1, Math.floor(z / CELL))), cy = Math.max(0, Math.min(NY - 1, Math.round((y - Y0) / DY)));
  const o = ((cy * H + cz) * W + cx) * 4;
  for (let i = 0; i < 4; i++) out[i] = vol[o + i];
  return out;
}

// ---------- WebGL ----------
const PARS = `
#define USE_GI
uniform highp sampler3D giTex; uniform vec3 giSize; uniform vec4 giEye;
`;
// Streulicht und Himmelsanteil; der Abtastpunkt liegt vor der Fläche, dadurch färbt die gegenüberliegende Seite ab
const SAMPLE = `
  vec3 giN = inverseTransformDirection(geometryNormal, viewMatrix);
  vec3 giP = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 giW = mix(giP + giN * ${OFF}, giEye.xyz, giEye.w);
  vec4 giV = texture(giTex, vec3(giW.xz, giW.y - ${Y0} + ${DY / 2}) / giSize);
  float giSky = clamp(0.52 + 0.54 * giV.a, 0.0, 1.0);
`;
export function giPatch(sh) {
  if (sh.fragmentShader.includes('USE_GI')) return;
  sh.uniforms.giTex = giTex; sh.uniforms.giSize = giSize; sh.uniforms.giEye = giEye;
  sh.fragmentShader = PARS + sh.fragmentShader
    .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>\n${SAMPLE}
  irradiance = irradiance * giSky + giV.rgb * giV.rgb * ${SCALE.toFixed(2)};`)
    .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
  iblIrradiance *= giSky;
  radiance *= mix(0.45, 1.0, min(1.0, giV.a * 2.0));`);
}
// Jedes Standardmaterial bekommt das Streulicht, auch später erzeugte; eigene onBeforeCompile rufen giPatch selbst auf
THREE.MeshStandardMaterial.prototype.onBeforeCompile = function (sh) { giPatch(sh); };

// ---------- WebGPU ----------
// Als „Licht“ in der Szene: so bekommt es jedes beleuchtete Material, die Ego-Waffe (eigene Szene) nicht.
export class GiLight extends THREE.Light { constructor() { super(0xffffff, 1); this.isGiLight = true; } }
const giNode = { tex: null };
export class GiLightNode extends THREE.AnalyticLightNode {
  static get type() { return 'GiLightNode'; }
  setup(builder) {
    if (!giNode.tex) { giNode.tex = texture3D(giTex.value); giNode.size = uniform(giSize.value); }
    giNode.tex.value = giTex.value; giNode.size.value = giSize.value;
    const p = positionWorld.add(normalWorld.mul(OFF));
    const v = giNode.tex.uv(vec3(p.x, p.z, p.y.sub(Y0 - DY / 2)).div(giNode.size)).toVar();
    const sky = clamp(v.a.mul(0.54).add(0.52), 0, 1).toVar();
    builder.context.irradiance.assign(builder.context.irradiance.mul(sky).add(v.rgb.mul(v.rgb).mul(SCALE)));
    // für die Umgebungstextur (EnvironmentNode, siehe tools/build.mjs)
    builder.giSky = sky; builder.giRad = mix(0.45, 1, v.a.mul(2).clamp(0, 1));
  }
}
