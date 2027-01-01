// Visuelle Effekte: Leuchtspuren, Einschusslöcher, Funken, Staub, Blut, Rauch, Explosionen.
import * as THREE from 'three';
import * as TX from './textures.js';
import { raycastWorld } from './map.js';
import { Puffs, fxU } from './puffs.js';
import { giAt } from './gi.js';
import { SUN_DIR } from './env.js';

const _c = new THREE.Color();
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _z = new THREE.Vector3(0, 0, 1);

export class Effects {
  constructor(scene, quality = 'high', gpu = false) {
    this.scene = scene; this.gpu = gpu;
    // große Wolken liegen in einer eigenen Szene: sie werden nach allem anderen in halber Auflösung gezeichnet
    this.fxScene = new THREE.Scene(); this.fxScene.matrixWorldAutoUpdate = false;
    this.quality = quality;
    this.soft = TX.softSprite();
    this.smokeTex = TX.smokeSprite();
    this.flameTex = TX.flameSprite();
    // Leuchtspuren: zwei gekreuzte Streifen, die mit Geschossgeschwindigkeit fliegen
    const tg = new THREE.PlaneGeometry(0.07, 1); tg.rotateX(Math.PI / 2); tg.translate(0, 0, -0.5);
    const tg2 = tg.clone(); tg2.rotateZ(Math.PI / 2);
    const tracerGeo = new THREE.BufferGeometry();
    {
      const a = tg.toNonIndexed(), b = tg2.toNonIndexed();
      const pos = new Float32Array(a.attributes.position.count * 3 * 2);
      pos.set(a.attributes.position.array, 0); pos.set(b.attributes.position.array, a.attributes.position.array.length);
      const uv = new Float32Array(a.attributes.uv.count * 2 * 2);
      uv.set(a.attributes.uv.array, 0); uv.set(b.attributes.uv.array, a.attributes.uv.array.length);
      tracerGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      tracerGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    const tracerMat = new THREE.MeshBasicMaterial({ map: this.tracerTexture(), color: new THREE.Color(0xffd890).multiplyScalar(3.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.tracers = [];
    for (let i = 0; i < 64; i++) {
      const m = new THREE.Mesh(tracerGeo, tracerMat.clone());
      m.visible = false; m.frustumCulled = false;
      scene.add(m);
      this.tracers.push({ m, from: new THREE.Vector3(), dir: new THREE.Vector3(), dist: 0, travelled: 0, life: 0 });
    }
    this.ti = 0;
    // Einschusslöcher / Blutflecken
    const holeMat = new THREE.MeshStandardMaterial({ map: TX.bulletHole(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 1 });
    const bloodMat = new THREE.MeshStandardMaterial({ map: TX.bloodSplat(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, roughness: 0.4 });
    const dg = new THREE.PlaneGeometry(1, 1);
    this.decals = [];
    for (let i = 0; i < 200; i++) { const m = new THREE.Mesh(dg, holeMat); m.visible = false; m.renderOrder = 1; scene.add(m); this.decals.push(m); }
    this.di = 0;
    this.bloods = [];
    for (let i = 0; i < 96; i++) { const m = new THREE.Mesh(dg, bloodMat); m.visible = false; m.renderOrder = 1; scene.add(m); this.bloods.push(m); }
    this.bi = 0;
    this.scorchMat = new THREE.MeshBasicMaterial({ map: TX.scorchTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.scorches = [];
    // Partikel: Wolken (weich, beleuchtet) und kleine Teile (Blut, Splitter, Tropfen)
    this.parts = [];
    const N = quality === 'low' ? 260 : 480;
    for (let i = 0; i < N; i++) this.parts.push({ p: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, max: 1, size: 1, r: 1, g: 1, b: 1, a: 0, a0: 1, rot: 0, spin: 0, grow: 0, grav: 0, drag: 2, add: 0, heat: 0, heat0: 0, cool: 1, tile: 0, lit: -1, ar: 0, ag: 0, ab: 0, big: false });
    this.pi = 0;
    this.small = new Puffs(scene, gpu, false);
    this.big = null; // entsteht in init(), wenn das Tiefenbild bekannt ist
    this._big = []; this._small = []; this.gi = [0, 0, 0, 0];
    // Funken als gestreckte Linien
    this.sparks = [];
    const sg = new THREE.BufferGeometry();
    this.sparkPos = new Float32Array(120 * 6);
    sg.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3));
    this.sparkLines = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: 0xffc060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.sparkLines.frustumCulled = false;
    scene.add(this.sparkLines);
    for (let i = 0; i < 120; i++) this.sparks.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 });
    this.si = 0;
    // Trümmer
    this.debris = [];
    this.debrisGeo = new THREE.BoxGeometry(0.04, 0.04, 0.04);
    this.debrisMat = new THREE.MeshStandardMaterial({ color: 0x8a7a62, roughness: 0.9 });
    this.smokes = [];
    this.lights = [];
    // wenige, dauerhaft vorhandene Lichter (an/aus nur über die Helligkeit → keine Shader-Neukompilierung)
    for (let i = 0; i < 2; i++) { const l = new THREE.PointLight(0xffb060, 0, 8, 2); scene.add(l); this.lights.push({ l, life: 0, max: 1, peak: 0 }); }
    this.li = 0;
    this.rings = [];
    this.ringMat = new THREE.MeshBasicMaterial({ map: this.soft, color: 0xffe0c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  }

  tracerTexture() {
    const c = document.createElement('canvas'); c.width = 16; c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.75, 'rgba(255,240,200,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,1)');
    g.fillStyle = gr; g.fillRect(0, 0, 16, 128);
    const gx = g.createLinearGradient(0, 0, 16, 0);
    gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 16, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  tracer(a, b) {
    const t = this.tracers[this.ti++ % this.tracers.length];
    t.dir.subVectors(b, a);
    t.dist = t.dir.length();
    if (t.dist < 2) return;
    t.dir.divideScalar(t.dist);
    t.from.copy(a).addScaledVector(t.dir, 0.6);
    t.travelled = 0; t.life = 1;
    t.m.visible = true;
    t.m.quaternion.setFromUnitVectors(_z, _v.copy(t.dir).negate());
    t.m.material.opacity = 1;
  }

  // kind: 'stone' | 'wood' | 'metal' | 'sand'
  impact(x, y, z, nx, ny, nz, color = 0xcbb58c, kind = 'stone') {
    const m = this.decals[this.di++ % this.decals.length];
    m.position.set(x + nx * 0.008, y + ny * 0.008, z + nz * 0.008);
    m.lookAt(x + nx, y + ny, z + nz);
    m.rotateZ(Math.random() * 6);
    const s = kind === 'wood' ? 0.07 : kind === 'metal' ? 0.05 : 0.09 + Math.random() * 0.03;
    m.scale.set(s, s, 1);
    m.visible = true;
    // Staubwolke
    const dust = kind === 'wood' ? 0x7a5c3a : kind === 'metal' ? 0x777777 : color;
    for (let i = 0; i < 3; i++) this.particle(x + nx * 0.05, y + ny * 0.05, z + nz * 0.05, nx * (0.6 + Math.random()) + (Math.random() - 0.5) * 0.5, ny * 0.8 + Math.random() * 0.6, nz * (0.6 + Math.random()) + (Math.random() - 0.5) * 0.5, dust, 0.15, 0.7 + Math.random() * 0.4, 0.9, 0.4, 0.55, this.smokeTex, 3);
    // Splitter
    const chips = kind === 'metal' ? 0 : 5;
    for (let i = 0; i < chips; i++) this.particle(x, y, z, nx * 2.5 + (Math.random() - 0.5) * 3, ny * 2.5 + Math.random() * 2.5, nz * 2.5 + (Math.random() - 0.5) * 3, kind === 'wood' ? 0x5a3e22 : 0x9a8a6a, 0.025, 0.6, 0, 9.8, 1, this.soft, 0.5);
    // Funken
    if (kind === 'metal' || Math.random() < 0.35) {
      const n = kind === 'metal' ? 8 : 3;
      for (let i = 0; i < n; i++) this.spark(x, y, z, nx * 4 + (Math.random() - 0.5) * 5, ny * 4 + Math.random() * 4, nz * 4 + (Math.random() - 0.5) * 5);
    }
  }

  spark(x, y, z, vx, vy, vz) {
    const s = this.sparks[this.si++ % this.sparks.length];
    s.p.set(x, y, z); s.v.set(vx, vy, vz); s.life = 0.18 + Math.random() * 0.25;
  }

  blood(x, y, z, dir, headshot) {
    const n = headshot ? 34 : 7;
    for (let i = 0; i < n; i++) {
      const f = headshot ? 1.3 + Math.random() * 1.6 : 1;
      const sp = headshot ? 2.6 : 1.6;
      this.particle(x, y, z, dir.x * 2.5 * f + (Math.random() - 0.5) * sp, dir.y * 2 * f + Math.random() * (headshot ? 2.2 : 1.2), dir.z * 2.5 * f + (Math.random() - 0.5) * sp, i & 1 ? 0x6a0606 : 0x830b0b, (headshot ? 0.05 : 0.05) + Math.random() * (headshot ? 0.06 : 0.04), headshot ? 0.7 : 0.45, 0.05, 9.8, 1, this.soft, 0.6);
    }
    // Blutnebel; beim Kopfschuss eine große Wolke nach hinten
    const mist = headshot ? 5 : 2;
    for (let i = 0; i < mist; i++) this.particle(x, y, z, dir.x * (headshot ? 1.8 : 1) + (Math.random() - 0.5) * 0.6, dir.y * 0.5 + (headshot ? Math.random() * 0.4 : 0), dir.z * (headshot ? 1.8 : 1) + (Math.random() - 0.5) * 0.6, 0x7a0a0a, headshot ? 0.28 : 0.18, headshot ? 0.6 : 0.35, headshot ? 1.4 : 0.8, 0, headshot ? 0.75 : 0.6, this.smokeTex, 4);
    // Blutspritzer an Wand / Boden dahinter
    _v.copy(dir).normalize();
    // Hauptspritzer in Schussrichtung, dazu bei Kopfschüssen ein paar gestreute Tropfen
    const tries = headshot ? 7 : 1;
    let any = false;
    for (let i = 0; i < tries; i++) {
      const sx = _v.x + (i ? (Math.random() - 0.5) * 0.6 : 0), sy = _v.y + (i ? (Math.random() - 0.45) * 0.5 : 0), sz = _v.z + (i ? (Math.random() - 0.5) * 0.6 : 0);
      const h = raycastWorld(x, y, z, sx, sy, sz, headshot ? 5.5 : 4.2);
      if (!h) continue;
      any = true;
      const fall = Math.max(0.55, 1 - h.dist / 6);
      this.placeBlood(h.x, h.y, h.z, h.nx, h.ny, h.nz, (headshot ? (i ? 0.4 + Math.random() * 0.35 : 1.3) : 0.75) * fall);
    }
    if (!any && (y < 1.2 || Math.random() < 0.5)) this.placeBlood(x + dir.x * 0.6, 0.0, z + dir.z * 0.6, 0, 1, 0, 0.5);
    // Kopfschuss: Tropfen auf dem Boden hinter dem Opfer
    if (headshot) for (let i = 0; i < 3; i++) {
      const d = 0.6 + Math.random() * 1.6;
      const fx = x + dir.x * d + (Math.random() - 0.5) * 0.5, fz = z + dir.z * d + (Math.random() - 0.5) * 0.5;
      const h = raycastWorld(fx, y, fz, 0, -1, 0, 4);
      if (h && h.ny > 0.8) this.placeBlood(h.x, h.y, h.z, 0, 1, 0, 0.3 + Math.random() * 0.3);
    }
  }

  placeBlood(x, y, z, nx, ny, nz, size) {
    const m = this.bloods[this.bi++ % this.bloods.length];
    m.position.set(x + nx * 0.01, y + ny * 0.01 + (ny > 0.9 ? 0.012 : 0), z + nz * 0.01);
    m.lookAt(x + nx, y + ny, z + nz);
    m.rotateZ(Math.random() * 6);
    const s = size * (0.7 + Math.random() * 0.6);
    m.scale.set(s, s, 1);
    m.visible = true;
  }

  // depthNode: Tiefenbild (WebGPU); ohne weiche Übergänge (Schnell) liegen die Wolken in der Hauptszene
  init(soft, depthNode = null) { this.big = new Puffs(soft ? this.fxScene : this.scene, this.gpu, soft, depthNode); }

  // Licht an einer Stelle: Sonne frei? Streulicht der Umgebung (gi.js)
  lightAt(x, y, z) {
    const g = giAt(x, y, z, this.gi), h = raycastWorld(x, Math.max(y, 0.1), z, SUN_DIR.x, SUN_DIR.y, SUN_DIR.z, 60), k = 0.12 + 0.24 * g[3];
    return { sun: !h || h.sky ? 1 : 0.04, r: g[0] * 0.35 + k * 0.92, g: g[1] * 0.35 + k, b: g[2] * 0.35 + k * 1.12 };
  }

  particle(x, y, z, vx, vy, vz, color, size, life, grow = 0, grav = 0, alpha = 1, map = this.soft, drag = 2, additive = false, light = null) {
    const p = this.parts[this.pi++ % this.parts.length];
    p.p.set(x, y, z); p.vel.set(vx, vy, vz);
    _c.setHex(color); p.r = _c.r; p.g = _c.g; p.b = _c.b;
    p.a = p.a0 = alpha; p.size = size; p.rot = Math.random() * 6; p.spin = (Math.random() - 0.5) * 0.8;
    p.add = additive || color === 0xffd27a || color === 0xffa040 ? 1 : 0;
    p.tile = map === this.smokeTex ? 0 : map === this.flameTex ? 1 : 2;
    p.heat = p.heat0 = 0; p.cool = 1; p.lit = -1;
    p.big = p.tile < 2 || size > 0.4;
    if (p.tile === 0) { const L = light || this.lightAt(x, y, z); p.lit = L.sun; p.ar = L.r; p.ag = L.g; p.ab = L.b; }
    if (p.add) { p.r *= 2.2; p.g *= 2.2; p.b *= 2.2; }
    p.life = life; p.max = life; p.grow = grow; p.grav = grav; p.drag = drag;
    return p;
  }

  flashLight(pos, intensity, dist, dur, color = 0xffb060) {
    const L = this.lights[this.li++ % this.lights.length];
    L.l.position.copy(pos); L.l.color.setHex(color); L.l.distance = dist;
    L.peak = intensity; L.life = dur; L.max = dur; L.l.intensity = intensity;
  }

  muzzle(pos) {
    this.flashLight(pos, 8, 7, 0.05, 0xffc070);
    this.particle(pos.x, pos.y, pos.z, 0, 0.3, 0, 0x9a948a, 0.12, 0.6, 0.6, -0.2, 0.25, this.smokeTex, 2);
  }

  ring(pos, maxR, dur) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.6, 1, 48), this.ringMat.clone());
    m.rotation.x = -Math.PI / 2; m.position.copy(pos); m.position.y += 0.2;
    this.scene.add(m);
    this.rings.push({ m, t: 0, dur, maxR });
  }

  throwDebris(pos, n, speed, mat = this.debrisMat, size = 1, floor = 0.03, spread = 0) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(this.debrisGeo, mat);
      m.position.copy(pos); m.position.y += spread ? (Math.random() - 0.3) * spread : 0.3;
      if (spread) { m.position.x += (Math.random() - 0.5) * spread; m.position.z += (Math.random() - 0.5) * spread; }
      const s = (0.5 + Math.random()) * size;
      m.scale.set(s, s * 0.6, s * (mat === this.debrisMat ? 1 : 0.3 + Math.random()));
      m.castShadow = false;
      this.scene.add(m);
      const a = Math.random() * Math.PI * 2;
      this.debris.push({ m, v: new THREE.Vector3(Math.cos(a) * speed * Math.random(), (spread ? 1 : 3) + Math.random() * speed, Math.sin(a) * speed * Math.random()), w: new THREE.Vector3(Math.random() * 10, Math.random() * 10, 0), t: 0, floor });
    }
  }
  // Wasserspritzer (Schritt, Landung, Einschlag)
  splash(x, y, z, strength = 1) {
    const n = Math.round(4 + strength * 8);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 0.25 * strength;
      this.particle(x + Math.cos(a) * r, y, z + Math.sin(a) * r, Math.cos(a) * (0.4 + Math.random()) * strength, 1.5 + Math.random() * 2.2 * strength, Math.sin(a) * (0.4 + Math.random()) * strength,
        0xcfe4ee, 0.05 + Math.random() * 0.05, 0.45 + Math.random() * 0.3, 0.2, 9.8, 0.7, this.soft, 0.6);
    }
    this.particle(x, y + 0.05, z, 0, 0.2, 0, 0xe8f2f6, 0.25 * strength + 0.15, 0.5, 1.6, 0, 0.35, this.smokeTex, 3);
  }

