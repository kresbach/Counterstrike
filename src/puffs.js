// Wolken (Rauch, Staub, Feuer) und kleine Partikel: alle in einem einzigen Zeichenaufruf.
// Jede Wolke wird wie eine Kugel beleuchtet: helle Sonnenseite, dunkle Schattenseite, farbiges Umgebungslicht,
// leuchtender Rand gegen die Sonne. Mit Tiefenbild enden sie weich an Wänden und Böden statt in harten Kanten.
import * as THREE from 'three';
import { Fn, uniform, texture, attribute, vec2, vec3, vec4, float, uv, mix, clamp, min, max, pow, smoothstep, dot, sin, cos, exp, sqrt, cameraViewMatrix, cameraProjectionMatrix, screenUV, varying, step } from 'three/tsl';
import * as TX from './textures.js';
import { SUN_DIR, skyLook } from './env.js';

export const MAX = 760;
// Atlas: 0 Rauch, 1 Flamme, 2 weicher Punkt
let atlas = null;
function atlasTex() {
  if (atlas) return atlas;
  const c = document.createElement('canvas'); c.width = 768; c.height = 256;
  const g = c.getContext('2d');
  [TX.smokeSprite(), TX.flameSprite(), TX.softSprite()].forEach((t, i) => g.drawImage(t.image, i * 256 + 2, 2, 252, 252));
  atlas = new THREE.CanvasTexture(c); atlas.colorSpace = THREE.NoColorSpace; atlas.anisotropy = 1;
  return atlas;
}

// gemeinsame Uniforms (je Spiel neu gesetzt)
export const fxU = { res: { value: new THREE.Vector2(1, 1) }, depth: { value: null }, soft: { value: 0 }, nf: { value: new THREE.Vector2(0.05, 1500) }, sun: { value: new THREE.Vector3() }, sunV: { value: new THREE.Vector3() }, fog: { value: new THREE.Vector4() } };

const VERT = `
attribute vec4 aPos, aCol, aMisc, aLight;
varying vec2 vP, vT; varying vec4 vC, vM, vL; varying vec3 vV;
void main(){
  float s = sin(aMisc.x), c = cos(aMisc.x); vec2 q = position.xy;
  vP = q * 2.0; vT = mat2(c, -s, s, c) * q + 0.5;
  vT = vec2((clamp(vT.x, 0.01, 0.99) + aMisc.w) / 3.0, clamp(vT.y, 0.01, 0.99));
  vec4 mv = viewMatrix * vec4(aPos.xyz, 1.0); mv.xy += q * aPos.w * 1.2;
  vC = aCol; vM = vec4(aPos.w, aMisc.yzw); vL = aLight; vV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `
