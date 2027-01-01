// Realistischere Spielfiguren mit Gelenkskelett, IK-Armen/-Beinen und Ausrüstung.
// Körper, Kleidung und Köpfe kommen als weich gewichtete Netze aus bodymesh.js, Ausrüstung als Einzelteile dazu.
import { giPatch } from './gi.js';
import * as THREE from 'three';
import { vcNodes } from './gpu.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';
import { buildGun } from './guns.js';
import { WEAPONS } from './weapons.js';
import { Ragdoll } from './ragdoll.js';
import * as BM from './bodymesh.js';

// ---------------- Materialien ----------------
const mcache = new Map();
function texMat(key, texFn, opts = {}) {
  if (mcache.has(key)) return mcache.get(key);
  const t = texFn();
  const m = new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.92, ...opts });
  mcache.set(key, m);
  return m;
}
function colMat(key, opts) {
  if (!mcache.has(key)) mcache.set(key, new THREE.MeshStandardMaterial(opts));
  return mcache.get(key);
}
const M = {
  // tint: Aufhellen/Abdunkeln über die Materialfarbe, die Textur bleibt gemeinsam
  camo: (k, tint = 1) => texMat('camo' + k + tint, () => TX.camo(k), { color: new THREE.Color().setRGB(tint, tint, tint) }),
  fab: (hex) => texMat('fab' + hex, () => TX.fabric(hex)),
  knit: (hex) => texMat('knit' + hex, () => TX.knit(hex)),
  web: (hex) => texMat('web' + hex, () => TX.webbing(hex), { roughness: 0.85 }),
  lea: (hex) => texMat('lea' + hex, () => TX.leather(hex), { roughness: 0.62 }),
  skin: (hex) => texMat('skin' + hex, () => TX.skin(hex), { roughness: 0.6, color: new THREE.Color().setRGB(0.9, 0.93, 1) }),
  shemagh: () => texMat('shem', () => TX.shemagh()),
  rubber: () => colMat('rubber', { color: 0x1a1a1a, roughness: 0.85 }),
  plastic: (hex) => colMat('pl' + hex, { color: hex, roughness: 0.55, metalness: 0.05 }),
  helmet: (hex) => colMat('helm' + hex, { color: hex, roughness: 0.68, metalness: 0.08 }),
  hair: (hex) => colMat('hair' + hex, { color: hex, roughness: 0.75 }),
  lens: (hex, op) => colMat('lens' + hex + op, { color: hex, roughness: 0.05, metalness: 0.6, transparent: true, opacity: op }),
  eye: () => colMat('eye', { color: 0xb9aea4, roughness: 0.22 }),
  iris: (hex) => colMat('iris' + hex, { color: hex, roughness: 0.15 }),
  face: (V) => { const k = 'face' + V.skin + (V.beard || 0) + (V.head || ''); if (!mcache.has(k)) mcache.set(k, new THREE.MeshStandardMaterial({ map: faceTexture(V), roughness: 0.56 })); return mcache.get(k); },
  band: () => colMat('band', { color: 0xc01810, roughness: 0.85 }),
  metal: () => colMat('cmetal', { color: 0x3a3a3c, roughness: 0.4, metalness: 0.8 }),
  patch: (text) => { const k = 'patch' + text; if (!mcache.has(k)) mcache.set(k, new THREE.MeshStandardMaterial({ map: TX.patchTexture(text), roughness: 0.9 })); return mcache.get(k); },
  c4: () => colMat('c4', { color: 0xd8d2bc, roughness: 0.8 }),
  tape: () => colMat('tape', { color: 0x30363c, roughness: 0.6 }),
};

