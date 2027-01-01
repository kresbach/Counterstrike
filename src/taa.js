// Ruhigeres Bild: Kantenglättung über mehrere Bilder (TAA). Die Kamera wird je Bild um Bruchteile eines
// Bildpunkts versetzt; das Ergebnis der letzten Bilder wird passend zur Kamerabewegung verschoben und eingemischt.
// Der Speicher des letzten Bildes (Farbe + Entfernung im Alphakanal) dient zugleich den Spiegelungen (ssr.js).
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { Fn, uniform, texture, vec2, vec3, vec4, float, uv, min, max, mix, sqrt, clamp, dot, passTexture } from 'three/tsl';

// Halton-Folge (2, 3): gleichmäßig verteilte Versätze im Bildpunkt
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const JIT = Array.from({ length: 8 }, (_, i) => [halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5]);

// Kamerazustand: aktueller und voriger Blick, gemeinsam genutzt von TAA und Spiegelungen
export const view = {
  prevVP: new THREE.Matrix4(), curVP: new THREE.Matrix4(), toPrev: new THREE.Matrix4(),
  size: new THREE.Vector2(1, 1), prevPos: new THREE.Vector3(1e9, 0, 0), valid: 0, n: 0, near: 0.05, far: 1500,
};
const _pi = new THREE.Matrix4(), _m = new THREE.Matrix4(), _saved = new THREE.Matrix4(), _savedI = new THREE.Matrix4();
let prevFov = 0;
// vor dem Zeichnen: Versatz einbauen, Umrechnung „Bild jetzt → Bild davor“ bestimmen
export function beginView(camera, w, h) {
  camera.updateMatrixWorld();
  const v = view;
  if (v.size.x !== w || v.size.y !== h) { v.size.set(w, h); v.valid = 0; }
  if (Math.abs(prevFov - camera.fov) > 4 || v.prevPos.distanceToSquared(camera.position) > 4) v.valid = 0; // Zielfernrohr, Kamerawechsel
  prevFov = camera.fov;
  v.near = camera.near; v.far = camera.far;
  v.prevVP.copy(v.curVP);
  v.curVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  if (!v.valid) v.prevVP.copy(v.curVP);
  _saved.copy(camera.projectionMatrix); _savedI.copy(camera.projectionMatrixInverse);
  const j = JIT[v.n++ % JIT.length];
  camera.projectionMatrix.elements[8] += j[0] * 2 / w; camera.projectionMatrix.elements[9] += j[1] * 2 / h;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  _pi.copy(_saved).invert(); _m.copy(camera.matrixWorldInverse).invert();
  v.toPrev.multiplyMatrices(v.prevVP, _m).multiply(_pi);
  v.prevPos.copy(camera.position);
}
export function endView(camera) { camera.projectionMatrix.copy(_saved); camera.projectionMatrixInverse.copy(_savedI); view.valid = 1; }