uniform sampler2D atlas, tDepth; uniform float softOn; uniform vec2 nf, res; uniform vec3 sunCol, sunV; uniform vec4 fogC;
varying vec2 vP, vT; varying vec4 vC, vM, vL; varying vec3 vV;
void main(){
  vec4 tx = texture2D(atlas, vT); float a = min(1.0, tx.a * (vL.x >= 0.0 ? 1.3 : 1.0)) * vC.a; vec3 col = vC.rgb;
  float r2 = min(dot(vP, vP), 1.0), nz = sqrt(1.0 - r2), size = vM.x;
  if (vL.x >= 0.0) {
    vec3 n = normalize(vec3(vP, nz * 0.8 + 0.12) + (tx.r - 0.86) * vec3(3.0, 2.0, 0.0));
    float d = clamp(dot(n, sunV) * 0.5 + 0.5, 0.0, 1.0); d = mix(d, d * d, 0.85) * mix(0.55, 1.15, tx.r);
    float rim = pow(max(dot(normalize(vV), sunV), 0.0), 6.0) * (1.0 - a) * 1.6;
    vec3 lit = sunCol * vL.x * (d + rim) + vL.yzw * (0.72 + 0.28 * n.y);
    vec3 heat = vec3(3.2, 1.15, 0.28) * smoothstep(0.0, 0.5, vM.z) + vec3(3.0, 2.4, 1.3) * smoothstep(0.45, 1.0, vM.z);
    col = col * lit + heat * smoothstep(0.15, 0.75, tx.r * tx.a + vM.z * 0.35);
  }
  float dist = -vV.z;
  if (softOn > 0.5) {
    float z = texelFetch(tDepth, ivec2(gl_FragCoord.xy / res * vec2(textureSize(tDepth, 0))), 0).r * 2.0 - 1.0;
    float sd = 2.0 * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x));
    a *= clamp((sd - dist + nz * size * 0.22) / (0.1 + size * 0.28), 0.0, 1.0);
  }
  a *= smoothstep(0.08, 0.45, dist);
  if (a < 0.003) discard;
  float f = 1.0 - exp(-fogC.w * fogC.w * dist * dist);
  col = mix(col, fogC.rgb, f * (1.0 - vM.y));
  gl_FragColor = vec4(col * mix(1.0, 1.0 - f, vM.y), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb *= a; gl_FragColor.a *= 1.0 - vM.y;
}`;

export class Puffs {
  // soft: liegt in eigener Szene und blendet an Flächen weich aus (braucht das Tiefenbild)
  constructor(scene, gpu, soft, depthNode = null) {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1);
    g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.setIndex(q.index);
    this.at = ['aPos', 'aCol', 'aMisc', 'aLight'].map((n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; });
    g.instanceCount = 1; this.geo = g;
    const L = skyLook(); fxU.sun.value.set(...new THREE.Color(L.sun).multiplyScalar(L.sunI * 0.25).toArray());
    const o = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
    this.mat = gpu ? nodeMaterial(o, soft ? depthNode : null) : new THREE.ShaderMaterial({
      ...o, vertexShader: VERT, fragmentShader: FRAG, depthTest: !soft,
      uniforms: { atlas: { value: atlasTex() }, tDepth: fxU.depth, softOn: { value: soft ? 1 : 0 }, res: fxU.res, nf: fxU.nf, sunCol: fxU.sun, sunV: fxU.sunV, fogC: fxU.fog },
    });
    if (gpu && soft) this.mat.depthTest = false;
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; this.mesh.userData.noCast = true;
    scene.add(this.mesh);
    this.n = 0; this.order = [];
  }
  // Liste von { p, size, r,g,b, a, rot, add, heat, tile, lit, ar,ag,ab }, von hinten nach vorn sortiert
  write(list, cam) {
    const o = this.order; o.length = 0;
    for (const e of list) { const dx = e.p.x - cam.x, dy = e.p.y - cam.y, dz = e.p.z - cam.z; e.d2 = dx * dx + dy * dy + dz * dz; o.push(e); }
    o.sort((a, b) => b.d2 - a.d2);
    const n = Math.min(MAX, o.length), skip = o.length - n, [A, B, C, D] = this.at.map((a) => a.array);
    for (let i = 0, k = 0; i < n; i++, k += 4) {
      const e = o[i + skip];
      A[k] = e.p.x; A[k + 1] = e.p.y; A[k + 2] = e.p.z; A[k + 3] = e.size;
      B[k] = e.r; B[k + 1] = e.g; B[k + 2] = e.b; B[k + 3] = e.a;
      C[k] = e.rot; C[k + 1] = e.add; C[k + 2] = e.heat; C[k + 3] = e.tile;
      D[k] = e.lit; D[k + 1] = e.ar; D[k + 2] = e.ag; D[k + 3] = e.ab;
    }
    if (n || this.n) {
      if (!n) { A[3] = 0; B[3] = 0; }
      for (const a of this.at) { a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, n) * 4); a.needsUpdate = true; }
    }
    this.n = n; this.geo.instanceCount = Math.max(1, n); this.mesh.visible = n > 0;
  }
}

// ---------------- WebGPU ----------------
function nodeMaterial(o, depthNode) {
  const m = new THREE.NodeMaterial(); Object.assign(m, o); m.fog = false; m.lights = false; m.name = 'Puffs';
  const aPos = attribute('aPos', 'vec4'), aCol = attribute('aCol', 'vec4'), aMisc = attribute('aMisc', 'vec4'), aLight = attribute('aLight', 'vec4');
  const q = uv().sub(0.5), mv = cameraViewMatrix.mul(vec4(aPos.xyz, 1));
  const mvp = vec4(mv.xy.add(q.mul(aPos.w).mul(1.2)), mv.z, 1);
  m.vertexNode = cameraProjectionMatrix.mul(mvp);
  const s = sin(aMisc.x), c = cos(aMisc.x);
  const rot = vec2(q.x.mul(c).add(q.y.mul(s)), q.y.mul(c).sub(q.x.mul(s))).add(0.5).clamp(0.01, 0.99);
  const vT = varying(vec2(rot.x.add(aMisc.w).div(3), rot.y)), vP = varying(q.mul(2)), vV = varying(mvp.xyz), vC = varying(aCol), vM = varying(vec4(aPos.w, aMisc.yzw)), vL = varying(aLight);
  const sunC = uniform(fxU.sun.value), sunV = uniform(fxU.sunV.value), fog = uniform(fxU.fog.value), at = texture(atlasTex());
  m.fragmentNode = Fn(() => {
    const tx = at.uv(vT).toVar(), a = min(tx.a.mul(mix(1, 1.3, step(0, vL.x))), 1).mul(vC.a).toVar(), nz = sqrt(float(1).sub(min(dot(vP, vP), 1))).toVar(), size = vM.x, heatK = vM.z;
    const n = vec3(vP, nz.mul(0.8).add(0.12)).add(vec3(3, 2, 0).mul(tx.r.sub(0.86))).normalize().toVar();
    const d0 = clamp(dot(n, sunV).mul(0.5).add(0.5), 0, 1).toVar(), d = mix(d0, d0.mul(d0), 0.85).mul(mix(0.55, 1.15, tx.r));
    const rim = pow(max(dot(vV.normalize(), sunV), 0), 6).mul(float(1).sub(a)).mul(1.6);
    const lit = sunC.mul(vL.x).mul(d.add(rim)).add(vL.yzw.mul(n.y.mul(0.28).add(0.72)));
    const heat = vec3(3.2, 1.15, 0.28).mul(smoothstep(0, 0.5, heatK)).add(vec3(3, 2.4, 1.3).mul(smoothstep(0.45, 1, heatK)));
    const shaded = vC.rgb.mul(lit).add(heat.mul(smoothstep(0.15, 0.75, tx.r.mul(tx.a).add(heatK.mul(0.35)))));
    const col = mix(vC.rgb, shaded, step(0, vL.x)).toVar(), dist = vV.z.negate().toVar();
    if (depthNode) {
      const sd = depthNode.uv(screenUV).a; // Entfernung aus dem Bildspeicher (taa.js)
      a.mulAssign(clamp(sd.sub(dist).add(nz.mul(size).mul(0.22)).div(size.mul(0.28).add(0.1)), 0, 1));
    }
    a.mulAssign(smoothstep(0.08, 0.45, dist));
    const f = float(1).sub(exp(fog.w.mul(fog.w).mul(dist).mul(dist).negate())).toVar(), add = vM.y;
    col.assign(mix(col, fog.rgb, f.mul(float(1).sub(add))).mul(mix(1, float(1).sub(f), add)));
    return vec4(col.mul(a), a.mul(float(1).sub(add)));
  })();
  return m;
}