// Gesichtshaut als Zylinderabwicklung um den Kopf (Mitte = Nase): Hautton, Rötungen, Schatten,
// Brauen, Lippen, Bartschatten. Bildhöhe entspricht 0,3 m, siehe headUV in bodymesh.js.
function faceTexture(V) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const px = (x, z) => W * (0.5 + Math.atan2(x, -z) / (2 * Math.PI)), py = (y) => H * (1 - (((y / 0.3) % 1) + 1) % 1);
  const base = new THREE.Color(V.skin);
  const css = (k, rr = 1, gg = 1, bb = 1, a = 1) => { const q = base.clone().convertLinearToSRGB(); return `rgba(${Math.min(255, q.r * 255 * k * rr) | 0},${Math.min(255, q.g * 255 * k * gg) | 0},${Math.min(255, q.b * 255 * k * bb) | 0},${a})`; };
  g.fillStyle = css(0.97); g.fillRect(0, 0, W, H);
  let seed = V.skin % 9973 + 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const blob = (x, y, z, rx, ry, col) => {
    const X = px(x, z), Y = py(y), k = H / 0.3; g.save(); g.translate(X, Y); g.scale(rx * k * 0.95, ry * k);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  };
  // unregelmäßige Haut
  for (let i = 0; i < 900; i++) { const d = rnd() < 0.5; blob((rnd() - 0.5) * 0.2, -0.05 + rnd() * 0.27, (rnd() - 0.5) * 0.2, 0.004 + rnd() * 0.012, 0.004 + rnd() * 0.01, d ? 'rgba(70,25,10,0.05)' : 'rgba(255,225,195,0.05)'); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(60,25,15,0.07)' : 'rgba(255,235,215,0.05)'; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 1.5, 1 + rnd() * 1.5); }
  for (const e of [-1, 1]) {
    blob(e * 0.045, 0.085, -0.072, 0.026, 0.02, 'rgba(190,60,35,0.16)');  // Wangen
    blob(e * 0.031, 0.114, -0.08, 0.021, 0.013, 'rgba(60,22,16,0.42)');   // Augenhöhle
    blob(e * 0.028, 0.1025, -0.082, 0.016, 0.006, 'rgba(80,35,40,0.28)'); // Augenringe
    blob(e * 0.0068, 0.0765, -0.105, 0.0042, 0.003, 'rgba(30,8,5,0.85)'); // Nasenlöcher
    blob(e * 0.021, 0.07, -0.088, 0.006, 0.018, 'rgba(70,28,18,0.25)');   // Nasolabialfalte
    blob(e * 0.08, 0.106, 0.012, 0.014, 0.03, 'rgba(170,50,35,0.2)');     // Ohren
    // Brauen aus einzelnen Härchen
    const hb = new THREE.Color(V.beard || 0x2a1e16).convertLinearToSRGB();
    g.strokeStyle = `rgba(${hb.r * 255 | 0},${hb.g * 255 | 0},${hb.b * 255 | 0},0.6)`; g.lineWidth = 1.3;
    for (let i = 0; i < 130; i++) {
      const t = rnd(), x = 0.013 + t * 0.036, y = 0.1315 + Math.sin(t * 2.3) * 0.0055 + (rnd() - 0.5) * 0.0065 * (1 - t * 0.6);
      const X = px(e * x, -0.082 + t * 0.012), Y = py(y); g.beginPath(); g.moveTo(X, Y); g.lineTo(X + e * (4 + rnd() * 4), Y - 2 + t * 4); g.stroke();
    }
  }
  blob(0, 0.09, -0.11, 0.011, 0.012, 'rgba(190,60,40,0.14)');
  // Lippen
  const lip = (y, h, w, a) => { g.fillStyle = `rgba(120,42,38,${a})`; g.beginPath(); g.ellipse(px(0, -0.1), py(y), W * w, H * h / 0.3, 0, 0, 7); g.fill(); };
  lip(0.0568, 0.0036, 0.034, 0.3); lip(0.0468, 0.0044, 0.03, 0.24);
  g.strokeStyle = 'rgba(40,12,10,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(px(-0.022, -0.09), py(0.0505)); g.quadraticCurveTo(px(0, -0.1), py(0.0535), px(0.022, -0.09), py(0.0505)); g.stroke();
  // Bartschatten
  const st = V.beard ? 0.5 : 0.3;
  for (let i = 0; i < 9000; i++) {
    const a = (rnd() - 0.5) * 3.2, y = -0.01 + rnd() * 0.085, top = 0.072 - 0.012 * Math.cos(a * 2.2) + Math.max(0, Math.abs(a) - 1.0) * 0.05;
    if (y > top || (Math.abs(a) < 0.3 && Math.abs(y - 0.052) < 0.0105)) continue;
    g.fillStyle = `rgba(28,20,18,${st * (0.35 + 0.65 * rnd())})`; g.fillRect(W * (0.5 + a / (2 * Math.PI)), py(y), 1.2, 1.8);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

// ---------------- Varianten ----------------
// head: balaclava | shemagh | face (unvermummt mit Bart), hat: beanie | cap, sleeves: 'rolled' zeigt Unterarme
// Teamfarben: Terroristen durchgehend hell (Sand, Creme, helles Khaki), Polizei durchgehend dunkel
// (Schwarz, Nachtblau, Anthrazit), damit man die Teams auf einen Blick unterscheidet.
const VARIANTS = {
  T: [
    { top: () => M.fab(0xb8a888), pants: () => M.camo('desert', 1.2), rig: 0xa08e68, head: 'balaclava', headCol: 0xc2b496, boots: 0x9a7a52, gloves: 0x8a7050, skin: 0xb88a68 },
    { top: () => M.fab(0xcabd9e), pants: () => M.fab(0xa89a78), rig: 0x8f8460, head: 'shemagh', boots: 0x8a6a45, gloves: 0x8a7050, skin: 0xa57756, sleeves: 'rolled' },
    { top: () => M.fab(0xa89a78), pants: () => M.fab(0xb8a888), rig: 0x9a8a68, head: 'face', hat: 'beanie', hatCol: 0xbcae90, beard: 0x1e1712, boots: 0x8a6a45, gloves: 0x8a7050, skin: 0xc8977a },
    { top: () => M.camo('desert', 1.2), pants: () => M.camo('desert', 1.2), rig: 0xa08e68, head: 'shemagh', boots: 0x9a7a52, gloves: 0x8a7050, skin: 0x9a6a4a },
    { top: () => M.fab(0xd2c8b0), pants: () => M.fab(0xa89a78), rig: 0x9a8a68, head: 'face', hat: 'cap', hatCol: 0xb8a888, beard: 0x2a1d14, boots: 0x8a6a45, gloves: 0x8a7050, skin: 0xa87a58 },
    { top: () => M.fab(0xb8a888), pants: () => M.camo('desert', 1.2), rig: 0x8f8460, head: 'balaclava', headCol: 0xa89a78, shades: true, boots: 0x9a7a52, gloves: 0x8a7050, skin: 0xb08060, sleeves: 'rolled' },
    { top: () => M.fab(0xcabd9e), pants: () => M.fab(0xb8a888), rig: 0xa08e68, head: 'face', hat: 'beanie', hatCol: 0xc2b496, boots: 0x8a6a45, gloves: 0x8a7050, skin: 0x8a5a3a, sleeves: 'rolled' },
    { top: () => M.camo('desert', 1.2), pants: () => M.fab(0xcabd9e), rig: 0x8f8460, head: 'shemagh', shades: true, boots: 0x9a7a52, gloves: 0x8a7050, skin: 0xb08060 },
  ],
  CT: [
    { top: () => M.fab(0x26324a), pants: () => M.fab(0x26324a), vest: 0x1a1d22, helmet: 0x1a2130, eyes: 'goggles', boots: 0x141414, gloves: 0x181818, skin: 0xd0a080 },
    { top: () => M.fab(0x2a2d33), pants: () => M.fab(0x2a2d33), vest: 0x1a1d22, helmet: 0x1d2126, eyes: 'visor', boots: 0x141414, gloves: 0x181818, skin: 0xc49272 },
    { top: () => M.camo('urban', 0.32), pants: () => M.camo('urban', 0.32), vest: 0x1a1d22, helmet: 0x23282f, eyes: 'glasses', boots: 0x141414, gloves: 0x181818, skin: 0xd8b090 },
    { top: () => M.fab(0x2a2d33), pants: () => M.fab(0x26324a), vest: 0x22282e, helmet: 0x1d2126, eyes: 'goggles', boots: 0x141414, gloves: 0x181818, skin: 0xc89a78 },
    { top: () => M.camo('urban', 0.32), pants: () => M.fab(0x2a2d33), vest: 0x22282e, helmet: 0x23282f, eyes: 'glasses', head: 'face', beard: 0x3a2a1a, boots: 0x141414, gloves: 0x181818, skin: 0xb88a68 },
    { top: () => M.fab(0x26324a), pants: () => M.fab(0x2a2d33), vest: 0x22282e, helmet: 0x1a2130, eyes: 'goggles', head: 'face', boots: 0x141414, gloves: 0x181818, skin: 0x7a5038 },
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
      giPatch(sh);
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
// Kleine Textur je Material zum Ablesen der Farbe an einer Ecke (für Fernstufe und Kleinteile)
const texels = new Map();
function texelReader(tex) {
  let d = texels.get(tex);
  if (d === undefined) {
    d = null;
    try {
      const S = 64, c = document.createElement('canvas'); c.width = c.height = S;
      const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
      g.drawImage(tex.image, 0, 0, S, S);
      const px = g.getImageData(0, 0, S, S).data; d = new Float32Array(S * S * 3);
      const col = new THREE.Color();
      for (let i = 0; i < S * S; i++) { col.setRGB(px[i * 4] / 255, px[i * 4 + 1] / 255, px[i * 4 + 2] / 255, THREE.SRGBColorSpace); d[i * 3] = col.r; d[i * 3 + 1] = col.g; d[i * 3 + 2] = col.b; }
    } catch { d = null; }
    texels.set(tex, d);
  }
  if (!d) return null;
  const rp = tex.repeat, of = tex.offset;
  return (u, v, out) => {
    u = u * rp.x + of.x; v = v * rp.y + of.y; if (tex.flipY) v = 1 - v;
    const x = Math.min(63, ((u % 1 + 1) % 1) * 64 | 0), y = Math.min(63, ((v % 1 + 1) % 1) * 64 | 0), i = (y * 64 + x) * 3;
    out[0] = d[i]; out[1] = d[i + 1]; out[2] = d[i + 2];
    return out;
  };
}
// Kleinteile (Schnallen, Riemen) ohne eigene Textur: Farbe an den Ecken, dadurch kein eigener Zeichenaufruf
function foldSmall(byMat) {
  const out = new Map(), t = [1, 1, 1];
  for (const [mat, list] of byMat) {
    const tris = list.reduce((s, g) => s + (g.index ? g.index.count : g.attributes.position.count) / 3, 0);
    const rd = tris < 250 && mat.type === 'MeshStandardMaterial' && !mat.transparent && mat.map && mat.normalMap ? texelReader(mat.map) : null;
    if (!rd) { if (out.has(mat)) out.get(mat).push(...list); else out.set(mat, list); continue; }
    for (const g of list) {
      const uv = g.attributes.uv, n = uv.count, tint = g.userData.tint = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { rd(uv.getX(i), uv.getY(i), t); tint[i * 3] = t[0]; tint[i * 3 + 1] = t[1]; tint[i * 3 + 2] = t[2]; }
    }
    const fm = colMat('fold' + mat.color.getHex() + '|' + mat.roughness, { color: mat.color.clone(), roughness: mat.roughness, metalness: mat.metalness });
    if (out.has(fm)) out.get(fm).push(...list); else out.set(fm, [...list]);
  }
  return out;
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
  for (const [mat, list] of byMat) {
    if (vcKey(mat) !== null && (groups.get(vcKey(mat)).length > 1 || list.some((g) => g.attributes.ao))) continue;
    for (const g of list) g.deleteAttribute('ao');
    out.set(mat, list);
  }
  for (const [k, mats] of groups) {
    if (out.has(mats[0])) continue;
    const vm = vcMaterial(k, mats[0]);
    const all = [];
    for (const mat of mats) {
      const c = mat.color, r = mat.roughness, mt = mat.metalness;
      for (const g of byMat.get(mat)) {
        const n = g.attributes.position.count;
        const ao = g.attributes.ao; // eingebackene Verdeckung (Falten, Achseln)
        const col = new Float32Array(n * 3), rm = new Float32Array(n * 2);
        for (let i = 0; i < n; i++) { const a = ao ? ao.getX(i) : 1; col[i * 3] = c.r * a; col[i * 3 + 1] = c.g * a; col[i * 3 + 2] = c.b * a; rm[i * 2] = r; rm[i * 2 + 1] = mt; }
        const tint = g.userData.tint; if (tint) { for (let i = 0; i < n * 3; i++) col[i] *= tint[i]; delete g.userData.tint; }
        if (ao) g.deleteAttribute('ao');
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

// Alle Teile einer Figur pro Material zu EINEM SkinnedMesh verschmelzen. Ausrüstung hängt starr am Gelenk (Gruppe),
// Körper und Kleidung sind an den Gelenken weich gewichtet (userData.w) – die vorhandenen Gruppen dienen
// direkt als Knochen, die Animation bleibt unverändert. Statt ~47 Meshes je Figur nur noch ~1 je Material.
const BIND_ID = new THREE.Matrix4();
// Blutflecken auf der Kleidung (geteilte Geometrie/Material)
const HIT_GEO = new THREE.SphereGeometry(0.045, 8, 6).scale(1, 1, 0.4);
const HIT_MAT = new THREE.MeshStandardMaterial({ color: 0x4c0a07, roughness: 0.3, metalness: 0 });
const _hv = new THREE.Vector3();
// Fertige Netze je Variante (Rundenwechsel und gleiche Figuren bauen nichts neu)
const baked = new Map();
function skinBake(root, skip, key) {
  const hit = baked.get(key);
  root.updateMatrixWorld(true);
  const bones = [], boneIdx = new Map(), byMat = new Map(), remove = [];
  const visit = (o) => {
    if (skip.has(o)) return;
    if (!o.isMesh) { boneIdx.set(o, bones.length); bones.push(o); }
    for (const c of [...o.children]) visit(c);
    if (o.isMesh && !o.isSprite) {
      if (hit) { remove.push(o); return; }
      let b = o.parent; while (b.isMesh) b = b.parent;
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'ao'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      // indiziert lassen: gemeinsame Ecken werden nur einmal berechnet
      const gi = g, pa = g.attributes.position, n = pa.count, bi = boneIdx.get(b);
      if (!g.index) { const ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); }
      const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
      const wf = o.userData.w; // weiche Gewichte (Körper/Kleidung) oder starr am Gelenk
      for (let i = 0; i < n; i++) {
        if (!wf) { si[i * 4] = bi; sw[i * 4] = 1; continue; }
        wf(pa.getX(i), pa.getY(i), pa.getZ(i)).forEach(([bone, w], q) => { si[i * 4 + q] = boneIdx.get(bone); sw[i * 4 + q] = w; });
      }
      gi.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
      gi.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      if (!byMat.has(o.material)) byMat.set(o.material, []);
      byMat.get(o.material).push(gi);
      remove.push(o);
    }
  };
  visit(root);
  let data = hit;
  if (!data) {
    data = { parts: [...collapseMaterials(foldSmall(byMat))].map(([mat, list]) => { const geo = mergeGeometries(list, false); return { mat, geo }; }) };
    data.shadow = shadowGeometry(data.parts.filter((p) => !p.mat.transparent).map((p) => p.geo));
    // beide Detailstufen hintereinander in einer Dreiecksliste, umgeschaltet über drawRange
    for (const { geo } of data.parts) {
      const a = geo.index.array, b = farIndex(geo), all = new Uint32Array(a.length + b.length);
      all.set(a); all.set(b, a.length);
      geo.setIndex(new THREE.BufferAttribute(all, 1)); geo.userData = { near: [0, a.length], far: [a.length, b.length] };
    }
    data.dist = distantGeometry(data.parts);
    baked.set(key, data);
  }
  for (const r of remove) r.parent.remove(r);
  const skeleton = new THREE.Skeleton(bones); // Knochen-Inverse aus der aktuellen (Ruhe-)Pose
  // Großzügige Hülle: deckt auch die liegende Figur ab (Frustum- und Schatten-Culling)
  const sphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.7);
  const meshes = [];
  for (const { mat, geo } of data.parts) {
    // eigene Hülle, gemeinsame Puffer: so kann jede Figur ihre Detailstufe selbst wählen
    const own = new THREE.BufferGeometry(); own.attributes = geo.attributes; own.userData = geo.userData; own.setIndex(geo.index); own.setDrawRange(...geo.userData.near);
    const sm = new THREE.SkinnedMesh(own, mat);
    sm.castShadow = false; sm.userData.noCast = true; sm.receiveShadow = !mat.transparent;
    sm.boundingSphere = sphere;
    if (mat.transparent) sm.renderOrder = 1;
    root.add(sm);
    sm.bind(skeleton, BIND_ID);
    meshes.push(sm);
  }
  // Ferne: die ganze Figur als ein einziges einfaches Netz ohne Texturen (Farben an den Ecken)
  const dist = new THREE.SkinnedMesh(data.dist.clone(), distantMaterial());
  dist.castShadow = false; dist.userData.noCast = true; dist.receiveShadow = true; dist.boundingSphere = sphere; dist.visible = false;
  root.add(dist); dist.bind(skeleton, BIND_ID);
  meshes.dist = dist;
  // Schatten: ein einziger vereinfachter Körper statt eines Durchgangs je Material
  const caster = new THREE.SkinnedMesh(data.shadow.clone(), CASTER);
  caster.castShadow = true; caster.receiveShadow = false; caster.boundingSphere = sphere; caster.userData.caster = true;
  if (gpuShadow) caster.layers.set(SHADOW_LAYER); // nur die Schattenkamera sieht diese Ebene
  else {
    const dr = caster.geometry.drawRange;
    caster.onBeforeShadow = () => { dr.count = Infinity; };
    caster.onBeforeRender = () => { dr.count = 0; }; // im normalen Bild nichts zeichnen
  }
  root.add(caster);
  caster.bind(skeleton, BIND_ID);
  return meshes;
}
// Gelenk mit dem größten Gewicht: nur Ecken desselben Körperteils dürfen verschmelzen
// (in der Ruhepose liegen die Arme am Rumpf an, sonst entstünden dort Fäden)
function mainBone(a, w, i) { let b = 0; for (let q = 1; q < 4; q++) if (w[i * 4 + q] > w[i * 4 + b]) b = q; return a[i * 4 + b]; }
// Vereinfachte Dreiecksliste für die Ferne: Ecken in 2,2-cm-Zellen zusammenlegen (Kopf feiner), gleiche Puffer
function farIndex(g) {
  const a = g.attributes.skinIndex.array, w = g.attributes.skinWeight.array, p = g.attributes.position.array, uv = g.attributes.uv.array, ix = g.index.array, n = p.length / 3, id = new Uint32Array(n), cell = new Map(), out = [];
  // Nahtecken (gleicher Ort, andere Texturseite) und Augen bleiben unverändert: keine Risse, Pupillen bleiben sichtbar
  const pin = new Uint8Array(n), at = new Map();
  for (let i = 0; i < n; i++) {
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], k = x.toFixed(5) + ',' + y.toFixed(5) + ',' + z.toFixed(5), o = at.get(k);
    if (o === undefined) at.set(k, i); else if (Math.abs(uv[i * 2] - uv[o * 2]) > 0.4) pin[i] = pin[o] = 1;
    if (Math.hypot(Math.abs(x) - BM.EYE.x, y - 1.6 - BM.EYE.y, z - BM.EYE.z) < 0.0145) pin[i] = 1;
  }
  for (let i = 0; i < n; i++) {
    if (pin[i]) { id[i] = i; continue; }
    const head = p[i * 3 + 1] > 1.58, C = head ? 0.011 : 0.022;
    const k = (Math.round(p[i * 3] / C) + 100) + 256 * ((Math.round(p[i * 3 + 1] / C) + 20) + 256 * ((Math.round(p[i * 3 + 2] / C) + 100) + 256 * ((Math.floor(uv[i * 2] * 1.5) & 7) + 8 * mainBone(a, w, i))));
    const v = cell.get(k);
    if (v === undefined) { cell.set(k, i); id[i] = i; } else id[i] = v;
  }
  for (let t = 0; t < ix.length; t += 3) { const A = id[ix[t]], B = id[ix[t + 1]], D = id[ix[t + 2]]; if (A !== B && B !== D && A !== D) out.push(A, B, D); }
  return out;
}
let distMat = null;
function distantMaterial() { return distMat || (distMat = vcMaterial('fern', new THREE.MeshStandardMaterial())); }
// Fernstufe: Ecken je Bauteil in 3,2-cm-Zellen (Kopf 2 cm) mitteln, Farbe aus Textur und Ecken
function distantGeometry(parts) {
  const cell = new Map(), P = [], N = [], C = [], R = [], cnt = [], si = [], sw = [], idx = [], t = [1, 1, 1];
  parts.forEach(({ mat, geo }, pi) => {
    if (mat.transparent && mat.opacity < 0.7) return;
    const at = geo.attributes, p = at.position.array, nn = at.normal.array, uv = at.uv.array, a = at.skinIndex.array, w = at.skinWeight.array, vc = mat.vertexColors && at.color ? at.color.array : null, rm = at.rm ? at.rm.array : null;
    const rd = mat.map ? texelReader(mat.map) : null, n = p.length / 3, id = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const head = p[i * 3 + 1] > 1.58, G = head ? 0.02 : 0.032;
      // Vorder- und Rückseiten getrennt halten (dünne Teile fallen sonst zusammen)
      const side = (nn[i * 3] > 0 ? 1 : 0) + (nn[i * 3 + 2] > 0 ? 2 : 0);
      const k = pi + '|' + side + '|' + mainBone(a, w, i) + '|' + Math.round(p[i * 3] / G) + '|' + Math.round(p[i * 3 + 1] / G) + '|' + Math.round(p[i * 3 + 2] / G);
      let v = cell.get(k);
      if (v === undefined) {
        cell.set(k, v = cnt.length); cnt.push(0); P.push(0, 0, 0); N.push(0, 0, 0); C.push(0, 0, 0); R.push(rm ? rm[i * 2] : mat.roughness, rm ? rm[i * 2 + 1] : mat.metalness);
        for (let q = 0; q < 4; q++) { si.push(a[i * 4 + q]); sw.push(w[i * 4 + q]); }
      }
      t[0] = t[1] = t[2] = 1; if (rd) rd(uv[i * 2], uv[i * 2 + 1], t);
      const mc = vc ? null : mat.color;
      cnt[v]++;
      for (let q = 0; q < 3; q++) { P[v * 3 + q] += p[i * 3 + q]; N[v * 3 + q] += nn[i * 3 + q]; C[v * 3 + q] += t[q] * (vc ? vc[i * 3 + q] : q === 0 ? mc.r : q === 1 ? mc.g : mc.b); }
      id[i] = v;
    }
    const [s, c] = geo.userData.near, ix = geo.index.array;
    for (let q = s; q < s + c; q += 3) { const A = id[ix[q]], B = id[ix[q + 1]], D = id[ix[q + 2]]; if (A !== B && B !== D && A !== D) idx.push(A, B, D); }
  });
  for (let v = 0; v < cnt.length; v++) {
    const l = Math.hypot(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]) || 1;
    for (let q = 0; q < 3; q++) { P[v * 3 + q] /= cnt[v]; C[v * 3 + q] /= cnt[v]; N[v * 3 + q] /= l; }
  }
  const g = new THREE.BufferGeometry(), F = (k, arr, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(arr, n));
  F('position', P, 3); F('normal', N, 3); F('color', C, 3); F('rm', R, 2); F('uv', new Float32Array(cnt.length * 2), 2); F('skinWeight', sw, 4);
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setIndex(idx);
  return g;
}
// Ecken in 3,5-cm-Zellen zusammenfassen; für den Schattenwurf reicht das
const CASTER = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
export const SHADOW_LAYER = 6;
let gpuShadow = false;
export function setGpuShadow(on) {
  // WebGPU wandelt die Knochen-Nummern in ein Format um, das WebGL nicht annimmt: nach einem Wechsel neu aufbauen
  if (on !== gpuShadow) baked.clear();
  gpuShadow = on;
}
function shadowGeometry(geos) {
  const C = 0.035, cell = new Map(), pos = [], si = [], sw = [], idx = [];
  for (const g of geos) {
    const p = g.attributes.position.array, a = g.attributes.skinIndex.array, w = g.attributes.skinWeight.array, n = p.length / 3, id = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const k = (Math.round(p[i * 3] / C) + 60) + 128 * ((Math.round(p[i * 3 + 1] / C) + 20) + 128 * (Math.round(p[i * 3 + 2] / C) + 60 + 128 * mainBone(a, w, i)));
      let v = cell.get(k);
      if (v === undefined) {
        cell.set(k, v = pos.length / 3); pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
        for (let q = 0; q < 4; q++) { si.push(a[i * 4 + q]); sw.push(w[i * 4 + q]); }
      }
      id[i] = v;
    }
    const ix = g.index.array;
    for (let t = 0; t < ix.length; t += 3) { const A = id[ix[t]], B = id[ix[t + 1]], D = id[ix[t + 2]]; if (A !== B && B !== D && A !== D) idx.push(A, B, D); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  g.setIndex(idx);
  return g;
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

// Lage der Hand relativ zur Waffe je Griffart (Ergebnis wird je Waffe gemerkt)
const _w1 = new THREE.Vector3();
const poses = new WeakMap();
function handPose(side, u, type) {
  let e = poses.get(u);
  if (!e) poses.set(u, e = {});
  if (e[side]) return e[side];
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), m = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
  const under = side < 0 && ['under', 'pump', 'strap'].includes(u.foreKind);
  const free = side < 0 && !under && !['pistol', 'pistol2', 'vertical', 'dual', 'c4'].includes(u.foreKind);
  let push = V3(0, 0, 0);
  if (under) { // von unten um den Vorderschaft, Finger zeigen schräg nach vorn
    m.makeBasis(V3(0, 1, 0), V3(-1, 0, 0), V3(0, 0, 1)); q.setFromRotationMatrix(m).premultiply(eu(0, 0.6, 0.45)); push.set(-0.004, -0.02, 0);
  } else if (type === 'knife') q.identity();
  else { // Pistolengriff: Finger nach vorn, Daumenseite oben
    m.makeBasis(V3(1, 0, 0), V3(0, 0, 1), V3(0, -1, 0)); q.setFromRotationMatrix(m).premultiply(eu(-(u.gripAngle || 0.3), 0, 0));
    if (side < 0 && u.foreKind === 'pistol') { q.premultiply(eu(0, -0.35, 0)); push.set(-0.022, -0.012, 0.0); }
  }
  const c = BM.GRIP_C.clone(); c.x *= side;
  return (e[side] = { q, off: push.sub(c.applyQuaternion(q)), free });
}

// Augäpfel mit Iris, Pupille und Lidern
function buildEyes(head, V, skin) {
  const lidGeo = (up) => { const g = new THREE.SphereGeometry(0.0142, 14, 7, 0, Math.PI * 2, 0, Math.PI * (up ? 0.44 : 0.36)); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 0.53, 0.52); return g; };
  for (const s of [-1, 1]) {
    const { y, z } = BM.EYE, x = BM.EYE.x * s;
    part(head, sph(0.0128, 14, 10), M.eye(), x, y, z);
    part(head, new THREE.SphereGeometry(0.01345, 12, 4, 0, Math.PI * 2, 0, 0.5), M.iris(V.iris || 0x3a2414), x, y, z, -Math.PI / 2, 0, 0);
    part(head, new THREE.SphereGeometry(0.0137, 10, 3, 0, Math.PI * 2, 0, 0.2), M.iris(0x050404), x, y, z, -Math.PI / 2, 0, 0);
    part(head, lidGeo(true), skin, x, y, z, 0.01, 0, -s * 0.1);
    part(head, lidGeo(false), skin, x, y, z, Math.PI + 0.17, 0, -s * 0.06);
  }
}

// ---------------- Aufbau ----------------
export function createCharacter(team, seed = 0) {
  const vars = VARIANTS[team];
  const V = vars[seed % vars.length];
  const top = V.top(), pants = V.pants();
  const gloves = M.lea(V.gloves), boots = M.lea(V.boots), skin = M.skin(V.skin);

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const pelvis = new THREE.Group(); pelvis.position.y = 0.98; body.add(pelvis);
  const webCol = team === 'T' ? 0x2a2620 : 0x101214;
  if (team === 'CT') {
    part(pelvis, lathe([[0.066, 0.166], [0.071, 0.17], [0.113, 0.17], [0.118, 0.164]], 0.7, 24), M.web(webCol)); // Gürtel
    part(pelvis, rbox(0.05, 0.04, 0.016, 0.005, 1), M.metal(), 0, 0.092, -0.122); // Schnalle
    part(pelvis, rbox(0.07, 0.09, 0.04, 0.012, 1), M.web(V.vest), -0.15, 0.075, 0.02, 0, 0.2, 0); // Tasche am Gürtel
    part(pelvis, rbox(0.1, 0.08, 0.045, 0.014, 1), M.web(V.vest), 0.02, 0.075, 0.135);
  }

  const legs = {};
  for (const side of [-1, 1]) {
    const thigh = new THREE.Group(); thigh.position.set(side * 0.095, -0.04, 0); pelvis.add(thigh);
    const shin = new THREE.Group(); shin.position.y = -0.45; thigh.add(shin);
    if (team === 'CT') {
      // Knieschoner: gewölbte Schale auf Polster mit zwei Riemen
      part(shin, sph(0.07, 16, 10), M.web(0x18191b), 0, -0.012, -0.03, 0, 0, 0, 0.92, 1.12, 0.72);
      part(shin, new THREE.SphereGeometry(0.066, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), M.plastic(0x1c1d1f), 0, -0.012, -0.034, -Math.PI / 2, 0, 0, 0.85, 0.8, 1.05);
      for (const y of [0.028, -0.055]) part(shin, lathe([[-0.009, 0.0725 + y * 0.05], [0.009, 0.0725 + y * 0.05]], 1.02, 16), M.web(0x141414), 0, y, 0.002);
    }
    const foot = new THREE.Group(); foot.position.y = -0.42; shin.add(foot);
    part(foot, BM.boot(), boots);
    part(foot, BM.sole(), M.rubber());
    for (let i = 0; i < 6; i++) part(foot, rbox(0.044 - i * 0.002, 0.005, 0.006, 0.002, 1), M.rubber(), 0, 0.075 - i * 0.021, i < 4 ? -0.048 - i * 0.004 : -0.072 - (i - 4) * 0.03, 0, 0, (i % 2 ? 1 : -1) * 0.16); // Schnürung
    legs[side] = { thigh, shin, foot };
  }
  if (team === 'CT') {
    // Beinholster rechts
    part(legs[1].thigh, rbox(0.06, 0.17, 0.12, 0.02), M.web(V.vest), 0.1, -0.2, 0);
    part(legs[1].thigh, rbox(0.03, 0.07, 0.04, 0.01), M.plastic(0x1a1a1a), 0.11, -0.08, 0.02);
    for (const y of [-0.12, -0.27]) part(legs[1].thigh, lathe([[-0.012, 0.096], [0.012, 0.096]], 1, 14), M.web(V.vest), 0, y, 0);
  }

  const spine = new THREE.Group(); spine.position.y = 0.09; pelvis.add(spine);
  const chest = new THREE.Group(); chest.position.y = 0.2; spine.add(chest);
  // Weste / Brustgeschirr
  if (team === 'CT') {
    const vm = M.web(V.vest);
    for (let i = 0; i < 4; i++) part(chest, rbox(0.23, 0.011, 0.004, 0.002, 1), vm, 0, -0.02 + i * 0.038, 0.1465); // Gurtband hinten
    for (const s of [-1, 1]) {
      part(chest, rbox(0.05, 0.012, 0.03, 0.004, 1), M.plastic(0x151515), s * 0.1, 0.235, -0.125, 0.5, 0, 0); // Schnallen
      part(chest, rbox(0.028, 0.1, 0.075, 0.012, 1), vm, s * 0.187, 0.0, 0.01); // Seitentaschen
    }
    for (let i = 0; i < 3; i++) {
      part(chest, rbox(0.075, 0.12, 0.05, 0.014), vm, -0.09 + i * 0.09, -0.01, -0.18);
      part(chest, rbox(0.077, 0.03, 0.052, 0.008), vm, -0.09 + i * 0.09, 0.045, -0.181);
    }
    part(chest, rbox(0.065, 0.1, 0.045, 0.012), vm, 0.12, 0.14, -0.175);
    part(chest, rbox(0.035, 0.09, 0.03, 0.008), M.plastic(0x101010), 0.13, 0.21, -0.178); // Funkgerät
    part(chest, cyl(0.004, 0.004, 0.16, 4), M.plastic(0x0a0a0a), 0.13, 0.31, -0.178);
    part(chest, rbox(0.18, 0.13, 0.05, 0.018), vm, 0, 0.03, 0.168); // Rückentasche
    const pb = part(chest, new THREE.PlaneGeometry(0.22, 0.055), M.patch('POLIZEI'), 0, 0.165, 0.1575);
    pb.userData.part = false;
    const pf = part(chest, new THREE.PlaneGeometry(0.15, 0.037), M.patch('POLIZEI'), -0.04, 0.16, -0.1595, 0, Math.PI, 0);
    pf.userData.part = false;
  } else {
    const rm = M.web(V.rig);
    for (let i = -1; i < 3; i++) {
      const x = -0.12 + i * 0.08 + 0.08, ry = -(x - 0.04) * 2.2;
      const z = -0.158 + (x - 0.04) ** 2 * 2.2;
      part(chest, rbox(0.07, 0.15, 0.045, 0.013), rm, x - 0.04, -0.02, z, 0, ry, 0);
      part(chest, rbox(0.074, 0.045, 0.05, 0.01, 1), rm, x - 0.04, 0.042, z - 0.001, 0, ry, 0); // Klappe
      part(chest, rbox(0.016, 0.03, 0.006, 0.002, 1), M.plastic(0x1c1c1a), x - 0.04, 0.018, z - 0.026, 0, ry, 0); // Schnalle
    }
    part(chest, rbox(0.05, 0.075, 0.055, 0.012, 1), rm, 0.165, -0.03, -0.02);
    part(chest, rbox(0.04, 0.09, 0.028, 0.008, 1), M.plastic(0x141414), -0.1, 0.16, -0.135, -0.15, 0, 0.1); // Funkgerät am Riemen
    part(chest, cyl(0.0035, 0.0035, 0.1, 5), M.plastic(0x0a0a0a), -0.112, 0.25, -0.128, 0, 0, 0.1);
  }

  // Kopf
  const head = new THREE.Group(); head.position.y = 0.33; chest.add(head);
  const masked = team === 'CT' ? V.head !== 'face' : V.head !== 'face';
  const faceMat = M.face(V);
  buildEyes(head, V, faceMat);
  const headW = [];
  headW.push([BM.face(masked), faceMat]);
  if (V.head === 'shemagh') headW.push([BM.wrap(), M.shemagh()]);
  else if (masked) headW.push([BM.balaclava(!!V.helmet), M.knit(V.headCol || 0x1a1a1a)]);
  else {
    const hairM = M.hair(V.beard || 0x1e1712);
    part(head, BM.hair(!!V.hat || !!V.helmet), hairM);
    if (V.beard) part(head, BM.beard(), hairM);
    if (V.hat === 'beanie') part(head, BM.beanie(), M.knit(V.hatCol || 0x2a2a2a));
    else if (V.hat === 'cap') part(head, BM.cap(), M.fab(V.hatCol || 0x4a4a36));
  }
  if (V.shades) {
    part(head, BM.glasses(), M.lens(0x101010, 0.96));
    for (const s of [-1, 1]) part(head, rbox(0.004, 0.006, 0.085, 0.002, 1), M.plastic(0x101010), s * 0.066, 0.12, -0.05, 0, s * 0.2, 0);
  }
  if (team === 'CT') {
    const hm = M.helmet(V.helmet), blk = M.plastic(0x1b1c1e);
    part(head, BM.helmet(), hm);
    for (const s of [-1, 1]) {
      part(head, rbox(0.012, 0.022, 0.1, 0.004, 1), blk, s * 0.094, 0.172, 0.012, 0, 0, s * 0.3); // Schienen
      // Gehörschutz mit Polster und Bügel
      part(head, lathe([[-0.017, 0.0005], [-0.017, 0.027], [-0.012, 0.033], [0.004, 0.034], [0.006, 0.029], [0.016, 0.027], [0.018, 0.0005]], 1.2, 18), blk, s * 0.093, 0.105, 0.014, 0, 0, s * Math.PI / 2);
      part(head, rbox(0.006, 0.07, 0.014, 0.002, 1), blk, s * 0.106, 0.15, 0.014, 0, 0, s * 0.12);
      // Kinnriemen
      part(head, rbox(0.004, 0.12, 0.011, 0.0015, 1), M.web(0x121212), s * 0.0685, 0.077, -0.028, 0.42, 0, -s * 0.2);
    }
    part(head, rbox(0.038, 0.034, 0.014, 0.004), blk, 0, 0.196, -0.106, -0.42, 0, 0); // Montageplatte
    part(head, rbox(0.024, 0.012, 0.012, 0.003, 1), blk, 0, 0.21, -0.112);
    part(head, rbox(0.05, 0.03, 0.018, 0.005, 1), M.web(V.vest), 0, 0.15, 0.137); // Batteriefach
    if (V.eyes === 'goggles') {
      part(head, BM.goggleFrame(), M.rubber());
      part(head, BM.goggleLens(), M.lens(0x2a2010, 0.86)).userData.part = false;
    } else if (V.eyes === 'visor') {
      part(head, new THREE.SphereGeometry(0.128, 24, 10, Math.PI * 1.5 - 1.15, 2.3, Math.PI * 0.4, Math.PI * 0.26), M.lens(0x22303a, 0.5), 0, 0.125, 0.0, 0, 0, 0, 0.9, 1, 1.02).userData.part = false;
    } else {
      part(head, BM.glasses(), M.lens(0x23282c, 0.9)).userData.part = false;
    }
  }

  // Arme
  const arms = {};
  const rolled = V.sleeves === 'rolled';
  for (const side of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(side * 0.2, 0.2, 0); chest.add(sh);
    const upper = new THREE.Group(); sh.add(upper);
    if (team === 'T') part(upper, rbox(0.012, 0.06, 0.055, 0.005, 1), top, side * 0.066, -0.1, 0);
    if (team === 'CT') part(upper, new THREE.PlaneGeometry(0.06, 0.06), M.patch('POLIZEI'), side * 0.079, -0.085, 0, 0, side * Math.PI / 2, 0).userData.part = false;
    const lower = new THREE.Group(); lower.position.y = -0.3; upper.add(lower);
    if (team === 'CT') part(lower, sph(0.05, 14, 8), M.web(0x18191b), 0, -0.004, 0.022, 0, 0, 0, 0.95, 1.15, 0.85); // Ellbogenschoner
    const hand = new THREE.Group(); hand.position.y = -0.28; lower.add(hand);
    part(hand, side > 0 ? BM.hand() : BM.mirrored('hand', BM.hand()), gloves);
    arms[side] = { sh, upper, lower, hand };
  }

  // Körper und Kleidung: durchgehende Netze mit weichen Gelenken (in Ruhepose gebaut, daher direkt an root)
  const B = { pelvis, spine, chest, head, thigh: { [-1]: legs[-1].thigh, 1: legs[1].thigh }, shin: { [-1]: legs[-1].shin, 1: legs[1].shin }, upper: { [-1]: arms[-1].upper, 1: arms[1].upper }, lower: { [-1]: arms[-1].lower, 1: arms[1].lower } };
  const soft = (geo, mat, w, y = 0) => { part(root, geo, mat, 0, y, 0).userData.w = w; };
  soft(BM.torso(team === 'T'), top, BM.weights.torso(B));
  soft(BM.pants(team === 'CT'), pants, BM.weights.pants(B));
  soft(team === 'CT' ? BM.vest() : BM.rig(), M.web(team === 'CT' ? V.vest : V.rig), BM.weights.torso(B));
  for (const [g, m] of headW) soft(g, m, BM.weights.head(B), 1.6);
  for (const side of [-1, 1]) {
    const w = BM.weights.arm(B, side), get = (k, g) => (side > 0 ? g : BM.mirrored(k, g));
    soft(get('sleeve' + rolled, BM.sleeve(rolled)), top, w);
    if (team === 'T') soft(get('armband', BM.armband()), M.band(), w); // Erkennungszeichen
    if (rolled) soft(get('forearm', BM.forearm()), skin, w);
  }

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
  const skins = skinBake(root, new Set([backpack, kit, gunHolder]), team + (seed % vars.length));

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
      const pos = t === 'pistol' ? [0.02, 0.085, -0.4] : t === 'knife' ? [0.17, -0.2, -0.26] : t === 'grenade' ? [0.17, -0.12, -0.28] : t === 'c4' ? [0.0, -0.22, -0.3] : [0.085, 0.035, -0.2];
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
      // Waffe im Anschlag: Kopf leicht vor und zur Schulterstütze geneigt
      head.rotation.set(-c * 0.12 + p * 0.35 - (twist ? 0.16 : 0.05), -twist, twist ? -0.13 : 0);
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
        let tgt, hq = null;
        if (g) {
          // Hand greift die Waffe: Ausrichtung aus der Griffart, Handgelenk so, dass die Finger den Griff umschließen
          const u = g.userData, k = handPose(side, u, this.gunType);
          tgt = g.localToWorld(_w1.copy(side > 0 ? u.grip : u.fore).add(k.off).clone());
          hq = g.getWorldQuaternion(new THREE.Quaternion()).multiply(k.q);
          if (side < 0 && reloadK > 0.2) { tgt = chest.localToWorld(new THREE.Vector3(-0.05, -0.05 - reloadK * 0.1, -0.24)); hq = null; }
          if (side < 0 && k.free) { tgt = chest.localToWorld(new THREE.Vector3(-0.16, -0.12, -0.24)); hq = null; }
        } else tgt = chest.localToWorld(new THREE.Vector3(side * 0.24, -0.33, -0.05));
        chest.worldToLocal(tgt);
        const start = A.sh.position.clone();
        const pole = new THREE.Vector3(side * (side > 0 ? 0.7 : 0.45), -1, 0.3);
        const qL = solveIK(A.upper, A.lower, A.hand, start, tgt, 0.3, 0.28, pole);
        if (hq) A.hand.quaternion.copy(chest.getWorldQuaternion(new THREE.Quaternion()).multiply(qL).invert().multiply(hq));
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
    // Detailstufe nach Entfernung (vom Zoom bereinigt), mit etwas Spielraum gegen Hin- und Herspringen
    setDetail(d) {
      const L = this.lod || 0;
      const l = d > (L > 1 ? 22 : 24) ? 2 : d > (L > 0 ? 14 : 16) ? 1 : 0;
      if (l === L) return;
      this.lod = l;
      if (l < 2) for (const m of skins) m.geometry.setDrawRange(...m.geometry.userData[l ? 'far' : 'near']);
      this.showSkins();
    },
    // hinter Häusern verdeckt: Körper nicht zeichnen (der Schatten bleibt)
    setCulled(c) { if (c !== !!this.culled) { this.culled = c; this.showSkins(); } },
    showSkins() { const c = !!this.culled, f = this.lod === 2; for (const m of skins) m.visible = !c && !f; skins.dist.visible = !c && f; },
    dispose() {
      root.parent && root.parent.remove(root);
      gunHolder.clear(); // Waffengeometrien sind zwischengespeichert und werden weiterverwendet
      this.clearHits();
      // Körpernetze teilen sich zwischengespeicherte Puffer: nur die Hülle freigeben, nie die Puffer
      for (const m of skins) { root.remove(m); if (!gpuShadow) { m.geometry.attributes = {}; m.geometry.setIndex(null); m.geometry.dispose(); } }
      const sk = new Set(skins.map((m) => m.skeleton));
      root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.skeleton) sk.add(o.skeleton); } });
      for (const s of sk) s.dispose();
      flash.material.dispose();
    },
  };
  return ch;
}
