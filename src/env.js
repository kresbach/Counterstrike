// Himmel, Licht, Reflexionen, Schatten und Nachbearbeitung.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import { TaaPass, beginView, endView } from './taa.js';
import { ssrFrame } from './ssr.js';
import { fxU } from './puffs.js';
import { createGradePass, SunPass } from './realism.js';
import { skyNodeMaterial } from './gpu.js';
import { uniform } from 'three/tsl';
import { MAP, heightAtWorld } from './map.js';
import { noiseTexture } from './noise.js';
import { giEye } from './gi.js';

// etwas tiefer stehende Sonne: längere Schatten, mehr Plastizität
export const SUN_DIR = new THREE.Vector3(0.62, 0.57, 0.38).normalize();

// Himmel und Licht je Kartenthema (lineare Farbwerte). cloud: Schwellen der Wolkendichte (kleiner = mehr Wolken)
const LOOKS = {
  wueste: {},
  mediterran: { zen: [0.1, 0.33, 0.76], mid: [0.36, 0.6, 0.9], hor: [0.86, 0.87, 0.86], cloud: [0.5, 0.66], hemiI: 0.8 },
  toskana: { zen: [0.15, 0.34, 0.7], mid: [0.48, 0.62, 0.84], hor: [1.0, 0.82, 0.62], cloud: [0.46, 0.64], sun: 0xffe6bc, sunI: 3.5, hemiI: 0.8 },
  dschungel: { zen: [0.2, 0.42, 0.66], mid: [0.5, 0.66, 0.74], hor: [0.8, 0.86, 0.72], cloud: [0.4, 0.62], sun: 0xfff2d0, hemiSky: 0xcfe4e0, hemiGround: 0x6e7a48, hemiI: 0.9, ground: 0x6a7448 },
  werft: { zen: [0.24, 0.38, 0.58], mid: [0.5, 0.6, 0.72], hor: [0.84, 0.82, 0.8], cloud: [0.36, 0.6], sun: 0xffeed8, hemiSky: 0xcfdcec, hemiGround: 0x8a8880, hemiI: 1.05, ground: 0x84827c },
  schnee: { zen: [0.1, 0.3, 0.68], mid: [0.44, 0.64, 0.9], hor: [0.88, 0.92, 0.98], cloud: [0.44, 0.64], sun: 0xfff0dc, sunI: 3.1, hemiSky: 0xc4dcff, hemiGround: 0xb4c0d4, hemiI: 0.95, ground: 0xc8d2e0 },
  bahnhof: { zen: [0.2, 0.36, 0.62], mid: [0.5, 0.6, 0.76], hor: [0.94, 0.82, 0.68], cloud: [0.38, 0.6], sun: 0xffe8c8, hemiSky: 0xc8d6ea, hemiGround: 0x8c857c, hemiI: 1.0, ground: 0x86827a },
};
const BASE_LOOK = {
  zen: [0.13, 0.35, 0.74], mid: [0.42, 0.62, 0.86], hor: [0.94, 0.86, 0.74], cloud: [0.48, 0.68],
  sun: 0xfff1dc, sunI: 3.4, hemiSky: 0xbcd6ff, hemiGround: 0xa88660, hemiI: 0.8, ground: 0xb99a70,
};
export const skyLook = () => ({ ...BASE_LOOK, ...(LOOKS[MAP.theme] || {}) });

