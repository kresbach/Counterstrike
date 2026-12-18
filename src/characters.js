// Realistischere Spielfiguren mit Gelenkskelett, IK-Armen/-Beinen und Ausrüstung.
// Körper aus Drehkörpern mit elliptischem Querschnitt (organische Form), Stoffe mit Glanzschicht.
import * as THREE from 'three';
import { vcNodes } from './gpu.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';
import { buildGun } from './guns.js';
import { WEAPONS } from './weapons.js';
import { Ragdoll } from './ragdoll.js';

// ---------------- Materialien ----------------
const mcache = new Map();
function texMat(key, texFn, opts = {}, cloth = false) {
  if (mcache.has(key)) return mcache.get(key);
  const t = texFn();
  const base = { map: t.map, normalMap: t.normalMap, roughness: 0.9, ...opts };
  const m = cloth
    ? new THREE.MeshPhysicalMaterial({ ...base, sheen: 0.5, sheenRoughness: 0.75, sheenColor: new THREE.Color(0x8a8478) })
    : new THREE.MeshStandardMaterial(base);
  mcache.set(key, m);
  return m;
}
function colMat(key, opts) {
  if (!mcache.has(key)) mcache.set(key, new THREE.MeshStandardMaterial(opts));
  return mcache.get(key);
}
const M = {
  camo: (k) => texMat('camo' + k, () => TX.camo(k), {}, true),
  fab: (hex) => texMat('fab' + hex, () => TX.fabric(hex), {}, true),
  knit: (hex) => texMat('knit' + hex, () => TX.knit(hex), {}, true),
  web: (hex) => texMat('web' + hex, () => TX.webbing(hex), { roughness: 0.85 }),
  lea: (hex) => texMat('lea' + hex, () => TX.leather(hex), { roughness: 0.62 }),
  skin: (hex) => texMat('skin' + hex, () => TX.skin(hex), { roughness: 0.6, color: new THREE.Color().setRGB(0.9, 0.93, 1) }),
  shemagh: () => texMat('shem', () => TX.shemagh(), {}, true),
  rubber: () => colMat('rubber', { color: 0x1a1a1a, roughness: 0.85 }),
  plastic: (hex) => colMat('pl' + hex, { color: hex, roughness: 0.55, metalness: 0.05 }),
  helmet: (hex) => colMat('helm' + hex, { color: hex, roughness: 0.68, metalness: 0.08 }),
  hair: (hex) => colMat('hair' + hex, { color: hex, roughness: 0.75 }),
  lens: (hex, op) => colMat('lens' + hex + op, { color: hex, roughness: 0.05, metalness: 0.6, transparent: true, opacity: op }),
  eye: () => colMat('eye', { color: 0xd8d0c6, roughness: 0.2 }),
  iris: () => colMat('iris', { color: 0x2a1f18, roughness: 0.15 }),
  lip: (hex) => colMat('lip' + hex, { color: hex, roughness: 0.45 }),
  metal: () => colMat('cmetal', { color: 0x3a3a3c, roughness: 0.4, metalness: 0.8 }),
  patch: (text) => { const k = 'patch' + text; if (!mcache.has(k)) mcache.set(k, new THREE.MeshStandardMaterial({ map: TX.patchTexture(text), roughness: 0.9 })); return mcache.get(k); },
  c4: () => colMat('c4', { color: 0xd8d2bc, roughness: 0.8 }),
  tape: () => colMat('tape', { color: 0x30363c, roughness: 0.6 }),
};

// ---------------- Varianten ----------------
// head: balaclava | shemagh | face (unvermummt mit Bart), hat: beanie | cap, sleeves: 'rolled' zeigt Unterarme
const VARIANTS = {
  T: [
    { top: () => M.fab(0x56553a), pants: () => M.camo('desert'), rig: 0x8a7a58, head: 'balaclava', headCol: 0x1c1c1c, boots: 0x8a6a45, gloves: 0x1d1d1d, skin: 0xb88a68 },
    { top: () => M.fab(0x7d7056), pants: () => M.camo('wood'), rig: 0x4b5036, head: 'shemagh', boots: 0x4a3628, gloves: 0x3a3226, skin: 0xa57756, sleeves: 'rolled' },
    { top: () => M.lea(0x4f3a2a), pants: () => M.fab(0x34465e), rig: 0x1f1f1f, head: 'face', hat: 'beanie', hatCol: 0x2a2a2a, beard: 0x1e1712, boots: 0x1d1a18, gloves: 0x1d1d1d, skin: 0xc8977a },
    { top: () => M.camo('desert'), pants: () => M.camo('desert'), rig: 0x6b5f45, head: 'shemagh', boots: 0x8a7050, gloves: 0x5a4a35, skin: 0x9a6a4a },
    { top: () => M.fab(0x55565a), pants: () => M.fab(0x4b4d36), rig: 0x7a6a50, head: 'face', hat: 'cap', hatCol: 0x4a4a36, beard: 0x2a1d14, boots: 0x6a5238, gloves: 0x2a2620, skin: 0xa87a58 },
    { top: () => M.fab(0x9a8a68), pants: () => M.camo('wood'), rig: 0x3c4030, head: 'balaclava', headCol: 0x3c4030, shades: true, boots: 0x4a3a2a, gloves: 0x1d1d1d, skin: 0xb08060, sleeves: 'rolled' },
    { top: () => M.fab(0x2f3430), pants: () => M.fab(0x26282a), rig: 0x2a2a2a, head: 'face', hat: 'beanie', hatCol: 0x6a2a22, boots: 0x1d1a18, gloves: 0x1d1d1d, skin: 0x8a5a3a, sleeves: 'rolled' },
    { top: () => M.camo('wood'), pants: () => M.fab(0x4b4d36), rig: 0x5a5040, head: 'shemagh', shades: true, boots: 0x5a4632, gloves: 0x2a2620, skin: 0xb08060 },
  ],
  CT: [
    { top: () => M.fab(0x2e3d55), pants: () => M.fab(0x2e3d55), vest: 0x1e242c, helmet: 0x232b36, eyes: 'goggles', boots: 0x141414, gloves: 0x181818, skin: 0xd0a080 },
    { top: () => M.fab(0x2a2d33), pants: () => M.fab(0x2a2d33), vest: 0x1a1d22, helmet: 0x1d2126, eyes: 'visor', boots: 0x141414, gloves: 0x181818, skin: 0xc49272 },
    { top: () => M.camo('urban'), pants: () => M.camo('urban'), vest: 0x1d232b, helmet: 0x2a313a, eyes: 'glasses', boots: 0x141414, gloves: 0x1c1c1c, skin: 0xd8b090 },
    { top: () => M.fab(0x4a5040), pants: () => M.fab(0x4a5040), vest: 0x3d4436, helmet: 0x4a5040, eyes: 'goggles', boots: 0x2a2620, gloves: 0x2a2a24, skin: 0xc89a78 },
    { top: () => M.camo('desert'), pants: () => M.camo('desert'), vest: 0x7a6a4c, helmet: 0x7a6a4c, eyes: 'glasses', head: 'face', beard: 0x3a2a1a, boots: 0x5a4632, gloves: 0x3a3226, skin: 0xb88a68 },
    { top: () => M.fab(0x34404c), pants: () => M.fab(0x2a2f36), vest: 0x22282e, helmet: 0x1c2228, eyes: 'goggles', head: 'face', boots: 0x141414, gloves: 0x181818, skin: 0x7a5038 },
  ],
};

