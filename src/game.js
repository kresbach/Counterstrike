// Spielablauf: Runden, Geld, Bombe, Treffer, Granaten, Rendering.
import * as THREE from 'three';
import { CELL, ROUND, MONEY, BOT_NAMES, PLAYER_R, U, GRAVITY } from './config.js';
import {
  raycastWorld, lineOfSight, roofAt, walkable, findPath, W as MAP_W, H as MAP_H, ROOF_H, pointInSolid, SITES, siteAt, SPAWNS, inBuyZone, T_ROUTES, CT_HOLDS, cellH, floorBelow, heightAtWorld, loadMap, MAP, cellAt,
} from './map.js';
import { WEAPONS, EQUIP, newGun } from './weapons.js';
import { Entity } from './entity.js';
import { BotBrain } from './bot.js';
import { createCharacter, setGpuShadow, SHADOW_LAYER } from './characters.js';
import { Tactics } from './tactics.js';
import { BotMemory } from './memory.js';
import { t, addTexts } from './i18n.js';
import { Voice } from './voice.js';
import { ViewModel, buildGun } from './guns.js';
import { createSky, makeEnvironment, createLights, createComposer, createDust, createBlobs, SUN_DIR } from './env.js';
import { setAnisotropy, snowLayer } from './textures.js';
import { setRealismQuality, setRealismGpu } from './realism.js';
import { createGpuPost, watchGpu, checkFrame } from './gpu.js';
import { buildWorld } from './world.js';
import { setSsr } from './ssr.js';
import { GiLight, GiLightNode, giAt, giEye } from './gi.js';
import { Effects } from './effects.js';
import { HUD } from './hud.js';
import { Sound } from './audio.js';
import { Stats } from './stats.js';
import { Props } from './props.js';
import { KillCam, KC } from './killcam.js';
import { ShadowCache } from './shadowcache.js';
import { updateOcclusion, boxHidden } from './occlusion.js';

const _gi = [0, 0, 0, 0];
const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4(), _bx = new THREE.Box3();
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
const HIT_MULT = { head: 4, chest: 1, stomach: 1.25, legs: 0.75 };
// Team-Deathmatch: Spieldauer, Wiedereinstieg, Schutz nach dem Erscheinen, Zeit für die Waffenwahl
export const DM = { time: 600, respawn: 2.2, respawnPlayer: 4.8, protect: 1.6, pick: 12 };
// Waffen der Bots im Deathmatch (Gewichtung über Wiederholung)
const DM_BOT_GUNS = { T: ['ak47', 'ak47', 'ak47', 'galil', 'sg552', 'awp', 'mp5', 'p90', 'm3', 'deagle'], CT: ['m4a1', 'm4a1', 'm4a1', 'famas', 'aug', 'awp', 'mp5', 'p90', 'xm1014', 'deagle'] };

export class Game {
  constructor(canvas, opts, gpuRenderer = null) {
    this.opts = opts;
    loadMap(opts.map || 'oase');
    this.mapId = opts.map || 'oase'; this.startedAt = performance.now();
    if (opts.freeze != null) ROUND.freeze = Math.max(1, Math.min(30, +opts.freeze || 10));
    this.canvas = canvas;
    this.now = 0;
    const Q = this.quality = opts.gfx === 'low' || opts.gfx === 'ultra' ? opts.gfx : 'high';
    this.gpu = !!gpuRenderer;
    this.gpuWatch = this.gpu ? watchGpu(gpuRenderer) : null;
    this.renderer = gpuRenderer || new THREE.WebGLRenderer({ canvas, antialias: Q === 'low', powerPreference: 'high-performance', stencil: false });
    this.basePR = Math.min(devicePixelRatio, Q === 'ultra' ? 2 : Q === 'high' ? 1.25 : 1);
    // feste Renderauflösung (Menü) oder automatisch an die Bildrate angepasst
    this.fixedRes = [1, 0.75, 0.5].includes(+opts.res) ? +opts.res : 0;
    // feste Stufen beziehen sich auf die volle Bildschirmauflösung (Retina: 100 % = 2-fache Pixeldichte)
    const dpr = devicePixelRatio || 1;
    this.renderer.setPixelRatio(this.fixedRes ? Math.max(0.5, dpr * this.fixedRes) : this.basePR);
    this.perfEl = opts.fps ? document.getElementById('perf') : null;
    if (this.perfEl) this.perfEl.classList.remove('hidden');
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.renderer.shadowMap.enabled = Q !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // Schatten-Cache: nur neu zeichnen, wenn sich die Schattenkamera oder ein nahes Objekt bewegt hat
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.autoClear = false;
    setAnisotropy(Q === 'low' ? 2 : Math.min(16, this.gpu ? this.renderer.getMaxAnisotropy() : this.renderer.capabilities.getMaxAnisotropy()));
    setRealismQuality(Q); setRealismGpu(this.gpu); setSsr(Q === 'ultra', this.gpu);
    this.scene = new THREE.Scene();
    // exponentieller Dunst: entfernte Gebäude verblassen natürlich (Luftperspektive)
    this.scene.fog = new THREE.FogExp2(...(MAP.fog || [0xd6cab4, 0.0026]));
    this.camera = new THREE.PerspectiveCamera(74, 1, 0.05, 1500);
    this.baseFov = 74;
    this.sky = createSky(this.gpu, !this.gpu && Q !== 'low');
    this.scene.add(this.sky);
    this.scene.environment = makeEnvironment(this.renderer);
    this.scene.environmentIntensity = 0.55;
    this.lights = createLights(this.scene, Q);
    setGpuShadow(this.gpu);
    if (this.gpu) {
      // three.js kopiert vor jedem Schattendurchgang die Ebenen der Hauptkamera; die Schattenkörper-Ebene muss dabei erhalten bleiben
      const ly = this.lights.sun.shadow.camera.layers, bit = 1 << SHADOW_LAYER; let m = 1;
      Object.defineProperty(ly, 'mask', { get: () => m | bit, set: (v) => { m = v; } });
    }
    this.lights.follow(new THREE.Vector3(60, 0, 64));
    this.world = buildWorld(this.scene, Q) || {};
    if (this.gpu) { this.renderer.library.addLight(GiLightNode, GiLight); this.scene.add(new GiLight()); }
    this.props = new Props(this, this.scene);
    this.shadowBump = 0;
    // Schneefall: drei durchsichtige Zylinder um die Kamera mit nach unten wandernder Flockentextur
    this.snow = null;
    if (MAP.theme === 'schnee') {
      this.snow = new THREE.Group();
      [[5, 1.4, 0.9, 1], [10, 1.0, 0.7, 2], [18, 0.75, 0.55, 3]].forEach(([r, speed, op, seed]) => {
        const tex = snowLayer(seed); tex.repeat.set(Math.round(r * 0.9), 2);
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 14, 24, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        m.userData.speed = speed; m.renderOrder = 5; m.frustumCulled = false;
        this.snow.add(m);
      });
      this.scene.add(this.snow);
    }
    // weiche Kontaktschatten unter Figuren (ein einziger Zeichenaufruf)
    this.blobs = Q === 'low' ? null : createBlobs(this.scene);
    this.dust = Q === 'low' ? null : createDust(this.scene);
    this.effects = new Effects(this.scene, Q, this.gpu);
    if (!this.gpu || Q === 'low') this.effects.init(Q !== 'low');
    this.effects.camPos = this.camera.position;
    this.viewmodel = new ViewModel();
    this.viewmodel.setEnvironment(this.scene.environment);
    if (this.gpu) this.lights.sun.shadow.autoUpdate = false;
    this.shadowCache = Q === 'low' ? null : new ShadowCache(this);
    this.shadowSig = null; this.shadowAt = -1; this.shadowFrame = -9;
    this.post = Q === 'low' || this.gpu ? null : createComposer(this.renderer, this.scene, this.camera, this.viewmodel.scene, this.viewmodel.camera, Q, this.sky, this.effects);
    this.hud = new HUD(this);
    this.entities = [];
    this.drops = [];
    this.grenades = [];
    this.smokes = [];
    this.tactics = new Tactics(this);
    this.spotted = new Map();
    this.score = { T: 0, CT: 0 };
    this.lossStreak = { T: 0, CT: 0 };
    this.roundNum = 1;
    this.phase = 'freeze'; this.phaseEnd = 0;
    this.bomb = { state: 'none', pos: new THREE.Vector3(), mesh: null, site: null };
    this.bombMesh = buildGun('c4', { world: true }); this.bombMesh.scale.setScalar(1.25); this.bombMesh.visible = false;
    // Bombenlicht direkt in der Szene (nie unsichtbar schalten: sonst werden alle Shader neu übersetzt)
    this.bombLight = new THREE.PointLight(0xff2000, 0, 4); this.scene.add(this.bombLight);
    this.scene.add(this.bombMesh);
    this.specIdx = 0; this.specTarget = null;
    this.mouseDX = 0; this.mouseDY = 0;
    this.aimedEntity = null;
    this.paused = false; this.over = false;
    this.dm = opts.mode === 'dm';
    this.kc = new KillCam(this);
    this.setupTeams();
    // WebGPU: Nachbearbeitung erst nach dem Aufbau aller Figuren anlegen
    if (this.gpu && Q !== 'low') {
      this.post = createGpuPost(this.renderer, this.scene, this.camera, this.viewmodel.scene, this.viewmodel.camera, Q, SUN_DIR, this.effects);
      // Durchgänge in Zwischenpuffer müssen Farbe und Tiefe selbst löschen; Ego-Waffe vor transparentem Grund
      this.renderer.autoClear = true;
      this.renderer.setClearColor(0x000000, 0);
    }
    this.resize();
    // WebGL: Shader werden in main.js asynchron vorbereitet (prewarmGL), parallel im Treiber
    addEventListener('resize', () => this.resize());
  }

  // Dynamische Auflösung („Auto“): Ziel sind flüssige 60 Bilder/s. Gezählt werden verpasste Bilder
  // (länger als 20 ms ≈ unter 50 fps). Häufen sie sich, sinkt die Renderauflösung sofort um eine Stufe;
  // läuft es mehrere Fenster lang praktisch ohne Aussetzer, geht sie wieder eine Stufe hoch.
  adaptResolution(dt) {
    const a = this.adapt || (this.adapt = { t: 0, n: 0, miss: 0, good: 0, scale: this.fixedRes || 1, blockUp: 0, raisedAt: -99, cool: 0 });
    if (dt <= 0) return;
    this.updatePerf(dt);
    if (this.fixedRes) return;
    if (dt > 0.25) return; // Ladehänger, Tabwechsel: nicht werten
    a.t += dt; a.n++;
    if (dt > 0.02) a.miss++;
    if (a.t < 2) return;
    const missRate = a.miss / a.n, fps = a.n / a.t;
    a.t = 0; a.n = 0; a.miss = 0;
    if (this.now < a.cool) return; // nach einer Umschaltung kurz abwarten
    const steps = [1, 0.875, 0.75, 0.625, 0.5];
    const minScale = this.quality === 'ultra' ? 0.625 : 0.5;
    let idx = steps.indexOf(a.scale); if (idx < 0) idx = 0;
    let next = idx;
    if (missRate > 0.12 || fps < 50) {
      // deutlich zu langsam: bei sehr wenigen Bildern gleich zwei Stufen
      next = Math.min(steps.length - 1, idx + (fps < 35 ? 2 : 1));
      while (steps[next] < minScale) next--;
      a.good = 0;
      // Hochschalten ist gerade gescheitert: eine Minute nicht erneut versuchen (kein Pendeln)
      if (this.now - a.raisedAt < 8) a.blockUp = this.now + 60;
    } else if (missRate < 0.015 && fps > 57) {
      a.good++;
      if (a.good >= 3 && idx > 0 && this.now > a.blockUp) { next = idx - 1; a.good = 0; a.raisedAt = this.now; }
    } else a.good = 0;
    if (next !== idx) {
      a.scale = steps[next];
      a.cool = this.now + 1;
      this.renderer.setPixelRatio(this.basePR * a.scale);
      this.resize();
    }
  }
  // Leistungsanzeige (Menüoption): Bildrate, langsamstes Bild, Renderauflösung
  updatePerf(dt) {
    const el = this.perfEl;
    if (!el) return;
    const p = this.perf || (this.perf = { t: 0, n: 0, max: 0 });
    p.t += dt; p.n++; p.max = Math.max(p.max, dt);
    if (p.t < 0.5) return;
    const c = this.renderer.domElement;
    el.textContent = `${Math.round(p.n / p.t)} fps · ${(p.t / p.n * 1000).toFixed(1)} ms (max ${(p.max * 1000).toFixed(0)}) · ${c.width}×${c.height} · ${Math.round(this.adapt.scale * 100)} %`;
    p.t = 0; p.n = 0; p.max = 0;
  }