const SKY_VERT = `varying vec3 vDir;
void main(){ vDir = normalize((modelMatrix*vec4(position,0.0)).xyz); vec4 p = projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.0)).xyz,1.0); gl_Position = p.xyww; }`;
const SKY_FRAG = `varying vec3 vDir; uniform vec3 sunDir, zen, mid, hor; uniform vec2 cloud; uniform float time, skyAlpha; uniform sampler2D noiseTex;
float rf(vec2 p){ return texture2D(noiseTex, p / 32.0).g; }
void main(){
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.0);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.25, y));
  col = mix(col, zen, smoothstep(0.25, 1.0, y));
  float sd = max(dot(d, sunDir), 0.0);
  col += vec3(1.0,0.85,0.6) * pow(sd, 12.0) * 0.35;
  // Wolken aus der Rauschtextur; Vergleich mit der Dichte in Sonnenrichtung ergibt helle und schattige Seiten
  vec2 uv = d.xz / (y + 0.12) * 1.5 + vec2(time*0.006, time*0.003);
  float big = rf(uv), fine = rf(uv * 3.3 + 7.0);
  float den = big * 0.72 + fine * 0.34;
  float toSun = rf(uv + sunDir.xz * 0.45) * 0.72 + fine * 0.34;
  float c = smoothstep(cloud.x, cloud.y, den) * smoothstep(0.0, 0.16, y);
  float lit = clamp(0.62 + (den - toSun) * 3.2 - (den - cloud.x) * 0.7, 0.0, 1.0);
  vec3 cc = mix(mix(zen, hor, 0.62) * 0.82, vec3(1.08,1.04,0.98), lit) + vec3(1.0,0.85,0.6) * pow(sd, 6.0) * 0.35;
  col = mix(col, cc, c * 0.9);
  col += vec3(1.0,0.95,0.85) * pow(sd, 1200.0) * 30.0 * (1.0 - c * 0.85);
  // Dunst am Horizont
  col = mix(col, hor * 0.95, (1.0 - smoothstep(0.0, 0.08, abs(d.y))) * 0.6);
  col = mix(col, hor * mix(0.88, 0.62, smoothstep(0.0, -0.3, d.y)), step(d.y, 0.0));
  // Alpha 0 kennzeichnet freien Himmel: daraus entsteht die Maske der Sonnenstrahlen
  gl_FragColor = vec4(col, skyAlpha);
  #include <colorspace_fragment>
}`;

// mask: freier Himmel mit Alpha 0 (nur sinnvoll, wenn die Nachbearbeitung danach wieder Alpha 1 schreibt)
export function createSky(gpu = false, mask = false) {
  let mat;
  const L = skyLook();
  if (gpu) {
    const time = uniform(0);
    mat = skyNodeMaterial(SUN_DIR.clone(), time, L);
    mat.uniforms = { time };
  } else {
    mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        sunDir: { value: SUN_DIR.clone() }, time: { value: 0 }, skyAlpha: { value: mask ? 0 : 1 }, noiseTex: { value: noiseTexture() }, cloud: { value: new THREE.Vector2(...L.cloud) },
        zen: { value: new THREE.Vector3(...L.zen) }, mid: { value: new THREE.Vector3(...L.mid) }, hor: { value: new THREE.Vector3(...L.hor) },
      },
    });
  }
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  sky.frustumCulled = false;
  // nach allen festen Flächen zeichnen: verdeckter Himmel wird per Tiefentest verworfen
  sky.renderOrder = 10;
  return sky;
}

export function makeEnvironment(renderer) {
  const pm = renderer.isWebGPURenderer ? new THREE.PMREMGenerator(renderer) : new THREE.WebGLPMREMGenerator(renderer);
  const s = new THREE.Scene();
  s.add(createSky(!!renderer.isWebGPURenderer));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: skyLook().ground }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -2;
  s.add(ground);
  const rt = pm.fromScene(s, 0.02, 1, 2000);
  pm.dispose();
  return rt.texture;
}

export function createLights(scene, quality) {
  const L = skyLook();
  const hemi = new THREE.HemisphereLight(L.hemiSky, L.hemiGround, L.hemiI);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(L.sun, L.sunI);
  sun.castShadow = quality !== 'low';
  const size = quality === 'ultra' ? 4096 : 2048;
  sun.shadow.mapSize.set(size, size);
  const sc = sun.shadow.camera;
  const ext = quality === 'ultra' ? 55 : 48;
  sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 260;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 2;
  scene.add(sun, sun.target);
  // Rückseitiges Füll-Licht (Himmelsreflexion von Sandwänden)
  const bounce = new THREE.DirectionalLight(0xffd8a8, 0.3);
  bounce.position.copy(SUN_DIR).multiplyScalar(-1).setY(0.3);
  scene.add(bounce);
  return {
    hemi, sun, bounce,
    // Schattenkamera folgt dem Spieler in groben Schritten (ganze Texel gegen Flimmern, ~3 m):
    // so bleibt die Schattenkarte meist gültig und muss nur selten neu gezeichnet werden.
    // Rückgabe: true, wenn sich die Schattenkamera bewegt hat
    follow(pos) {
      const texel = (ext * 2) / size;
      const step = texel * Math.round(3 / texel);
      const x = Math.round(pos.x / step) * step, z = Math.round(pos.z / step) * step;
      if (sun.target.position.x === x && sun.target.position.z === z && sun.target.position.y === 0) return false;
      sun.target.position.set(x, 0, z);
      sun.position.set(x + SUN_DIR.x * 120, SUN_DIR.y * 120, z + SUN_DIR.z * 120);
      sun.target.updateMatrixWorld();
      return true;
    },
  };
}

