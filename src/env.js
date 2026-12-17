// Himmel, Licht, Reflexionen, Schatten und Nachbearbeitung.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { createGradePass, SunPass } from './realism.js';
import { skyNodeMaterial } from './gpu.js';
import { uniform } from 'three/tsl';

// etwas tiefer stehende Sonne: längere Schatten, mehr Plastizität
export const SUN_DIR = new THREE.Vector3(0.62, 0.57, 0.38).normalize();

const SKY_VERT = `varying vec3 vDir;
void main(){ vDir = normalize((modelMatrix*vec4(position,0.0)).xyz); vec4 p = projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.0)).xyz,1.0); gl_Position = p.xyww; }`;
const SKY_FRAG = `varying vec3 vDir; uniform vec3 sunDir; uniform float time;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<6;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.0);
  vec3 zen = vec3(0.16,0.38,0.74), mid = vec3(0.42,0.62,0.86), hor = vec3(0.92,0.86,0.76);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.25, y));
  col = mix(col, zen, smoothstep(0.25, 1.0, y));
  float sd = max(dot(d, sunDir), 0.0);
  col += vec3(1.0,0.85,0.6) * pow(sd, 12.0) * 0.35 + vec3(1.0,0.95,0.85) * pow(sd, 1200.0) * 30.0;
  // Wolken
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.12) * 1.6 + vec2(time*0.004, time*0.002);
    float c = fbm(uv*1.2);
    c = smoothstep(0.52, 0.82, c) * smoothstep(0.0, 0.18, d.y);
    vec3 cc = mix(vec3(0.86,0.84,0.82), vec3(1.0,0.97,0.92), pow(sd, 3.0));
    col = mix(col, cc, c * 0.85);
  }
  // Dunst am Horizont
  col = mix(col, vec3(0.88,0.82,0.72), (1.0 - smoothstep(0.0, 0.08, abs(d.y))) * 0.6);
  if (d.y < 0.0) col = mix(vec3(0.82,0.74,0.62), vec3(0.6,0.52,0.42), smoothstep(0.0,-0.3,d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function createSky(gpu = false) {
  let mat;
  if (gpu) {
    const time = uniform(0);
    mat = skyNodeMaterial(SUN_DIR.clone(), time);
    mat.uniforms = { time };
  } else {
    mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sunDir: { value: SUN_DIR.clone() }, time: { value: 0 } },
    });
  }
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  return sky;
}

export function makeEnvironment(renderer) {
  const pm = renderer.isWebGPURenderer ? new THREE.PMREMGenerator(renderer) : new THREE.WebGLPMREMGenerator(renderer);
  const s = new THREE.Scene();
  s.add(createSky(!!renderer.isWebGPURenderer));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: 0xb99a70 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -2;
  s.add(ground);
  const rt = pm.fromScene(s, 0.02, 1, 2000);
  pm.dispose();
  return rt.texture;
}

export function createLights(scene, quality) {
  const hemi = new THREE.HemisphereLight(0xbcd6ff, 0xa88660, 0.75);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 3.4);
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
  const bounce = new THREE.DirectionalLight(0xffd8a8, 0.55);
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

export function createComposer(renderer, scene, camera, vmScene, vmCamera, quality, sky) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: quality === 'ultra' ? 4 : 0 });
  const composer = new EffectComposer(renderer, rt);
  const main = new RenderPass(scene, camera);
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
  const vm = new RenderPass(vmScene, vmCamera);
  vm.clear = false; vm.clearDepth = true;
  composer.addPass(vm);
  // Sonnenstrahlen + Bereinigung ungültiger Pixel (NaN/Inf), bevor das Glühen sie zu schwarzen Balken verschmiert
  const sun = new SunPass(scene, camera, sky, SUN_DIR);
  sun.setSize(size.x, size.y); composer.addPass(sun);
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.28, 0.5, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  if (quality !== 'ultra') composer.addPass(new SMAAPass(size.x, size.y));
  const grade = createGradePass(quality === 'ultra' ? 0.2 : 0.28);
  grade.uniforms.res.value.set(size.x, size.y);
  composer.addPass(grade);
  return {
    composer, vm, gtao, grade,
    setSize(w, h) {
      composer.setSize(w, h);
      const pr = renderer.getPixelRatio();
      if (gtao) gtao.setSize(w * pr * aoScale, h * pr * aoScale);
      if (sun) sun.setSize(w * pr, h * pr);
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