// Materialien zusammenlegen: einfache MeshStandardMaterials mit denselben Texturen unterscheiden sich
// oft nur in Farbe/Rauheit/Metall. Diese Werte wandern in Vertex-Attribute (color, rm), sodass
// alle Teile mit gleichen Texturen EIN Material und damit EINEN Draw-Call teilen.
const vcMats = new Map();
function vcKey(m) {
  if (m.type !== 'MeshStandardMaterial' || m.transparent || m.emissiveMap || m.emissive.getHex() !== 0 || m.vertexColors || m.envMapIntensity !== 1) return null;
  return [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap].map((t) => (t ? t.uuid : '-')).join('|') + '|' + m.normalScale.x.toFixed(2) + '|' + m.side;
}
function vcMaterial(key, src) {
  let m = vcMats.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ map: src.map, normalMap: src.normalMap, roughnessMap: src.roughnessMap, metalnessMap: src.metalnessMap, normalScale: src.normalScale.clone(), side: src.side, vertexColors: true, roughness: 1, metalness: 1 });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm;\nvarying vec2 vRM;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRM = rm;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRM;')
        .replace('#include <roughnessmap_fragment>', THREE.ShaderChunk.roughnessmap_fragment.replace('float roughnessFactor = roughness;', 'float roughnessFactor = vRM.x;'))
        .replace('#include <metalnessmap_fragment>', THREE.ShaderChunk.metalnessmap_fragment.replace('float metalnessFactor = metalness;', 'float metalnessFactor = vRM.y;'));
    };
    m.customProgramCacheKey = () => 'vc-rm';
    vcNodes(m);
    vcMats.set(key, m);
  }
  return m;
}
function collapseMaterials(byMat) {
  const groups = new Map();
  for (const [mat, list] of byMat) {
    const k = vcKey(mat);
    if (k === null) continue;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(mat);
  }
  const out = new Map();
  for (const [mat, list] of byMat) if (vcKey(mat) === null || groups.get(vcKey(mat)).length < 2) out.set(mat, list);
  for (const [k, mats] of groups) {
    if (mats.length < 2) continue;
    const vm = vcMaterial(k, mats[0]);
    const all = [];
    for (const mat of mats) {
      const c = mat.color, r = mat.roughness, mt = mat.metalness;
      for (const g of byMat.get(mat)) {
        const n = g.attributes.position.count;
        const col = new Float32Array(n * 3), rm = new Float32Array(n * 2);
        for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; rm[i * 2] = r; rm[i * 2 + 1] = mt; }
        g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
        g.setAttribute('rm', new THREE.Float32BufferAttribute(rm, 2));
        all.push(g);
      }
    }
    out.set(vm, all);
  }
  return out;
}

// Waffe in der Hand der Figuren: einmal je Waffe pro Material verschmelzen und zwischenspeichern
// (vorher ~20-40 Einzelteile je Figur -> sehr viele Draw-Calls, und Neuaufbau bei jedem Waffenwechsel)
const gunCache = new Map();
function worldGun(key, id, silenced) {
  let c = gunCache.get(key);
  if (!c) {
    const src = buildGun(id, { silenced, world: true });
    src.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(src.matrixWorld).invert();
    const byMat = new Map();
    src.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      const gi = g.index ? g.toNonIndexed() : g;
      if (!byMat.has(o.material)) byMat.set(o.material, []);
      byMat.get(o.material).push(gi);
    });
    c = { parts: [...collapseMaterials(byMat)].map(([mat, list]) => ({ mat, geo: mergeGeometries(list, false) })).filter((q) => q.geo), userData: src.userData };
    gunCache.set(key, c);
  }
  const g = new THREE.Group();
  for (const { mat, geo } of c.parts) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; g.add(m); }
  g.userData = c.userData;
  return g;
}

// ---------------- Geometrie-Helfer ----------------
function part(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz);
  m.castShadow = true; m.receiveShadow = true;
  m.userData.part = true;
  parent.add(m);
  return m;
}
const rbox = (w, h, d, r = 0.02, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const cyl = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, ws = 14, hs = 10) => new THREE.SphereGeometry(r, ws, hs);
// Drehkörper aus Profil [[y, r], ...] (von unten nach oben), Querschnitt elliptisch (Tiefe sz)
function lathe(prof, sz = 1, seg = 18) {
  const g = new THREE.LatheGeometry(prof.map(([y, r]) => new THREE.Vector2(Math.max(0.0005, r), y)), seg);
  g.scale(1, 1, sz);
  return g;
}
// Gliedmaße: oben (y=0) Radius r0, unten (y=-len) Radius r1, runde Enden, Muskelwölbung
function taper(len, r0, r1, bulge = 0, sz = 1, bulgeAt = 0.4) {
  const p = [];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2); p.push([-len + r1 * Math.sin(a), r1 * Math.cos(a)]); }
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    const k = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - (1 - bulgeAt) * 0.5) / 0.8)));
    p.push([-len + t * len, r1 + (r0 - r1) * t + bulge * k]);
  }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); p.push([r0 * Math.sin(a), r0 * Math.cos(a)]); }
  return lathe(p, sz, 14);
}
// Verschmilzt alle direkten Mesh-Kinder einer Gruppe pro Material (weniger Draw-Calls)
function bake(group) {
  const byMat = new Map();
  const remove = [];
  for (const c of group.children) {
    if (!c.isMesh || !c.userData.part || c.material.transparent) continue;
    c.updateMatrix();
    const g = c.geometry.clone().applyMatrix4(c.matrix);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    const gi = g.index ? g.toNonIndexed() : g;
    if (!byMat.has(c.material)) byMat.set(c.material, []);
    byMat.get(c.material).push(gi);
    remove.push(c);
  }
  for (const r of remove) group.remove(r);
  for (const [mat, list] of byMat) {
    const merged = mergeGeometries(list, false);
    const m = new THREE.Mesh(merged, mat);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }
  for (const c of group.children) if (!c.isMesh) bake(c);
}