  // Feuerball, der zu dunklem Rauch abkühlt, dazu aufsteigende Säule und Staubring am Boden
  blast(pos, k, n) {
    const L = this.lightAt(pos.x, pos.y + 1, pos.z), rnd = () => Math.random() - 0.5, cols = [0x5a524a, 0x6b6157, 0x4a443e];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, e = Math.random(), s = (1.5 + Math.random() * 4.5) * k, up = 0.5 + e * 4.5 * k;
      const p = this.particle(pos.x + rnd() * 0.5 * k, pos.y + 0.4 * k, pos.z + rnd() * 0.5 * k, Math.cos(a) * s * (1 - e * 0.5), up, Math.sin(a) * s * (1 - e * 0.5), cols[i % 3], (1.1 + Math.random() * 0.8) * k, 1.5 + Math.random() * 1.5 + k * 0.6, 1.1 * k, -0.35, 0.92, this.smokeTex, 3.2, false, L);
      p.heat = p.heat0 = 0.75 + Math.random() * 0.35; p.cool = 0.28 + Math.random() * 0.3 + k * 0.1;
      p.lit = L.sun * (0.55 + 0.6 * e);
    }
    for (let i = 0; i < n * 0.45; i++) {
      const h = Math.random();
      const p = this.particle(pos.x + rnd() * 0.8 * k, pos.y + (0.5 + h) * k, pos.z + rnd() * 0.8 * k, rnd() * 1.2 * k, (1.2 + h * 2.6) * k, rnd() * 1.2 * k, 0x756a5e, 1.5 * k, 3 + Math.random() * 1.6 + k, 1.25 * k, -0.25, 0.72, this.smokeTex, 1.1, false, L);
      p.lit = L.sun * (0.5 + 0.6 * h);
    }
    const ring = Math.round(n * 0.7);
    for (let i = 0; i < ring; i++) {
      const a = (i + Math.random()) / ring * 6.283, s = (6 + Math.random() * 3) * k;
      this.particle(pos.x + Math.cos(a) * 0.5, Math.max(0.3, pos.y + 0.2), pos.z + Math.sin(a) * 0.5, Math.cos(a) * s, 0.3 + Math.random() * 0.5, Math.sin(a) * s, 0xb7a68a, 0.7 * k, 1.5 + Math.random() * 0.9, 1.5 * k, -0.05, 0.5, this.smokeTex, 3, false, L);
    }
  }

  explosion(pos) {
    this.flashLight(pos, 90, 26, 0.5);
    this.blast(pos, 1, 24);
    for (let i = 0; i < 7; i++) this.particle(pos.x, pos.y + 0.4, pos.z, (Math.random() - 0.5) * 7, Math.random() * 4, (Math.random() - 0.5) * 7, 0xffb060, 1.5 + Math.random(), 0.16 + Math.random() * 0.12, 8, 0, 1, this.flameTex, 4, true);
    for (let i = 0; i < 40; i++) this.spark(pos.x, pos.y + 0.3, pos.z, (Math.random() - 0.5) * 22, Math.random() * 14, (Math.random() - 0.5) * 22);
    this.throwDebris(pos, 14, 6);
    this.ring(pos, 7, 0.4);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), this.scorchMat);
    sc.rotation.x = -Math.PI / 2; sc.rotation.z = Math.random() * 6; sc.position.set(pos.x, Math.max(0.03, pos.y - 0.05) + 0.01, pos.z);
    this.scene.add(sc); this.scorches.push(sc);
  }

  bigExplosion(pos) {
    this.flashLight(pos, 300, 70, 1.2);
    this.blast(pos, 2.7, 64);
    for (let i = 0; i < 16; i++) this.particle(pos.x, pos.y + 1, pos.z, (Math.random() - 0.5) * 20, Math.random() * 12, (Math.random() - 0.5) * 20, 0xffa850, 4 + Math.random() * 2, 0.3 + Math.random() * 0.25, 14, 0, 1, this.flameTex, 3, true);
    for (let i = 0; i < 80; i++) this.spark(pos.x, pos.y + 0.5, pos.z, (Math.random() - 0.5) * 40, Math.random() * 28, (Math.random() - 0.5) * 40);
    this.throwDebris(pos, 30, 12);
    this.ring(pos, 22, 0.7);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), this.scorchMat);
    sc.rotation.x = -Math.PI / 2; sc.position.set(pos.x, Math.max(0.03, pos.y - 0.05) + 0.012, pos.z);
    this.scene.add(sc); this.scorches.push(sc);
  }

  flashbang(pos) {
    this.flashLight(pos, 160, 32, 0.3, 0xffffff);
    this.particle(pos.x, pos.y, pos.z, 0, 0, 0, 0xffffff, 2.5, 0.15, 10, 0, 1, this.soft, 0, true);
    for (let i = 0; i < 16; i++) this.spark(pos.x, pos.y, pos.z, (Math.random() - 0.5) * 16, Math.random() * 10, (Math.random() - 0.5) * 16);
    for (let i = 0; i < 6; i++) this.particle(pos.x, pos.y, pos.z, (Math.random() - 0.5), Math.random() * 0.5, (Math.random() - 0.5), 0xdedad2, 0.8, 2.5, 0.7, -0.05, 0.5, this.smokeTex, 1.5);
  }

  smoke(pos, duration) {
    const sprites = [], n = this.quality === 'low' ? 30 : 48, L = this.lightAt(pos.x, pos.y + 2.2, pos.z);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 3.8, y = 0.5 + Math.random() * 2.8;
      const t = new THREE.Vector3(pos.x + Math.cos(a) * r, pos.y + y, pos.z + Math.sin(a) * r);
      // Selbstschatten: was tief in der Wolke auf der sonnenabgewandten Seite liegt, bleibt dunkler
      const toSun = (Math.cos(a) * r * SUN_DIR.x + (y - 1.9) * SUN_DIR.y * 1.6 + Math.sin(a) * r * SUN_DIR.z) / 3.4, sh = Math.max(0.08, Math.min(1, 0.45 + toSun * 0.8));
      const g = 0.74 + Math.random() * 0.1, am = 0.7 + 0.3 * sh;
      sprites.push({ p: new THREE.Vector3(pos.x, pos.y + 0.3, pos.z), target: t, base: 3.2 + Math.random() * 2.6, spin: (Math.random() - 0.5) * 0.12, rot: Math.random() * 6, size: 0.5, r: g, g: g * 0.985, b: g * 0.96, a: 0, add: 0, heat: 0, tile: 0, lit: L.sun * sh, ar: L.r * am, ag: L.g * am, ab: L.b * am });
    }
    this.smokes.push({ sprites, t: 0, dur: duration });
  }

  clear() {
    for (const d of this.decals) d.visible = false;
    for (const d of this.bloods) d.visible = false;
    for (const s of this.scorches) this.scene.remove(s);
    this.scorches = [];
    this.smokes = [];
    for (const d of this.debris) this.scene.remove(d.m);
    this.debris = [];
    for (const p of this.parts) p.life = 0;
    for (const s of this.sparks) s.life = 0;
  }

  update(dt) {
    // Leuchtspuren
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.travelled += dt * 300;
      const len = Math.min(6, t.travelled);
      const head = Math.min(t.dist, t.travelled);
      if (t.travelled - len > t.dist) { t.life = 0; t.m.visible = false; continue; }
      t.m.position.copy(t.from).addScaledVector(t.dir, head);
      // mit der Entfernung breiter, damit weit entfernte Spuren sichtbar bleiben
      const w = this.camPos ? Math.max(0.7, Math.min(4, t.m.position.distanceTo(this.camPos) / 22)) : 1;
      t.m.scale.set(w, w, Math.max(0.05, Math.min(len, head)));
    }
    // Funken
    const sp = this.sparkPos;
    for (let i = 0; i < this.sparks.length; i++) {
      const s = this.sparks[i];
      const o = i * 6;
      if (s.life > 0) {
        s.life -= dt;
        s.v.y -= 9.8 * dt;
        s.p.addScaledVector(s.v, dt);
        if (s.p.y < 0.02) { s.p.y = 0.02; s.v.y *= -0.35; s.v.x *= 0.6; s.v.z *= 0.6; }
        sp[o] = s.p.x; sp[o + 1] = s.p.y; sp[o + 2] = s.p.z;
        sp[o + 3] = s.p.x - s.v.x * 0.02; sp[o + 4] = s.p.y - s.v.y * 0.02; sp[o + 5] = s.p.z - s.v.z * 0.02;
      } else { sp[o] = sp[o + 3] = 0; sp[o + 1] = sp[o + 4] = -100; sp[o + 2] = sp[o + 5] = 0; }
    }
    this.sparkLines.geometry.attributes.position.needsUpdate = true;
    // Partikel
    for (const p of this.parts) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vel.y -= p.grav * dt;
      p.p.addScaledVector(p.vel, dt);
      if (p.p.y < 0.02 && p.grav > 0) { p.p.y = 0.02; p.vel.set(0, 0, 0); }
      p.vel.multiplyScalar(Math.max(0, 1 - dt * p.drag));
      p.size += p.grow * dt;
      p.rot += p.spin * dt;
      p.a = p.a0 * Math.min(1, p.life / p.max * 1.6);
      if (p.heat0) p.heat = Math.max(0, p.heat0 * (1 - (p.max - p.life) / p.cool));
    }
    // Trümmer
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.t += dt;
      const fl = d.floor ?? 0.03;
      if (d.m.position.y > fl) {
        d.v.y -= 9.8 * dt;
        d.m.position.addScaledVector(d.v, dt);
        d.m.rotation.x += d.w.x * dt; d.m.rotation.y += d.w.y * dt;
      } else d.m.position.y = fl;
      if (d.t > 6) { this.scene.remove(d.m); this.debris.splice(i, 1); }
    }
    // Druckwelle
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.t += dt;
      const k = r.t / r.dur;
      const s = 0.5 + k * r.maxR;
      r.m.scale.set(s, s, s);
      r.m.material.opacity = Math.max(0, 0.6 * (1 - k));
      if (k >= 1) { this.scene.remove(r.m); r.m.geometry.dispose(); r.m.material.dispose(); this.rings.splice(i, 1); }
    }
    for (const L of this.lights) if (L.life > 0) { L.life -= dt; const k = Math.max(0, L.life / L.max); L.l.intensity = L.peak * k * k; }
    // Rauchgranaten
    for (let i = this.smokes.length - 1; i >= 0; i--) {
      const s = this.smokes[i];
      s.t += dt;
      const fadeIn = Math.min(1, s.t / 1.2), fadeOut = Math.min(1, Math.max(0, (s.dur - s.t) / 3));
      const grow = Math.min(1, s.t / 2.5);
      for (const e of s.sprites) {
        e.p.lerp(e.target, Math.min(1, dt * 1.1));
        e.p.y += Math.sin(s.t * 0.4 + e.base) * dt * 0.03;
        e.size = e.base * (0.25 + 0.75 * grow) * (1 + (1 - fadeOut) * 0.3);
        e.a = 0.92 * fadeIn * fadeOut;
        e.rot += dt * e.spin;
      }
      if (s.t > s.dur) this.smokes.splice(i, 1);
    }
  }

  // vor dem Zeichnen: sichtbare Wolken sortiert in die Puffer schreiben
  draw(cam, fog) {
    const B = this._big, S = this._small; B.length = S.length = 0;
    for (const p of this.parts) if (p.life > 0) (p.big ? B : S).push(p);
    for (const s of this.smokes) for (const e of s.sprites) if (e.a > 0.004) B.push(e);
    if (this.warm) { const q = { p: cam.position.clone(), size: 0, r: 0, g: 0, b: 0, a: 0, rot: 0, add: 0, heat: 0, tile: 0, lit: 0, ar: 0, ag: 0, ab: 0 }; B.push(q); S.push(q); }
    fxU.sunV.value.copy(SUN_DIR).transformDirection(cam.matrixWorldInverse);
    fxU.nf.value.set(cam.near, cam.far);
    if (fog) fxU.fog.value.set(fog.color.r, fog.color.g, fog.color.b, fog.density);
    this.small.write(S, cam.position); this.big.write(B, cam.position);
  }
  get active() { return this.big.n > 0; }
}
