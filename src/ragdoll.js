// Ragdoll: Gelenkpunkte einer Figur als Verlet-Teilchen mit Abstandsbedingungen.
// Rumpf (Becken, Brust, Hüften, Schultern, Kopf) bleibt fast starr, Arme und Beine pendeln frei.
// Kollision mit Boden, Kanten und Wänden über das Kartenraster; danach werden die Knochen
// der Figur aus den Teilchen ausgerichtet.
import * as THREE from 'three';
import { pointInSolid, heightAtWorld, roofAt, ROOF_H } from './map.js';
import { CELL } from './config.js';

const GRAV = 15;
const ITER = 7;
const SUB = 1 / 90;
// Teilchen
const P = { pelvis: 0, chest: 1, head: 2, hipL: 3, hipR: 4, kneeL: 5, kneeR: 6, footL: 7, footR: 8, shL: 9, shR: 10, elbL: 11, elbR: 12, handL: 13, handR: 14 };
const N = 15;
const RAD = [0.14, 0.15, 0.12, 0.09, 0.09, 0.07, 0.07, 0.06, 0.06, 0.08, 0.08, 0.06, 0.06, 0.05, 0.05];
const TORSO = [P.pelvis, P.chest, P.hipL, P.hipR, P.shL, P.shR];
const LINKS = [
  [P.hipL, P.kneeL, 1], [P.kneeL, P.footL, 1], [P.hipR, P.kneeR, 1], [P.kneeR, P.footR, 1],
  [P.shL, P.elbL, 1], [P.elbL, P.handL, 1], [P.shR, P.elbR, 1], [P.elbR, P.handR, 1],
  [P.chest, P.head, 1], [P.shL, P.head, 0.6], [P.shR, P.head, 0.6], [P.pelvis, P.head, 0.5],
];
// Mindestabstände gegen völliges Zusammenklappen von Knie und Ellbogen
const MINS = [[P.hipL, P.footL, 0.55], [P.hipR, P.footR, 0.55], [P.shL, P.handL, 0.3], [P.shR, P.handR, 0.3], [P.footL, P.footR, 0.12], [P.handL, P.handR, 0.1], [P.head, P.pelvis, 0.45]];

const _v = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _qp = new THREE.Quaternion();
const DOWN = new THREE.Vector3(0, -1, 0), UP = new THREE.Vector3(0, 1, 0);

export class Ragdoll {
  // bones: { root, body, pelvis, spine, chest, head, legs, arms }
  constructor(bones) {
    this.b = bones;
    this.x = new Float32Array(N * 3); this.o = new Float32Array(N * 3);
    this.cons = [];
    this.sleep = 0; this.t = 0;
  }

  // aus der aktuellen Pose starten; v = Anfangsgeschwindigkeit (Welt), head = Kopfschuss
  start(v, head, dirSign) {
    const b = this.b;
    // Oberkörper gerade richten, damit die Darstellung (Wirbelsäule starr) zur Messung passt
    b.spine.rotation.set(0, 0, 0); b.chest.rotation.set(0, 0, 0); b.head.rotation.set(0, 0, 0);
    b.root.updateMatrixWorld(true);
    const L = b.legs, A = b.arms;
    const src = [b.pelvis, b.chest, null, L[-1].thigh, L[1].thigh, L[-1].shin, L[1].shin, L[-1].foot, L[1].foot, A[-1].sh, A[1].sh, A[-1].lower, A[1].lower, A[-1].hand, A[1].hand];
    for (let i = 0; i < N; i++) {
      if (i === P.head) b.head.localToWorld(_v.set(0, 0.14, 0));
      else src[i].getWorldPosition(_v);
      this.x[i * 3] = _v.x; this.x[i * 3 + 1] = _v.y; this.x[i * 3 + 2] = _v.z;
    }
    // Bedingungen mit den gemessenen Längen
    this.cons.length = 0;
    const len = (i, j) => Math.hypot(this.x[i * 3] - this.x[j * 3], this.x[i * 3 + 1] - this.x[j * 3 + 1], this.x[i * 3 + 2] - this.x[j * 3 + 2]);
    for (let a = 0; a < TORSO.length; a++) for (let c = a + 1; c < TORSO.length; c++) this.cons.push([TORSO[a], TORSO[c], len(TORSO[a], TORSO[c]), 1]);
    for (const [i, j, k] of LINKS) this.cons.push([i, j, len(i, j), k]);
    // Anfangsgeschwindigkeit: alter Ort = Ort − v·dt; Oberkörper kippt stärker als die Füße
    for (let i = 0; i < N; i++) {
      const up = i === P.head ? (head ? 1.6 : 1.25) : i === P.chest || i === P.shL || i === P.shR ? 1.15 : i === P.footL || i === P.footR ? 0.35 : i === P.kneeL || i === P.kneeR ? 0.6 : 1;
      this.o[i * 3] = this.x[i * 3] - v.x * up * SUB;
      this.o[i * 3 + 1] = this.x[i * 3 + 1] - v.y * SUB;
      this.o[i * 3 + 2] = this.x[i * 3 + 2] - v.z * up * SUB;
    }
    // Knie leicht einknicken lassen, damit die Figur zusammensackt statt steif umzufallen
    for (const k of [P.kneeL, P.kneeR]) { this.o[k * 3] -= (Math.random() - 0.5) * 0.004; this.o[k * 3 + 2] += 0.004 * (dirSign || 1); }
    this.sleep = 0; this.t = 0; this.acc = 0;
  }