  // Alle Shader vorab übersetzen, damit es im Spiel nicht hakt
  prewarm() {
    const hidden = [];
    this.viewmodel.warm(true);
    this.scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    try {
      this.renderer.compile(this.scene, this.camera);
      this.effects.warm = true; this.effects.draw(this.camera, this.scene.fog);
      if (this.post) this.post.render(0.016);
      else this.renderer.render(this.scene, this.camera);
    } catch (err) { console.warn(err); }
    this.effects.warm = false;
    for (const o of hidden) o.visible = false;
    this.renderer.compile(this.viewmodel.scene, this.viewmodel.camera);
    this.viewmodel.warm(false);
  }

  // WebGL: Shader parallel übersetzen lassen (KHR_parallel_shader_compile), ohne die Seite zu blockieren
  async prewarmGL() {
    const hidden = [];
    this.scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    try {
      // nur mit paralleler Übersetzung lohnt sich das Warten; sonst gleich synchron (schneller)
      if (this.renderer.compileAsync && this.renderer.extensions.has('KHR_parallel_shader_compile')) {
        await this.renderer.compileAsync(this.scene, this.camera);
        this.viewmodel.warm(true);
        await this.renderer.compileAsync(this.viewmodel.scene, this.viewmodel.camera);
        this.viewmodel.warm(false);
      }
    } catch (err) { console.warn(err); }
    for (const o of hidden) o.visible = false;
    // einmal zeichnen (Nachbearbeitung, Schatten), damit beim ersten echten Bild nichts mehr fehlt
    this.prewarm();
  }

