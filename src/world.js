// Baut die 3D-Geometrie der Karte aus dem Raster.
import * as THREE from 'three';
import { CELL } from './config.js';
import { W, H, cellAt, HEIGHTS, SITES } from './map.js';
import * as TX from './textures.js';

class GB {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  quad(v, n, uv, col) {
    const b = this.p.length / 3;
    for (let k = 0; k < 4; k++) {
      this.p.push(...v[k]); this.n.push(...n); this.uv.push(...uv[k]); this.c.push(...col[k]);
    }
    this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return g;
  }
}

function hash(x, z) { let h = (x * 374761393 + z * 668265263) >>> 0; h = ((h ^ (h >> 13)) * 1274126177) >>> 0; return (h & 0xffff) / 0xffff; }

const KIND = { '#': 'wall', D: 'door', c: 'crate', C: 'crate', p: 'tile' };

export function buildWorld(scene) {
  const builders = { wall: new GB(), door: new GB(), crate: new GB(), tile: new GB() };
  const heightOf = (x, z) => (x < 0 || z < 0 || x >= W || z >= H ? 6 : HEIGHTS[cellAt(x, z)]);

  for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
    const ch = cellAt(cx, cz);
    const h = HEIGHTS[ch];
    if (!h) continue;
    // Wände ohne freie Nachbarn überspringen
    const nb = [heightOf(cx + 1, cz), heightOf(cx - 1, cz), heightOf(cx, cz + 1), heightOf(cx, cz - 1)];
    if (ch === '#' && nb.every((v) => v >= 6)) {
      let diag = false;
      for (const [dx, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) if (heightOf(cx + dx, cz + dz) < 6) diag = true;
      if (!diag) continue;
    }
    const gb = builders[KIND[ch]];
    const x0 = cx * CELL, x1 = x0 + CELL, z0 = cz * CELL, z1 = z0 + CELL;
    const isCrate = ch === 'c' || ch === 'C';
    const tint = ch === '#' ? 0.86 + hash(cx, cz) * 0.14 : ch === 'C' || ch === 'c' ? 0.85 + hash(cx, cz) * 0.2 : 1;
    const tr = ch === '#' ? tint * (1 + (hash(cz, cx) - 0.5) * 0.06) : tint;
    const colAt = (y, a) => {
      let ao = 1;
      if (y <= a + 0.01) ao = a === 0 ? 0.58 : 0.75;
      return [tr * ao, tint * ao, tint * ao * (ch === '#' ? 0.97 : 1)];
    };
    const sideUV = (u0, u1, a, b, horiz) => {
      if (isCrate) return [[0, a / CELL], [1, a / CELL], [1, b / CELL], [0, b / CELL]];
      const s = ch === 'p' ? 0.5 : 0.25;
      return [[u0 * s, a * s], [u1 * s, a * s], [u1 * s, b * s], [u0 * s, b * s]];
    };
    const side = (nh, verts, n, u0, u1) => {
      if (nh >= h) return;
      const a = Math.max(0, nh);
      const v = verts(a, h);
      gb.quad(v, n, sideUV(u0, u1, a, h), [colAt(a, a), colAt(a, a), colAt(h, a), colAt(h, a)]);
    };
    side(nb[0], (a, b) => [[x1, a, z1], [x1, a, z0], [x1, b, z0], [x1, b, z1]], [1, 0, 0], z1, z0);
    side(nb[1], (a, b) => [[x0, a, z0], [x0, a, z1], [x0, b, z1], [x0, b, z0]], [-1, 0, 0], z0, z1);
    side(nb[2], (a, b) => [[x0, a, z1], [x1, a, z1], [x1, b, z1], [x0, b, z1]], [0, 0, 1], x0, x1);
    side(nb[3], (a, b) => [[x1, a, z0], [x0, a, z0], [x0, b, z0], [x1, b, z0]], [0, 0, -1], x1, x0);
    // Deckfläche
    const s = isCrate ? 1 / CELL : ch === 'p' ? 0.5 : 0.25;
    const topCol = [tint * 0.95, tint * 0.95, tint * 0.95];
    gb.quad([[x0, h, z1], [x1, h, z1], [x1, h, z0], [x0, h, z0]], [0, 1, 0],
      isCrate ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[x0 * s, z1 * s], [x1 * s, z1 * s], [x1 * s, z0 * s], [x0 * s, z0 * s]],
      [topCol, topCol, topCol, topCol]);
  }

  const mats = {
    wall: new THREE.MeshStandardMaterial({ map: TX.wallTexture(), vertexColors: true, roughness: 0.95 }),
    door: new THREE.MeshStandardMaterial({ map: TX.woodTexture(), vertexColors: true, roughness: 0.85 }),
    crate: new THREE.MeshStandardMaterial({ map: TX.crateTexture(), vertexColors: true, roughness: 0.85 }),
    tile: new THREE.MeshStandardMaterial({ map: TX.tileTexture(), vertexColors: true, roughness: 0.9 }),
  };
  const meshes = [];
  for (const k of Object.keys(builders)) {
    if (!builders[k].p.length) continue;
    const m = new THREE.Mesh(builders[k].build(), mats[k]);
    m.castShadow = true; m.receiveShadow = true;
    scene.add(m); meshes.push(m);
  }

  // Boden
  const sand = TX.sandTexture();
  sand.repeat.set((W * CELL) / 8, (H * CELL) / 8);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W * CELL, H * CELL), new THREE.MeshStandardMaterial({ map: sand, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((W * CELL) / 2, 0, (H * CELL) / 2);
  floor.receiveShadow = true;
  scene.add(floor);

  // Bombenplatz-Markierungen
  for (const k of ['A', 'B']) {
    const s = SITES[k];
    const dec = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ map: TX.siteDecal(k), transparent: true, depthWrite: false, roughness: 1 }));
    dec.rotation.x = -Math.PI / 2;
    dec.position.set(s.plant.x + 3, 0.02, s.plant.z + 1);
    dec.receiveShadow = true;
    scene.add(dec);
  }

  addSky(scene);
  addDunes(scene);
  return { meshes };
}

