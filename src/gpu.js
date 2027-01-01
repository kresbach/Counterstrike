// WebGPU-Pfad: Renderer-Erzeugung und die TSL-Fassungen (Node-Shader) der eigenen Effekte.
// Der WebGL-Pfad nutzt weiter die GLSL-Varianten (onBeforeCompile); Node-Eigenschaften wie
// colorNode werden vom WebGL-Renderer ignoriert, daher können beide an denselben Materialien hängen.
import * as THREE from 'three';
import {
  Fn, float, vec2, vec3, vec4, uniform, attribute, texture, uv, positionWorld, positionLocal, cameraPosition,
  mix, smoothstep, dot, sin, fract, floor, pow, clamp, max, min, abs, length, normalize, cross, exp, If, Loop, Break,
  materialColor, materialRoughness, materialMetalness, normalMap, normalView, pass, screenUV, renderOutput, step, convertToTexture, materialReference,
} from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { fxaa } from 'three/addons/tsl/display/FXAANode.js';
import { noiseTexture } from './noise.js';
import { TaaNode, gpuHistory, beginView, endView } from './taa.js';
import { ssrFrame } from './ssr.js';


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
// Parallax (Tiefe in Fugen und Steinen), gleiche Rechnung wie POM in realism.js
function pomUv(pom) {
  const hm = texture(pom.tex);
  return Fn(() => {
    const U = uv().toVar(), out = vec3(U, 1).toVar();
    const Vw = cameraPosition.sub(positionWorld), dist = length(Vw).toVar(), fade = float(1).sub(smoothstep(9, 22, dist)).toVar();
    const dp1 = positionWorld.dFdx().toVar(), dp2 = positionWorld.dFdy().toVar(), du1 = U.dFdx().toVar(), du2 = U.dFdy().toVar();
    const nc = cross(dp1, dp2).toVar();
    If(fade.greaterThan(0).and(dot(nc, nc).greaterThan(1e-16)), () => {
      const V = Vw.div(dist).toVar(), N = normalize(nc).toVar();
      N.assign(dot(N, V).lessThan(0).select(N.negate(), N));
      const d2p = cross(dp2, N).toVar(), d1p = cross(N, dp1).toVar(), det = dot(dp1, d2p).toVar();
      If(abs(det).greaterThan(1e-14), () => {
        const gu = d2p.mul(du1.x).add(d1p.mul(du2.x)).div(det), gv = d2p.mul(du1.y).add(d1p.mul(du2.y)).div(det);
        const vn = max(dot(V, N), 0.18).toVar();
        const L = mix(12, 6, vn).toVar(), dl = float(1).div(L).toVar();
        const dOff = vec2(dot(gu, V.negate()), dot(gv, V.negate())).mul(fade.mul(pom.depth).div(vn)).mul(dl).toVar();
        const H = (p) => float(1).sub(hm.uv(p).grad(du1, du2).r);
        const q = U.toVar(), cd = float(0).toVar(), hd = H(q).toVar();
        Loop(12, () => {
          If(cd.greaterThanEqual(hd).or(cd.greaterThanEqual(0.999)), () => { Break(); });
          q.addAssign(dOff); cd.addAssign(dl); hd.assign(H(q));
        });
        const pv = q.sub(dOff).toVar(), after = hd.sub(cd), before = H(pv).sub(cd.sub(dl));
        const r = mix(q, pv, clamp(after.div(after.sub(before).add(1e-5)), 0, 1)).toVar();
        out.assign(vec3(r, float(1).sub(H(r).mul(0.35).mul(fade))));
      });
    });
    return out;
  })();
}
export function weatherNodes(mat, kind, pom = null, wetK = 0) {
  let base = materialColor.rgb;
  if (pom && mat.map) {
    // Materialien mit gleichem Schlüssel teilen sich in three auch die gebundenen Texturen: Höhenkarte gehört daher in den Schlüssel
    const p = pomUv(pom).toVar(), du1 = uv().dFdx(), du2 = uv().dFdy();
    const key = 'weather-' + kind + '-pom-' + pom.tex.uuid + '-' + mat.map.uuid + wetK + (mat.vertexColors ? 'v' : '');
    mat.userData.gpuKey = key;
    base = materialReference('color', 'color').mul(texture(mat.map).uv(p.xy).grad(du1, du2).rgb).mul(p.z);
    if (mat.normalMap) mat.normalNode = normalMap(texture(mat.normalMap).uv(p.xy).grad(du1, du2), materialReference('normalScale', 'vec2'));
  }
  mat.colorNode = vec4(lookNode(kind, base), pom ? 1 : materialColor.a);
  if (kind === 'ground') {
    const wet = smoothstep(0.55, 0.75, rf(positionWorld.xz.mul(0.16).add(13)));
    mat.roughnessNode = clamp(materialRoughness.sub(wet.mul(0.18 + wetK)), 0.05, 1);
  }
}

export const wetNode = () => smoothstep(0.55, 0.75, rf(positionWorld.xz.mul(0.16).add(13))).mul(0.75);

// Figuren: Rauheit/Metall pro Vertex (Attribut „rm“)
export function vcNodes(mat) {
  const rm = attribute('rm', 'vec2');
  mat.roughnessNode = materialRoughness.mul(rm.x);
  mat.metalnessNode = materialMetalness.mul(rm.y);
}

