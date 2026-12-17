// WebGPU-Pfad: Renderer-Erzeugung und die TSL-Fassungen (Node-Shader) der eigenen Effekte.
// Der WebGL-Pfad nutzt weiter die GLSL-Varianten (onBeforeCompile); Node-Eigenschaften wie
// colorNode werden vom WebGL-Renderer ignoriert, daher können beide an denselben Materialien hängen.
import * as THREE from 'three';
import {
  Fn, float, vec2, vec3, vec4, uniform, attribute, texture, uv, positionWorld, positionLocal, cameraPosition,
  mix, smoothstep, dot, sin, fract, floor, pow, clamp, max, min, abs, length, normalize, cross, exp, If, Loop, Break,
  materialColor, materialRoughness, materialMetalness, normalMap, normalView, pass, screenUV, renderOutput, step, convertToTexture,
} from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { fxaa } from 'three/addons/tsl/display/FXAANode.js';
import { noiseTexture } from './noise.js';


// ---------------- Renderer ----------------
export function gpuAvailable() { return typeof navigator !== 'undefined' && !!navigator.gpu; }

// forceWebGL: nur zum Testen der Node-Shader über das WebGL2-Backend des WebGPU-Renderers
export async function createGpuRenderer(canvas, Q, forceWebGL = false) {
  if (!forceWebGL && !gpuAvailable()) return null;
  const r = new THREE.WebGPURenderer({ canvas, antialias: false, powerPreference: 'high-performance', samples: Q === 'low' ? 4 : 0, forceWebGL });
  try { await r.init(); } catch (e) { console.warn('WebGPU nicht nutzbar, verwende WebGL', e); r.dispose(); return null; }
  if (!forceWebGL && (!r.backend || !r.backend.isWebGPUBackend)) { r.dispose(); return null; }
  return r;
}

// ---------------- Rauschen ----------------
const rh = (p) => fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453));
// Rauschen aus vorberechneter Textur (siehe noise.js)
const NT = texture(noiseTexture());
const rn = (p) => NT.uv(p.add(0.5).div(256)).r;
const rf = (p) => NT.uv(p.div(32)).g;

// Verwitterung (wie realism.js, GLSL) als Farb-Multiplikator
function lookNode(kind, base) {
  const w = positionWorld;
  if (kind === 'wall') {
    return Fn(() => {
      const c = base.toVar();
      const hp = vec2(w.x.add(w.z), w.y);
      const macro = rf(vec2(w.x.mul(0.9).add(w.z.mul(1.1)), w.y.mul(0.7)).mul(0.09));
      c.mulAssign(mix(0.8, 1.1, macro));
      const edge = rn(hp.mul(vec2(0.9, 0.5))).mul(0.9).add(0.7);
      const grime = float(1).sub(smoothstep(0, edge, w.y));
      c.mulAssign(mix(1, 0.66, grime.mul(0.85)));
      c.mulAssign(mix(vec3(1), vec3(1, 0.92, 0.82), grime.mul(0.6)));
      const st0 = rn(vec2(hp.x.mul(3.1), hp.y.mul(0.07).add(rn(vec2(hp.x.mul(3.1), 0)).mul(3))));
      const st = pow(st0, 5).mul(smoothstep(0.8, 3, w.y));
      c.mulAssign(float(1).sub(st.mul(0.35)));
      c.mulAssign(rn(hp.mul(6)).mul(0.08).add(0.96));
      return c;
    })();
  }
  if (kind === 'ground') {
    return Fn(() => {
      const c = base.toVar();
      const macro = rf(w.xz.mul(0.055));
      const pch = smoothstep(0.45, 0.7, rf(w.xz.mul(0.16).add(13)));
      c.mulAssign(mix(0.82, 1.1, macro));
      c.assign(mix(c, c.mul(vec3(0.78, 0.74, 0.7)), pch.mul(0.55)));
      const lum = dot(c, vec3(0.299, 0.587, 0.114));
      c.assign(mix(vec3(lum), c, macro.mul(0.25).add(0.85)));
      return c;
    })();
  }
  const macro = rf(vec2(w.x.add(w.y.mul(0.7)), w.z.sub(w.y.mul(0.5))).mul(0.35));
  return base.mul(mix(0.86, 1.08, macro));
}