function addSky(scene) {
  const geo = new THREE.SphereGeometry(600, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: new THREE.Vector3(0.5, 0.75, 0.35).normalize() } },
    vertexShader: 'varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }',
    fragmentShader: `varying vec3 vd; uniform vec3 sun;
      void main(){
        float h = clamp(vd.y, 0.0, 1.0);
        vec3 top = vec3(0.28,0.52,0.86);
        vec3 hor = vec3(0.86,0.82,0.74);
        vec3 col = mix(hor, top, pow(h, 0.55));
        float s = max(dot(vd, sun), 0.0);
        col += vec3(1.0,0.9,0.7) * pow(s, 400.0) * 2.0 + vec3(1.0,0.8,0.5) * pow(s, 8.0) * 0.25;
        if (vd.y < 0.0) col = hor * 0.95;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(geo, mat);
  sky.position.set((W * CELL) / 2, 0, (H * CELL) / 2);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  scene.add(sky);
}

function addDunes(scene) {
  // Ferne Dünen und Gebäude-Silhouetten über den Außenwänden
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9a876, roughness: 1, flatShading: true });
  const bmat = new THREE.MeshStandardMaterial({ color: 0xcdb289, roughness: 1 });
  const cx = (W * CELL) / 2, cz = (H * CELL) / 2;
  const r = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const d = 150 + r(i) * 60;
    const dune = new THREE.Mesh(new THREE.SphereGeometry(40 + r(i + 3) * 30, 10, 6), mat);
    dune.scale.y = 0.25 + r(i + 7) * 0.2;
    dune.position.set(cx + Math.cos(a) * d, -2, cz + Math.sin(a) * d);
    scene.add(dune);
  }
  for (let i = 0; i < 40; i++) {
    const a = r(i + 50) * Math.PI * 2;
    const d = 80 + r(i + 90) * 30;
    const bw = 6 + r(i + 11) * 10, bh = 7 + r(i + 13) * 10;
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw), bmat);
    b.position.set(cx + Math.cos(a) * d, bh / 2, cz + Math.sin(a) * d);
    scene.add(b);
  }
}