// Wolken (Rauch, Feuer, Staub): in halber Auflösung zeichnen (spart viel, sie überdecken oft den ganzen Bildschirm),
// Verdeckung und weiche Übergänge aus dem Tiefenbild, dann über das Bild legen
class FxPass extends Pass {
  constructor(effects, camera, taa, w, h) {
    super(); this.needsSwap = false; this.fx = effects; this.camera = camera; this.taa = taa;
    this.rt = new THREE.WebGLRenderTarget(w >> 1, h >> 1, { type: THREE.HalfFloatType, depthBuffer: false });
    this.quad = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: { t: { value: this.rt.texture } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }',
      depthTest: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    }));
  }
  setSize(w, h) { this.rt.setSize(Math.max(1, w >> 1), Math.max(1, h >> 1)); fxU.res.value.set(this.rt.width, this.rt.height); }
  render(renderer, writeBuffer, readBuffer) {
    if (!this.fx.active) return;
    fxU.depth.value = this.taa.depth.value;
    fxU.res.value.set(this.rt.width, this.rt.height);
    const ca = renderer.getClearAlpha();
    renderer.setRenderTarget(this.rt); renderer.setClearAlpha(0); renderer.clear(true, false, false); renderer.setClearAlpha(ca);
    renderer.render(this.fx.fxScene, this.camera);
    renderer.setRenderTarget(readBuffer);
    this.quad.render(renderer);
  }
}

export function createComposer(renderer, scene, camera, vmScene, vmCamera, quality, sky, effects) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: quality === 'ultra' ? 4 : 0 });
  rt.depthTexture = new THREE.DepthTexture(size.x, size.y); rt.depthTexture.type = THREE.UnsignedIntType;
  const composer = new EffectComposer(renderer, rt);
  // eigenes Tiefenbild je Puffer (Kopien teilen sich sonst denselben Speicher)
  composer.renderTarget2.depthTexture = new THREE.DepthTexture(size.x, size.y); composer.renderTarget2.depthTexture.type = THREE.UnsignedIntType;
  const main = new RenderPass(scene, camera);
  // Tiefe nur nach dem Hauptbild aus dem Mehrfachpuffer übertragen: spätere Durchgänge würden sie mit verworfenen Werten überschreiben
  const mainRender = main.render;
  main.render = function (r, w, t, ...a) { t.resolveDepthBuffer = true; mainRender.call(this, r, w, t, ...a); t.resolveDepthBuffer = false; };
  composer.addPass(main);
  let gtao = null;
  // Umgebungsverdeckung nur auf „Ultra“ (kostet viel Leistung)
  // halbe Auflösung: kaum sichtbarer Unterschied, aber nur ein Viertel der Rechenarbeit
  const aoScale = 0.5;
  if (quality === 'ultra') {
    gtao = new GTAOPass(scene, camera, size.x * aoScale, size.y * aoScale);
    gtao.output = GTAOPass.OUTPUT.Default;
    gtao.blendIntensity = 1.0;
    gtao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.6, thickness: 2.0, scale: 1.15, samples: 12 });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    composer.addPass(gtao);
  }
  const taa = new TaaPass(size.x, size.y); composer.addPass(taa);
  const fx = new FxPass(effects, camera, taa, size.x, size.y); composer.addPass(fx);
  const vm = new RenderPass(vmScene, vmCamera);
  vm.clear = false; vm.clearDepth = true;
  const vmRender = vm.render;
  // RenderPass löscht die Tiefe, bevor es den Puffer wechselt: hier vorher umschalten
  vm.render = function (...a) { renderer.setRenderTarget(a[2]); giEye.value.w = 1; vmRender.apply(this, a); giEye.value.w = 0; };
  composer.addPass(vm);
  // Sonnenstrahlen + Bereinigung ungültiger Pixel (NaN/Inf), bevor das Glühen sie zu schwarzen Balken verschmiert
  const sun = new SunPass(scene, camera, sky, SUN_DIR);
  sun.setSize(size.x, size.y); composer.addPass(sun);
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.28, 0.5, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  // Welt ist durch TAA geglättet; FXAA glättet die Ego-Waffe
  const fxaa = new ShaderPass(FXAAShader);
  fxaa.uniforms.resolution.value.set(1 / size.x, 1 / size.y);
  if (quality !== 'ultra') composer.addPass(fxaa);
  const grade = createGradePass(quality === 'ultra' ? 0.5 : 0.65);
  grade.uniforms.res.value.set(size.x, size.y);
  composer.addPass(grade);
  return {
    composer, vm, gtao, grade, taa, fx,
    render(dt) {
      const r = composer.renderTarget1;
      beginView(camera, r.width, r.height); ssrFrame();
      try { composer.render(dt); } finally { endView(camera); }
    },
    setSize(w, h) {
      // Zwischenbilder müssen der automatischen Auflösung folgen (der Composer merkt sich sonst das Verhältnis vom Start)
      const pr = renderer.getPixelRatio();
      composer._pixelRatio = pr; composer.setSize(w, h);
      if (gtao) gtao.setSize(w * pr * aoScale, h * pr * aoScale);
      if (sun) sun.setSize(w * pr, h * pr);
      fxaa.uniforms.resolution.value.set(1 / (w * pr), 1 / (h * pr));
      grade.uniforms.res.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
    },
  };
}