const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
// ---------------- WebGL ----------------
export const history = { value: null };
export class TaaPass extends Pass {
  constructor(w, h) {
    super();
    this.needsSwap = true; this.depth = { value: null };
    this.hist = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
    history.value = this.hist.texture;
    const res = { value: new THREE.Vector2(w, h) }; this.res = res;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tCur: { value: null }, tDepth: this.depth, tHist: history, toPrev: { value: view.toPrev }, res, valid: { value: 0 } },
      vertexShader: QUAD_VS, depthTest: false,
      fragmentShader: `
        uniform sampler2D tCur, tDepth, tHist; uniform mat4 toPrev; uniform vec2 res; uniform float valid; varying vec2 vUv;
        float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
        vec3 tm(vec3 c){ return c / (1.0 + lum(c)); }
        vec3 un(vec3 c){ return c / max(1.0 - lum(c), 0.02); }
        vec3 cur(vec2 u){ vec3 c = texture2D(tCur, u).rgb; if (!(c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0)) c = vec3(0.0); return tm(min(c, vec3(64.0))); }
        // scharfes Ablesen des alten Bildes (Catmull-Rom, 5 Zugriffe), sonst wird das Bild bei Bewegung weich
        vec3 hist(vec2 u){
          vec2 p = u * res, c = floor(p - 0.5) + 0.5, f = p - c, f2 = f * f, f3 = f2 * f;
          vec2 w0 = -0.5 * f3 + f2 - 0.5 * f, w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f, w3 = 0.5 * f3 - 0.5 * f2;
          vec2 w12 = w1 + w2, t12 = (c + w2 / w12) / res, t0 = (c - 1.0) / res, t3 = (c + 2.0) / res;
          vec4 s = vec4(texture2D(tHist, vec2(t12.x, t0.y)).rgb, 1.0) * w12.x * w0.y
            + vec4(texture2D(tHist, vec2(t0.x, t12.y)).rgb, 1.0) * w0.x * w12.y
            + vec4(texture2D(tHist, t12).rgb, 1.0) * w12.x * w12.y
            + vec4(texture2D(tHist, vec2(t3.x, t12.y)).rgb, 1.0) * w3.x * w12.y
            + vec4(texture2D(tHist, vec2(t12.x, t3.y)).rgb, 1.0) * w12.x * w3.y;
          return tm(max(s.rgb / s.a, vec3(0.0)));
        }
        void main(){
          vec2 px = 1.0 / res;
          vec4 raw = texture2D(tCur, vUv);
          vec3 c = cur(vUv), mean = c, sq = c * c;
          float dmin = texture2D(tDepth, vUv).r; vec2 off = vec2(0.0);
          // Farbe: Kreuz (4), Tiefe: Ecken (4)
          for (int i = 0; i < 4; i++) {
            vec2 k = vec2(float(i % 2) * 2.0 - 1.0, float(i / 2) * 2.0 - 1.0);
            vec3 s = cur(vUv + (i < 2 ? vec2(k.x, 0.0) : vec2(0.0, k.x)) * px); mean += s; sq += s * s;
            float d = texture2D(tDepth, vUv + k * px).r; if (d < dmin) { dmin = d; off = k * px; }
          }
          mean /= 5.0; vec3 sd = sqrt(max(sq / 5.0 - mean * mean, vec3(0.0)));
          vec4 q = toPrev * vec4((vUv + off) * 2.0 - 1.0, dmin * 2.0 - 1.0, 1.0);
          vec2 pu = q.xy / q.w * 0.5 + 0.5 - off;
          vec3 o = c;
          if (valid > 0.5 && q.w > 0.0 && all(greaterThan(pu, vec2(0.0))) && all(lessThan(pu, vec2(1.0)))) {
            vec3 h = hist(pu); if (!(h.r >= 0.0 && h.g >= 0.0 && h.b >= 0.0)) h = c; vec3 hc = clamp(h, mean - sd * 1.25, mean + sd * 1.25);
            float moved = length((pu - vUv) * res);
            float a = mix(0.09, 0.2, clamp(moved / 12.0, 0.0, 1.0));
            a = mix(a, 0.35, clamp(length(h - hc) * 3.0, 0.0, 1.0));
            o = mix(hc, c, a);
          }
          gl_FragColor = vec4(un(o), raw.a);
        }`,
    });
    this.copy = new THREE.ShaderMaterial({
      uniforms: { t: { value: null }, tDepth: this.depth, nf: { value: new THREE.Vector2() } }, vertexShader: QUAD_VS, depthTest: false,
      fragmentShader: 'uniform sampler2D t, tDepth; uniform vec2 nf; varying vec2 vUv; void main(){ float d = texture2D(tDepth, vUv).r * 2.0 - 1.0; gl_FragColor = vec4(texture2D(t, vUv).rgb, 2.0 * nf.x * nf.y / (nf.y + nf.x - d * (nf.y - nf.x))); }',
    });
    // depthWrite bleibt an (ohne Tiefentest wird ohnehin nichts geschrieben), sonst kann danach niemand die Tiefe löschen
    this.q1 = new FullScreenQuad(this.mat); this.q2 = new FullScreenQuad(this.copy);
  }
  setSize(w, h) { this.hist.setSize(w, h); this.res.value.set(w, h); view.valid = 0; }
  render(renderer, writeBuffer, readBuffer) {
    this.depth.value = readBuffer.depthTexture;
    this.mat.uniforms.tCur.value = readBuffer.texture; this.mat.uniforms.valid.value = view.valid;
    renderer.setRenderTarget(writeBuffer); this.q1.render(renderer);
    this.copy.uniforms.t.value = writeBuffer.texture; this.copy.uniforms.nf.value.set(view.near, view.far);
    renderer.setRenderTarget(this.hist); this.q2.render(renderer);
  }
  dispose() { this.hist.dispose(); this.mat.dispose(); this.copy.dispose(); }
}

