// Visuelle Effekte: Leuchtspuren, Einschusslöcher, Partikel, Rauch, Explosionen.
import * as THREE from 'three';
import * as TX from './textures.js';

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.soft = TX.softSprite();
    this.smokeTex = TX.smokeSprite();
    // Leuchtspuren
    this.tracers = [];
    for (let i = 0; i < 40; i++) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
      const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0 }));
      l.frustumCulled = false; l.visible = false;
      scene.add(l);
      this.tracers.push({ line: l, life: 0 });
    }
    this.ti = 0;
    // Einschusslöcher
    const dm = new THREE.MeshBasicMaterial({ map: TX.decalTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const dg = new THREE.PlaneGeometry(0.12, 0.12);
    this.decals = [];
    for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(dg, dm); m.visible = false; scene.add(m); this.decals.push(m); }
    this.di = 0;
    this.scorchMat = new THREE.MeshBasicMaterial({ map: TX.scorchTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.scorches = [];
    // Partikel
    this.parts = [];
    for (let i = 0; i < 260; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.soft, transparent: true, depthWrite: false }));
      s.visible = false; scene.add(s);
      this.parts.push({ s, life: 0, max: 1, vel: new THREE.Vector3(), grow: 0, grav: 0, a0: 1 });
    }
    this.pi = 0;
    this.smokes = [];
    this.lights = [];
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffb060, 0, 8, 2); scene.add(l); this.lights.push({ l, life: 0, max: 1, peak: 0 }); }
    this.li = 0;
  }

  tracer(a, b) {
    const t = this.tracers[this.ti++ % this.tracers.length];
    const p = t.line.geometry.attributes.position.array;
    // Kurzes Stück der Leuchtspur
    const d = new THREE.Vector3().subVectors(b, a);
    const len = d.length();
    const start = Math.min(len, 1.2);
    p[0] = a.x + (d.x / len) * start; p[1] = a.y + (d.y / len) * start; p[2] = a.z + (d.z / len) * start;
    p[3] = b.x; p[4] = b.y; p[5] = b.z;
    t.line.geometry.attributes.position.needsUpdate = true;
    t.line.visible = true; t.life = 0.06; t.line.material.opacity = 0.55;
  }

  impact(x, y, z, nx, ny, nz, color = 0xcbb58c) {
    const m = this.decals[this.di++ % this.decals.length];
    m.position.set(x + nx * 0.01, y + ny * 0.01, z + nz * 0.01);
    m.lookAt(x + nx, y + ny, z + nz);
    m.rotateZ(Math.random() * 6);
    m.visible = true;
    for (let i = 0; i < 4; i++) this.particle(x, y, z, (nx + (Math.random() - 0.5)) * 1.5, (ny + Math.random()) * 1.5, (nz + (Math.random() - 0.5)) * 1.5, color, 0.12, 0.35, 0.5, 2, 0.8);
    if (Math.random() < 0.5) this.particle(x, y, z, nx * 4, ny * 4 + 1, nz * 4, 0xffd27a, 0.05, 0.08, 0, 10, 1);
  }

  blood(x, y, z, dir, headshot) {
    const n = headshot ? 10 : 6;
    for (let i = 0; i < n; i++) {
      this.particle(x, y, z, dir.x * 2 + (Math.random() - 0.5) * 2, dir.y * 2 + Math.random() * 1.5, dir.z * 2 + (Math.random() - 0.5) * 2, 0x8a0b0b, 0.12, 0.5, 0.25, 6, 0.9);
    }
  }

  particle(x, y, z, vx, vy, vz, color, size, life, grow = 0, grav = 0, alpha = 1) {
    const p = this.parts[this.pi++ % this.parts.length];
    p.s.position.set(x, y, z);
    p.vel.set(vx, vy, vz);
    p.s.material.color.setHex(color);
    p.s.material.opacity = alpha; p.a0 = alpha;
    p.s.scale.set(size, size, 1);
    p.s.material.blending = color === 0xffd27a || color === 0xffa040 ? THREE.AdditiveBlending : THREE.NormalBlending;
    p.s.visible = true; p.life = life; p.max = life; p.grow = grow; p.grav = grav;
  }

  flashLight(pos, intensity, dist, dur, color = 0xffb060) {
    const L = this.lights[this.li++ % this.lights.length];
    L.l.position.copy(pos); L.l.color.setHex(color); L.l.distance = dist;
    L.peak = intensity; L.life = dur; L.max = dur; L.l.intensity = intensity;
  }

  muzzle(pos) { this.flashLight(pos, 6, 6, 0.05, 0xffc070); }

  explosion(pos) {
    this.flashLight(pos, 60, 25, 0.4);
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 6;
      this.particle(pos.x, pos.y + 0.3, pos.z, Math.cos(a) * s, Math.random() * 5, Math.sin(a) * s, 0xffa040, 1.2, 0.5, 3, -1, 1);
    }
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 3;
      this.particle(pos.x, pos.y + 0.5, pos.z, Math.cos(a) * s, 1 + Math.random() * 2, Math.sin(a) * s, 0x4a4038, 1.5, 2.2, 2.5, -0.3, 0.7);
    }
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 3.5), this.scorchMat);
    sc.rotation.x = -Math.PI / 2; sc.position.set(pos.x, 0.025, pos.z);
    this.scene.add(sc); this.scorches.push(sc);
  }

  bigExplosion(pos) {
    this.flashLight(pos, 200, 60, 1.0);
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 14;
      this.particle(pos.x, pos.y + 0.5, pos.z, Math.cos(a) * s, Math.random() * 12, Math.sin(a) * s, 0xffa040, 3, 0.9, 6, -2, 1);
    }
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 5;
      this.particle(pos.x, pos.y + 1, pos.z, Math.cos(a) * s, 2 + Math.random() * 5, Math.sin(a) * s, 0x3a332c, 4, 4, 4, -0.5, 0.8);
    }
  }

  flashbang(pos) { this.flashLight(pos, 120, 30, 0.25, 0xffffff); }

  smoke(pos, duration) {
    const group = new THREE.Group();
    const sprites = [];
    for (let i = 0; i < 34; i++) {
      const m = new THREE.SpriteMaterial({ map: this.smokeTex, color: 0xb8b4ac, transparent: true, depthWrite: false, opacity: 0 });
      const s = new THREE.Sprite(m);
      const a = Math.random() * Math.PI * 2, r = Math.random() * 3.6;
      s.userData.target = new THREE.Vector3(Math.cos(a) * r, 0.6 + Math.random() * 2.6, Math.sin(a) * r);
      s.position.set(0, 0.3, 0);
      const sz = 3 + Math.random() * 2.5;
      s.scale.set(sz, sz, 1);
      m.rotation = Math.random() * 6;
      group.add(s); sprites.push(s);
    }
    group.position.copy(pos);
    this.scene.add(group);
    this.smokes.push({ group, sprites, t: 0, dur: duration });
  }

  clear() {
    for (const d of this.decals) d.visible = false;
    for (const s of this.scorches) this.scene.remove(s);
    this.scorches = [];
    for (const s of this.smokes) this.scene.remove(s.group);
    this.smokes = [];
    for (const p of this.parts) { p.s.visible = false; p.life = 0; }
  }

  update(dt) {
    for (const t of this.tracers) if (t.life > 0) { t.life -= dt; if (t.life <= 0) t.line.visible = false; }
    for (const p of this.parts) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) { p.s.visible = false; continue; }
      p.vel.y -= p.grav * dt;
      p.s.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.max(0, 1 - dt * 2));
      const sc = p.s.scale.x + p.grow * dt;
      p.s.scale.set(sc, sc, 1);
      p.s.material.opacity = p.a0 * (p.life / p.max);
    }
    for (const L of this.lights) if (L.life > 0) { L.life -= dt; L.l.intensity = Math.max(0, L.peak * (L.life / L.max)); }
    for (let i = this.smokes.length - 1; i >= 0; i--) {
      const s = this.smokes[i];
      s.t += dt;
      const fadeIn = Math.min(1, s.t / 1.5), fadeOut = Math.min(1, Math.max(0, (s.dur - s.t) / 3));
      for (const sp of s.sprites) {
        sp.position.lerp(sp.userData.target, Math.min(1, dt * 1.2));
        sp.material.opacity = 0.92 * fadeIn * fadeOut;
        sp.material.rotation += dt * 0.05;
      }
      if (s.t > s.dur) { this.scene.remove(s.group); this.smokes.splice(i, 1); }
    }
  }
}
