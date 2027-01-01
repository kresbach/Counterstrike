// Spiegelungen auf Pfützen, Wasser und glatten Böden (nur „Ultra“): Der gespiegelte Blickstrahl wird durch
// das vorige Bild verfolgt (Farbe + Entfernung aus taa.js). Trifft er nichts, bleibt die Himmelsspiegelung.
import { Fn, uniform, texture, mix, vec2, vec3, vec4, float, min, smoothstep, Loop, If, Break, positionWorld, cameraPosition, cameraViewMatrix, transformedNormalView } from 'three/tsl';
import { view, history, gpuHistory } from './taa.js';
import { giPatch } from './gi.js';

let on = false, gpu = false;
export function setSsr(v, isGpu) { on = v; gpu = isGpu; }
const STEPS = 22;

const PARS = `
uniform sampler2D tHist; uniform mat4 ssrVP; uniform float ssrOn;
vec4 ssr(vec3 P, vec3 R, float k){
  if (ssrOn < 0.5 || k < 0.02) return vec4(0.0);
  float t = 0.12, st = 0.12, last = 0.0; vec2 u; bool hit = false;
  for (int i = 0; i < ${STEPS}; i++) {
    vec4 q = ssrVP * vec4(P + R * t, 1.0); u = q.xy / q.w * 0.5 + 0.5;
    if (q.w <= 0.05 || u.x <= 0.0 || u.y <= 0.0 || u.x >= 1.0 || u.y >= 1.0) return vec4(0.0);
    float d = textureLod(tHist, u, 0.0).a, e = q.w - d;
    if (e > 0.02 && e < st * 1.6 + 0.35) { hit = true; break; }
    last = t; st *= 1.27; t += st;
  }
  if (!hit) return vec4(0.0);
  float a = last, b = t;
  for (int i = 0; i < 5; i++) {
    float m = (a + b) * 0.5; vec4 q = ssrVP * vec4(P + R * m, 1.0); vec2 v = q.xy / q.w * 0.5 + 0.5;
    if (q.w > textureLod(tHist, v, 0.0).a) { b = m; u = v; } else a = m;
  }
  vec2 e = smoothstep(vec2(0.0), vec2(0.08), u) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - u);
  return vec4(min(textureLod(tHist, u, 0.0).rgb, vec3(8.0)), e.x * e.y * k * (1.0 - smoothstep(25.0, 45.0, t)));
}
`;
const SSR_ON = { value: 0 }, VP = { value: view.prevVP };
export function ssrFrame() { SSR_ON.value = view.valid; if (gpuU) gpuU.on.value = view.valid; }

// k: Stärke als GLSL-Ausdruck bzw. TSL-Knoten (Standard 1)
// metal: nasse Stellen werden dunkler und spiegeln stärker (über den Metallanteil, geht auf beiden Zeichenwegen)
export function reflective(mat, glsl = '1.0', node = null, metal = 0) {
  if (!on) return mat;
  if (gpu && metal) mat.metalnessNode = node.mul(metal);
  if (gpu) { mat.userData.ssrNode = ssrNode(node || float(1)); return mat; }
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey;
  mat.onBeforeCompile = (sh, r) => {
    prev.call(mat, sh, r); giPatch(sh);
    Object.assign(sh.uniforms, { tHist: history, ssrVP: VP, ssrOn: SSR_ON });
    sh.fragmentShader = PARS + sh.fragmentShader.replace('radiance *= mix(', `vec4 sr = ssr(giP, reflect(normalize(giP - cameraPosition), normalize(mix(giN, vec3(0.0, 1.0, 0.0), 0.7))), ${glsl});
  radiance *= mix(`).replace('#include <lights_fragment_end>', `radiance = mix(radiance, sr.rgb, sr.a);
  #ifdef USE_CLEARCOAT
    clearcoatRadiance = mix(clearcoatRadiance, sr.rgb, sr.a);
  #endif
  #include <lights_fragment_end>`);
    if (metal) sh.fragmentShader = sh.fragmentShader.replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n  metalnessFactor = ${glsl} * ${metal.toFixed(2)};`);
  };
  mat.customProgramCacheKey = () => key.call(mat) + '-ssr' + glsl;
  return mat;
}

// ---------------- WebGPU ----------------
let gpuU = null;
function ssrNode(k) {
  if (!gpuU) gpuU = { on: uniform(0), vp: uniform(view.prevVP), hist: texture(gpuHistory().texture) };
  const { on: uOn, vp, hist } = gpuU;
  const rd = (u) => hist.uv(u).level(0);
  const proj = (p) => { const q = vp.mul(vec4(p, 1)).toVar(); return [q, q.xy.div(q.w).mul(vec2(0.5, -0.5)).add(0.5)]; };
  return Fn(() => {
    const out = vec4(0).toVar(), kk = float(k).toVar();
    If(uOn.greaterThan(0.5).and(kk.greaterThan(0.02)), () => {
      const P = positionWorld, N = mix(transformedNormalView.transformDirection(cameraViewMatrix), vec3(0, 1, 0), 0.7).normalize(), R = P.sub(cameraPosition).normalize().reflect(N).toVar();
      const t = float(0.12).toVar(), st = float(0.12).toVar(), last = float(0).toVar(), u = vec2(0).toVar(), hit = float(0).toVar();
      Loop(STEPS, () => {
        const [q, v] = proj(P.add(R.mul(t)));
        u.assign(v);
        If(q.w.lessThanEqual(0.05).or(u.x.lessThanEqual(0)).or(u.y.lessThanEqual(0)).or(u.x.greaterThanEqual(1)).or(u.y.greaterThanEqual(1)), () => { Break(); });
        const e = q.w.sub(rd(u).a).toVar();
        If(e.greaterThan(0.02).and(e.lessThan(st.mul(1.6).add(0.35))), () => { hit.assign(1); Break(); });
        last.assign(t); st.mulAssign(1.27); t.addAssign(st);
      });
      If(hit.greaterThan(0.5), () => {
        const a = last.toVar(), b = t.toVar();
        Loop(5, () => {
          const m = a.add(b).mul(0.5).toVar(), [q, v] = proj(P.add(R.mul(m)));
          If(q.w.greaterThan(rd(v).a), () => { b.assign(m); u.assign(v); }).Else(() => { a.assign(m); });
        });
        const e = smoothstep(0, 0.08, u).mul(smoothstep(0, 0.08, vec2(1).sub(u)));
        out.assign(vec4(min(rd(u).rgb, 8), e.x.mul(e.y).mul(kk).mul(float(1).sub(smoothstep(25, 45, t)))));
      });
    });
    return out;
  })();
}