  // WebGPU: Shader vorab übersetzen (einmal alles zeichnen, auch sonst Verstecktes)
  async prewarmAsync() {
    const hidden = [];
    this.scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    this.lights.sun.shadow.needsUpdate = true;
    this.viewmodel.warm(true);
    try {
      // (compileAsync von three r170 scheitert an transparenten Objekten: stattdessen einmal zeichnen)
      this.effects.warm = true; this.effects.draw(this.camera, this.scene.fog);
      if (this.post) this.post.render(true);
      else { this.renderer.render(this.scene, this.camera); this.renderer.render(this.viewmodel.scene, this.viewmodel.camera); }
      await new Promise((r) => requestAnimationFrame(r));
    } catch (err) { console.warn(err); }
    this.effects.warm = false;
    this.viewmodel.warm(false);
    for (const o of hidden) o.visible = false;
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.post) this.post.setSize(w, h);
    // je geringer die Renderauflösung gegenüber dem Bildschirm, desto stärker nachschärfen
    if (this.post) {
      const k = Math.min(1, this.renderer.getPixelRatio() / (devicePixelRatio || 1));
      const sh = this.post.gpu ? this.post.sharp : this.post.grade.uniforms.sharp;
      if (this.post.baseSharp == null) this.post.baseSharp = sh.value;
      sh.value = Math.min(1, this.post.baseSharp + (1 - k) * 1.2);
    }
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.viewmodel.camera.aspect = w / h; this.viewmodel.camera.updateProjectionMatrix();
  }

  setupTeams() {
    const o = this.opts;
    let team = o.team;
    if (team === 'auto') team = Math.random() < 0.5 ? 'T' : 'CT';
    const names = [...BOT_NAMES].sort(() => Math.random() - 0.5);
    this.player = new Entity(this, 'Du', team, false);
    this.entities.push(this.player);
    for (const t of ['T', 'CT']) {
      const n = o.size - (t === team ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const e = new Entity(this, 'BOT ' + names.pop(), t, true);
        const lv = o.difficulty === 'gemischt' ? ['leicht', 'normal', 'schwer'][i % 3] : o.difficulty;
        e.brain = new BotBrain(e, this, lv);
        e.skill = e.brain.sk;
        this.entities.push(e);
      }
    }
    for (const e of this.entities) {
      e.money = MONEY.start;
      e.resetLoadout();
      this.makeModel(e);
    }
  }
  makeModel(e, seed) {
    if (e.model) e.model.dispose();
    e.model = createCharacter(e.team, seed ?? this.entities.indexOf(e) + (e.team === 'T' ? 0 : 1));
    this.scene.add(e.model.root);
  }

  start() {
    this.newRound();
    if (this.dm) this.dmStart();
  }

  // ================= Team-Deathmatch =================
  dmStart() {
    this.dmSpots = this.findDmSpots();
    this.bomb.state = 'none';
    this.phaseEnd = this.now + 3; this.botsBought = true;
    for (const e of this.entities) {
      e.hasBomb = false; e.dmLoad = null; e.money = 0;
      this.dmEquip(e);
      if (e.isBot) e.brain.plan({ dm: true });
    }
    this.hud.center(t('dmTitle'), '#e8b04a', 2.5);
    this.hud.notice(t('dmHelp', this.hud.buyKeyLabel()), 7);
  }
  // freie, erreichbare Bodenzellen (keine Ecken, kein Wasser) als Erscheinungspunkte
  findDmSpots() {
    const sp = SPAWNS.T[0];
    const start = [Math.floor(sp.x / CELL), Math.floor(sp.z / CELL)];
    const seen = new Uint8Array(MAP_W * MAP_H), q = [start];
    seen[start[1] * MAP_W + start[0]] = 1;
    const spots = [];
    while (q.length) {
      const [x, z] = q.pop();
      let open = cellAt(x, z) === '.' && !roofAt(x, z);
      for (let dz = -1; dz <= 1 && open; dz++) for (let dx = -1; dx <= 1; dx++) if (!walkable(x + dx, z + dz) || cellAt(x + dx, z + dz) === 'a') { open = false; break; }
      if (open) spots.push({ x: (x + 0.5) * CELL, z: (z + 0.5) * CELL });
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nz < 0 || nx >= MAP_W || nz >= MAP_H || seen[nz * MAP_W + nx]) continue;
        if (!walkable(nx, nz) || cellH(nx, nz) > 0.6 || cellAt(nx, nz) === 'O') continue;
        seen[nz * MAP_W + nx] = 1; q.push([nx, nz]);
      }
    }
    return spots.length > 20 ? spots : [...SPAWNS.T, ...SPAWNS.CT].map((p) => ({ x: p.x, z: p.z }));
  }
  // möglichst weit weg von Gegnern und außer Sicht
  dmSpawnPoint(e) {
    const foes = this.entities.filter((o) => o.alive && o.team !== e.team && o !== e);
    const mates = this.entities.filter((o) => o.alive && o.team === e.team && o !== e);
    let best = null, bestScore = -Infinity;
    const eyeP = new THREE.Vector3(), eyeQ = new THREE.Vector3();
    for (let i = 0; i < 40; i++) {
      const s = this.dmSpots[Math.floor(Math.random() * this.dmSpots.length)];
      let minF = 99, seen = false;
      for (const f of foes) {
        const d = Math.hypot(f.pos.x - s.x, f.pos.z - s.z);
        minF = Math.min(minF, d);
        if (d < 45 && !seen && lineOfSight(f.eye(eyeP), eyeQ.set(s.x, 1.6, s.z))) seen = true;
      }
      let crowd = 0;
      for (const m of mates) if (Math.hypot(m.pos.x - s.x, m.pos.z - s.z) < 1.5) crowd = 1;
      // nicht zu weit vom Geschehen: bevorzugt 16–40 m zum nächsten Gegner
      const score = Math.min(minF, 40) - (minF > 40 ? (minF - 40) * 0.3 : 0) - (seen ? 60 : 0) - crowd * 30 + Math.random() * 4;
      if (score > bestScore) { bestScore = score; best = s; }
    }
    return best || this.dmSpots[0];
  }
  // Ausrüstung beim Erscheinen: zuletzt gewählte Waffen, volle Weste mit Helm
  dmEquip(e) {
    e.resetLoadout();
    if (e.isBot || !e.dmLoad) {
      const list = DM_BOT_GUNS[e.team];
      let p = e.isBot ? list[Math.floor(Math.random() * list.length)] : (e.team === 'T' ? 'ak47' : 'm4a1');
      let sec = e.team === 'T' ? 'glock' : 'usp';
      if (p === 'deagle') { sec = 'deagle'; p = e.team === 'T' ? 'ak47' : 'm4a1'; }
      e.dmLoad = { primary: p, secondary: sec };
    }
    if (e.dmLoad.secondary) e.giveGun(e.dmLoad.secondary);
    if (e.dmLoad.primary) e.giveGun(e.dmLoad.primary);
    e.armor = 100; e.helmet = true;
    e.nades.he = 1;
    e.cur = e.bestSlot();
  }
  dmRespawn(e) {
    const s = this.dmSpawnPoint(e);
    if (e.alive) return;
    e.alive = true; e.hp = 100;
    e.planting = 0; e.defusing = 0; e.blindUntil = 0; e.pendingThrow = null; e.reloadEnd = 0; e.zoom = 0; e.rezoomAt = 0;
    e.pos.set(s.x + (Math.random() - 0.5) * 0.4, 0, s.z + (Math.random() - 0.5) * 0.4);
    e.vel.set(0, 0, 0); e.onGround = true; e.crouchAmt = 0; e.onLadder = false; e.airDucked = false; e.stamina = 0; e.inWater = false; e.deathVel = null; e.deathHead = false;
    // Blick zur Kartenmitte
    e.yaw = Math.atan2(-(MAP_W * CELL / 2 - e.pos.x), -(MAP_H * CELL / 2 - e.pos.z)); e.pitch = 0; e.punchP = e.punchY = 0;
    e.frozen = false; e.respawnAt = 0;
    e.spawnAt = this.now; e.protectUntil = this.now + DM.protect;
    this.dmEquip(e);
    e.select(e.bestSlot(), true); e.switchEnd = 0;
    e.model.root.visible = true; e.model.deathT = 0; e.model.clearHits();
    if (e.model.resetRagdoll) e.model.resetRagdoll();
    e.input.fire = e.input.alt = e.input.use = false;
    if (e.isBot) e.brain.plan({ dm: true });
    if (e === this.player) {
      this.kc.stop();
      this.hud.closeBuy(false);
      this.onPlayerWeaponChanged();
      this.hud.notice(t('dmPick', this.hud.buyKeyLabel()), 3);
    }
  }
  dmUpdate() {
    const now = this.now;
    for (const e of this.entities) if (!e.alive && e.respawnAt && now >= e.respawnAt) this.dmRespawn(e);
    // liegengebliebene Waffen begrenzen
    while (this.drops.length > 14) { const d = this.drops.shift(); this.scene.remove(d.mesh); }
  }

  // kurzer Ruf einer Figur, hörbar für den Spieler in der Nähe (Gegner und Kameraden)
  shout(e, kind, chance = 1) {
    if (!e || e === this.player || !e.isBot || this.opts.voice === 0 || Math.random() > chance) return;
    const v = this.viewEntity() || this.player;
    const d = v.pos.distanceTo(e.pos);
    if (d > 24) return;
    let vol = 1 - d / 26;
    if (!lineOfSight(v.eye(this._shoutA || (this._shoutA = new THREE.Vector3())), e.eye(this._shoutB || (this._shoutB = new THREE.Vector3())))) vol *= 0.45;
    Voice.shout(e.name, kind, vol);
  }

  // Punkt, auf den der Spieler zielt (für Funkmeldungen)
  aimPoint() {
    const p = this.player, eye = p.eye(new THREE.Vector3()), dir = p.viewDir(new THREE.Vector3(), false);
    const h = raycastWorld(eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, 60);
    return h ? new THREE.Vector3(h.x, h.y, h.z) : eye.addScaledVector(dir, 30);
  }

  isNear(pos, d) { const v = this.viewEntity() || this.player; return v.pos.distanceToSquared(pos) < d * d; }
  roundTimeLeft() { return this.phase === 'live' ? this.phaseEnd - this.now : ROUND.time; }

  // ================= Runden =================
  newRound() {
    this.kc.stop();
    this.effects.clear();
    this.props.reset(); this.shadowBump++;
    for (const d of this.drops) this.scene.remove(d.mesh);
    this.drops = [];
    for (const g of this.grenades) this.scene.remove(g.mesh);
    this.grenades = []; this.smokes = [];
    this.spotted.clear();
    this.bomb.state = 'none'; this.bomb.site = null; this.bombMesh.visible = false; this.bombLight.intensity = 0;
    this.bombFetcher = null; this.defuserBot = null;
    this.bomb.defuser = null;
    const sp = { T: [...SPAWNS.T].sort(() => Math.random() - 0.5), CT: [...SPAWNS.CT].sort(() => Math.random() - 0.5) };
    for (const e of this.entities) {
      if (!e.alive) { e.resetLoadout(); }
      e.alive = true; e.hp = 100; e.hasBomb = false;
      e.planting = 0; e.defusing = 0; e.blindUntil = 0; e.pendingThrow = null; e.reloadEnd = 0; e.zoom = 0; e.rezoomAt = 0;
      const s = sp[e.team].pop();
      e.pos.set(s.x + (Math.random() - 0.5) * 0.4, 0, s.z + (Math.random() - 0.5) * 0.4);
      e.vel.set(0, 0, 0); e.onGround = true; e.crouchAmt = 0; e.onLadder = false; e.airDucked = false; e.stamina = 0; e.inWater = false; e.deathVel = null; e.deathHead = false;
      const face = this.spawnYaw || (this.spawnYaw = spawnYaws()); e.yaw = face[e.team]; e.pitch = 0; e.punchP = e.punchY = 0;
      e.cur = e.bestSlot(); e.switchEnd = 0;
      e.frozen = true;
      e.model.root.visible = true; e.model.deathT = 0; e.model.clearHits();
      e.input.fire = e.input.alt = e.input.use = false;
    }
    // Bombe an einen zufälligen Terroristen
    const ts = this.dm ? [] : this.entities.filter((e) => e.team === 'T');
    if (ts.length) { const c = ts[Math.floor(Math.random() * ts.length)]; c.hasBomb = true; this.bomb.state = 'carried'; }
    this.phase = 'freeze'; this.phaseEnd = this.now + ROUND.freeze;
    this.roundStart = this.now;
    this.planBots();
    for (const e of this.entities) if (e.isBot) setTimeout(() => {}, 0);
    this.botsBought = false;
    this.hud.center(`Runde ${this.roundNum}`, '#e8b04a', 2.5);
    if (this.player.hasBomb && !this.dm) this.hud.notice('Du trägst die Bombe! Lege sie auf Platz A oder B (E halten).', 5);
    this.player.select(this.player.bestSlot(), true);
    this.hud.closeBuy(false);
  }

  planBots() {
    const M = this.botMem || (this.botMem = new BotMemory());
    // Terroristen: gemeinsames Ziel und Route – gewählt nach den Erfahrungen dieses Spiels
    const site = M.chooseSite();
    const routes = T_ROUTES[site];
    const split = routes.length > 1 && Math.random() < 0.35;
    const main = M.chooseRoute(site, routes.length);
    const other = routes.length > 1 ? (main + 1) % routes.length : main;
    const ts = this.entities.filter((e) => e.isBot && e.team === 'T');
    this.tactics.reset();
    const used = [];
    ts.forEach((e, i) => {
      const ri = split ? (i % 2 ? other : main) : (Math.random() < 0.8 ? main : other);
      const r = routes[ri];
      used.push(ri);
      // vorletzter Wegpunkt = Sammelpunkt vor dem Platz
      e.brain.plan({ site, routeIdx: ri, waypoints: r.map((p, k) => ({ ...p, stage: r.length >= 3 && k === r.length - 2 })), startDelay: this.now + ROUND.freeze + Math.random() * 2.5 });
    });
    this.tactics.planT(site, used.length ? used : [0]);
    M.startRound(site, used.length ? used : [main]);
    // Antiterror: nach den bisherigen Angriffen verteilen (mehr Leute auf den bevorzugten Platz),
    // Posten meiden, an denen schon oft jemand gefallen ist
    const cts = this.entities.filter((e) => e.isBot && e.team === 'CT');
    const sites = [];
    const mid = cts.length >= 4 ? 1 : 0;
    const rest = cts.length - mid;
    let nA = Math.round(rest * M.shareA());
    if (rest >= 2) nA = Math.max(1, Math.min(rest - 1, nA));
    for (let i = 0; i < nA; i++) sites.push('A');
    for (let i = nA; i < rest; i++) sites.push('B');
    if (mid) sites.splice(Math.floor(Math.random() * (sites.length + 1)), 0, 'MID');
    const taken = new Set();
    cts.forEach((e, i) => {
      const s = sites[i] || 'A';
      const holds = CT_HOLDS[s];
      const w = holds.map((_, k) => (taken.has(s + k) ? 0.05 : 1) * M.holdWeight(s, k));
      let sum = w.reduce((a, b) => a + b, 0), r = Math.random() * sum, k = 0;
      for (; k < w.length - 1; k++) { r -= w[k]; if (r <= 0) break; }
      taken.add(s + k);
      const h = holds[k];
      e.brain.plan({ site: s === 'MID' ? 'A' : s, holdKey: s + k, hold: { pos: h[0], look: h[1], site: s }, startDelay: this.now + ROUND.freeze + Math.random() * 1.5 });
    });
  }

  endRound(winner, reason) {
    if (this.phase === 'end' || this.phase === 'over') return;
    this.phase = 'end'; this.phaseEnd = this.now + ROUND.end;
    this.score[winner]++;
    const loser = winner === 'T' ? 'CT' : 'T';
    const bombWin = reason === 'bomb' || reason === 'defuse';
    for (const e of this.entities) {
      if (e.team === winner) this.addMoney(e, bombWin ? MONEY.winBomb : MONEY.win);
      else {
        const bonus = Math.min(MONEY.lossMax, MONEY.lossBase + MONEY.lossStep * this.lossStreak[loser]);
        this.addMoney(e, bonus + (loser === 'T' && this.bombWasPlanted ? MONEY.plantBonus : 0));
      }
    }
    this.lossStreak[winner] = 0; this.lossStreak[loser]++;
    const msg = {
      elim: winner === 'T' ? 'Die Terroristen gewinnen!' : 'Die Antiterroreinheit gewinnt!',
      bomb: 'Ziel zerstört – die Terroristen gewinnen!',
      defuse: 'Bombe entschärft – die Antiterroreinheit gewinnt!',
      time: 'Zeit abgelaufen – die Antiterroreinheit gewinnt!',
    }[reason];
    this.hud.center(msg, winner === 'T' ? '#e8b04a' : '#6fa8e8', ROUND.end);
    if (this.botMem) this.botMem.endRound(winner, this.bomb.site || (this.botMem.cur && this.botMem.cur.site));
    Sound.jingle(winner === this.player.team);
    this.lastWinner = winner;
    Stats.round(winner === this.player.team);
  }

  afterRoundEnd() {
    const half = ROUND.halftime;
    if (this.score.T >= ROUND.winRounds || this.score.CT >= ROUND.winRounds || this.roundNum >= ROUND.maxRounds) {
      this.gameOver(); return;
    }
    this.roundNum++;
    this.bombWasPlanted = false;
    if (this.roundNum === half + 1) {
      // Seitenwechsel
      for (const e of this.entities) {
        e.team = e.team === 'T' ? 'CT' : 'T';
        e.money = MONEY.start; e.alive = false; // erzwingt Neuausrüstung
        this.makeModel(e);
      }
      this.score = { T: this.score.CT, CT: this.score.T };
      this.lossStreak = { T: 0, CT: 0 };
      this.newRound();
      this.hud.center('Seitenwechsel!', '#e8b04a', 3);
      return;
    }
    this.newRound();
  }

  gameOver() {
    this.phase = 'over'; this.over = true;
    const p = this.player.team;
    const won = this.score[p] > this.score[p === 'T' ? 'CT' : 'T'];
    const tie = this.score.T === this.score.CT;
    Stats.game(this.mapId || 'oase', tie ? 'tie' : won ? 'win' : 'loss', this.player.kills, (performance.now() - this.startedAt) / 1000);
    this.onGameOver && this.onGameOver(tie ? 'Unentschieden' : won ? 'Sieg!' : 'Niederlage', this.dm ? t('dmResult', this.score.T, this.score.CT, this.player.kills, this.player.deaths) : `Endstand ${this.score.T} : ${this.score.CT} (T : CT) · Deine Bilanz: ${this.player.kills} Kills, ${this.player.deaths} Tode`);
  }

  addMoney(e, v) {
    const before = e.money;
    e.money = Math.max(0, Math.min(MONEY.max, e.money + v));
    if (e === this.player && e.money !== before) this.hud.moneyDelta(e.money - before);
  }

  checkElimination() {
    if (this.dm) return;
    if (this.phase !== 'live' && this.phase !== 'freeze') return;
    const aliveT = this.entities.some((e) => e.team === 'T' && e.alive);
    const aliveCT = this.entities.some((e) => e.team === 'CT' && e.alive);
    if (!aliveCT) this.endRound('T', 'elim');
    else if (!aliveT && this.bomb.state !== 'planted') this.endRound('CT', 'elim');
  }

  // ================= Kaufen =================
  canBuy(e) {
    if (this.dm) return e.alive && this.phase !== 'over' && (this.phase === 'freeze' || this.now - (e.spawnAt || 0) < DM.pick);
    return e.alive && (this.phase === 'freeze' || (this.phase === 'live' && this.now - this.phaseEnd + ROUND.time < ROUND.buy)) && inBuyZone(e.team, e.pos.x, e.pos.z);
  }
  buyReason() {
    if (!this.player.alive) return 'Du bist tot.';
    if (this.dm) return 'Waffenwahl nur kurz nach dem Erscheinen.';
    if (!inBuyZone(this.player.team, this.player.pos.x, this.player.pos.z)) return 'Du bist nicht in der Kaufzone.';
    return 'Die Kaufzeit ist abgelaufen.';
  }
  canBuyItem(e, id) {
    const info = WEAPONS[id] || EQUIP[id];
    if (!info) return 'Unbekannt';
    if (info.team && info.team !== e.team) return 'Nicht für dein Team';
    if (this.dm && (id === 'kit' || id === 'vest' || id === 'vesthelm')) return 'Im Deathmatch immer dabei';
    if (!this.dm && e.money < info.price) return 'Nicht genug Geld';
    if (id === 'vest' && e.armor >= 100) return 'Bereits volle Weste';
    if (id === 'vesthelm' && e.armor >= 100 && e.helmet) return 'Bereits vorhanden';
    if (id === 'kit' && e.hasKit) return 'Bereits vorhanden';
    if (info.type === 'grenade' && e.nades[id] >= info.max) return 'Maximum erreicht';
    if (WEAPONS[id] && info.slot === 'primary' && e.primary && e.primary.id === id) return 'Bereits vorhanden';
    if (WEAPONS[id] && info.slot === 'secondary' && e.secondary && e.secondary.id === id) return 'Bereits vorhanden';
    return true;
  }
  buy(e, id) {
    if (!this.canBuy(e)) { if (e === this.player) { this.hud.notice(this.buyReason()); Sound.denied(); } return false; }
    if (this.dm && (id === 'ammo1' || id === 'ammo2')) {
      const gun = id === 'ammo1' ? e.primary : e.secondary;
      if (!gun || gun.reserve >= gun.def.reserve) { if (e === this.player) Sound.denied(); return false; }
      gun.reserve = gun.def.reserve; if (e === this.player) Sound.buy();
      return true;
    }
    if (id === 'ammo1' || id === 'ammo2') {
      const gun = id === 'ammo1' ? e.primary : e.secondary;
      if (!gun || gun.reserve >= gun.def.reserve) { if (e === this.player) Sound.denied(); return false; }
      const cost = id === 'ammo1' ? 60 : 40;
      const clips = Math.ceil((gun.def.reserve - gun.reserve) / gun.def.mag);
      const total = Math.min(e.money - (e.money % cost), clips * cost);
      if (total < cost) { if (e === this.player) { this.hud.notice('Nicht genug Geld.'); Sound.denied(); } return false; }
      gun.reserve = Math.min(gun.def.reserve, gun.reserve + (total / cost) * gun.def.mag);
      this.addMoney(e, -total);
      if (e === this.player) Sound.buy();
      return true;
    }
    const ok = this.canBuyItem(e, id);
    if (ok !== true) { if (e === this.player) { this.hud.notice(ok + '.'); Sound.denied(); } return false; }
    const info = WEAPONS[id] || EQUIP[id];
    if (!this.dm) this.addMoney(e, -info.price);
    if (id === 'vest') e.armor = 100;
    else if (id === 'vesthelm') { e.armor = 100; e.helmet = true; }
    else if (id === 'kit') e.hasKit = true;
    else if (info.type === 'grenade') { e.nades[id]++; if (e === this.player && !this.hud.buyOpen) e.select(id); }
    else {
      const old = info.slot === 'primary' ? e.primary : e.secondary;
      if (old && !this.dm) this.dropGun(e, old, true);
      e.giveGun(id);
      // Deathmatch: Wahl für das nächste Erscheinen merken
      if (this.dm) { e.dmLoad = e.dmLoad || {}; e.dmLoad[info.slot] = id; }
    }
    if (e === this.player) { Sound.buy(); this.onPlayerWeaponChanged(); }
    return true;
  }

  // Team-Wirtschaft: gemeinsam voll kaufen, sparen (Eco) oder alles einsetzen (Force-Buy)
  teamBuyMode(team) {
    const bots = this.entities.filter((e) => e.isBot && e.team === team);
    if (!bots.length) return 'full';
    const T = team === 'T';
    const pistolRound = this.roundNum === 1 || this.roundNum === ROUND.halftime + 1;
    const fullCost = T ? 3800 : 4600;
    const avg = bots.reduce((a, e) => a + e.money + (e.primary ? fullCost * 0.7 : 0), 0) / bots.length;
    const canFull = bots.filter((e) => e.primary || e.money >= fullCost).length / bots.length;
    let mode;
    if (pistolRound) mode = 'pistol';
    else if (canFull >= 0.6 || avg >= fullCost) mode = 'full';
    else {
      const enemy = T ? 'CT' : 'T';
      const matchPoint = this.score[enemy] >= ROUND.winRounds - 1 || this.roundNum === ROUND.halftime || this.roundNum >= ROUND.maxRounds;
      // Geld in der nächsten Runde, falls diese verloren geht
      const lossNext = Math.min(MONEY.lossMax, MONEY.lossBase + MONEY.lossStep * (this.lossStreak[team] + 1));
      const nextAvg = avg + lossNext;
      if (matchPoint && avg >= 1500) mode = 'force';
      else if (nextAvg >= fullCost && avg < fullCost * 0.75) mode = 'eco';
      else if (avg >= 2100) mode = 'force';
      else mode = 'eco';
    }
    this.buyMode = this.buyMode || {};
    if (this.buyMode[team] !== mode || mode !== 'full') {
      const caller = bots[Math.floor(Math.random() * bots.length)];
      const say = { eco: t('rEco'), force: t('rForce'), full: t('rFull'), pistol: null }[mode];
      if (say) this.tactics.radio(caller, say);
    }
    this.buyMode[team] = mode;
    return mode;
  }

  // Reiche Bots kaufen ärmeren Mitspielern ein Gewehr mit
  botDropForMates(bots) {
    const T = bots[0] && bots[0].team === 'T';
    const rifle = T ? 'ak47' : 'm4a1', cost = WEAPONS[rifle].price;
    const poor = bots.filter((e) => !e.primary && e.money < cost + 650);
    for (const p of poor) {
      const rich = bots.filter((e) => e !== p && e.money >= cost + 1500).sort((a, b) => b.money - a.money)[0];
      if (!rich) break;
      this.addMoney(rich, -cost);
      p.giveGun(rifle);
      if (p.money >= 1000 && (p.armor < 60 || !p.helmet)) this.buy(p, 'vesthelm');
      p.select(p.bestSlot(), true);
      this.tactics.radio(rich, t('rDrop', p.name.replace(/^BOT /, '')));
    }
  }

  botBuy(e, mode = 'full') {
    const T = e.team === 'T';
    const rifle = T ? 'ak47' : 'm4a1';
    const r = Math.random();
    const smart = e.skill ? e.skill.buy : 0.8;
    // Spar-Runde: höchstens eine Blendgranate oder Weste, Geld für die nächste Runde aufheben
    if (mode === 'eco' && !e.primary && Math.random() < smart) {
      if (e.money >= 1600 && Math.random() < 0.3) this.buy(e, 'vest');
      else if (e.money >= 900 && Math.random() < 0.4) this.buy(e, 'flash');
      e.select(e.bestSlot(), true);
      return;
    }
    if (mode === 'force' && !e.primary) {
      // Force-Buy: günstige Hauptwaffe + Weste, Rest in Granaten
      const opts = T ? ['galil', 'mac10', 'ump45', 'mp5'] : ['famas', 'tmp', 'mp5', 'ump45'];
      for (const id of opts) { if (e.money >= WEAPONS[id].price + 650) { this.buy(e, id); break; } }
      if (!e.primary && e.money >= 650) this.buy(e, e.money >= 1300 ? 'deagle' : 'vest');
      if (e.money >= 650 && e.armor < 60) this.buy(e, e.money >= 1000 ? 'vesthelm' : 'vest');
      if (e.money >= 300 && Math.random() < 0.5) this.buy(e, T ? 'smoke' : 'flash');
      e.select(e.bestSlot(), true);
      return;
    }
    // Einfache Bots kaufen oft unpassend (zufällige Waffe, keine Weste)
    if (Math.random() > smart && e.money >= 1500 && !e.primary) {
      const opts = ['m3', 'xm1014', 'mp5', 'p90', 'ump45', 'scout', T ? 'mac10' : 'tmp', T ? 'galil' : 'famas', 'm249', T ? 'g3sg1' : 'sg550'];
      for (let k = 0; k < 4 && !e.primary; k++) { const id = opts[Math.floor(Math.random() * opts.length)]; if (e.money >= WEAPONS[id].price) this.buy(e, id); }
      e.select(e.bestSlot(), true);
      return;
    }
    const priceOf = (id) => (WEAPONS[id] || EQUIP[id]).price;
    const pistolRound = this.roundNum === 1 || this.roundNum === ROUND.halftime + 1;
    if (!e.primary) {
      if (e.money >= 4750 + 1000 && r < 0.18) this.buy(e, 'awp');
      else if (e.money >= priceOf(rifle) + 1000) this.buy(e, r < 0.1 ? (T ? 'sg552' : 'aug') : rifle);
      else if (e.money >= priceOf(rifle) + 650) this.buy(e, rifle);
      else if (e.money >= (T ? 2000 : 2250) + 650 && !pistolRound) this.buy(e, T ? 'galil' : 'famas');
      else if (e.money >= 2400 && !pistolRound && r < 0.7) this.buy(e, ['mp5', 'ump45', T ? 'mac10' : 'tmp', 'm3', 'p90'][Math.floor(Math.random() * 5)]);
    }
    if (e.armor < 60 || !e.helmet) {
      if (e.money >= 1000 && !pistolRound) this.buy(e, 'vesthelm');
      else if (e.money >= 650 && e.armor < 60) this.buy(e, 'vest');
    }
    if (!e.primary && e.money >= 650 && Math.random() < 0.35 && e.secondary && e.secondary.id !== 'deagle') this.buy(e, 'deagle');
    if (e.money >= 300 && Math.random() < 0.6) this.buy(e, 'he');
    if (e.money >= 200 && Math.random() < 0.4) this.buy(e, 'flash');
    if (e.money >= 300 && Math.random() < (T ? 0.65 : 0.4)) this.buy(e, 'smoke');
    if (!T && e.money >= 200 && Math.random() < 0.6) this.buy(e, 'kit');
    e.select(e.bestSlot(), true);
  }

  // ================= Schießen & Schaden =================
  rayEntity(e, o, d, maxT) {
    const H = e.height();
    const top = e.pos.y + H;
    let best = null;
    // Kopf (Kugel)
    const hx = e.pos.x - Math.sin(e.yaw) * 0.03, hy = top - 0.15, hz = e.pos.z - Math.cos(e.yaw) * 0.03, hr = 0.16;
    const ox = o.x - hx, oy = o.y - hy, oz = o.z - hz;
    const b = ox * d.x + oy * d.y + oz * d.z;
    const c = ox * ox + oy * oy + oz * oz - hr * hr;
    const disc = b * b - c;
    if (disc >= 0) {
      const t = -b - Math.sqrt(disc);
      if (t > 0 && t < maxT) best = { t, group: 'head' };
    }
    // Körper (Box)
    const bt = top - 0.29, r = 0.24;
    const mn = [e.pos.x - r, e.pos.y, e.pos.z - r], mx = [e.pos.x + r, bt, e.pos.z + r];
    const oo = [o.x, o.y, o.z], dd = [d.x, d.y, d.z];
    let t0 = 0, t1 = best ? best.t : maxT, ok = true;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(dd[i]) < 1e-9) { if (oo[i] < mn[i] || oo[i] > mx[i]) { ok = false; break; } continue; }
      let ta = (mn[i] - oo[i]) / dd[i], tb = (mx[i] - oo[i]) / dd[i];
      if (ta > tb) [ta, tb] = [tb, ta];
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
      if (t0 > t1) { ok = false; break; }
    }
    if (ok && t0 > 0) {
      const hyRel = (o.y + d.y * t0 - e.pos.y) / (bt - e.pos.y);
      best = { t: t0, group: hyRel < 0.47 ? 'legs' : hyRel < 0.68 ? 'stomach' : 'chest' };
    }
    return best;
  }

  fireBullet(shooter, origin, dir, def, dmg, first) {
    let o = origin.clone();
    let remaining = 8192 * U;
    let damage = dmg;
    let pens = def.penetrate || 0;
    let travelled = 0;
    let wallHit = false;
    const muzzle = shooter.eye(new THREE.Vector3()).addScaledVector(dir, 0.6).add(new THREE.Vector3(Math.cos(shooter.yaw) * 0.12, -0.12, -Math.sin(shooter.yaw) * 0.12));
    for (let iter = 0; iter < 4; iter++) {
      const wh = raycastWorld(o.x, o.y, o.z, dir.x, dir.y, dir.z, remaining);
      const maxT = wh ? wh.dist : remaining;
      let best = null, bestHit = null, bt = maxT;
      for (const e of this.entities) {
        if (e === shooter || !e.alive) continue;
        if (Math.abs(e.pos.x - o.x) > bt + 2 && Math.abs(e.pos.z - o.z) > bt + 2) continue;
        const h = this.rayEntity(e, o, dir, bt);
        if (h && h.t < bt) { best = e; bestHit = h; bt = h.t; }
      }
      // deutlich sichtbare Leuchtspuren (Bots fast immer, eigene Schüsse meistens)
      const showTracer = shooter.isBot ? Math.random() < 0.85 : first && Math.random() < 0.75;
      if (best) {
        const hitPos = o.clone().addScaledVector(dir, bt);
        if (showTracer) { this.effects.tracer(muzzle, hitPos); if (iter === 0) this.kc.tracer(muzzle, hitPos); }
        const dist = travelled + bt;
        const dmgF = damage * Math.pow(def.range, dist / (500 * U));
        this._wallbang = wallHit;
        this.damage(best, dmgF * HIT_MULT[bestHit.group], shooter, def, bestHit.group, dir, hitPos);
        this._wallbang = false;
        // Durchschuss durch Körper mit Restschaden
        if (pens > 0 && (def.type === 'sniper' || def.penetrate > 1)) { o = hitPos.addScaledVector(dir, 0.6); remaining -= bt + 0.6; travelled += bt + 0.6; damage *= 0.5; pens--; continue; }
        return;
      }
      if (!wh) { if (showTracer) { const far = o.clone().addScaledVector(dir, 80); this.effects.tracer(muzzle, far); if (iter === 0) this.kc.tracer(muzzle, far); } return; }
      const hp = new THREE.Vector3(wh.x, wh.y, wh.z);
      if (showTracer) { this.effects.tracer(muzzle, hp); if (iter === 0) this.kc.tracer(muzzle, hp); }
      // Zerbrechliches: Glas lässt die Kugel ungebremst durch, Kisten und Gitter nehmen Schaden
      if (wh.cell === 'G' || wh.cell === 'x' || wh.cell === 'E') {
        const broke = this.props.hit(wh, damage, dir);
        if (wh.cell === 'G' && (broke || wh.y > 1.0)) {
          o = hp.clone().addScaledVector(dir, 0.05); remaining -= wh.dist + 0.05; travelled += wh.dist + 0.05;
          continue;
        }
        if (broke) { o = hp.clone().addScaledVector(dir, 0.02); remaining -= wh.dist; travelled += wh.dist; damage *= 0.85; continue; }
      }
      const waterHit = wh.ny > 0.9 && wh.y < 0.05 && cellAt(Math.floor(wh.x / CELL), Math.floor(wh.z / CELL)) === 'a';
      if (waterHit) {
        this.effects.splash(wh.x, 0.25, wh.z, 0.5);
        if (this.isNear(hp, 25)) Sound.water(new THREE.Vector3(wh.x, 0.25, wh.z), false, 0.25);
        return;
      }
      if (!wh.sky) {
        const wood = wh.cell === 'c' || wh.cell === 'C' || wh.cell === 'D' || wh.cell === 'O' || wh.cell === 'x' || wh.cell === 'm';
        this.effects.impact(wh.x, wh.y, wh.z, wh.nx, wh.ny, wh.nz, wood ? 0x8a6a40 : 0xd8c49a, wood ? 'wood' : wh.cell === 'b' || wh.cell === 'E' ? 'metal' : 'stone');
        if (this.isNear(hp, 25)) { Sound.impact(hp); Sound.ricochet(hp); }
      }
      if (pens > 0 && wh.pen) {
        // Austrittspunkt suchen
        const p = hp.clone();
        let thick = 0;
        while (thick < 2.6 && pointInSolid(p.x, p.y, p.z)) { p.addScaledVector(dir, 0.05); thick += 0.05; }
        if (thick < 2.6) {
          this.effects.impact(p.x, p.y, p.z, dir.x, dir.y, dir.z, 0x8a6a40, 'wood');
          o = p; remaining -= wh.dist + thick; travelled += wh.dist + thick; wallHit = true;
          damage *= thick > 1 ? 0.35 : 0.6; pens--;
          continue;
        }
      }
      return;
    }
  }

  meleeTrace(att, eye, dir, range, dmg) {
    let best = null, bh = null, bt = range;
    for (const e of this.entities) {
      if (e === att || !e.alive) continue;
      const h = this.rayEntity(e, eye, dir, bt);
      if (h) { best = e; bh = h; bt = h.t; }
    }
    if (best) {
      // Stich in den Rücken zählt dreifach
      const fx = -Math.sin(best.yaw), fz = -Math.cos(best.yaw);
      const back = fx * dir.x + fz * dir.z > 0.5;
      const hp = eye.clone().addScaledVector(dir, bt);
      this.damage(best, dmg * (back ? 3 : 1) * (bh.group === 'head' ? 1.5 : 1), att, WEAPONS.knife, bh.group === 'head' ? 'head' : 'chest', dir, hp);
      return true;
    }
    const wh = raycastWorld(eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, range);
    if (wh) {
      if (wh.cell === 'G' || wh.cell === 'x' || wh.cell === 'E') this.props.hit(wh, dmg, dir);
      this.effects.impact(wh.x, wh.y, wh.z, wh.nx, wh.ny, wh.nz);
      return true;
    }
    return false;
  }

  damage(v, amount, att, def, group, dir, hitPos) {
    if (this.dm && this.now < (v.protectUntil || 0) && att && att !== v) return;
    const hpBefore = v.hp;
    if (!v.alive) return;
    if (att && att !== v && att.team === v.team) {
      // Kein Eigenbeschuss, aber Treffer sichtbar
      return;
    }
    let d = amount;
    const armored = v.armor > 0 && group !== 'legs' && (group !== 'head' || v.helmet) && group !== 'none';
    if (armored && def.pen !== undefined) {
      let hd = d * def.pen;
      let ad = (d - hd) * 0.5;
      if (ad > v.armor) { hd = d - v.armor * 2; ad = v.armor; }
      v.armor = Math.max(0, v.armor - ad);
      d = hd;
    }
    d = Math.max(1, Math.round(d));
    v.hp -= d;
    v.lastHurt = this.now;
    // Abbremsen bei Treffer
    if (group !== 'none') { v.vel.x *= 0.5; v.vel.z *= 0.5; }
    if (hitPos && group !== 'none') {
      this.effects.blood(hitPos.x, hitPos.y, hitPos.z, dir, group === 'head');
      this.kc.blood(hitPos, dir, group === 'head');
      if (v.model) v.model.hit(hitPos);
      if (this.isNear(hitPos, 30) || att === this.player) Sound.hit(att === this.player ? null : hitPos, group === 'head', v.helmet);
    }
    if (att === this.player && v !== att && v.team !== att.team) {
      if (group !== 'none' && def.type !== 'knife') Stats.hit(Math.min(d, hpBefore)); else Stats.add('damage', Math.min(d, hpBefore));
    }
    if (att === this.player && v !== att && group !== 'none') {
      this.hud.hitConfirm(group === 'head', v.hp <= 0);
      Sound.hitConfirm(group === 'head', v.hp <= 0, v.helmet && v.armor > 0);
    }
    if (v === this.player) {
      let ang = null;
      if (att && att !== v) {
        const dx = att.pos.x - v.pos.x, dz = att.pos.z - v.pos.z;
        ang = -(Math.atan2(-dx, -dz) - v.yaw);
      }
      this.hud.hurt(d, ang);
      v.punchP += 0.03;
    }
    if (v.isBot && v.brain) v.brain.onDamaged(att);
    if (v.hp > 0 && d >= 20) this.shout(v, 'hurt', 0.25);
    if (v.hp <= 0) { v._killDir = group !== 'none' ? dir : null; v._killPow = def.type === 'shotgun' ? 1.6 : def.type === 'sniper' ? 1.4 : def.type === 'knife' ? 0.6 : 1; this.kill(v, att, def, group === 'head'); }
  }

  kill(v, att, def, hs) {
    v.alive = false; v.hp = 0; v.deaths++;
    if (this.botMem) this.botMem.died(v);
    v.planting = 0; v.defusing = 0; v.zoom = 0;
    v.deathTime = this.now;
    v.deathDir = Math.random() < 0.5 ? 1 : -1;
    v.deathHead = !!hs;
    v.deathVel = null;
    // Wucht des tödlichen Treffers: Kopfschüsse schleudern den Körper deutlich weiter nach hinten
    const kd = v._killDir;
    if (kd) {
      const hl = Math.hypot(kd.x, kd.z) || 1;
      const dx = kd.x / hl, dz = kd.z / hl;
      const by = v.model && v.model.bodyYaw != null ? v.model.bodyYaw : v.yaw;
      // Rücken des Modells zeigt nach (sin yaw, cos yaw): Sturz in Schussrichtung
      v.deathDir = dx * Math.sin(by) + dz * Math.cos(by) >= 0 ? 1 : -1;
      const pow = v._killPow || 1;
      const sp = (hs ? 5.2 + Math.random() * 1.3 : 1.3 + Math.random() * 0.6) * pow;
      v.deathVel = new THREE.Vector3(dx * sp, hs ? 2.4 + Math.random() * 0.8 : 0.3, dz * sp);
      v.onGround = false;
    }
    v._killDir = null;
    if (att && att !== v) {
      if (att.team === v.team) { att.kills--; this.addMoney(att, MONEY.teamkill); }
      else { att.kills++; this.addMoney(att, def.reward ?? MONEY.kill); if (att === this.player) Stats.kill(def.id || (def.name === 'HE-Granate' ? 'he' : 'other'), hs); }
    }
    if (this.dm) {
      if (att && att !== v && att.team !== v.team) this.score[att.team]++;
      v.respawnAt = this.now + (v === this.player ? DM.respawnPlayer : DM.respawn + Math.random());
    }
    this.hud.kill(att, v, def, hs, this._wallbang);
    if (att && att !== v && att.team !== v.team) this.shout(att, 'kill', 0.3);
    // Waffen fallen lassen
    const gun = v.primary || v.secondary;
    if (gun) this.dropGun(v, gun, false);
    for (const n of ['he', 'flash', 'smoke']) if (v.nades[n] > 0 && v.cur === n) { /* gezogene Granate geht verloren */ }
    if (v.hasBomb) this.dropBomb(v);
    if (v === this.player) {
      Stats.add('deaths');
      this.specTarget = null; this.deathCamUntil = this.now + 2.2;
      if (att && att !== v && this.opts.killcam !== 0 && this.kc.start(v, att)) {
        this.deathCamUntil = this.now + KC.delay;
        if (this.dm) v.respawnAt = Math.max(v.respawnAt || 0, this.kc.endsAt + 0.25);
      }
      this.killer = att;
      this.hud.closeBuy(false);
      this.hud.center(att && att !== v ? `Getötet von ${att.name} (${def.name}${hs ? ', Kopfschuss' : ''})` : 'Du bist gestorben', '#ff6a4a', 3);
    }
    if (this.defuserBot === v) this.defuserBot = null;
    if (this.bomb.defuser === v) this.bomb.defuser = null;
    this.checkElimination();
  }

  // ================= Gegenstände =================
  dropGun(e, gun, quiet) {
    if (gun === e.primary) e.primary = null; else if (gun === e.secondary) e.secondary = null;
    const mesh = buildGun(gun.id, { silenced: gun.silenced, world: true });
    mesh.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const eye = e.eye(new THREE.Vector3());
    const dir = e.viewDir(new THREE.Vector3(), false);
    const d = { kind: 'gun', gun, mesh, pos: eye.clone().addScaledVector(dir, 0.5), vel: dir.clone().multiplyScalar(e.alive ? 5 : 1.5).add(e.vel), owner: e, ownerUntil: this.now + 1.2, rest: false };
    d.pos.y -= 0.3;
    mesh.position.copy(d.pos);
    mesh.rotation.y = Math.random() * 6;
    this.scene.add(mesh);
    this.drops.push(d);
    if (e.alive && (e.cur === 'primary' || e.cur === 'secondary') && !e.curGun()) e.select(e.bestSlot(), true);
    if (e === this.player && !quiet) this.onPlayerWeaponChanged();
  }
  dropBomb(e) {
    e.hasBomb = false;
    if (e.cur === 'c4') e.select(e.bestSlot(), true);
    const pos = e.pos.clone(); pos.y += 1;
    const d = { kind: 'bomb', mesh: this.bombMesh, pos, vel: e.viewDir(new THREE.Vector3(), false).multiplyScalar(e.alive ? 4 : 0.5), owner: e, ownerUntil: this.now + 1.2, rest: false };
    this.bombMesh.visible = true;
    this.drops.push(d);
    this.bomb.state = 'dropped';
    this.bomb.pos.copy(pos);
    this.bomb.drop = d;
    if (e.team === 'T') this.assignBombFetcher();
    if (this.player.team === 'T') this.hud.notice('Die Bombe wurde fallen gelassen!');
  }
  assignBombFetcher() {
    let best = null, bd = Infinity;
    for (const e of this.entities) {
      if (!e.alive || e.team !== 'T' || !e.isBot) continue;
      const d = e.pos.distanceTo(this.bomb.pos);
      if (d < bd) { bd = d; best = e; }
    }
    this.bombFetcher = best;
  }
  playerDrop() {
    const p = this.player;
    if (!p.alive) return;
    if (p.cur === 'c4' && p.hasBomb) { this.dropBomb(p); return; }
    const g = p.curGun();
    if (g) this.dropGun(p, g, false);
  }
  playerUse() {
    // Waffe aufheben/tauschen
    const p = this.player;
    let best = null, bd = 1.8;
    for (const d of this.drops) {
      if (d.kind !== 'gun') continue;
      const dd = Math.hypot(d.pos.x - p.pos.x, d.pos.z - p.pos.z);
      if (dd < bd) { bd = dd; best = d; }
    }
    if (best) {
      const slot = best.gun.def.slot;
      const old = slot === 'primary' ? p.primary : p.secondary;
      if (old) this.dropGun(p, old, true);
      this.pickup(p, best);
    }
  }
  pickup(e, d) {
    this.scene.remove(d.mesh);
    this.drops.splice(this.drops.indexOf(d), 1);
    const g = d.gun;
    if (g.def.slot === 'primary') e.primary = g; else e.secondary = g;
    if (e === this.player) { Sound.pickup(null); this.hud.notice('Aufgehoben: ' + g.def.name, 1.5); }
    if (e.cur === 'knife' || (e.cur === g.def.slot) || (g.def.slot === 'primary' && e.cur === 'secondary')) e.select(g.def.slot, true);
    if (e === this.player) this.onPlayerWeaponChanged();
  }

  updateDrops(dt) {
    for (const d of [...this.drops]) {
      if (!d.rest) {
        d.vel.y -= GRAVITY * dt;
        const np = d.pos.clone().addScaledVector(d.vel, dt);
        if (pointInSolid(np.x, d.pos.y, d.pos.z)) { d.vel.x *= -0.3; np.x = d.pos.x; }
        if (pointInSolid(np.x, d.pos.y, np.z)) { d.vel.z *= -0.3; np.z = d.pos.z; }
        const gh = floorBelow(np.x, np.z, d.pos.y);
        const floor = gh <= d.pos.y + 0.05 ? gh : 0;
        if (np.y <= floor + 0.05) { np.y = floor + 0.05; d.vel.set(0, 0, 0); d.rest = true; }
        d.pos.copy(np);
        d.mesh.position.copy(d.pos);
        if (d.kind === 'bomb') this.bomb.pos.copy(d.pos);
      }
      if (d.kind === 'gun') d.mesh.rotation.z = Math.PI / 2;
      // Aufheben durch Berühren
      for (const e of this.entities) {
        if (!e.alive) continue;
        if (e === d.owner && this.now < d.ownerUntil) continue;
        const dx = e.pos.x - d.pos.x, dz = e.pos.z - d.pos.z;
        if (dx * dx + dz * dz > 1.0 || Math.abs(e.pos.y - d.pos.y) > 1.6) continue;
        if (d.kind === 'bomb') {
          if (e.team !== 'T') { if (e.isBot) e.brain.heardBombSite = true; continue; }
          this.drops.splice(this.drops.indexOf(d), 1);
          this.bombMesh.visible = false;
          e.hasBomb = true; this.bomb.state = 'carried'; this.bombFetcher = null;
          if (e === this.player) { Sound.pickup(null); this.hud.notice('Du hast die Bombe aufgehoben!'); }
          break;
        } else {
          const slot = d.gun.def.slot;
          const has = slot === 'primary' ? e.primary : e.secondary;
          if (!has) { this.pickup(e, d); break; }
          if (e.isBot && slot === 'primary' && d.gun.def.price > has.def.price && (d.gun.mag + d.gun.reserve) > 10) {
            this.dropGun(e, has, true);
            this.pickup(e, d);
            break;
          }
        }
      }
    }
  }

  // ================= Granaten =================
  throwGrenade(e, type, strong) {
    const eye = e.eye(new THREE.Vector3());
    const mesh = buildGun(type, { world: true });
    mesh.scale.setScalar(1.15);
    const g = this.grenadeStart(eye, e.yaw, e.pitch, strong, type, e.vel);
    g.mesh = mesh; g.thrower = e;
    mesh.position.copy(g.pos);
    this.scene.add(mesh);
    this.grenades.push(g);
    this.emitNoise(e, 8);
    this.shout(e, type === 'he' ? 'nade' : type, 0.8);
  }
  // Ein Physikschritt einer Granate (auch für die Wurfvorhersage der Bots)
  stepGrenade(g, dt, sound) {
    const gGrav = GRAVITY * 0.55;
    g.t += dt;
    const steps = 4, sdt = dt / steps;
    for (let i = 0; i < steps; i++) {
      g.vel.y -= gGrav * sdt;
      const np = g.pos.clone().addScaledVector(g.vel, sdt);
      let bounced = false;
      if (pointInSolid(np.x, g.pos.y, g.pos.z) && g.pos.y > 0.02) { g.vel.x *= -0.45; np.x = g.pos.x; bounced = true; }
      if (pointInSolid(np.x, g.pos.y, np.z) && g.pos.y > 0.02) { g.vel.z *= -0.45; np.z = g.pos.z; bounced = true; }
      const floor = floorBelow(np.x, np.z, g.pos.y);
      if (np.y < floor + 0.05 && floor <= g.pos.y + 0.01) {
        np.y = floor + 0.05;
        if (g.vel.y < -1.5) bounced = true;
        g.vel.y = Math.abs(g.vel.y) * 0.35; g.vel.x *= 0.65; g.vel.z *= 0.65;
        if (Math.abs(g.vel.y) < 0.6) g.vel.y = 0;
      } else if (np.y < 0.05) { np.y = 0.05; g.vel.y = 0; }
      if (sound && bounced && this.isNear(np, 25)) Sound.bounce(np);
      g.pos.copy(np);
    }
    const slow = g.vel.length() < 0.4;
    return (g.type !== 'smoke' && g.t >= g.fuse) || (g.type === 'smoke' && g.t >= g.fuse && slow) || g.t > 6;
  }
  grenadeStart(eye, yaw, pitch0, strong, type, evel) {
    const pitch = pitch0 + 0.1;
    const dir = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    const speed = strong ? 18 : 8;
    const g = { type, pos: eye.clone().addScaledVector(dir, 0.4), vel: dir.multiplyScalar(speed).add(evel.clone().multiplyScalar(0.8)), t: 0, fuse: type === 'smoke' ? 1.8 : 1.6, done: false, still: 0 };
    if (pointInSolid(g.pos.x, g.pos.y, g.pos.z)) g.pos.copy(eye);
    return g;
  }
  // Wo landet/zündet eine Granate bei diesem Wurf? (gleiche Physik wie im Spiel)
  predictGrenade(eye, yaw, pitch, type, evel = new THREE.Vector3()) {
    const g = this.grenadeStart(eye, yaw, pitch, true, type, evel);
    for (let i = 0; i < 60 * 7; i++) if (this.stepGrenade(g, 1 / 60, false)) break;
    return g.pos;
  }
  // Besten Wurfwinkel (stehend) für ein Ziel suchen: { yaw, pitch, err }
  planThrow(e, target, type) {
    const eye = e.eye(new THREE.Vector3());
    const yaw0 = Math.atan2(-(target.x - eye.x), -(target.z - eye.z));
    let best = null;
    for (const dy of [0, -0.06, 0.06]) for (let pitch = -0.3; pitch <= 1.2; pitch += 0.05) {
      const p = this.predictGrenade(eye, yaw0 + dy, pitch, type);
      const err = type === 'flash' ? Math.hypot(p.x - target.x, p.z - target.z) * 0.6 + Math.abs(p.y - 2.2) : Math.hypot(p.x - target.x, p.z - target.z);
      if (!best || err < best.err) best = { yaw: yaw0 + dy, pitch, err, land: p };
      if (best.err < 0.8 && dy === 0) break;
    }
    return best;
  }
  // Bots, die eine Blendgranate kommen sehen, drehen sich (je nach Können) weg
  dodgeFlash(g) {
    for (const e of this.entities) {
      if (!e.isBot || !e.alive || !e.brain) continue;
      const eye = e.eye(new THREE.Vector3());
      const d = eye.distanceTo(g.pos);
      if (d > 30) continue;
      const to = g.pos.clone().sub(eye).normalize();
      if (e.viewDir(new THREE.Vector3()).dot(to) < 0.3) continue;
      if (!lineOfSight(eye, g.pos)) continue;
      const B = e.brain;
      if (Math.random() > B.sk.hear * (e.team === g.thrower.team ? 1 : 0.85)) continue;
      B.lookAt = eye.clone().addScaledVector(to, -10).setY(eye.y);
      B.lookUntil = this.now + 1.6;
      B.dodgeUntil = this.now + 1.2;
    }
  }
  updateGrenades(dt) {
    for (const g of [...this.grenades]) {
      const done = this.stepGrenade(g, dt, true);
      if (g.type === 'flash' && !g.warned && g.t > 0.75) { g.warned = true; this.dodgeFlash(g); }
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += dt * 8 * Math.min(1, g.vel.length() / 5);
      if (done) this.detonate(g);
    }
  }
  detonate(g) {
    this.scene.remove(g.mesh);
    this.grenades.splice(this.grenades.indexOf(g), 1);
    const p = g.pos;
    if (g.type === 'he') {
      this.effects.explosion(p);
      Sound.explosion(p, false);
      this.props.blast(p, 6);
      for (const e of this.entities) {
        if (!e.alive) continue;
        const c = new THREE.Vector3(e.pos.x, e.pos.y + 1, e.pos.z);
        const d = c.distanceTo(p);
        if (d > 9) continue;
        if (!lineOfSight(new THREE.Vector3(p.x, p.y + 0.3, p.z), c)) continue;
        let dmg = 98 * (1 - d / 9);
        if (e.armor > 0) { const ad = Math.min(e.armor, dmg * 0.25); e.armor -= ad; dmg *= 0.5; }
        if (e.team === g.thrower.team && e !== g.thrower) continue;
        this.damage(e, dmg, g.thrower, { name: 'HE-Granate', reward: 300 }, 'none', new THREE.Vector3(0, 1, 0), null);
      }
      this.emitNoise(g.thrower, 40, p);
    } else if (g.type === 'flash') {
      this.effects.flashbang(p);
      Sound.flashbang(p);
      for (const e of this.entities) {
        if (!e.alive) continue;
        const eye = e.eye(new THREE.Vector3());
        const d = eye.distanceTo(p);
        if (d > 35) continue;
        if (!lineOfSight(p.clone().setY(p.y + 0.1), eye)) continue;
        const to = p.clone().sub(eye).normalize();
        const dot = e.viewDir(new THREE.Vector3()).dot(to);
        let s = dot > 0.5 ? 1 : dot > 0 ? 0.6 : dot > -0.5 ? 0.3 : 0.15;
        s *= Math.max(0.2, 1 - d / 35);
        const dur = 0.4 + 4.5 * s;
        if (this.now + dur > e.blindUntil) { e.blindUntil = this.now + dur; e.blindStrength = Math.min(1, s * 1.4 + 0.2); }
        if (e === this.player) Sound.ringing(s);
      }
    } else if (g.type === 'smoke') {
      Sound.smoke(p);
      this.effects.smoke(p.clone(), 18);
      this.smokes.push({ pos: p.clone().setY(p.y + 1.2), start: this.now, end: this.now + 18, r: 3.8 });
    }
  }
  smokeBlocks(a, b) {
    for (const s of this.smokes) {
      if (this.now < s.start + 1 || this.now > s.end - 2.5) continue;
      // Abstand Segment-Kugel
      const ab = tmpA.subVectors(b, a), ac = tmpB.subVectors(s.pos, a);
      const len2 = ab.lengthSq();
      const t = Math.max(0, Math.min(1, ac.dot(ab) / len2));
      const cx = a.x + ab.x * t - s.pos.x, cy = a.y + ab.y * t - s.pos.y, cz = a.z + ab.z * t - s.pos.z;
      if (cx * cx + cy * cy * 0.5 + cz * cz < s.r * s.r) return true;
    }
    return false;
  }

  // ================= Wahrnehmung =================
  canSee(viewer, target, fovHalf) {
    const eye = viewer.eye(new THREE.Vector3());
    const dx = target.pos.x - eye.x, dz = target.pos.z - eye.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 110) return false;
    if (this.now < viewer.blindUntil && viewer.blindStrength > 0.4) return false;
    const fx = -Math.sin(viewer.yaw), fz = -Math.cos(viewer.yaw);
    const cos = (dx * fx + dz * fz) / (dist || 1);
    if (dist > 2.5 && cos < Math.cos(fovHalf)) return false;
    const H = target.height();
    const pts = [new THREE.Vector3(target.pos.x, target.pos.y + H - 0.15, target.pos.z), new THREE.Vector3(target.pos.x, target.pos.y + H * 0.6, target.pos.z)];
    for (const p of pts) {
      if (lineOfSight(eye, p) && !this.smokeBlocks(eye, p)) return true;
    }
    return false;
  }

  markShadowDirty() { this.shadowBump++; }
  emitNoiseAt(pos, radius) {
    for (const e of this.entities) if (e.isBot && e.alive && e.pos.distanceToSquared(pos) < radius * radius) e.brain.hear(pos);
  }
  // Wasser: Spritzer und Plätschern
  splash(e, strength = 1) {
    const own = e === this.viewEntity();
    if (this.isNear(e.pos, 30)) this.effects.splash(e.pos.x, 0.25, e.pos.z, strength);
    if (own) Sound.water(null, true, strength);
    else if (this.isNear(e.pos, 34)) Sound.water(new THREE.Vector3(e.pos.x, 0.3, e.pos.z), false, strength);
    this.emitNoise(e, 14 + strength * 8);
  }
  // Sturz aus großer Höhe
  fallDamage(e, dmg) {
    if (dmg < 1 || !e.alive) return;
    if (e === this.player) this.hud.notice('Sturzschaden: ' + Math.round(dmg), 1.5);
    this.damage(e, dmg, null, { id: 'fall', name: 'Sturz' }, 'none', new THREE.Vector3(0, 1, 0), null);
  }
  emitNoise(src, radius, pos = null) {
    const p = pos || src.pos;
    for (const e of this.entities) {
      if (!e.isBot || !e.alive || e.team === src.team) continue;
      if (e.pos.distanceToSquared(p) < radius * radius) e.brain.hear(p);
    }
  }

  // Schrittgeräusch mit Untergrund, Richtung und Verdeckung
  footstep(e) {
    const own = e === this.viewEntity();
    if (!own && !this.isNear(e.pos, 34)) return;
    const cx = Math.floor(e.pos.x / CELL), cz = Math.floor(e.pos.z / CELL);
    let surf = 'sand';
    if (cellAt(cx, cz) === 'a' && e.pos.y < 0.3) {
      if (this.isNear(e.pos, 30)) this.effects.splash(e.pos.x, 0.25, e.pos.z, 0.45);
      if (own) { Sound.water(null, true, 0.5); return; }
      const occl0 = !lineOfSight(this.camera.position, tmpC.set(e.pos.x, e.pos.y + 1.4, e.pos.z));
      Sound.water(tmpB.set(e.pos.x, 0.3, e.pos.z), false, 0.5, occl0);
      return;
    }
    if (cellAt(cx, cz) === 'e' || cellAt(cx, cz) === 'E') surf = 'metal';
    else if (e.pos.y > 0.4) surf = MAP.theme === 'hafen' || MAP.id === 'werft' || e.pos.y > 4 ? 'metal' : 'stone';
    else if (cellAt(cx, cz) === 'g') surf = 'grass';
    else if (roofAt(cx, cz) || (MAP.concrete && MAP.concrete(cx, cz)) || (MAP.flag && MAP.flag(cx, cz)) || (MAP.paved && MAP.paved(cx, cz))) surf = 'stone';
    if (own) { Sound.step(null, true, surf); return; }
    const lp = this.camera.position;
    const fp = tmpB.set(e.pos.x, e.pos.y + 0.3, e.pos.z);
    const occl = !lineOfSight(lp, tmpC.set(e.pos.x, e.pos.y + 1.4, e.pos.z));
    Sound.step(fp, false, surf, occl);
  }

  onShot(e, def, silenced) {
    if (e.protectUntil) e.protectUntil = 0;
    this.kc.shot(e, e.eye(new THREE.Vector3()), def, silenced);
    if (e === this.player) Stats.shot();
    if (e === this.player) this.viewmodel.fire();
    else if (this.isNear(e.pos, 60)) {
      if (!silenced) { e.model.fire(); this.effects.muzzle(e.model.muzzleWorld(new THREE.Vector3())); }
    }
    if (e === this.player || (this.viewEntity() === e)) { Sound.shot(def.snd, null, silenced); if (e !== this.player) this.viewmodel.fire(); }
    else {
      const ep = e.eye(new THREE.Vector3());
      const lp = this.camera.position;
      const occl = ep.distanceToSquared(lp) < 3600 * 4 && !lineOfSight(lp, ep);
      Sound.shot(def.snd, ep, silenced, occl);
    }
    if (!silenced) this.emitNoise(e, 45);
    else this.emitNoise(e, 8);
  }

  // Hall-Umgebung am Hörer: unter Dach = innen, viele nahe Wände = Gasse, sonst offen
  updateAudioEnv(p) {
    let sum = 0;
    const N = 8, MAX = 30;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + 0.2;
      const h = raycastWorld(p.x, p.y, p.z, Math.cos(a), 0.08, Math.sin(a), MAX);
      sum += h && !h.sky ? h.dist : MAX;
    }
    const avg = sum / N;
    const cx = Math.floor(p.x / CELL), cz = Math.floor(p.z / CELL);
    const indoor = roofAt(cx, cz) && p.y < ROOF_H;
    const n = Math.max(0, Math.min(1, (16 - avg) / 10));
    Sound.setEnv(indoor ? { indoor: 0.75, narrow: 0.25, open: 0 } : { open: 1 - n, narrow: n, indoor: 0 });
  }

  onPlayerWeaponChanged(msg) {
    if (msg) this.hud.notice(msg, 1.5);
  }

  // ================= Bombe =================
  updateBomb(dt) {
    const b = this.bomb;
    // Legen
    for (const e of this.entities) {
      if (!e.alive || !e.hasBomb) { e.planting = 0; continue; }
      const want = e.input.use || (e.cur === 'c4' && e.input.fire);
      const site = siteAt(e.pos.x, e.pos.z);
      if (want && site && e.onGround && this.phase === 'live') {
        if (!e.planting) {
          e.planting = this.now; e.plantBeeps = 0;
          if (e.cur !== 'c4') { e.last = e.cur; e.cur = 'c4'; e.switchEnd = this.now + 0.3; }
          if (e === this.player) this.onPlayerWeaponChanged();
        }
        const k = Math.floor((this.now - e.planting) / 0.45);
        if (k > e.plantBeeps) { e.plantBeeps = k; if (this.isNear(e.pos, 15)) Sound.keypad(e.pos, k); }
        if (this.now - e.planting >= ROUND.plant) this.plantBomb(e, site);
      } else {
        if (want && e === this.player && !site && !this.plantHintAt) { this.hud.notice('Die Bombe kann nur auf Bombenplatz A oder B gelegt werden.'); this.plantHintAt = this.now + 2; }
        if (this.plantHintAt && this.now > this.plantHintAt) this.plantHintAt = 0;
        e.planting = 0;
      }
    }
    if (b.state !== 'planted') return;
    // Ticken
    const left = b.explodeAt - this.now;
    const interval = left > 20 ? 1 : left > 10 ? 0.6 : left > 5 ? 0.35 : left > 2 ? 0.18 : 0.1;
    if (this.now >= b.nextBeep) { b.nextBeep = this.now + interval; Sound.beep(b.pos, left < 5); this.bombLight.intensity = 3; }
    this.bombLight.intensity = Math.max(0, this.bombLight.intensity - dt * 20);
    // Entschärfen
    if (b.defuser) {
      const e = b.defuser;
      const near = Math.hypot(e.pos.x - b.pos.x, e.pos.z - b.pos.z) < 2.9 && Math.abs(e.pos.y - b.pos.y) < 2;
      if (!e.alive || !e.input.use || !near) { e.defusing = 0; b.defuser = null; }
      else {
        const dur = e.hasKit ? ROUND.defuseKit : ROUND.defuse;
        if (Math.floor((this.now - e.defusing) / 0.5) !== Math.floor((this.now - dt - e.defusing) / 0.5)) Sound.defuseTick(b.pos);
        if (this.now - e.defusing >= dur) {
          b.state = 'defused'; e.defusing = 0; b.defuser = null;
          this.bombLight.intensity = 0;
          this.addMoney(e, 300);
          if (e === this.player) Stats.add('defuses');
          this.endRound('CT', 'defuse');
          return;
        }
      }
    } else if (this.phase === 'live') {
      for (const e of this.entities) {
        if (!e.alive || e.team !== 'CT' || !e.input.use) continue;
        // großzügige Reichweite: auch aus 1–2 m Abstand entschärfbar
        if (Math.hypot(e.pos.x - b.pos.x, e.pos.z - b.pos.z) < 2.6 && Math.abs(e.pos.y - b.pos.y) < 2) {
          b.defuser = e; e.defusing = this.now;
          if (e === this.player) this.hud.notice(e.hasKit ? 'Entschärfe mit Set (5 Sek.) …' : 'Entschärfe ohne Set (10 Sek.) …', 2);
          break;
        }
      }
    }
    if (this.now >= b.explodeAt && b.state === 'planted') this.explodeBomb();
  }
  plantBomb(e, site) {
    const b = this.bomb;
    e.hasBomb = false; e.planting = 0;
    if (e === this.player) Stats.add('plants');
    e.select(e.bestSlot(), true);
    b.state = 'planted'; b.site = site;
    b.pos.set(e.pos.x - Math.sin(e.yaw) * 0.4, e.pos.y + 0.05, e.pos.z - Math.cos(e.yaw) * 0.4);
    if (pointInSolid(b.pos.x, b.pos.y + 0.1, b.pos.z)) b.pos.set(e.pos.x, e.pos.y + 0.05, e.pos.z);
    b.explodeAt = this.now + ROUND.bomb; b.nextBeep = this.now;
    this.bombMesh.position.copy(b.pos); this.bombMesh.rotation.set(0, e.yaw, 0); this.bombMesh.visible = true;
    this.bombWasPlanted = true;
    this.addMoney(e, 300);
    this.hud.center('Die Bombe wurde gelegt!', '#ff6a4a', 3);
    Sound.radio();
    for (const o of this.entities) if (o.isBot) { o.brain.hold = null; o.brain.path = null; }
    this.defuserBot = null;
  }
  explodeBomb() {
    const b = this.bomb;
    b.state = 'exploded';
    this.bombMesh.visible = false; this.bombLight.intensity = 0;
    this.effects.bigExplosion(b.pos);
    Sound.explosion(b.pos, true);
    this.props.blast(b.pos, 16);
    this.endRound('T', 'bomb');
    for (const e of this.entities) {
      if (!e.alive) continue;
      const d = e.pos.distanceTo(b.pos);
      if (d < 22) this.damage(e, 500 * Math.pow(1 - d / 22, 1.4) + (d < 10 ? 100 : 0), null, { name: 'Bombe', pen: 1 }, 'none', new THREE.Vector3(0, 1, 0), null);
    }
    this.camShake = 1.2;
  }

  // ================= Hauptschleife =================
  viewEntity() {
    if (this.player.alive) return this.player;
    const kv = this.kc.view();
    if (kv) return kv;
    if (this.now < (this.deathCamUntil || 0)) return null;
    if (!this.specTarget || !this.specTarget.alive) this.nextSpec();
    return this.specTarget;
  }
  nextSpec(step = 1) {
    const mates = this.entities.filter((e) => e.alive && e !== this.player && e.team === this.player.team);
    const pool = mates.length ? mates : this.entities.filter((e) => e.alive && e !== this.player);
    if (!pool.length) { this.specTarget = null; return; }
    const cur = pool.indexOf(this.specTarget);
    this.specIdx = ((cur < 0 ? this.specIdx : cur) + step + pool.length) % pool.length;
    this.specTarget = pool[this.specIdx];
  }
  // Zuschauer: Verfolgerkamera (Leertaste) statt Ego-Sicht
  thirdPerson() { return !this.player.alive && !!this.specThird && !!this.specTarget && this.viewEntity() === this.specTarget; }

  locationName(p) {
    const cx = p.x / CELL, cz = p.z / CELL;
    const site = siteAt(p.x, p.z);
    if (site) return 'Bombenplatz ' + site;
    return MAP.loc(Math.floor(cx), Math.floor(cz));
  }

  update(dt) {
    if (this.over) return;
    this.now += dt;
    const now = this.now;
    // Phasen
    if (this.phase === 'freeze' && !this.botsBought && now > this.roundStart + 0.5) {
      this.botsBought = true;
      for (const team of ['T', 'CT']) {
        const mode = this.teamBuyMode(team);
        const bots = this.entities.filter((e) => e.isBot && e.team === team);
        for (const e of bots) this.botBuy(e, mode);
        if (mode === 'full') this.botDropForMates(bots);
      }
    }
    if (this.phase === 'freeze' && now >= this.phaseEnd) {
      this.phase = 'live'; this.phaseEnd = now + (this.dm ? DM.time : ROUND.time);
      if (this.dm) for (const e of this.entities) { e.spawnAt = now; e.protectUntil = 0; }
      for (const e of this.entities) e.frozen = false;
      Sound.radio();
      this.hud.center('Los, los, los!', '#8fdc6e', 1.5);
    } else if (this.dm && this.phase === 'live') {
      if (now >= this.phaseEnd) { this.gameOver(); return; }
      this.dmUpdate();
    } else if (this.phase === 'live' && this.bomb.state !== 'planted' && now >= this.phaseEnd) {
      this.endRound('CT', 'time');
    } else if (this.phase === 'end' && now >= this.phaseEnd) {
      this.afterRoundEnd();
      return;
    }
    // Bots
    for (const e of this.entities) if (e.isBot && e.alive) e.brain.update(dt);
    // Bewegung & Waffen
    for (const e of this.entities) e.update(dt);
    // Benutzen-Taste: Türen
    for (const e of this.entities) {
      if (e.alive && e.input.use && !e.useLatch && !e.planting && !e.defusing) this.props.use(e);
      e.useLatch = e.input.use;
    }
    this.props.update(dt);
    this.resolveCollisions();
    this.updateBomb(dt);
    this.tactics.update();
    this.updateGrenades(dt);
    this.updateDrops(dt);
    this.effects.update(dt);
    // Zielname
    this.aimedEntity = null;
    const p = this.player;
    if (p.alive) {
      const eye = p.eye(new THREE.Vector3()), dir = p.viewDir(new THREE.Vector3());
      const wh = raycastWorld(eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, 60);
      let bt = wh ? wh.dist : 60;
      for (const e of this.entities) {
        if (e === p || !e.alive) continue;
        const h = this.rayEntity(e, eye, dir, bt);
        if (h) { bt = h.t; this.aimedEntity = e; }
      }
      if (this.aimedEntity && this.aimedEntity.team !== p.team && this.smokeBlocks(eye, this.aimedEntity.eye(new THREE.Vector3()))) this.aimedEntity = null;
    }
    this.kc.record(dt);
    this.hudDt = (this.hudDt || 0) + dt;
  }
  skipKillcam() {
    if (!this.kc.active) return false;
    this.kc.stop();
    return true;
  }
  onKillcamEnd() {
    const p = this.player;
    if (this.dm && !p.alive && p.respawnAt) p.respawnAt = Math.min(p.respawnAt, this.now + 0.3);
    this.deathCamUntil = 0;
  }

  resolveCollisions() {
    const list = this.entities.filter((e) => e.alive);
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      if (Math.abs(a.pos.y - b.pos.y) > 1.6) continue;
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
      const d = Math.hypot(dx, dz), min = PLAYER_R * 1.6;
      if (d < min && d > 1e-4) {
        const push = (min - d) / 2, nx = dx / d, nz = dz / d;
        const ax = a.pos.x - nx * push, az = a.pos.z - nz * push;
        const bx = b.pos.x + nx * push, bz = b.pos.z + nz * push;
        if (!a.blocked(ax, az, a.pos.y)) { a.pos.x = ax; a.pos.z = az; }
        if (!b.blocked(bx, bz, b.pos.y)) { b.pos.x = bx; b.pos.z = bz; }
      }
    }
  }

  render(dt) {
    this.kc.update();
    const v = this.viewEntity();
    const vr = v && v.real ? v.real : v;
    const cam = this.camera;
    let fov = this.baseFov;
    if (v) {
      const eye = v.eye(new THREE.Vector3());
      cam.position.copy(eye);
      cam.rotation.order = 'YXZ';
      cam.rotation.set(v.pitch + v.punchP, v.yaw + v.punchY, 0);
      if (this.thirdPerson()) {
        // hinter und leicht über die Figur, nicht durch Wände
        const pitch = Math.max(-0.6, Math.min(0.5, v.pitch)) - 0.18;
        const back = new THREE.Vector3(Math.sin(v.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(v.yaw) * Math.cos(pitch));
        const from = eye.clone().add(new THREE.Vector3(0, 0.25, 0));
        const h = raycastWorld(from.x, from.y, from.z, back.x, back.y, back.z, 3.2);
        const dist = h ? Math.max(0.4, h.dist - 0.3) : 3.2;
        cam.position.copy(from).addScaledVector(back, dist);
        cam.rotation.set(pitch, v.yaw, 0);
      }
      const def = v.curDef();
      if (v.zoom && def.zoom) fov = def.zoom[v.zoom - 1] * (this.baseFov / 90);
    } else {
      // Todeskamera: von oben auf die eigene Leiche, Blick zum Mörder
      const p = this.player;
      const t = Math.min(1, (this.now - p.deathTime) / 1.5);
      cam.position.set(p.pos.x, p.pos.y + 1.6 + t * 2.5, p.pos.z);
      const k = this.killer && this.killer !== p ? this.killer.pos : new THREE.Vector3(p.pos.x + 1, 0, p.pos.z);
      cam.lookAt(k.x, k.y + 1.2, k.z);
    }
    if (this.camShake > 0) {
      this.camShake = Math.max(0, this.camShake - dt);
      cam.rotation.x += (Math.random() - 0.5) * 0.03 * this.camShake;
      cam.rotation.y += (Math.random() - 0.5) * 0.03 * this.camShake;
    }
    if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); }
    updateOcclusion(cam.position);
    for (const e0 of this.entities) {
      // Killcam: Figuren aus der Aufzeichnung darstellen
      const e = this.kc.proxy(e0);
      const gid = e.alive ? e.curId() : null;
      const gun = e.curGun();
      e0.model.setWeapon(gid, gun && gun.silenced);
      // weit entfernte Figuren seltener animieren
      const d2 = e.pos.distanceToSquared(cam.position);
      const far = d2 > 3600;
      // Schatten nur für nahe Figuren (spart je Figur ~50 Draw-Calls im Schattendurchgang)
      const sh = d2 < 484;
      if (e0.model.shadowOn !== sh) { e0.model.shadowOn = sh; e0.model.root.traverse((o) => { if (o.isMesh && !o.userData.noCast) o.castShadow = sh; }); }
      e0.model.setDetail(Math.sqrt(d2) * Math.tan(cam.fov * Math.PI / 360) / 0.77);
      // Ego-Sicht: die eigene bzw. beobachtete Figur nie zeichnen, ebenso Figuren direkt an der Kamera
      // (sonst ragen deren Waffe und Hände neben der Ego-Waffe ins Bild)
      const tp = !!this.thirdPerson();
      let vis = e0 !== vr || tp;
      if (vis && !tp && vr && e.alive && Math.hypot(e.pos.x - cam.position.x, e.pos.z - cam.position.z) < 0.75 && Math.abs(e.pos.y + 1 - cam.position.y) < 1.3) vis = false;
      // hinter Häusern: Körper nicht zeichnen, ohne sichtbaren Schatten auch seltener bewegen
      const hid = vis && boxHidden(e.pos.x - 1.1, e.pos.z - 1.1, e.pos.x + 1.1, e.pos.z + 1.1, e.pos.y + 2.2);
      const was = e0.model.culled;
      e0.model.setCulled(hid);
      const every = hid && !sh && e.alive ? 4 : far ? 2 : 1;
      e0.model.animDt = (e0.model.animDt || 0) + dt;
      if (every === 1 || (was && !hid) || (this.frameNo + e0.id) % every === 0) { e0.model.update(e, e0.model.animDt, this.now); e0.model.animDt = 0; }
      e0.model.root.visible = vis && !(hid && !sh);
    }
    this.frameNo = (this.frameNo || 0) + 1;
    const lightMoved = this.lights.follow(cam.position);
    if (this.dust) this.dust.update(dt, cam.position, this.now);
    this.sky.position.copy(cam.position);
    if (this.snow) {
      this.snow.position.copy(cam.position);
      for (const m of this.snow.children) { const t = m.material.map; t.offset.y = (this.now * 0.09 * m.userData.speed) % 1; t.offset.x = Math.sin(this.now * 0.3 + m.userData.speed) * 0.01; }
    }
    this.sky.material.uniforms.time.value = this.now;
    // Tunnellichter: sanft nach Entfernung ausblenden (nur Helligkeit ändern, Sichtbarkeit bleibt)
    if (this.world.update) this.world.update(this.now, cam.position, Sound);
    Sound.ambient(MAP.id, this.now);
    if (this.world.lights) for (const L of this.world.lights) { const d2 = L.position.distanceToSquared(cam.position); L.intensity = d2 > 1600 ? 0 : L.userData.base * Math.min(1, (1600 - d2) / 500); }
    if (this.bomb.state === 'planted') this.bombLight.position.copy(this.bombMesh.position).y += 0.3;
    this.hud.update(this.hudDt || dt); this.hudDt = 0;
    Sound.setListener(cam.position.x, cam.position.y, cam.position.z, v ? v.yaw : 0);
    if (this.now > (this.audioEnvAt || 0)) { this.audioEnvAt = this.now + 0.4; this.updateAudioEnv(cam.position); }
    const showVm = !!(v && !this.thirdPerson() && !(v.zoom && v.curDef().type === 'sniper'));
    if (showVm) {
      // Licht der Ego-Waffe an die Welt anpassen: Sonnenrichtung relativ zur Kamera, Schatten von Wänden/Dächern
      const eye = v.eye(tmpA);
      const sh = raycastWorld(eye.x, eye.y, eye.z, SUN_DIR.x, SUN_DIR.y, SUN_DIR.z, 80);
      const lit = sh && !sh.sky ? 0 : 1;
      this.vmLit = (this.vmLit ?? lit) + (lit - (this.vmLit ?? lit)) * Math.min(1, dt * 5);
      const vm = this.viewmodel;
      vm.sun.position.copy(SUN_DIR).applyQuaternion(tmpQ.copy(cam.quaternion).invert());
      vm.sun.intensity = 0.25 + 2.4 * this.vmLit;
      vm.hemi.intensity = (0.75 + 0.35 * this.vmLit) * (this.gpu ? 0.45 + 0.65 * giAt(eye.x, eye.y, eye.z, _gi)[3] : 1);
      this.viewmodel.setWeapon(v);
      this.viewmodel.update(dt, v, this.now, this.mouseDX, this.mouseDY);
    }
    if (this.blobs) this.blobs.update(this.entities);
    cam.updateMatrixWorld();
    this.effects.draw(cam, this.scene.fog);
    giEye.value.set(cam.position.x, cam.position.y, cam.position.z, 0);
    this.updateLods(cam.position);
    this.updateShadowCache(lightMoved);
    this.adaptResolution(dt);
    if (this.post && this.post.gpu) {
      this.post.render(showVm);
    } else if (this.post) {
      this.post.vm.enabled = showVm;
      this.post.grade.uniforms.time.value = this.now;
      this.post.render(dt);
    } else {
      this.renderer.clear();
      this.renderer.render(this.scene, cam);
      if (showVm) {
        this.renderer.clearDepth();
        giEye.value.w = 1;
        this.renderer.render(this.viewmodel.scene, this.viewmodel.camera);
        giEye.value.w = 0;
      }
    }
    this.mouseDX = 0; this.mouseDY = 0;
    if (this.gpu) this.gpuSelfTest();
  }

  // Detailstufen: nahe Kacheln mit runden Bauteilen, entfernte mit schlichten Quadern
  updateLods(p) {
    const L = this.world.lods;
    if (!L || !L.length) return;
    for (const l of L) {
      const d = l.box.distanceToPoint(p);
      // kleine Schaltschwelle gegen Flackern an der Grenze
      const near = l.near ? d < l.dist + 2 : d < l.dist;
      const b = l.box, hid = boxHidden(b.min.x, b.min.z, b.max.x, b.max.z, b.max.y);
      if (near !== l.near || hid !== l.hid) { l.near = near; l.hid = hid; l.hi.visible = near && !hid; if (l.lo) l.lo.visible = !near && !hid; }
    }
    // große Netze: nur den Abschnitt mit sichtbaren Kacheln zeichnen
    const cam = this.camera; cam.updateMatrixWorld();
    _fr.setFromProjectionMatrix(_pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const T of this.world.tiled) {
      let a = -1, z = 0;
      for (const e of T.tiles) {
        _bx.min.set(e.x0, e.y0, e.z0); _bx.max.set(e.x1, e.y1, e.z1);
        if (!_fr.intersectsBox(_bx) || boxHidden(e.x0, e.z0, e.x1, e.z1, e.y1)) continue;
        if (a < 0) a = e.start; z = e.end;
      }
      T.mesh.visible = a >= 0;
      if (a >= 0) T.mesh.geometry.setDrawRange(a, z - a);
    }
  }

  // Alles aus Kamerasicht Ausgeblendete kurz einblenden (für die Schattenkarte); liefert die Rücknahme
  uncull() {
    const L = this.world.lods || [], T = this.world.tiled || [], sv = T.map(({ mesh: m }) => [m.visible, m.geometry.drawRange.start, m.geometry.drawRange.count]);
    for (const l of L) { l.hi.visible = l.near; if (l.lo) l.lo.visible = !l.near; }
    for (const { mesh: m } of T) { m.visible = true; m.geometry.setDrawRange(0, Infinity); }
    return () => {
      for (const l of L) { l.hi.visible = l.near && !l.hid; if (l.lo) l.lo.visible = !l.near && !l.hid; }
      T.forEach(({ mesh: m }, i) => { m.visible = sv[i][0]; m.geometry.setDrawRange(sv[i][1], sv[i][2]); });
    };
  }

  // Schatten-Cache: Gebäude werfen immer dieselben Schatten. Die Schattenkarte wird daher nur neu
  // gezeichnet, wenn die (grob gerasterte) Schattenkamera weiterwandert oder sich ein nahes,
  // schattenwerfendes Objekt (Figur, Granate, fallende Waffe) bewegt hat.
  updateShadowCache(lightMoved) {
    if (this.quality === 'low') return;
    let sig = 0, n = 0, still = this.shadowBump * 977 + (this.bombMesh.visible ? 1 + Math.round(this.bombMesh.position.x * 40) : 0);
    const dyn = [], dynFar = [], cp = this.camera.position;
    const q = (v) => Math.round(v * 40); // 2,5 cm / ~1,5°
    for (const e of this.entities) {
      if (!e.model.shadowOn || !e.model.root.visible) continue;
      n++; dyn.push(e.model.root);
      sig = (sig * 31 + q(e.pos.x) * 7 + q(e.pos.y) * 13 + q(e.pos.z) * 17 + q(e.yaw) * 3 + q(e.pitch) + q(e.crouchAmt) * 5 + (e.alive ? 1 : 2)) | 0;
    }
    for (const g of this.grenades) if (g.mesh) { n++; if (g.mesh.position.distanceToSquared(cp) < 676) dyn.push(g.mesh); else dynFar.push(g.mesh); sig = (sig * 31 + q(g.mesh.position.x) + q(g.mesh.position.y) * 3 + q(g.mesh.position.z) * 5) | 0; }
    for (const d of this.drops) if (d.rest) still = (still * 31 + q(d.pos.x) + q(d.pos.z) * 3) | 0; else { n++; if (d.mesh.position.distanceToSquared(cp) < 676) dyn.push(d.mesh); else dynFar.push(d.mesh); sig = (sig * 31 + q(d.pos.x) + q(d.pos.y) * 3 + q(d.pos.z) * 5) | 0; }
    sig = (sig * 31 + n + still) | 0;
    // nahe Figuren bewegen auch im Stand Arme und Oberkörper: dann wenigstens 8-mal je Sekunde auffrischen
    const idleRefresh = n > 0 && this.now - this.shadowAt > 0.125;
    // „Schön“: höchstens jedes zweite Bild (30 Hz), „Ultra“: jedes Bild
    const minGap = this.quality === 'high' ? 2 : 1;
    const dirty = lightMoved || sig !== this.shadowSig || idleRefresh || this.shadowAt < 0;
    if (!dirty || this.frameNo - this.shadowFrame < minGap && !lightMoved) return;
    const C = this.shadowCache;
    if (lightMoved || still !== this.shadowStill) { C.dirty = true; this.shadowStill = still; }
    C.dyn = dyn; C.skip = new Set([...dyn, ...dynFar]);
    this.shadowSig = sig; this.shadowAt = this.now; this.shadowFrame = this.frameNo;
    if (this.gpu) this.lights.sun.shadow.needsUpdate = true;
    else this.renderer.shadowMap.needsUpdate = true;
    this.shadowUpdates = (this.shadowUpdates || 0) + 1;
  }

  // WebGPU-Selbsttest in den ersten Sekunden: Fehler, Geräteverlust oder schwarzes Bild -> WebGL
  gpuSelfTest() {
    const w = this.gpuWatch;
    if (this.gpuFailed) return;
    let reason = w.lost ? 'GPU-Gerät verloren: ' + w.lost : w.errors.length ? w.errors[0] : null;
    if (!reason && this.post && !this.gpuChecking && (this.frameNo === 30 || this.frameNo === 120 || this.frameNo === 400)) {
      const rt = this.post.checkTarget;
      if (rt) {
        this.gpuChecking = true;
        checkFrame(this.renderer, rt).then((r) => {
          this.gpuChecking = false;
          if (r && !this.gpuFailed && !this.over) { this.gpuFailed = true; this.onGpuFail && this.onGpuFail(r); }
        });
      }
    }
    if (reason) { this.gpuFailed = true; this.onGpuFail && this.onGpuFail(reason); }
  }

  lockPointer() { this.onRequestLock && this.onRequestLock(); }

  dispose() {
    this.over = true;
    if (this.shadowCache) this.shadowCache.dispose();
    this.renderer.dispose();
  }
}

export { heightAtWorld, newGun };

// Blickrichtung beim Start: von der Mitte des eigenen Startbereichs zum gegnerischen
function spawnYaws() {
  const mid = (l) => ({ x: l.reduce((a, p) => a + p.x, 0) / l.length, z: l.reduce((a, p) => a + p.z, 0) / l.length });
  const t = mid(SPAWNS.T), c = mid(SPAWNS.CT);
  return { T: Math.atan2(t.x - c.x, t.z - c.z), CT: Math.atan2(c.x - t.x, c.z - t.z) };
}
