// Figuren und Waffenmodelle aus einfachen Grundkörpern.
import * as THREE from 'three';
import { WEAPONS } from './weapons.js';

const matCache = new Map();
function mat(color, rough = 0.8, metal = 0) {
  const k = color + ':' + rough + ':' + metal;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
  return matCache.get(k);
}
function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}
function rot(m, x, y, z) { m.rotation.set(x, y, z); return m; }
function cyl(r, len, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), m);
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}

// ---------------- Waffenmodelle (Lauf zeigt nach -Z) ----------------
const GUNSPECS = {
  pistol: { recv: 0.19, h: 0.05, barrel: 0.02, grip: true, slide: true },
  deagle: { recv: 0.25, h: 0.065, barrel: 0.03, grip: true, slide: true },
  elite: { recv: 0.2, h: 0.05, barrel: 0.02, grip: true, slide: true },
  shotgun: { recv: 0.3, h: 0.07, barrel: 0.45, stock: 0.28, pump: true, wood: true },
  autoshotgun: { recv: 0.32, h: 0.075, barrel: 0.4, stock: 0.26, pump: false },
  mac10: { recv: 0.2, h: 0.09, barrel: 0.06, mag: 0.14, grip: true, boxy: true },
  tmp: { recv: 0.22, h: 0.07, barrel: 0.08, mag: 0.14, grip: true, foregrip: true, suppr: 0.12 },
  mp5: { recv: 0.3, h: 0.07, barrel: 0.08, mag: 0.15, curved: true, stock: 0.2, grip: true },
  ump: { recv: 0.34, h: 0.08, barrel: 0.08, mag: 0.16, stock: 0.22, grip: true },
  p90: { recv: 0.45, h: 0.09, barrel: 0.04, topmag: true, grip: true, bullpup: true },
  galil: { recv: 0.36, h: 0.07, barrel: 0.3, mag: 0.18, curved: true, stock: 0.25, grip: true, wood: true },
  famas: { recv: 0.5, h: 0.08, barrel: 0.18, mag: 0.12, grip: true, handle: true, bullpup: true },
  ak: { recv: 0.36, h: 0.07, barrel: 0.32, mag: 0.2, curved: true, stock: 0.28, grip: true, wood: true },
  m4: { recv: 0.36, h: 0.075, barrel: 0.3, mag: 0.17, stock: 0.25, grip: true, rail: true },
  sg552: { recv: 0.36, h: 0.075, barrel: 0.22, mag: 0.17, stock: 0.26, grip: true, scope: 0.14 },
  aug: { recv: 0.5, h: 0.08, barrel: 0.2, mag: 0.12, grip: true, scope: 0.18, bullpup: true, green: true },
  scout: { recv: 0.36, h: 0.06, barrel: 0.5, stock: 0.3, grip: true, scope: 0.3, mag: 0.06, bolt: true },
  awp: { recv: 0.42, h: 0.08, barrel: 0.55, stock: 0.34, grip: true, scope: 0.34, mag: 0.1, bolt: true, green: true },
  g3: { recv: 0.42, h: 0.08, barrel: 0.4, stock: 0.32, grip: true, scope: 0.28, mag: 0.14 },
  sg550: { recv: 0.42, h: 0.08, barrel: 0.42, stock: 0.32, grip: true, scope: 0.28, mag: 0.14 },
  m249: { recv: 0.46, h: 0.11, barrel: 0.42, stock: 0.28, grip: true, box: true },
};