// Starre Haut: alle Teile einer Figur pro Material zu EINEM SkinnedMesh verschmelzen. Jede Ecke hängt
// mit Gewicht 1 am Gelenk (Gruppe), an dem das Teil vorher hing – die vorhandenen Gruppen dienen
// direkt als Knochen, die Animation bleibt unverändert. Statt ~47 Meshes je Figur nur noch ~1 je Material.
const BIND_ID = new THREE.Matrix4();
// Blutflecken auf der Kleidung (geteilte Geometrie/Material)
const HIT_GEO = new THREE.SphereGeometry(0.045, 8, 6).scale(1, 1, 0.4);
const HIT_MAT = new THREE.MeshStandardMaterial({ color: 0x4c0a07, roughness: 0.3, metalness: 0 });
const _hv = new THREE.Vector3();
function skinBake(root, skip) {
  root.updateMatrixWorld(true);
  const bones = [], boneIdx = new Map(), byMat = new Map(), remove = [];
  const visit = (o) => {
    if (skip.has(o)) return;
    if (!o.isMesh) { boneIdx.set(o, bones.length); bones.push(o); }
    for (const c of [...o.children]) visit(c);
    if (o.isMesh && !o.isSprite) {
      let b = o.parent; while (b.isMesh) b = b.parent;
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      const gi = g.index ? g.toNonIndexed() : g;
      const n = gi.attributes.position.count, bi = boneIdx.get(b);
      const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { si[i * 4] = bi; sw[i * 4] = 1; }
      gi.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
      gi.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      if (!byMat.has(o.material)) byMat.set(o.material, []);
      byMat.get(o.material).push(gi);
      remove.push(o);
    }
  };
  visit(root);
  const merged = collapseMaterials(byMat);
  for (const r of remove) r.parent.remove(r);
  const skeleton = new THREE.Skeleton(bones); // Knochen-Inverse aus der aktuellen (Ruhe-)Pose
  // Großzügige Hülle: deckt auch die liegende Figur ab (Frustum- und Schatten-Culling)
  const sphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.7);
  const meshes = [];
  for (const [mat, list] of merged) {
    const sm = new THREE.SkinnedMesh(mergeGeometries(list, false), mat);
    sm.castShadow = true; sm.receiveShadow = !mat.transparent;
    sm.boundingSphere = sphere;
    if (mat.transparent) sm.renderOrder = 1;
    root.add(sm);
    sm.bind(skeleton, BIND_ID);
    meshes.push(sm);
  }
  return meshes;
}

const UP = new THREE.Vector3(0, 1, 0), DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4();
void UP; void _q; void _q2; void _m;

// Zwei-Gelenk-IK: setzt Oberarm/-schenkel und Unterarm/-schenkel so, dass das Ende das Ziel erreicht
function solveIK(upper, lower, end, start, target, a, b, pole) {
  const dir = _v.copy(target).sub(start);
  let d = dir.length();
  d = Math.max(0.05, Math.min(a + b - 0.002, d));
  dir.normalize();
  const cosA = (a * a + d * d - b * b) / (2 * a * d);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const bend = _v2.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
  const elbow = new THREE.Vector3().copy(start).addScaledVector(dir, a * cosA).addScaledVector(bend, a * sinA);
  const upDir = elbow.clone().sub(start).normalize();
  const endPos = new THREE.Vector3().copy(start).addScaledVector(dir, d);
  const loDir = endPos.sub(elbow).normalize();
  const qU = new THREE.Quaternion().setFromUnitVectors(DOWN, upDir);
  upper.quaternion.copy(qU);
  const qL = new THREE.Quaternion().setFromUnitVectors(DOWN, loDir);
  lower.quaternion.copy(qU.clone().invert().multiply(qL));
  if (end) end.quaternion.identity();
  return qL;
}

// Falten als dünne Ringe um ein Glied
function folds(parent, mat, ys, r, sz = 1) {
  for (const [y, k] of ys) part(parent, new THREE.TorusGeometry(r * k, 0.006, 5, 14), mat, 0, y, 0, Math.PI / 2, 0, 0, 1, sz, 1);
}

