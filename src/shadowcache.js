// Schatten-Zwischenspeicher: Die Schatten der Gebäude werden einmal gezeichnet und aufgehoben.
// Bewegt sich eine Figur, wird diese Karte nur kopiert und die Figur hineingezeichnet,
// statt jedes Mal die ganze Stadt neu zu zeichnen.
import * as THREE from 'three';

const REGION = 34; // m um die Kamera: nur dort werfen bewegliche Dinge Schatten

export class ShadowCache {
  constructor(game) {
    this.g = game;
    this.sun = game.lights.sun;
    this.dirty = true;       // Gebäudeschatten neu zeichnen
    this.dyn = [];           // bewegliche Schattenwerfer (Figuren, Granaten, fallende Waffen)
    this.skip = new Set();   // alles, was nicht in den Gebäudeschatten gehört
    this.cache = null;
    this.stats = { still: 0, bewegt: 0 };
    if (game.gpu) this.sun.userData.shadowCache = this;
    else this.hookGL(game.renderer);
  }

  // Für den Gebäudeschatten alles einblenden, was nur aus Kamerasicht ausgeblendet ist
  withAll(fn) {
    const undo = this.g.uncull();
    try { fn(); } finally { undo(); }
  }

  // ---------- WebGL ----------
  hookGL(renderer) {
    const sm = renderer.shadowMap, orig = sm.render, scene = this.g.scene, layers = scene.layers;
    const root = (children) => ({ visible: true, layers, children });
    sm.render = (lights, sc, camera) => {
      if (!sm.enabled || (!sm.autoUpdate && !sm.needsUpdate) || !lights.length) return;
      if (sc !== scene) { orig.call(sm, lights, sc, camera); return; }
      const dyn = this.dyn.filter((o) => o.parent === scene && o.visible);
      if (this.dirty || !this.cache) {
        const skip = this.skip;
        this.withAll(() => orig.call(sm, lights, root(scene.children.filter((o) => !skip.has(o))), camera));
        this.copyGL(renderer, true); this.dirty = false; this.stats.still++;
      } else this.copyGL(renderer, false);
      if (dyn.length) {
        const clear = renderer.clear;
        renderer.clear = () => {}; sm.needsUpdate = true;
        try { orig.call(sm, lights, root(dyn), camera); } finally { renderer.clear = clear; }
        this.stats.bewegt++;
      }
      sm.needsUpdate = false;
    };
  }

  copyGL(renderer, store) {
    const map = this.sun.shadow.map, W = map.width, H = map.height, gl = renderer.getContext(), st = renderer.state;
    if (!this.cache || this.cache.width !== W) {
      if (this.cache) this.cache.dispose();
      this.cache = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
      renderer.initRenderTarget(this.cache);
    }
    const fb = (t) => renderer.properties.get(t).__webglFramebuffer;
    let x0 = 0, y0 = 0, x1 = W, y1 = H;
    if (!store) {
      // nur der Ausschnitt um die Kamera kann sich geändert haben
      const c = this.sun.shadow.camera, p = _v.copy(this.g.camera.position).project(c), r = REGION / (c.right - c.left);
      const u = p.x * 0.5 + 0.5, v = p.y * 0.5 + 0.5;
      x0 = Math.max(0, Math.floor((u - r) * W)); x1 = Math.min(W, Math.ceil((u + r) * W));
      y0 = Math.max(0, Math.floor((v - r) * H)); y1 = Math.min(H, Math.ceil((v + r) * H));
      if (x1 <= x0 || y1 <= y0) return;
    }
    st.setScissorTest(false);
    st.bindFramebuffer(gl.READ_FRAMEBUFFER, fb(store ? map : this.cache));
    st.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb(store ? this.cache : map));
    gl.blitFramebuffer(x0, y0, x1, y1, x0, y0, x1, y1, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    st.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    renderer.setRenderTarget(renderer.getRenderTarget(), renderer.getActiveCubeFace(), renderer.getActiveMipmapLevel());
  }

  // ---------- WebGPU (Aufruf aus ShadowNode, siehe tools/build.mjs) ----------
  updateGpu(node, frame) {
    const r = frame.renderer, scene = this.g.scene;
    if (!r.backend.isWebGPUBackend || frame.scene !== scene) { this.withAll(() => node.drawShadow(frame)); return; }
    const map = node.shadowMap, v0 = map.depthTexture.version, kids = scene.children;
    // Lichter nie ausblenden: sonst würden Shader neu übersetzt
    const only = (keep, fn) => {
      const off = [];
      for (const o of kids) if (o.visible && !o.isLight && !keep(o)) { o.visible = false; off.push(o); }
      try { fn(); } finally { for (const o of off) o.visible = true; }
    };
    const dynSet = new Set(this.dyn), skip = this.skip, any = this.dyn.some((o) => o.parent === scene && o.visible);
    if (this.dirty || !this.cache) {
      this.withAll(() => only((o) => !skip.has(o), () => node.drawShadow(frame)));
      if (!this.cache) this.cache = new THREE.DepthTexture(map.width, map.height);
      r.copyTextureToTexture(map.depthTexture, this.cache);
      this.dirty = false; this.stats.still++;
    } else r.copyTextureToTexture(this.cache, map.depthTexture);
    if (any) {
      const ac = r.autoClear; r.autoClear = false;
      try { only((o) => dynSet.has(o), () => node.drawShadow(frame)); } finally { r.autoClear = ac; }
      this.stats.bewegt++;
    }
    node._depthVersionCached = v0;
  }

  dispose() { if (this.cache) this.cache.dispose(); this.cache = null; }
}
const _v = new THREE.Vector3();