export function buildGun(id, silenced = false) {
  const def = WEAPONS[id];
  const g = new THREE.Group();
  const dark = mat(0x3a3a3c, 0.55, 0.25), metal = mat(0x55575c, 0.45, 0.35);
  const wood = mat(0x7a4d28, 0.8), poly = mat(0x2a2a2a, 0.85), green = mat(0x4b5a3a, 0.8);
  if (def.type === 'knife') {
    g.add(box(0.025, 0.035, 0.11, poly, 0, 0, 0.04));
    g.add(box(0.008, 0.03, 0.2, mat(0xb8bcc2, 0.25, 0.9), 0, 0.005, -0.11));
    g.add(box(0.06, 0.012, 0.012, metal, 0, 0, -0.015));
    g.userData.muzzle = new THREE.Vector3(0, 0, -0.2);
    return g;
  }
  if (def.type === 'grenade') {
    const col = id === 'he' ? 0x4d5a2e : id === 'flash' ? 0xb9bdb7 : 0x6b7684;
    const b = new THREE.Mesh(id === 'he' ? new THREE.SphereGeometry(0.04, 10, 8) : new THREE.CylinderGeometry(0.03, 0.03, 0.1, 10), mat(col, 0.6, 0.3));
    b.castShadow = true;
    g.add(b);
    g.add(box(0.015, 0.03, 0.03, metal, 0, 0.06, 0));
    g.userData.muzzle = new THREE.Vector3();
    return g;
  }
  if (def.type === 'c4') {
    g.add(box(0.16, 0.06, 0.12, mat(0x6b5a3a, 0.9)));
    g.add(box(0.07, 0.015, 0.05, mat(0x223322, 0.5), 0.03, 0.035, 0));
    g.add(box(0.04, 0.015, 0.03, mat(0x111111, 0.5), -0.04, 0.035, 0));
    g.userData.muzzle = new THREE.Vector3();
    return g;
  }
  const s = GUNSPECS[def.model] || GUNSPECS.pistol;
  const body = s.green ? green : dark;
  const furn = s.wood ? wood : poly;
  g.add(box(0.045, s.h, s.recv, body, 0, 0, 0));
  if (s.slide) g.add(box(0.04, 0.02, s.recv * 1.02, metal, 0, s.h / 2 + 0.008, -0.005));
  let front = -s.recv / 2;
  if (s.barrel > 0.03) {
    if (s.wood && !s.pump) g.add(box(0.05, 0.05, s.barrel * 0.55, wood, 0, -0.005, front - s.barrel * 0.27));
    g.add(cyl(0.011, s.barrel, metal, 0, 0.012, front - s.barrel / 2));
    if (s.pump) g.add(box(0.05, 0.04, 0.16, wood, 0, -0.02, front - s.barrel * 0.4));
    front -= s.barrel;
  }
  const supp = s.suppr || (silenced ? 0.14 : 0);
  if (supp) { g.add(cyl(0.02, supp, poly, 0, 0.012, front - supp / 2)); front -= supp; }
  if (s.grip) g.add(rot(box(0.035, 0.1, 0.045, furn, 0, -s.h / 2 - 0.045, s.bullpup ? -s.recv * 0.15 : s.recv * 0.22), 0.25, 0, 0));
  if (s.mag) {
    const m = box(0.03, s.mag, 0.05, s.wood ? mat(0x2b2b2b, 0.6, 0.4) : poly, 0, -s.h / 2 - s.mag / 2, s.bullpup ? s.recv * 0.3 : -s.recv * 0.15);
    if (s.curved) m.rotation.x = -0.3;
    g.add(m);
  }
  if (s.box) g.add(box(0.08, 0.09, 0.1, mat(0x404a35, 0.8), 0, -s.h / 2 - 0.045, -0.02));
  if (s.topmag) g.add(box(0.05, 0.025, s.recv * 0.7, mat(0x333333, 0.5, 0.2), 0, s.h / 2 + 0.012, 0));
  if (s.stock) g.add(box(0.04, s.h * 0.95, s.stock, furn, 0, -0.012, s.recv / 2 + s.stock / 2));
  if (s.scope) {
    g.add(cyl(0.022, s.scope, poly, 0, s.h / 2 + 0.035, -0.02));
    g.add(box(0.015, 0.03, 0.03, metal, 0, s.h / 2 + 0.012, -0.02));
  }
  if (s.rail) g.add(box(0.03, 0.012, s.recv * 0.8, metal, 0, s.h / 2 + 0.006, 0));
  if (s.handle) g.add(box(0.02, 0.03, s.recv * 0.6, poly, 0, s.h / 2 + 0.02, -0.02));
  if (s.foregrip) g.add(box(0.025, 0.06, 0.03, poly, 0, -s.h / 2 - 0.03, -s.recv * 0.4));
  g.userData.muzzle = new THREE.Vector3(0, 0.012, front - 0.02);
  return g;
}