// Unvermummter Kopf mit Gesicht
function buildFace(head, V, skin) {
  part(head, sph(0.1, 24, 18), skin, 0, 0.105, 0.008, 0, 0, 0, 0.92, 1.12, 1.04); // Schädel
  part(head, sph(0.075, 18, 12), skin, 0, 0.05, -0.03, 0, 0, 0, 1.05, 0.95, 1.05); // Kiefer/Wangen
  part(head, cyl(0.052, 0.06, 0.1, 12), skin, 0, -0.01, 0.01); // Hals
  // Nase
  part(head, lathe([[-0.022, 0.012], [-0.012, 0.016], [0.0, 0.012], [0.02, 0.007], [0.028, 0.0005]], 0.9, 10), skin, 0, 0.09, -0.098, -0.35, 0, 0);
  // Augenbrauen, Augen
  for (const s of [-1, 1]) {
    part(head, sph(0.012, 10, 8), M.eye(), s * 0.033, 0.118, -0.083, 0, 0, 0, 1, 0.75, 0.6);
    part(head, sph(0.0065, 8, 6), M.iris(), s * 0.033, 0.118, -0.09);
    part(head, rbox(0.034, 0.008, 0.012, 0.003), M.hair(V.beard || 0x2a2018), s * 0.034, 0.136, -0.088, 0, 0, -s * 0.12);
    part(head, sph(0.022, 10, 8), skin, s * 0.093, 0.105, 0.012, 0, 0, 0, 0.45, 1, 0.8); // Ohren
  }
  // Lider, Wangenknochen, Kinn
  for (const s of [-1, 1]) {
    part(head, new THREE.SphereGeometry(0.0138, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.42), skin, s * 0.033, 0.119, -0.083, -0.35, 0, 0, 1, 0.8, 0.7);
    part(head, sph(0.03, 10, 8), skin, s * 0.05, 0.088, -0.066, 0, 0, 0, 1, 0.7, 0.75);
  }
  part(head, sph(0.026, 10, 8), skin, 0, 0.022, -0.078, 0, 0, 0, 1.25, 0.85, 0.85);
  // Mund (Ober- und Unterlippe)
  part(head, rbox(0.035, 0.008, 0.01, 0.004), M.lip(0x7a4a3a), 0, 0.045, -0.096);
  part(head, rbox(0.03, 0.009, 0.011, 0.004), M.lip(0x6a3e32), 0, 0.037, -0.094);
  // Vollbart
  if (V.beard) {
    const bm = M.hair(V.beard);
    part(head, new THREE.SphereGeometry(0.082, 20, 12, Math.PI * 0.15, Math.PI * 0.7, Math.PI * 0.42, Math.PI * 0.45), bm, 0, 0.07, -0.012, 0, Math.PI, 0, 1.08, 1.05, 1.08);
    part(head, rbox(0.05, 0.012, 0.012, 0.005), bm, 0, 0.058, -0.098); // Schnurrbart
  }
  // Haare am Hinterkopf und an den Seiten (sonst wirkt der Kopf von hinten wie eine nackte Kugel)
  const hairM = M.hair(V.beard || 0x1e1712);
  part(head, new THREE.SphereGeometry(0.104, 22, 10, Math.PI * 0.5 - 1.25, 2.5, Math.PI * 0.2, Math.PI * 0.42), hairM, 0, 0.105, 0.012, 0, 0, 0, 0.94, 1.13, 1.06);
  // Kopfbedeckung
  const hc = M.knit(V.hatCol || 0x2a2a2a);
  if (V.hat === 'beanie') {
    part(head, new THREE.SphereGeometry(0.106, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hc, 0, 0.125, 0.008, 0, 0, 0, 0.95, 1.15, 1.07);
    part(head, new THREE.TorusGeometry(0.1, 0.014, 8, 24), hc, 0, 0.13, 0.008, Math.PI / 2, 0, 0, 0.95, 1.07, 1);
  } else if (V.hat === 'cap') {
    const cm = M.fab(V.hatCol || 0x4a4a36);
    part(head, new THREE.SphereGeometry(0.105, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.48), cm, 0, 0.135, 0.008, 0, 0, 0, 0.96, 1.0, 1.07);
    part(head, new THREE.CylinderGeometry(0.07, 0.075, 0.008, 18, 1, false, -Math.PI * 0.5, Math.PI), cm, 0, 0.14, -0.08, -0.15, 0, 0, 1, 1, 1.1);
  } else {
    part(head, new THREE.SphereGeometry(0.103, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), M.hair(0x1e1712), 0, 0.11, 0.01, 0, 0, 0, 0.95, 1.15, 1.07);
  }
}

// ---------------- Aufbau ----------------
export function createCharacter(team, seed = 0) {
  const vars = VARIANTS[team];
  const V = vars[seed % vars.length];
  const top = V.top(), pants = V.pants();
  const gloves = M.lea(V.gloves), boots = M.lea(V.boots), skin = M.skin(V.skin);
  const fold = (mat) => mat;

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const pelvis = new THREE.Group(); pelvis.position.y = 0.98; body.add(pelvis);
  // Becken / Hose
  part(pelvis, lathe([[-0.13, 0.05], [-0.11, 0.13], [-0.06, 0.168], [0.02, 0.17], [0.1, 0.158], [0.115, 0.05]], 0.7, 20), pants);
  part(pelvis, lathe([[0.07, 0.168], [0.075, 0.172], [0.115, 0.172], [0.12, 0.165]], 0.74, 22), M.web(team === 'T' ? 0x2a2620 : 0x101214)); // Gürtel
  part(pelvis, rbox(0.05, 0.04, 0.02, 0.005), M.metal(), 0, 0.095, -0.128); // Schnalle
  for (const s of [-1, 1]) part(pelvis, rbox(0.012, 0.05, 0.012, 0.004), M.web(team === 'T' ? 0x2a2620 : 0x101214), s * 0.08, 0.095, -0.118); // Schlaufen

  const legs = {};
  for (const side of [-1, 1]) {
    const thigh = new THREE.Group(); thigh.position.set(side * 0.095, -0.04, 0); pelvis.add(thigh);
    part(thigh, taper(0.45, 0.092, 0.064, 0.012, 1.0), pants);
    part(thigh, rbox(0.045, 0.15, 0.13, 0.02), pants, side * 0.078, -0.25, 0.0); // Beintasche
    part(thigh, rbox(0.048, 0.02, 0.135, 0.008), pants, side * 0.08, -0.17, 0.0); // Taschenklappe
    folds(thigh, pants, [[-0.36, 0.82], [-0.39, 0.8]], 0.075);
    const shin = new THREE.Group(); shin.position.y = -0.45; thigh.add(shin);
    part(shin, taper(0.42, 0.064, 0.048, 0.01, 1.0, 0.7), pants);
    folds(shin, pants, [[-0.3, 1.02], [-0.33, 1.05]], 0.05);
    if (team === 'CT') {
      part(shin, rbox(0.11, 0.14, 0.055, 0.025), M.rubber(), 0, -0.03, -0.055); // Knieschoner
      part(shin, lathe([[-0.02, 0.07], [0.02, 0.07]], 1, 14), M.web(0x141414), 0, -0.03, 0.0);
    }
    const foot = new THREE.Group(); foot.position.y = -0.42; shin.add(foot);
    part(foot, lathe([[-0.07, 0.058], [0.0, 0.056], [0.06, 0.052]], 1, 14), boots, 0, -0.0, 0); // Schaft
    part(foot, rbox(0.105, 0.085, 0.28, 0.04, 3), boots, 0, -0.045, -0.055);
    part(foot, rbox(0.112, 0.028, 0.29, 0.012), M.rubber(), 0, -0.085, -0.055);
    for (let i = 0; i < 3; i++) part(foot, rbox(0.06, 0.004, 0.006, 0.002), M.rubber(), 0, 0.0 + i * 0.022 - 0.04, -0.06 - i * 0.012);
    legs[side] = { thigh, shin, foot };
  }
  if (team === 'CT') {
    // Beinholster rechts
    part(legs[1].thigh, rbox(0.06, 0.17, 0.12, 0.02), M.web(V.vest), 0.1, -0.2, 0);
    part(legs[1].thigh, rbox(0.03, 0.07, 0.04, 0.01), M.plastic(0x1a1a1a), 0.11, -0.08, 0.02);
    for (const y of [-0.12, -0.27]) part(legs[1].thigh, lathe([[-0.012, 0.096], [0.012, 0.096]], 1, 14), M.web(V.vest), 0, y, 0);
  }

  const spine = new THREE.Group(); spine.position.y = 0.09; pelvis.add(spine);
  // Bauch
  part(spine, lathe([[-0.04, 0.155], [0.05, 0.15], [0.14, 0.158], [0.22, 0.17]], 0.66, 20), top);
  const chest = new THREE.Group(); chest.position.y = 0.2; spine.add(chest);
  // Brustkorb mit Schulterpartie
  part(chest, lathe([[-0.03, 0.168], [0.06, 0.182], [0.16, 0.19], [0.24, 0.18], [0.3, 0.14], [0.33, 0.08], [0.345, 0.0005]], 0.64, 22), top);
  for (const s of [-1, 1]) part(chest, sph(0.075, 14, 10), top, s * 0.175, 0.225, 0, 0, 0, 0, 1, 0.85, 1); // Schultern
  part(chest, lathe([[0.25, 0.07], [0.31, 0.062], [0.36, 0.055]], 0.95, 14), V.head === 'face' ? top : skin); // Kragen
  if (team === 'T' && V.head !== 'shemagh') part(chest, new THREE.TorusGeometry(0.068, 0.014, 6, 18), top, 0, 0.31, 0, Math.PI / 2, 0, 0, 1, 0.95, 1);

  // Weste / Brustgeschirr
  if (team === 'CT') {
    const vm = M.web(V.vest);
    part(chest, lathe([[-0.08, 0.2], [0.05, 0.205], [0.2, 0.2], [0.25, 0.185]], 0.72, 22), vm, 0, 0, 0); // Plattenträger rundum
    part(chest, rbox(0.3, 0.33, 0.04, 0.02), vm, 0, 0.09, -0.142); // Frontplatte
    part(chest, rbox(0.3, 0.35, 0.04, 0.02), vm, 0, 0.1, 0.142); // Rückenplatte
    for (const s of [-1, 1]) part(chest, rbox(0.075, 0.03, 0.3, 0.01), vm, s * 0.11, 0.27, 0); // Schulterträger
    for (let i = 0; i < 3; i++) {
      part(chest, rbox(0.075, 0.12, 0.05, 0.014), vm, -0.09 + i * 0.09, -0.01, -0.18);
      part(chest, rbox(0.077, 0.03, 0.052, 0.008), vm, -0.09 + i * 0.09, 0.045, -0.181);
    }
    part(chest, rbox(0.065, 0.1, 0.045, 0.012), vm, 0.12, 0.14, -0.175);
    part(chest, rbox(0.035, 0.09, 0.03, 0.008), M.plastic(0x101010), 0.13, 0.21, -0.178); // Funkgerät
    part(chest, cyl(0.004, 0.004, 0.16, 4), M.plastic(0x0a0a0a), 0.13, 0.31, -0.178);
    part(chest, rbox(0.2, 0.14, 0.06, 0.02), vm, 0, 0.1, 0.19); // Rückentasche
    const pb = part(chest, new THREE.PlaneGeometry(0.28, 0.07), M.patch('POLIZEI'), 0, 0.21, 0.1625);
    pb.userData.part = false;
    const pf = part(chest, new THREE.PlaneGeometry(0.17, 0.042), M.patch('POLIZEI'), -0.06, 0.18, -0.1625, 0, Math.PI, 0);
    pf.userData.part = false;
  } else {
    const rm = M.web(V.rig);
    for (const s of [-1, 1]) part(chest, rbox(0.055, 0.02, 0.3, 0.008), rm, s * 0.1, 0.25, 0, 0.0, 0, s * 0.15);
    part(chest, rbox(0.33, 0.17, 0.07, 0.02), rm, 0, 0.0, -0.14);
    for (let i = 0; i < 3; i++) {
      part(chest, rbox(0.075, 0.16, 0.05, 0.015), rm, -0.09 + i * 0.09, 0.0, -0.185);
      part(chest, rbox(0.045, 0.06, 0.02, 0.006), M.plastic(0x2a2a2a), -0.09 + i * 0.09, 0.095, -0.186); // Magazinspitzen
    }
    part(chest, lathe([[-0.1, 0.2], [-0.06, 0.2]], 0.7, 20), rm); // Bauchgurt
    part(chest, rbox(0.06, 0.08, 0.04, 0.01), rm, 0.17, -0.06, -0.06); // Seitentasche
  }

  // Kopf
  const head = new THREE.Group(); head.position.y = 0.33; chest.add(head);
  if (V.head === 'face') buildFace(head, V, skin);
  else {
    const headMat = V.head === 'shemagh' ? M.shemagh() : M.knit(V.headCol || 0x1a1a1a);
    part(head, sph(0.105, 24, 18), headMat, 0, 0.1, 0.005, 0, 0, 0, 0.95, 1.17, 1.08);
    part(head, sph(0.078, 18, 12), headMat, 0, 0.045, -0.025, 0, 0, 0, 1.05, 0.95, 1.05); // Kinn
    part(head, cyl(0.058, 0.068, 0.1, 12), headMat, 0, -0.0, 0.01);
    // Augenpartie (Haut) und Augen
    const band = new THREE.SphereGeometry(0.1065, 20, 4, Math.PI + 0.55, Math.PI - 1.1, Math.PI * 0.43, Math.PI * 0.1);
    part(head, band, skin, 0, 0.1, 0.005, 0, 0, 0, 0.95, 1.17, 1.08);
    for (const s of [-1, 1]) {
      part(head, sph(0.012, 10, 8), M.eye(), s * 0.036, 0.115, -0.104, 0, 0, 0, 1, 0.75, 0.7);
      part(head, sph(0.0068, 8, 6), M.iris(), s * 0.036, 0.115, -0.113);
    }
    part(head, lathe([[-0.02, 0.013], [0.0, 0.012], [0.024, 0.0005]], 0.9, 10), headMat, 0, 0.083, -0.11, -0.35, 0, 0); // Nase unter Stoff
    if (V.head === 'shemagh') {
      part(head, new THREE.SphereGeometry(0.1, 18, 8, Math.PI * 0.5 - 1.0, 2.0, Math.PI * 0.5, Math.PI * 0.42), headMat, 0, 0.07, 0.022, -0.12, 0, 0, 1.02, 1.7, 1.12); // Tuchende hinten, liegt am Nacken an
      part(head, new THREE.TorusGeometry(0.105, 0.025, 8, 22), headMat, 0, 0.19, 0.0, Math.PI / 2, 0, 0, 0.95, 1.1, 1); // Wickel
      part(chest, new THREE.TorusGeometry(0.085, 0.022, 8, 20), headMat, 0, 0.31, 0, Math.PI / 2, 0, 0, 1.1, 1.0, 1); // Schal
    }
  }
  if (V.shades) {
    for (const s of [-1, 1]) part(head, rbox(0.045, 0.028, 0.01, 0.006), M.lens(0x101010, 0.95), s * 0.037, 0.118, -0.126);
    part(head, rbox(0.11, 0.008, 0.008, 0.003), M.metal(), 0, 0.128, -0.127);
  }
  if (team === 'CT') {
    const ez = V.head === 'face' ? 0.02 : 0; // Brille sitzt bei Gesicht näher am Kopf
    const hm = M.helmet(V.helmet);
    part(head, new THREE.SphereGeometry(0.138, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), hm, 0, 0.135, 0.01, 0, 0, 0, 1, 0.92, 1.1);
    part(head, new THREE.TorusGeometry(0.137, 0.008, 6, 30), hm, 0, 0.13, 0.01, Math.PI / 2, 0, 0, 1, 1.1, 1);
    for (const s of [-1, 1]) {
      part(head, rbox(0.015, 0.03, 0.12, 0.005), M.plastic(0x222222), s * 0.138, 0.15, 0.0); // Schienen
      part(head, cyl(0.05, 0.05, 0.035, 16), M.plastic(0x202020), s * 0.122, 0.085, 0.01, 0, 0, Math.PI / 2); // Gehörschutz
      part(head, rbox(0.008, 0.11, 0.012, 0.003), M.plastic(0x181818), s * 0.115, 0.14, 0.01); // Bügel
    }
    part(head, rbox(0.06, 0.04, 0.025, 0.008), M.plastic(0x202020), 0, 0.22, -0.135); // Montageplatte
    part(head, rbox(0.03, 0.02, 0.012, 0.004), M.plastic(0x202020), 0, 0.27, 0.12); // Lampe hinten
    if (V.eyes === 'goggles') {
      part(head, new THREE.TorusGeometry(0.128, 0.012, 6, 28, Math.PI * 1.1), M.rubber(), 0, 0.12, 0.0, Math.PI / 2, 0, Math.PI * 0.95 + Math.PI / 2 - 0.15);
      const lens = part(head, rbox(0.13, 0.045, 0.02, 0.012), M.lens(0xc8a040, 0.55), 0, 0.118, -0.128 + ez);
      lens.userData.part = false;
    } else if (V.eyes === 'visor') {
      const vis = part(head, new THREE.SphereGeometry(0.15, 22, 10, Math.PI * 0.5 + 0.35, Math.PI - 0.7, Math.PI * 0.32, Math.PI * 0.3), M.lens(0x22303a, 0.45), 0, 0.12, 0.0, 0, 0, 0, 1, 1, 1.07);
      vis.userData.part = false;
    } else {
      for (const s of [-1, 1]) { const l = part(head, rbox(0.048, 0.03, 0.01, 0.007), M.lens(0x333a40, 0.85), s * 0.038, 0.118, -0.127 + ez); l.userData.part = false; }
    }
  }

  // Arme
  const arms = {};
  const rolled = V.sleeves === 'rolled';
  for (const side of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(side * 0.2, 0.2, 0); chest.add(sh);
    const upper = new THREE.Group(); sh.add(upper);
    part(upper, taper(0.3, 0.064, 0.05, 0.008, 0.95), top);
    folds(upper, top, [[-0.25, 1.02], [-0.27, 1.0]], 0.052);
    if (team === 'T') part(upper, rbox(0.03, 0.08, 0.06, 0.01), M.web(V.rig), side * 0.06, -0.08, 0);
    if (team === 'CT') part(upper, new THREE.PlaneGeometry(0.06, 0.06), M.patch('POLIZEI'), side * 0.066, -0.06, 0, 0, side * Math.PI / 2, 0).userData.part = false;
    const lower = new THREE.Group(); lower.position.y = -0.3; upper.add(lower);
    part(lower, taper(0.27, 0.05, 0.038, 0.008, 0.95, 0.8), rolled ? skin : top);
    if (rolled) part(lower, lathe([[-0.06, 0.054], [-0.03, 0.06], [0.0, 0.058]], 1, 14), top, 0, -0.02, 0); // hochgekrempelter Ärmel
    else folds(lower, top, [[-0.2, 1.05], [-0.23, 1.08]], 0.042);
    if (team === 'CT') part(lower, rbox(0.09, 0.09, 0.05, 0.02), M.rubber(), 0, -0.01, 0.045);
    part(lower, cyl(0.043, 0.04, 0.06, 12), gloves, 0, -0.25, 0); // Handschuhstulpe
    const hand = new THREE.Group(); hand.position.y = -0.28; lower.add(hand);
    part(hand, rbox(0.04, 0.095, 0.085, 0.018), gloves, 0, -0.045, 0);
    for (let f = 0; f < 4; f++) part(hand, rbox(0.04, 0.05, 0.019, 0.008), gloves, -side * 0.012, -0.1, -0.034 + f * 0.021, 0.7, 0, 0); // Finger
    part(hand, rbox(0.03, 0.055, 0.03, 0.012), gloves, -side * 0.025, -0.04, -0.045, 0.4, 0, -side * 0.4); // Daumen
    arms[side] = { sh, upper, lower, hand };
  }
  void fold;

  // Zielgruppe (Waffe)
  const aim = new THREE.Group(); aim.position.set(0, 0.2, 0); chest.add(aim);
  const gunHolder = new THREE.Group(); aim.add(gunHolder);

  // Bombe auf dem Rücken / Entschärfungsset
  const backpack = new THREE.Group(); chest.add(backpack); backpack.position.set(0, 0.06, 0.2);
  for (let i = 0; i < 3; i++) part(backpack, rbox(0.07, 0.2, 0.06, 0.01), M.c4(), -0.075 + i * 0.075, 0, 0);
  part(backpack, rbox(0.24, 0.035, 0.07, 0.005), M.tape(), 0, 0.05, 0);
  part(backpack, rbox(0.24, 0.035, 0.07, 0.005), M.tape(), 0, -0.06, 0);
  part(backpack, rbox(0.1, 0.06, 0.03, 0.008), M.plastic(0x222222), 0, 0, 0.04);
  backpack.visible = false;
  const kit = new THREE.Group(); pelvis.add(kit); kit.position.set(-0.17, 0.02, 0.06);
  part(kit, rbox(0.07, 0.12, 0.12, 0.015), M.web(0x1a2638), 0, 0, 0);
  kit.visible = false;

  // Schmelzen für weniger Draw-Calls: Körper als starr gehäutetes Mesh je Material, Rucksack/Set getrennt (sichtbar umschaltbar)
  bake(backpack); bake(kit);
  skinBake(root, new Set([backpack, kit, gunHolder]));

  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.muzzleSprite(), color: 0xffd090, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  flash.scale.set(0.35, 0.35, 1); flash.visible = false;
  root.add(flash);

  const hits = [];
  const hitBones = [head, chest, spine, pelvis, legs[-1].thigh, legs[1].thigh, legs[-1].shin, legs[1].shin, arms[-1].upper, arms[1].upper, arms[-1].lower, arms[1].lower];
  const ch = {
    root, body, pelvis, spine, chest, head, aim, gunHolder, legs, arms, backpack, kit, flash,
    gun: null, gunKey: null, gunType: null, phase: 0, deathT: 0, flashUntil: 0, flinch: 0, kick: 0,
    setWeapon(id, silenced) {
      const key = id ? id + (silenced ? 's' : '') : null;
      if (key === this.gunKey) return;
      this.gunKey = key;
      gunHolder.clear();
      this.gun = null;
      if (!id) { this.gunType = null; return; }
      const g = worldGun(key, id, silenced);
      gunHolder.add(g);
      this.gun = g;
      this.gunType = WEAPONS[id].type;
      const t = this.gunType;
      const pos = t === 'pistol' ? [0.0, -0.02, -0.4] : t === 'knife' ? [0.17, -0.2, -0.26] : t === 'grenade' ? [0.17, -0.12, -0.28] : t === 'c4' ? [0.0, -0.22, -0.3] : [0.065, -0.035, -0.17];
      gunHolder.position.set(...pos);
      gunHolder.rotation.set(t === 'knife' ? -0.9 : 0, 0, 0);
    },
    fire() { this.flashUntil = performance.now() + 50; this.kick = 1; },
    // Treffer: Blutfleck an der getroffenen Körperstelle (hängt am Gelenk, bewegt sich mit)
    hit(worldPos) {
      this.flinch = 1;
      if (!worldPos) return;
      root.updateMatrixWorld(true);
      let best = null, bd = Infinity;
      for (const b of hitBones) { b.getWorldPosition(_hv); const d = _hv.distanceToSquared(worldPos); if (d < bd) { bd = d; best = b; } }
      if (!best) return;
      const m = new THREE.Mesh(HIT_GEO, HIT_MAT);
      best.worldToLocal(m.position.copy(worldPos));
      m.scale.setScalar(0.7 + Math.random() * 0.6);
      m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      best.add(m);
      hits.push(m);
      if (hits.length > 6) { const o = hits.shift(); o.parent && o.parent.remove(o); }
    },
    clearHits() { for (const o of hits) o.parent && o.parent.remove(o); hits.length = 0; },
    muzzleWorld(out) {
      if (!this.gun) return root.getWorldPosition(out);
      return this.gun.localToWorld(out.copy(this.gun.userData.muzzle));
    },
    update(ent, dt, now) {
      root.position.copy(ent.pos);
      if (!ent.alive) { root.rotation.y = this.bodyYaw ?? ent.yaw; this.updateDeath(ent, dt); return; }
      // Unterkörper folgt der Blickrichtung verzögert (Oberkörper dreht zuerst)
      if (this.bodyYaw === undefined) this.bodyYaw = ent.yaw;
      const spd = Math.hypot(ent.vel.x, ent.vel.z);
      const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
      let dYaw = wrapA(ent.yaw - this.bodyYaw);
      if (spd > 0.6) this.turning = true;
      else if (Math.abs(dYaw) > 0.75) this.turning = true;
      else if (Math.abs(dYaw) < 0.08) this.turning = false;
      if (this.turning) {
        const rate = spd > 0.6 ? 9 : 5.5;
        this.bodyYaw = wrapA(this.bodyYaw + dYaw * Math.min(1, dt * rate));
        if (spd <= 0.6 && ent.onGround) this.phase += dt * Math.min(9, Math.abs(dYaw) * 14); // Trippelschritte beim Drehen
      }
      dYaw = wrapA(ent.yaw - this.bodyYaw);
      root.rotation.y = this.bodyYaw;
      // Beschleunigung für Gewichtsverlagerung
      if (!this.pv) this.pv = { x: ent.vel.x, z: ent.vel.z, ax: 0, az: 0 };
      const ia = dt > 0 ? 1 / dt : 0;
      const ax = (ent.vel.x - this.pv.x) * ia, az = (ent.vel.z - this.pv.z) * ia;
      this.pv.x = ent.vel.x; this.pv.z = ent.vel.z;
      const sm = Math.min(1, dt * 6);
      this.pv.ax += (ax - this.pv.ax) * sm; this.pv.az += (az - this.pv.az) * sm;
      this.deathT = 0;
      if (this.rag) { this.rag = null; pelvis.quaternion.identity(); pelvis.position.set(0, 0.98, 0); root.quaternion.identity(); }
      body.rotation.set(0, 0, 0); body.position.set(0, 0, 0);
      gunHolder.visible = true;
      const c = ent.crouchAmt;
      // Bewegung relativ zur Blickrichtung
      const sp = Math.hypot(ent.vel.x, ent.vel.z);
      const f = Math.min(1, sp / 5.5);
      const cy = Math.cos(this.bodyYaw), sy = Math.sin(this.bodyYaw);
      // Welt → lokal (Figur schaut nach -Z)
      const lx = ent.vel.x * cy - ent.vel.z * sy, lz = ent.vel.x * sy + ent.vel.z * cy;
      const ml = Math.hypot(lx, lz) || 1;
      const mdx = lx / ml, mdz = lz / ml;
      const stride = 0.7 + 0.25 * f;
      if (ent.onGround) this.phase += (sp * dt * Math.PI) / stride;
      const bob = Math.abs(Math.sin(this.phase)) * 0.035 * f;
      pelvis.position.y = 0.98 - c * 0.4 - bob + (ent.onGround ? 0 : 0.02);
      // Füße (IK)
      for (const side of [-1, 1]) {
        const L = legs[side];
        const ph = this.phase + (side > 0 ? Math.PI : 0);
        const swing = Math.sin(ph) * 0.32 * f;
        const lift = Math.max(0, Math.cos(ph)) * 0.14 * f;
        let tx = side * (0.11 + c * 0.04) + mdx * swing, tz = mdz * swing + (c > 0.5 && side > 0 ? 0.18 * c : -0.02 * c), ty = 0.085 + lift;
        if (!ent.onGround) { ty = 0.3 + (side > 0 ? 0.08 : 0); tz = side > 0 ? 0.08 : -0.12; }
        const start = new THREE.Vector3(L.thigh.position.x, L.thigh.position.y, 0);
        const target = new THREE.Vector3(tx, ty - pelvis.position.y, tz);
        const pole = new THREE.Vector3(side * 0.12, 0, -1);
        const qL = solveIK(L.thigh, L.shin, null, start, target, 0.45, 0.42, pole);
        // Fuß waagerecht halten
        L.foot.quaternion.copy(qL).invert();
      }
      // Oberkörper
      const twist = this.gunType && ['rifle', 'sniper', 'mg', 'smg', 'shotgun'].includes(this.gunType) ? -0.35 : 0;
      const p = ent.pitch;
      this.flinch = Math.max(0, this.flinch - dt * 5);
      this.kick = Math.max(0, this.kick - dt * 12);
      // Haltung: beim Rennen nach vorn, beim Seitschritt zur Seite lehnen, Gewicht bei Tempowechsel verlagern
      const fwd = Math.max(0, -mdz) * f, lat = mdx * f;
      const alx = this.pv.ax * cy - this.pv.az * sy, alz = this.pv.ax * sy + this.pv.az * cy;
      const accF = Math.max(-0.07, Math.min(0.07, -alz * 0.006)), accS = Math.max(-0.06, Math.min(0.06, alx * 0.005));
      body.rotation.set(fwd * 0.05 + accF, 0, -lat * 0.07 - accS);
      const breath = Math.sin(now * 1.7) * 0.012 * (1 - f);
      const sway = Math.sin(this.phase) * 0.045 * f;
      spine.rotation.set(c * 0.22 + p * 0.22 + this.flinch * 0.15 + fwd * 0.08 + breath, twist * 0.4 + dYaw * 0.5, sway * 0.5);
      chest.rotation.set(p * 0.1 + breath * 0.6, twist * 0.6 + dYaw * 0.5, -sway);
      head.rotation.set(-c * 0.12 + p * 0.35, -twist, 0);
      aim.rotation.order = 'YXZ';
      aim.rotation.set(p * 0.68 - c * 0.22 - this.flinch * 0.15 + this.kick * 0.06, -twist, 0);
      aim.position.z = this.kick * 0.03;
      // Granatwurf / Nachladen
      let reloadK = 0;
      if (ent.reloadEnd > now) {
        const def = ent.curDef();
        const t = 1 - (ent.reloadEnd - now) / def.reload;
        reloadK = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);
        aim.rotation.x -= reloadK * 0.5;
        aim.rotation.z = reloadK * 0.4;
      } else aim.rotation.z = 0;
      if (ent.throwAt && now < ent.throwAt + 0.3) aim.rotation.x += Math.sin(Math.min(1, (now - ent.throwAt + 0.25) * 2) * Math.PI) * 1.2;
      root.updateMatrixWorld(true);
      // Arme (IK) zu den Griffpunkten der Waffe
      const g = this.gun;
      for (const side of [-1, 1]) {
        const A = arms[side];
        let tgt;
        if (g) {
          const anchor = side > 0 ? g.userData.grip : g.userData.fore;
          tgt = g.localToWorld(anchor.clone());
          if (side < 0 && reloadK > 0.2) tgt = chest.localToWorld(new THREE.Vector3(-0.05, -0.05 - reloadK * 0.1, -0.2));
        } else tgt = chest.localToWorld(new THREE.Vector3(side * 0.22, -0.35, -0.05));
        chest.worldToLocal(tgt);
        // Ziel ist das Handgelenk: etwas oberhalb des Griffs
        tgt.y += 0.04;
        const start = A.sh.position.clone();
        const pole = new THREE.Vector3(side * 0.7, -1, 0.35);
        const qL = solveIK(A.upper, A.lower, A.hand, start, tgt, 0.3, 0.28, pole);
        void qL;
      }
      backpack.visible = !!ent.hasBomb;
      kit.visible = !!ent.hasKit;
      // Mündungsfeuer
      if (performance.now() < this.flashUntil && g) {
        flash.visible = true;
        root.worldToLocal(this.muzzleWorld(flash.position));
        flash.material.rotation = Math.random() * 6;
      } else flash.visible = false;
    },
    // Sterben: Ragdoll aus der letzten Pose, angestoßen von der Wucht des tödlichen Treffers
    updateDeath(ent, dt) {
      gunHolder.visible = false;
      flash.visible = false;
      if (!this.rag || this.deathT === 0) {
        if (!this.ragdoll) this.ragdoll = new Ragdoll({ root, body, pelvis, spine, chest, head, legs, arms });
        root.updateMatrixWorld(true);
        const v = ent.deathVel ? ent.deathVel.clone() : new THREE.Vector3();
        // ohne Trefferwucht: leicht in Fallrichtung kippen
        const dir = ent.deathDir || 1;
        const by = this.bodyYaw ?? ent.yaw;
        v.x += Math.sin(by) * dir * 0.9; v.z += Math.cos(by) * dir * 0.9;
        if (ent.vel) { v.x += ent.vel.x * 0.5; v.z += ent.vel.z * 0.5; }
        this.ragdoll.start(v, !!ent.deathHead, dir);
        this.rag = true;
        this.deathT = 0.0001;
      }
      this.deathT = Math.min(1, this.deathT + dt * 1.25);
      this.ragdoll.step(dt);
      this.ragdoll.pose();
    },
    ragPelvis(out) { return this.rag && this.ragdoll ? this.ragdoll.pelvisPos(out) : null; },
    saveRag() { return this.rag && this.ragdoll ? this.ragdoll.save() : null; },
    loadRag(st) { if (st && this.ragdoll) { this.ragdoll.load(st); this.rag = true; this.deathT = 1; this.ragdoll.pose(); } },
    resetRagdoll() { this.rag = null; },
    dispose() {
      root.parent && root.parent.remove(root);
      gunHolder.clear(); // Waffengeometrien sind zwischengespeichert und werden weiterverwendet
      this.clearHits();
      const sk = new Set();
      root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.skeleton) sk.add(o.skeleton); } });
      for (const s of sk) s.dispose();
      flash.material.dispose();
    },
  };
  return ch;
}