  step(dt) {
    if (this.sleep > 40) return;
    this.acc += Math.min(dt, 0.1);
    while (this.acc >= SUB) { this.acc -= SUB; this.sub(SUB); }
  }

  sub(h) {
    const x = this.x, o = this.o;
    this.t += h;
    let maxMove = 0;
    // Bewegung mit leichter Luftdämpfung
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      const vx = (x[k] - o[k]) * 0.995, vy = (x[k + 1] - o[k + 1]) * 0.995, vz = (x[k + 2] - o[k + 2]) * 0.995;
      o[k] = x[k]; o[k + 1] = x[k + 1]; o[k + 2] = x[k + 2];
      x[k] += vx; x[k + 1] += vy - GRAV * h * h; x[k + 2] += vz;
      maxMove = Math.max(maxMove, Math.abs(vx) + Math.abs(vy) + Math.abs(vz));
    }
    for (let it = 0; it < ITER; it++) {
      for (const [i, j, rest, stiff] of this.cons) this.solve(i, j, rest, stiff, false);
      for (const [i, j, rest] of MINS) this.solve(i, j, rest, 0.5, true);
      for (let i = 0; i < N; i++) this.collide(i);
    }
    this.sleep = maxMove < 0.0015 && this.t > 0.6 ? this.sleep + 1 : 0;
  }

  solve(i, j, rest, stiff, minOnly) {
    const x = this.x, a = i * 3, b = j * 3;
    const dx = x[b] - x[a], dy = x[b + 1] - x[a + 1], dz = x[b + 2] - x[a + 2];
    const d = Math.hypot(dx, dy, dz) || 1e-6;
    if (minOnly && d >= rest) return;
    const f = ((d - rest) / d) * 0.5 * stiff;
    x[a] += dx * f; x[a + 1] += dy * f; x[a + 2] += dz * f;
    x[b] -= dx * f; x[b + 1] -= dy * f; x[b + 2] -= dz * f;
  }

  collide(i) {
    const x = this.x, o = this.o, k = i * 3, r = RAD[i];
    // Boden (auch Kisten, Podeste, Stufen bis 30 cm über dem Teilchen)
    let g = heightAtWorld(x[k], x[k + 2]);
    // Brückenplatte
    if (roofAt(Math.floor(x[k] / CELL), Math.floor(x[k + 2] / CELL)) && o[k + 1] >= ROOF_H + 0.2) g = Math.max(g, ROOF_H + 0.4);
    if (g <= x[k + 1] + 0.3 && x[k + 1] - r < g) {
      x[k + 1] = g + r;
      // Reibung: waagerechte Bewegung stark bremsen
      o[k] = x[k] - (x[k] - o[k]) * 0.55;
      o[k + 2] = x[k + 2] - (x[k + 2] - o[k + 2]) * 0.55;
      if (o[k + 1] < x[k + 1]) o[k + 1] = x[k + 1] + (x[k + 1] - o[k + 1]) * 0.1;
    }
    // Wand oder hohe Kante: waagerecht zurück
    if (pointInSolid(x[k], x[k + 1], x[k + 2])) {
      if (!pointInSolid(o[k], x[k + 1], x[k + 2])) x[k] = o[k];
      else if (!pointInSolid(x[k], x[k + 1], o[k + 2])) x[k + 2] = o[k + 2];
      else { x[k] = o[k]; x[k + 2] = o[k + 2]; if (pointInSolid(x[k], x[k + 1], x[k + 2])) x[k + 1] = Math.max(x[k + 1], o[k + 1]); }
    }
  }

  get(i, out) { return out.set(this.x[i * 3], this.x[i * 3 + 1], this.x[i * 3 + 2]); }

  // Knochen aus den Teilchen ausrichten
  pose() {
    const b = this.b, L = b.legs, A = b.arms;
    const pel = this.get(P.pelvis, _a);
    const up = this.get(P.chest, _b).sub(pel).normalize();
    const right = this.get(P.hipR, _c).sub(this.get(P.hipL, _v));
    right.addScaledVector(up, -right.dot(up)).normalize();
    const back = _v.crossVectors(right, up).normalize();
    _m.makeBasis(right, up, back);
    _qp.setFromRotationMatrix(_m);
    b.root.position.copy(pel);
    b.root.quaternion.identity();
    b.body.position.set(0, 0, 0); b.body.rotation.set(0, 0, 0);
    b.pelvis.position.set(0, 0, 0);
    b.pelvis.quaternion.copy(_qp);
    b.spine.rotation.set(0, 0, 0); b.chest.rotation.set(0, 0, 0);
    // Kopf zum Kopfteilchen drehen (Elternrahmen = Becken, da Wirbelsäule gerade)
    this.aim(b.head, _qp, P.chest, P.head, UP);
    // Beine: Oberschenkel → Knie, Unterschenkel → Fuß
    for (const [s, hip, knee, foot] of [[-1, P.hipL, P.kneeL, P.footL], [1, P.hipR, P.kneeR, P.footR]]) {
      const qT = this.aim(L[s].thigh, _qp, hip, knee, DOWN);
      _q.copy(_qp).multiply(qT);
      this.aim(L[s].shin, _q, knee, foot, DOWN);
      L[s].foot.quaternion.identity();
    }
    for (const [s, sh, elb, hand] of [[-1, P.shL, P.elbL, P.handL], [1, P.shR, P.elbR, P.handR]]) {
      const qS = _qi.copy(_qp).multiply(A[s].sh.quaternion);
      const qU = this.aim(A[s].upper, qS, sh, elb, DOWN);
      _q.copy(qS).multiply(qU);
      this.aim(A[s].lower, _q, elb, hand, DOWN);
      A[s].hand.quaternion.identity();
    }
  }
  // Knochen so drehen, dass seine Achse (axis, lokal) von Teilchen i nach j zeigt; parentQ = Weltdrehung des Elternknochens
  aim(bone, parentQ, i, j, axis) {
    const d = this.get(j, new THREE.Vector3()).sub(this.get(i, new THREE.Vector3()));
    if (d.lengthSq() < 1e-8) return bone.quaternion;
    d.normalize().applyQuaternion(new THREE.Quaternion().copy(parentQ).invert());
    bone.quaternion.setFromUnitVectors(axis, d);
    return bone.quaternion;
  }

  pelvisPos(out) { return this.get(P.pelvis, out); }
  save() { return { x: this.x.slice(), o: this.o.slice(), cons: this.cons.map((c) => c.slice()), sleep: this.sleep, t: this.t }; }
  load(s) { this.x.set(s.x); this.o.set(s.o); this.cons = s.cons.map((c) => c.slice()); this.sleep = s.sleep; this.t = s.t; this.acc = 0; }
}