// ---------------- Spielfiguren ----------------
const LOOK = {
  T: { pants: 0x5d5640, shirt: 0x7d6c4b, vest: 0x45402f, head: 0x2b2a28, skin: 0xb98d6c, accent: 0x8a2c22 },
  CT: { pants: 0x2f3b4c, shirt: 0x3c4d63, vest: 0x1f2834, head: 0x29313c, skin: 0xd0a282, accent: 0x6a8fb4 },
};

export function createCharacter(team) {
  const L = LOOK[team];
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const hips = new THREE.Group(); hips.position.y = 0.92; body.add(hips);
  const legMat = mat(L.pants, 0.9), bootMat = mat(0x1d1b18, 0.8);
  const mkLeg = (x) => {
    const leg = new THREE.Group(); leg.position.set(x, 0, 0);
    leg.add(box(0.16, 0.5, 0.18, legMat, 0, -0.25, 0));
    const knee = new THREE.Group(); knee.position.y = -0.48; leg.add(knee);
    knee.add(box(0.15, 0.4, 0.16, legMat, 0, -0.2, 0));
    knee.add(box(0.16, 0.08, 0.24, bootMat, 0, -0.4, -0.03));
    leg.userData.knee = knee;
    hips.add(leg);
    return leg;
  };
  const legL = mkLeg(-0.11), legR = mkLeg(0.11);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(box(0.44, 0.58, 0.24, mat(L.shirt, 0.9), 0, 0.29, 0));
  torso.add(box(0.46, 0.4, 0.28, mat(L.vest, 0.85), 0, 0.33, 0));
  if (team === 'T') torso.add(box(0.47, 0.06, 0.29, mat(L.accent, 0.9), 0, 0.12, 0));
  else torso.add(box(0.2, 0.08, 0.02, mat(L.accent, 0.6), 0, 0.42, -0.15));
  const head = new THREE.Group(); head.position.y = 0.6; torso.add(head);
  head.add(box(0.07, 0.06, 0.07, mat(L.skin, 0.8), 0, 0.03, 0));
  head.add(box(0.22, 0.25, 0.24, mat(team === 'T' ? L.head : L.skin, 0.85), 0, 0.17, 0));
  if (team === 'T') {
    head.add(box(0.2, 0.05, 0.02, mat(L.skin, 0.8), 0, 0.2, -0.121));
    head.add(box(0.06, 0.02, 0.01, mat(0x111111, 0.5), -0.05, 0.2, -0.132));
    head.add(box(0.06, 0.02, 0.01, mat(0x111111, 0.5), 0.05, 0.2, -0.132));
  } else {
    head.add(box(0.26, 0.11, 0.28, mat(L.head, 0.6, 0.2), 0, 0.31, 0.005));
    head.add(box(0.19, 0.05, 0.03, mat(0x111418, 0.2, 0.5), 0, 0.21, -0.125));
  }
  // Arme halten die Waffe vor der Brust
  const armMat = mat(L.shirt, 0.9), handMat = mat(team === 'T' ? 0x2b2a28 : 0x22252a, 0.9);
  const arms = new THREE.Group(); arms.position.set(0, 0.5, 0); torso.add(arms);
  const armR = new THREE.Group(); armR.position.set(0.25, 0, 0); arms.add(armR);
  armR.add(rot(box(0.11, 0.11, 0.34, armMat, -0.04, -0.12, -0.12), 0.6, 0.25, 0));
  armR.add(box(0.09, 0.09, 0.1, handMat, -0.13, -0.2, -0.32));
  const armLft = new THREE.Group(); armLft.position.set(-0.25, 0, 0); arms.add(armLft);
  armLft.add(rot(box(0.11, 0.11, 0.42, armMat, 0.1, -0.1, -0.2), 0.4, -0.45, 0));
  armLft.add(box(0.09, 0.09, 0.1, handMat, 0.2, -0.16, -0.45));
  const gunMount = new THREE.Group(); gunMount.position.set(0.12, -0.15, -0.3); arms.add(gunMount);
  const backpack = box(0.2, 0.18, 0.1, mat(0x6b5a3a, 0.9), 0, 0.3, 0.17);
  backpack.visible = false; torso.add(backpack);
  const kit = box(0.12, 0.08, 0.06, mat(0x203550, 0.7), 0.2, 0.05, 0.1);
  kit.visible = false; torso.add(kit);

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.isCharacter = true; } });
  const ch = {
    root, body, hips, legL, legR, torso, arms, head, gunMount, backpack, kit,
    gunId: null, phase: 0, deathT: 0,
    setWeapon(id, silenced) {
      const key = id + (silenced ? 's' : '');
      if (this.gunId === key) return;
      this.gunId = key;
      gunMount.clear();
      if (id) { const g = buildGun(id, silenced); gunMount.add(g); }
    },
    update(ent, dt) {
      root.position.copy(ent.pos);
      root.rotation.y = ent.yaw;
      if (!ent.alive) {
        this.deathT = Math.min(1, this.deathT + dt * 3.2);
        const e = 1 - Math.pow(1 - this.deathT, 3);
        body.rotation.x = e * (Math.PI / 2) * (ent.deathDir || 1);
        body.position.y = e * 0.14;
        hips.position.y = 0.92;
        return;
      }
      this.deathT = 0; body.rotation.x = 0; body.position.y = 0;
      const sp = Math.hypot(ent.vel.x, ent.vel.z);
      const frac = Math.min(1, sp / 6);
      this.phase += dt * sp * 1.9;
      const swing = Math.sin(this.phase) * 0.7 * frac;
      const c = ent.crouchAmt;
      hips.position.y = 0.92 - c * 0.42;
      legL.rotation.x = swing - c * 1.1; legR.rotation.x = -swing - c * 0.5;
      legL.userData.knee.rotation.x = Math.max(0, -swing) * 0.9 + c * 1.9;
      legR.userData.knee.rotation.x = Math.max(0, swing) * 0.9 + c * 1.4;
      torso.rotation.x = -c * 0.15;
      if (!ent.onGround) { legL.rotation.x = 0.5; legR.rotation.x = -0.2; legL.userData.knee.rotation.x = 0.9; }
      arms.rotation.x = ent.pitch * 0.85 + c * 0.15;
      head.rotation.x = ent.pitch * 0.4;
      backpack.visible = !!ent.hasBomb;
      kit.visible = !!ent.hasKit;
    },
    dispose() { root.parent && root.parent.remove(root); },
  };
  return ch;
}