// ---------------- Himmel ----------------
// gleiche Rechnung wie SKY_FRAG in env.js; bewusst ohne Verzweigung (Texturzugriffe in If sind in WGSL nicht erlaubt)
export function skyNodeMaterial(sunDir, timeU, L) {
  const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  const zen = vec3(...L.zen), mid = vec3(...L.mid), hor = vec3(...L.hor);
  m.colorNode = Fn(() => {
    const d = normalize(positionLocal);
    const y = max(d.y, 0);
    const col = mix(hor, mid, smoothstep(0, 0.25, y)).toVar();
    col.assign(mix(col, zen, smoothstep(0.25, 1, y)));
    const sd = max(dot(d, sunDir), 0);
    col.addAssign(vec3(1, 0.85, 0.6).mul(pow(sd, 12).mul(0.35)));
    const cuv = d.xz.div(y.add(0.12)).mul(1.5).add(vec2(timeU.mul(0.006), timeU.mul(0.003))).toVar();
    const fine = rf(cuv.mul(3.3).add(7)).mul(0.34).toVar();
    const den = rf(cuv).mul(0.72).add(fine).toVar();
    const toSun = rf(cuv.add(vec2(sunDir.x * 0.45, sunDir.z * 0.45))).mul(0.72).add(fine);
    const c = smoothstep(L.cloud[0], L.cloud[1], den).mul(smoothstep(0, 0.16, y)).toVar();
    const lit = clamp(den.sub(toSun).mul(3.2).add(0.62).sub(den.sub(L.cloud[0]).mul(0.7)), 0, 1);
    const cc = mix(mix(zen, hor, 0.62).mul(0.82), vec3(1.08, 1.04, 0.98), lit).add(vec3(1, 0.85, 0.6).mul(pow(sd, 6).mul(0.35)));
    col.assign(mix(col, cc, c.mul(0.9)));
    col.addAssign(vec3(1, 0.95, 0.85).mul(pow(sd, 1200).mul(30).mul(float(1).sub(c.mul(0.85)))));
    col.assign(mix(col, hor.mul(0.95), float(1).sub(smoothstep(0, 0.08, abs(d.y))).mul(0.6)));
    col.assign(mix(col, hor.mul(mix(0.62, 0.88, smoothstep(-0.3, 0, d.y))), step(d.y, 0)));
    return vec4(col, 1);
  })();
  return m;
}

// ---------------- Nachbearbeitung ----------------
// Szene → (GTAO auf Ultra) → Ego-Waffe → Sonnenstrahlen → Glühen → Tone-Mapping → FXAA → Farbkorrektur/Schärfe
export function createGpuPost(renderer, scene, camera, vmScene, vmCamera, quality, sunDir, effects) {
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
  // Kantenglättung über mehrere Bilder (taa.js); liefert zugleich das Bild für Spiegelungen
  const taa = new TaaNode(quality === 'ultra' ? convertToTexture(col) : col, depth);
  col = THREE.nodeObject(taa).getTextureNode();
  // Wolken (Rauch, Feuer, Staub) in halber Auflösung, weich an Flächen
  effects.init(true, texture(gpuHistory().texture));
  const fxPass = pass(effects.fxScene, camera, { samples: 0 });
  const fxSize = fxPass.setSize, fxUpd = fxPass.updateBefore;
  fxPass.setSize = function (w, h) { fxSize.call(this, Math.max(2, Math.round(w / 2)), Math.max(2, Math.round(h / 2))); };
  const fxOn = uniform(0);
  fxPass.updateBefore = function (f) { if (effects.active) fxUpd.call(this, f); };
  const fxCol = fxPass.getTextureNode('output');
  col = vec4(mix(col.rgb, col.rgb.mul(float(1).sub(fxCol.a)).add(fxCol.rgb), fxOn), 1);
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
  const sharp = uniform(quality === 'ultra' ? 0.5 : 0.65);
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
    c.assign(max(c.sub(0.012), 0).mul(1.03));
    c.assign(mix(vec3(l), c, 1.06));
    c.addAssign(vec3(0.025, 0.012, -0.02).mul(smoothstep(0.45, 1, l)));
    c.addAssign(vec3(-0.012, 0, 0.018).mul(float(1).sub(smoothstep(0, 0.35, l))));
    c.assign(clamp(c, 0, 1));
    c.assign(mix(c, c.mul(c).mul(c.mul(-2).add(3)), 0.28));
    const dv = screenUV.sub(0.5).mul(vec2(res.x.div(res.y), 1));
    c.mulAssign(float(1).sub(smoothstep(0.35, 1.15, length(dv)).mul(0.32)));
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
      vmScene.visible = showVm; fxOn.value = effects.active ? 1 : 0;
      // Sonnenposition auf dem Bildschirm
      const p = v.copy(sunDir).multiplyScalar(500).add(camera.position);
      camera.getWorldDirection(f);
      const facing = f.dot(sunDir);
      p.project(camera);
      sunUv.value.set(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
      strength.value = facing > 0.05 ? Math.min(1, (facing - 0.05) / 0.5) : 0;
      const pr = renderer.getPixelRatio();
      // Kamera vorab auf das Tiefenformat des Renderers stellen: geschähe es erst beim Zeichnen, würde endView es zurücknehmen
      if (camera.coordinateSystem !== renderer.coordinateSystem) { camera.coordinateSystem = renderer.coordinateSystem; camera.updateProjectionMatrix(); }
      beginView(camera, Math.floor(innerWidth * pr), Math.floor(innerHeight * pr)); ssrFrame();
      try { post.render(); } finally { endView(camera); }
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