// Node-Fassung der Verwitterung an ein (Standard-)Material hängen.
// Ohne Parallax-Mapping: in three r170 bringt der WebGPU-Pfad bei mehreren eigenen Texturknoten
// in einem Shader die Texturplätze durcheinander (Höhenkarte statt Farbtextur). Farbe, Normalen und
// Rauheit laufen daher über die Materialreferenzen (materialColor usw.), die je Material korrekt
// gebunden werden; das spart zudem die teure Parallax-Schleife.
export function weatherNodes(mat, kind) {
  mat.colorNode = vec4(lookNode(kind, materialColor.rgb), materialColor.a);
  if (kind === 'ground') {
    const wet = smoothstep(0.55, 0.75, rf(positionWorld.xz.mul(0.16).add(13)));
    mat.roughnessNode = clamp(materialRoughness.sub(wet.mul(0.18)), 0.05, 1);
  }
}

// Figuren: Rauheit/Metall pro Vertex (Attribut „rm“)
export function vcNodes(mat) {
  const rm = attribute('rm', 'vec2');
  mat.roughnessNode = materialRoughness.mul(rm.x);
  mat.metalnessNode = materialMetalness.mul(rm.y);
}

// ---------------- Himmel ----------------
export function skyNodeMaterial(sunDir, timeU) {
  const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  const h = (p) => fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453));
  const n = (p) => {
    const i = floor(p), f = fract(p); const u = f.mul(f).mul(f.mul(-2).add(3));
    return mix(mix(h(i), h(i.add(vec2(1, 0))), u.x), mix(h(i.add(vec2(0, 1))), h(i.add(vec2(1, 1))), u.x), u.y);
  };
  const fbm = Fn(([p0]) => {
    const p = vec2(p0).toVar(); const s = float(0).toVar(); const a = float(0.5).toVar();
    Loop(6, () => { s.addAssign(a.mul(n(p))); p.mulAssign(2.03); a.mulAssign(0.5); });
    return s;
  });
  m.colorNode = Fn(() => {
    const d = normalize(positionLocal);
    const y = max(d.y, 0);
    const col = mix(vec3(0.92, 0.86, 0.76), vec3(0.42, 0.62, 0.86), smoothstep(0, 0.25, y)).toVar();
    col.assign(mix(col, vec3(0.16, 0.38, 0.74), smoothstep(0.25, 1, y)));
    const sd = max(dot(d, sunDir), 0);
    col.addAssign(vec3(1, 0.85, 0.6).mul(pow(sd, 12).mul(0.35)).add(vec3(1, 0.95, 0.85).mul(pow(sd, 1200).mul(30))));
    If(d.y.greaterThan(0), () => {
      const cuv = d.xz.div(d.y.add(0.12)).mul(1.6).add(vec2(timeU.mul(0.004), timeU.mul(0.002)));
      const c = smoothstep(0.52, 0.82, fbm(cuv.mul(1.2))).mul(smoothstep(0, 0.18, d.y));
      const cc = mix(vec3(0.86, 0.84, 0.82), vec3(1, 0.97, 0.92), pow(sd, 3));
      col.assign(mix(col, cc, c.mul(0.85)));
    });
    col.assign(mix(col, vec3(0.88, 0.82, 0.72), float(1).sub(smoothstep(0, 0.08, abs(d.y))).mul(0.6)));
    If(d.y.lessThan(0), () => { col.assign(mix(vec3(0.82, 0.74, 0.62), vec3(0.6, 0.52, 0.42), smoothstep(0, -0.3, d.y))); });
    return vec4(col, 1);
  })();
  return m;
}