// ---------------- Ego-Waffenmodell ----------------
export class ViewModel {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.01, 10);
    this.scene.add(new THREE.HemisphereLight(0xfff4e0, 0x8a7458, 2.2));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(1, 2, 1); this.scene.add(d);
    this.holder = new THREE.Group(); this.scene.add(this.holder);
    this.key = null; this.gun = null;
    this.bob = 0; this.kick = 0; this.swayX = 0; this.swayY = 0; this.knifeAnim = 0;
    const fm = new THREE.SpriteMaterial({ map: null, color: 0xffd38a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    this.flash = new THREE.Sprite(fm); this.flash.scale.set(0.18, 0.18, 1); this.flash.visible = false;
    this.flashUntil = 0;
  }
  setFlashTexture(t) { this.flash.material.map = t; this.flash.material.needsUpdate = true; }
  setWeapon(ent) {
    const id = ent.cur === 'primary' ? ent.primary.id : ent.cur === 'secondary' ? ent.secondary.id : ent.cur;
    const gun = ent.curGun();
    const sil = gun && (gun.silenced || gun.def.alwaysSilenced);
    const key = id + ':' + ent.team + ':' + (sil ? 1 : 0);
    if (key === this.key) return;
    this.key = key;
    this.holder.clear();
    const g = new THREE.Group();
    const model = buildGun(id, gun && gun.silenced);
    const def = WEAPONS[id];
    const L = LOOK[ent.team];
    const sleeve = mat(L.shirt, 0.9), glove = mat(ent.team === 'T' ? 0x2b2a28 : 0x22252a, 0.9);
    g.add(model);
    // Hände/Ärmel (laufen schräg nach unten aus dem Bild)
    g.add(box(0.055, 0.065, 0.08, glove, 0.0, -0.065, 0.05));
    g.add(rot(box(0.075, 0.075, 0.32, sleeve, 0.03, -0.19, 0.17), 0.95, -0.2, 0));
    if (def.type !== 'pistol' && def.type !== 'knife' && def.type !== 'grenade' && def.type !== 'c4') {
      g.add(box(0.055, 0.055, 0.075, glove, -0.01, -0.055, -0.2));
      g.add(rot(box(0.07, 0.07, 0.34, sleeve, -0.07, -0.2, -0.08), 1.15, 0.45, 0));
    } else if (def.type === 'pistol' || def.type === 'c4') {
      g.add(box(0.055, 0.055, 0.07, glove, -0.035, -0.075, 0.045));
      g.add(rot(box(0.075, 0.075, 0.32, sleeve, -0.1, -0.2, 0.16), 0.95, 0.45, 0));
    }
    g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    this.flash.position.copy(model.userData.muzzle);
    g.add(this.flash);
    this.base = def.type === 'pistol' ? new THREE.Vector3(0.13, -0.13, -0.32)
      : def.type === 'knife' ? new THREE.Vector3(0.16, -0.14, -0.3)
      : def.type === 'grenade' || def.type === 'c4' ? new THREE.Vector3(0.15, -0.15, -0.3)
      : new THREE.Vector3(0.13, -0.135, -0.36);
    g.scale.setScalar(0.85);
    this.gun = g;
    this.holder.add(g);
  }
  fire() { this.kick = 1; this.flashUntil = performance.now() + 45; this.flash.material.rotation = Math.random() * 6; }
  knife() { this.knifeAnim = 1; }
  update(dt, ent, now, mdx, mdy) {
    if (!this.gun) return;
    const sp = Math.hypot(ent.vel.x, ent.vel.z);
    const onG = ent.onGround ? 1 : 0;
    this.bob += dt * sp * 1.7 * onG;
    const bf = Math.min(1, sp / 6) * onG;
    this.swayX += (-mdx * 0.0006 - this.swayX) * Math.min(1, dt * 10);
    this.swayY += (mdy * 0.0006 - this.swayY) * Math.min(1, dt * 10);
    this.swayX = Math.max(-0.04, Math.min(0.04, this.swayX));
    this.swayY = Math.max(-0.04, Math.min(0.04, this.swayY));
    this.kick = Math.max(0, this.kick - dt * 12);
    this.knifeAnim = Math.max(0, this.knifeAnim - dt * 3.5);
    const def = ent.curDef();
    let lower = 0, rotX = 0, rotZ = 0;
    if (now < ent.switchEnd) { const t = (ent.switchEnd - now) / (def.draw || 0.6); lower = Math.min(1, t) * 0.25; rotX = -Math.min(1, t) * 0.8; }
    if (now < ent.reloadEnd && !def.shellReload) { const t = 1 - (ent.reloadEnd - now) / def.reload; const k = Math.sin(Math.min(1, t) * Math.PI); lower += k * 0.08; rotX -= k * 0.5; rotZ = k * 0.5; }
    if (now < ent.reloadEnd && def.shellReload) { rotZ = 0.25; lower += 0.02 + Math.sin(now * 12) * 0.01; }
    if (ent.throwAt && now < ent.throwAt + 0.3) { const t = Math.max(0, now - ent.throwAt + 0.25); rotX += Math.sin(Math.min(1, t * 2) * Math.PI) * 1.0; }
    const b = this.base;
    this.gun.position.set(
      b.x + Math.sin(this.bob) * 0.012 * bf + this.swayX,
      b.y - lower - Math.abs(Math.cos(this.bob)) * 0.01 * bf + this.swayY - (ent.crouchAmt * 0.01),
      b.z + this.kick * 0.035,
    );
    this.gun.rotation.set(rotX + this.kick * 0.1, this.swayX * 2, rotZ);
    if (this.knifeAnim > 0) {
      const k = Math.sin(this.knifeAnim * Math.PI);
      this.gun.rotation.set(-k * 0.4, k * 0.9, -k * 0.7);
      this.gun.position.x -= k * 0.12;
    }
    this.flash.visible = performance.now() < this.flashUntil;
  }
}