// ---------------- WebGPU ----------------
export const gpuHist = { rt: null };
export function gpuHistory() {
  if (!gpuHist.rt) { gpuHist.rt = new THREE.RenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false }); gpuHist.rt.texture.name = 'TAA.hist'; }
  return gpuHist.rt;
}
const _quad = new THREE.QuadMesh();
let _rs;
export class TaaNode extends THREE.TempNode {
  static get type() { return 'TaaNode'; }
  constructor(colorNode, depthNode) {
    super('vec4');
    this.colorNode = colorNode; this.depthNode = depthNode;
    this.out = new THREE.RenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false }); this.out.texture.name = 'TAA.out';
    this.hist = gpuHistory();
    this.uRes = uniform(new THREE.Vector2(1, 1)); this.uValid = uniform(0); this.uPrev = uniform(view.toPrev); this.uNF = uniform(new THREE.Vector2(0.05, 1500));
    this._tex = passTexture(this, this.out.texture);
    this.updateBeforeType = 'frame';
  }
  getTextureNode() { return this._tex; }
  updateBefore(frame) {
    const r = frame.renderer, s = r.getDrawingBufferSize(new THREE.Vector2());
    if (this.out.width !== s.x || this.out.height !== s.y) { this.out.setSize(s.x, s.y); this.hist.setSize(s.x, s.y); view.valid = 0; }
    this.uRes.value.copy(s); this.uValid.value = view.valid; this.uNF.value.set(view.near, view.far);
    _rs = THREE.PostProcessingUtils.resetRendererState(r, _rs);
    _quad.material = this.m1; r.setRenderTarget(this.out); _quad.render(r);
    _quad.material = this.m2; r.setRenderTarget(this.hist); _quad.render(r);
    THREE.PostProcessingUtils.restoreRendererState(r, _rs);
  }
  setup(builder) {
    const col = this.colorNode, dep = this.depthNode, histT = texture(this.hist.texture), res = this.uRes, gl = !builder.renderer.backend.isWebGPUBackend;
    const lum = (c) => dot(c, vec3(0.299, 0.587, 0.114));
    const tm = (c) => c.div(lum(c).add(1)), un = (c) => c.div(max(float(1).sub(lum(c)), 0.02));
    const cur = (u) => tm(clamp(col.uv(u).rgb, 0, 64));
    const main = Fn(() => {
      const U = uv().toVar(), px = vec2(1).div(res).toVar();
      const c = cur(U).toVar(), mean = c.toVar(), sq = c.mul(c).toVar(), dmin = dep.uv(U).r.toVar(), off = vec2(0).toVar();
      for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const o = vec2(x, y).mul(px);
        if (!x || !y) { const s = cur(U.add(o)).toVar(); mean.addAssign(s); sq.addAssign(s.mul(s)); } else { const d = dep.uv(U.add(o)).r.toVar(), nearer = d.lessThan(dmin); off.assign(nearer.select(o, off)); dmin.assign(min(d, dmin)); }
      }
      mean.divAssign(5);
      const sd = sqrt(max(sq.div(5).sub(mean.mul(mean)), vec3(0))).mul(1.25).toVar();
      const ndc = U.add(off).mul(vec2(2, -2)).add(vec2(-1, 1));
      const q = this.uPrev.mul(vec4(ndc, gl ? dmin.mul(2).sub(1) : dmin, 1)).toVar();
      const pu = q.xy.div(q.w).mul(vec2(0.5, -0.5)).add(0.5).sub(off).toVar();
      // Catmull-Rom (5 Zugriffe)
      const p = pu.mul(res), ce = p.sub(0.5).floor().add(0.5).toVar(), f = p.sub(ce).toVar(), f2 = f.mul(f).toVar(), f3 = f2.mul(f).toVar();
      const w0 = f3.mul(-0.5).add(f2).sub(f.mul(0.5)).toVar(), w1 = f3.mul(1.5).sub(f2.mul(2.5)).add(1), w2 = f3.mul(-1.5).add(f2.mul(2)).add(f.mul(0.5)).toVar(), w3 = f3.mul(0.5).sub(f2.mul(0.5)).toVar();
      const w12 = w1.add(w2).toVar(), t12 = ce.add(w2.div(w12)).div(res).toVar(), t0 = ce.sub(1).div(res).toVar(), t3 = ce.add(2).div(res).toVar();
      const H = (u, w) => vec4(histT.uv(u).rgb, 1).mul(w);
      const s = H(vec2(t12.x, t0.y), w12.x.mul(w0.y)).add(H(vec2(t0.x, t12.y), w0.x.mul(w12.y))).add(H(t12, w12.x.mul(w12.y))).add(H(vec2(t3.x, t12.y), w3.x.mul(w12.y))).add(H(vec2(t12.x, t3.y), w12.x.mul(w3.y))).toVar();
      const h = tm(max(s.rgb.div(s.a), vec3(0))).toVar(), hc = clamp(h, mean.sub(sd), mean.add(sd)).toVar();
      const moved = pu.sub(U).mul(res).length();
      const a = mix(mix(0.09, 0.2, clamp(moved.div(12), 0, 1)), 0.35, clamp(h.sub(hc).length().mul(3), 0, 1));
      const inside = this.uValid.greaterThan(0.5).and(q.w.greaterThan(0)).and(pu.x.greaterThan(0)).and(pu.y.greaterThan(0)).and(pu.x.lessThan(1)).and(pu.y.lessThan(1));
      return vec4(un(inside.select(mix(hc, c, a), c)), 1);
    });
    this.m1 = new THREE.NodeMaterial(); this.m1.name = 'TAA'; this.m1.fragmentNode = main().context(builder.getSharedContext()); this.m1.needsUpdate = true;
    // WebGPU: Tiefe 0…1
    const n = this.uNF.x, fr = this.uNF.y, d = dep.uv(uv()).r;
    this.m2 = new THREE.NodeMaterial(); this.m2.name = 'TAA.copy'; this.m2.fragmentNode = vec4(texture(this.out.texture).uv(uv()).rgb, gl ? n.mul(fr).mul(2).div(fr.add(n).sub(d.mul(2).sub(1).mul(fr.sub(n)))) : n.mul(fr).div(fr.sub(d.mul(fr.sub(n)))));
    const pr = builder.getNodeProperties(this); pr.a = this.colorNode; pr.b = this.depthNode; pr.t = this._tex;
    return this._tex;
  }
}