// Schwebende Staubpartikel im Sonnenlicht
export function createDust(scene) {
  const N = 600;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 40; pos[i * 3 + 1] = Math.random() * 7; pos[i * 3 + 2] = (Math.random() - 0.5) * 40; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  // runde, weiche Partikel; Größe auf dem Bildschirm begrenzt (sonst große Quadrate direkt vor der Kamera)
  const dc = document.createElement('canvas'); dc.width = dc.height = 32;
  const dg = dc.getContext('2d'); const gr = dg.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  dg.fillStyle = gr; dg.fillRect(0, 0, 32, 32);
  const m = new THREE.PointsMaterial({ color: 0xfff0d0, size: 0.035, map: new THREE.CanvasTexture(dc), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n  gl_PointSize = min(gl_PointSize, 3.5);'); };
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  scene.add(pts);
  return {
    update(dt, cam, t) {
      const a = g.attributes.position.array;
      for (let i = 0; i < N; i++) {
        let x = a[i * 3] + Math.sin(t * 0.3 + i) * dt * 0.15 + dt * 0.25, y = a[i * 3 + 1] + Math.cos(t * 0.2 + i * 1.3) * dt * 0.06, z = a[i * 3 + 2] + dt * 0.1;
        if (x - cam.x > 20) x -= 40; if (x - cam.x < -20) x += 40;
        if (z - cam.z > 20) z -= 40; if (z - cam.z < -20) z += 40;
        if (y > 7) y = 0; if (y < 0) y = 7;
        a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z;
      }
      g.attributes.position.needsUpdate = true;
    },
  };
}

// Kontaktschatten: weiche dunkle Scheibe unter jeder lebenden Figur. Sie erdet die Figuren auch dort,
// wo sie im Gebäudeschatten stehen und keinen Sonnenschatten werfen.
export function createBlobs(scene, max = 24) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,0.62)'); gr.addColorStop(0.35, 'rgba(0,0,0,0.42)'); gr.addColorStop(0.7, 'rgba(0,0,0,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const g = new THREE.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2);
  const m = new THREE.MeshBasicMaterial({ color: 0x000000, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const im = new THREE.InstancedMesh(g, m, max);
  im.frustumCulled = false; im.renderOrder = -1;
  scene.add(im);
  const mm = new THREE.Matrix4();
  return {
    update(ents) {
      let n = 0;
      for (const e of ents) {
        if (n >= max || !e.alive || !e.model.root.visible) continue;
        const p = e.model.root.position;
        const gy = heightAtWorld(p.x, p.z), up = p.y - gy;
        if (up > 1.2 || up < -0.3) continue;
        const s = 1 - Math.max(0, up) * 0.6;
        im.setMatrixAt(n++, mm.makeScale(s, 1, s).setPosition(p.x, gy + 0.015, p.z));
      }
      for (let i = n; i < max; i++) im.setMatrixAt(i, mm.makeScale(0, 0, 0));
      im.instanceMatrix.needsUpdate = true;
    },
  };
}