// ---------------- Nachbearbeitung ----------------
// Szene → (GTAO auf Ultra) → Ego-Waffe → Sonnenstrahlen → Glühen → Tone-Mapping → FXAA → Farbkorrektur/Schärfe
export function createGpuPost(renderer, scene, camera, vmScene, vmCamera, quality, sunDir) {
  const post = new THREE.PostProcessing(renderer);
  post.outputColorTransform = false;
  const scenePass = pass(scene, camera, { samples: 0 });
  let col = scenePass.getTextureNode('output');
  const depth = scenePass.getTextureNode('depth');
  let aoNode = null;
  if (quality === 'ultra') {
    aoNode = ao(depth, null, camera);
    aoNode.radius.value = 0.9; aoNode.distanceExponent.value = 1.6; aoNode.thickness.value = 2.0; aoNode.scale.value = 1.15;
    // in halber Auflösung berechnen (ein Viertel der Arbeit), weich auf volle Größe gefiltert
    aoNode.setSize = function (w, h) {
      const W = Math.max(1, Math.round(w / 2)), H = Math.max(1, Math.round(h / 2));
      this.resolution.value.set(W, H);
      this._aoRenderTarget.setSize(W, H);
    };
    col = vec4(col.rgb.mul(aoNode.getTextureNode().r), 1);
  }
  // Ego-Waffe als eigener Durchgang (eigene Kamera), per Deckkraft darübergelegt
  const vmPass = pass(vmScene, vmCamera, { samples: 0 });
  const vmCol = vmPass.getTextureNode('output');
  const vmOn = uniform(1);
  col = vec4(mix(col.rgb, vmCol.rgb, vmCol.a.mul(vmOn)), 1);

  // Sonnenstrahlen: Himmel = leere Tiefe (Himmel schreibt keine Tiefe)
  const sunUv = uniform(new THREE.Vector2(0.5, 0.5));
  const strength = uniform(0);
  const aspect = uniform(16 / 9);
  const sky = (p) => step(0.99999, depth.uv(p).r);
  const rays = Fn(() => {
    const out = vec3(0).toVar();
    If(strength.greaterThan(0.001), () => {
      const st = screenUV.sub(sunUv).div(32);
      const p = screenUV.toVar(); const decay = float(1).toVar(); const sum = float(0).toVar();
      Loop(32, () => {
        p.subAssign(st);
        const d = p.sub(sunUv).mul(vec2(aspect, 1));
        sum.addAssign(sky(p).mul(exp(dot(d, d).mul(-7))).mul(decay));
        decay.mulAssign(0.93);
      });
      const vis = sky(sunUv).mul(smoothstep(-0.15, 0.1, min(min(sunUv.x, sunUv.y), min(float(1).sub(sunUv.x), float(1).sub(sunUv.y)))));
      const d = screenUV.sub(sunUv).mul(vec2(aspect, 1));
      const ds = length(d);
      out.addAssign(vec3(1, 0.84, 0.6).mul(sum.div(12.6)).mul(strength).mul(0.45));
      out.addAssign(vec3(1, 0.9, 0.72).mul(exp(ds.mul(ds).mul(-22)).mul(0.25).add(exp(ds.mul(-7)).mul(0.06))).mul(vis).mul(strength));
      out.addAssign(vec3(0.85, 0.9, 1).mul(exp(abs(d.y).mul(-220)).mul(exp(abs(d.x).mul(-2.2))).mul(0.25)).mul(vis).mul(strength));
    });
    return out;
  })();
  // ungültige Werte (NaN/Inf) ersetzen: das Glühen würde sie sonst über das ganze Bild verschmieren.
  // Vergleiche statt min/max, weil min/max mit NaN je nach GPU NaN liefern.
  const sane = Fn(([c]) => {
    const ok = c.r.greaterThanEqual(0).and(c.g.greaterThanEqual(0)).and(c.b.greaterThanEqual(0))
      .and(c.r.lessThan(6e4)).and(c.g.lessThan(6e4)).and(c.b.lessThan(6e4));
    return ok.select(min(c, vec3(64)), vec3(0.5, 0.45, 0.4));
  });
  const hdr = convertToTexture(vec4(sane(col.rgb).add(rays), 1));
  const glow = bloom(hdr, 0.28, 0.5, 0.92);
  const mapped = renderOutput(hdr.add(glow));
  const aa = convertToTexture(fxaa(mapped));
  // Farbkorrektur (wie createGradePass in realism.js)
  const res = uniform(new THREE.Vector2(1280, 720));
  const sharp = uniform(quality === 'ultra' ? 0.2 : 0.28);
  const graded = Fn(() => {
    const px = vec2(1).div(res);
    const s = (o) => aa.uv(screenUV.add(o)).rgb;
    const c0 = s(vec2(0, 0));
    const a = s(vec2(0, px.y.negate())), b = s(vec2(px.x.negate(), 0)), d2 = s(vec2(px.x, 0)), e = s(vec2(0, px.y));
    const mn = min(min(min(a, b), min(d2, e)), c0), mx = max(max(max(a, b), max(d2, e)), c0);
    const amp = clamp(min(mn, vec3(1).sub(mx)).div(max(mx, 1e-4)), 0, 1);
    const w = amp.sqrt().negate().mul(sharp).mul(0.2);
    const c = clamp(c0.add(a.add(b).add(d2).add(e).mul(w)).div(w.mul(4).add(1)), 0, 1).toVar();
    const l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c.assign(max(c.sub(0.018), 0).mul(1.03));
    c.assign(mix(vec3(l), c, 1.06));
    c.addAssign(vec3(0.025, 0.012, -0.02).mul(smoothstep(0.45, 1, l)));
    c.addAssign(vec3(-0.012, 0, 0.018).mul(float(1).sub(smoothstep(0, 0.35, l))));
    c.assign(clamp(c, 0, 1));
    c.assign(mix(c, c.mul(c).mul(c.mul(-2).add(3)), 0.34));
    const dv = screenUV.sub(0.5).mul(vec2(res.x.div(res.y), 1));
    c.mulAssign(float(1).sub(smoothstep(0.35, 1.15, length(dv)).mul(0.42)));
    c.addAssign(rh(screenUV.mul(res)).sub(0.5).mul(0.004));
    return vec4(c, 1);
  })();
  post.outputNode = graded;

  const v = new THREE.Vector3(), f = new THREE.Vector3();
  return {
    post, vmOn, gpu: true, sharp, baseSharp: sharp.value,
    get checkTarget() { return aa.renderTarget || null; },
    render(showVm) {
      vmOn.value = showVm ? 1 : 0;
      vmScene.visible = showVm;
      // Sonnenposition auf dem Bildschirm
      const p = v.copy(sunDir).multiplyScalar(500).add(camera.position);
      camera.getWorldDirection(f);
      const facing = f.dot(sunDir);
      p.project(camera);
      sunUv.value.set(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
      strength.value = facing > 0.05 ? Math.min(1, (facing - 0.05) / 0.5) : 0;
      post.render();
    },
    setSize(w, h) {
      const pr = renderer.getPixelRatio();
      res.value.set(w * pr, h * pr);
      aspect.value = w / h;
    },
  };
}

// ---------------- Selbsttest ----------------
// Sammelt GPU-Fehler und Geräteverlust, damit das Spiel bei Problemen automatisch auf WebGL umschalten kann.
export function watchGpu(renderer) {
  const st = { errors: [], lost: null };
  const dev = renderer.backend && renderer.backend.device;
  if (dev) {
    dev.addEventListener('uncapturederror', (e) => {
      if (st.errors.length < 5) st.errors.push(String((e.error && e.error.message) || e.error || 'Fehler').split('\n')[0].slice(0, 160));
    });
    dev.lost.then((i) => { st.lost = (i && (i.message || i.reason)) || 'unbekannt'; });
  }
  return st;
}

const half = (h) => {
  const sg = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, f = h & 1023;
  return e === 0 ? sg * f * 2 ** -24 : e === 31 ? NaN : sg * (1 + f / 1024) * 2 ** (e - 15);
};

// Liest die Bildmitte zurück: null = Bild in Ordnung, sonst Grund des Problems
export async function checkFrame(renderer, rt) {
  if (!rt || !rt.width) return null;
  const w = Math.min(32, rt.width), h = Math.min(32, rt.height);
  const x = (rt.width - w) >> 1, y = (rt.height - h) >> 1;
  let data;
  try {
    data = await Promise.race([
      renderer.readRenderTargetPixelsAsync(rt, x, y, w, h),
      new Promise((r) => setTimeout(() => r('timeout'), 10000)),
    ]);
  } catch (e) { return null; }
  if (data === 'timeout') return 'GPU antwortet nicht (Bild eingefroren)';
  if (!data || !data.length) return null;
  const isHalf = data instanceof Uint16Array, scale = data instanceof Uint8Array ? 255 : 1;
  let sum = 0, bad = 0, n = 0;
  for (let i = 0; i + 2 < data.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      const v = isHalf ? half(data[i + c]) : data[i + c] / scale;
      if (!(v >= 0 && v < 1e4)) bad++; else sum += v;
      n++;
    }
  }
  if (bad > n / 8) return 'ungültige Bildwerte';
  if (sum / n < 0.004) return 'Bild bleibt schwarz';
  return null;
}
