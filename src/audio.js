// Alle Klänge werden zur Laufzeit synthetisiert (WebAudio), keine Audiodateien nötig.
let ctx = null, master = null, noiseBuf = null;
let reverbIn = null; const rooms = {};
const listener = { x: 0, y: 0, z: 0, yaw: 0 };
let volume = 0.6;

function ensure() {
  if (ctx) return true;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch { return false; }
  master = ctx.createGain();
  master.gain.value = volume;
  const comp = ctx.createDynamicsCompressor();
  // nur Spitzen abfangen: langsamer Einsatz lässt den Knall durch, kurzes Loslassen verhindert Pumpen
  comp.threshold.value = -8; comp.knee.value = 6; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.09;
  master.connect(comp); comp.connect(ctx.destination);
  // Hall: drei Räume (offen, Gasse, innen), überblendet nach der Umgebung des Hörers
  reverbIn = ctx.createGain(); reverbIn.gain.value = 1;
  const pre = ctx.createBiquadFilter(); pre.type = 'lowpass'; pre.frequency.value = 6500;
  reverbIn.connect(pre);
  for (const [k, cfg] of Object.entries(ROOMS)) {
    const cv = ctx.createConvolver(); cv.buffer = impulse(cfg);
    const g = ctx.createGain(); g.gain.value = k === 'open' ? 1 : 0;
    pre.connect(cv); cv.connect(g); g.connect(master);
    rooms[k] = g;
  }
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return true;
}

// Impulsantworten: Nachhall (Rauschen mit exponentiellem Abklingen) + diskrete Echos
const ROOMS = {
  open: { len: 0.9, decay: 7.5, level: 0.32, echoes: [[0.13, 0.16], [0.24, 0.08]], early: 0.3 },
  narrow: { len: 0.7, decay: 9, level: 0.5, echoes: [[0.03, 0.4], [0.06, 0.25], [0.1, 0.14]], early: 0.7 },
  indoor: { len: 0.55, decay: 11, level: 0.75, echoes: [[0.009, 0.6], [0.019, 0.45], [0.032, 0.3]], early: 1 },
};
function impulse(c) {
  const sr = ctx.sampleRate, n = Math.floor(sr * c.len);
  const b = ctx.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const onset = Math.min(1, t / 0.02);
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * c.decay) * c.level * onset * (0.6 + c.early * 0.4 * Math.exp(-t * 20));
    }
    for (const [t, a] of c.echoes) {
      const i0 = Math.floor((t + (ch ? 0.007 : 0)) * sr);
      for (let k = 0; k < 220 && i0 + k < n; k++) d[i0 + k] += (Math.random() * 2 - 1) * a * Math.exp(-k / 60);
    }
  }
  return b;
}

// ---------- Schussklang ----------
// Jeder Schuss wird einmal vorberechnet (je Waffe drei Varianten) und dann nur noch abgespielt:
// Druckstoß + breitbandiger Knall + kurzer Körper + Bassstoß + Verschluss + leises Ausrollen.
const shotCache = new Map();
const svf = (freq, q) => { // Zustandsfilter: liefert Tief-, Band- und Hochpass
  const f = 2 * Math.sin(Math.PI * Math.min(0.16, freq / ctx.sampleRate)); let l = 0, b = 0;
  return (x) => { l += f * b; const h = x - l - q * b; b += f * h; return [l, b, h]; };
};
function shotBuffer(snd, silenced) {
  const key = [snd.f, snd.d, snd.t, snd.v, snd.p, silenced].join();
  let set = shotCache.get(key);
  if (!set) shotCache.set(key, set = []);
  if (set.length >= 3) return set[Math.floor(Math.random() * 3)];
  const sr = ctx.sampleRate, k = silenced ? 0.1 : Math.max(0, Math.min(1, (165 - snd.t) / 110)); // 0 Pistole … 1 Scharfschützengewehr
  const pw = silenced ? 0 : snd.p || 0; // zusätzlicher Druck (Sturmgewehre)
  const n = Math.floor(sr * (silenced ? 0.16 : 0.3 + k * 0.35 + pw * 0.12)), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const v = 0.94 + Math.random() * 0.12; // kleine Abweichung je Variante
  const blast = 0.00028 + k * 0.0005, crackD = 0.0055 + k * 0.005, bodyD = (0.026 + snd.d * 0.13) * v * (1 + pw * 0.4), tailD = 0.05 + k * 0.09;
  const body = svf((700 + snd.f * 0.32) * v, 0.9), low = svf(330 + (1 - k) * 160, 0.8), tail = svf(1500 - k * 500, 1.1);
  const f0 = (snd.t || 140) * 1.5, f1 = (snd.t || 140) * 0.55;
  const boltAt = 0.042 + k * 0.012, modes = [[2350, 0.5], [3720, 0.35], [5480, 0.22]].map(([f, a]) => [f * v * 2 * Math.PI, a]);
  let ph = 0, peak = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, w = Math.random() * 2 - 1, w2 = Math.random() * 2 - 1;
    let x;
    if (silenced) {
      const b = body(w);
      x = b[1] * 1.1 * Math.exp(-t / 0.014) + b[2] * 0.35 * Math.exp(-t / 0.005) + low(w2)[0] * 0.9 * Math.exp(-t / 0.018);
    } else {
      const u = t / blast;
      x = u < 14 ? (1 - u) * Math.exp(-u) * 2.2 : 0;                        // Druckstoß der Mündung
      x += w * (2.4 + pw * 1.1) * Math.exp(-t / crackD);                                 // scharfer Knall, volle Höhen
      x += body(w2)[1] * 3 * Math.exp(-t / bodyD);                        // Körper in den Mitten
      x += low(w)[0] * (1.0 + k * 0.9 + pw * 0.7) * Math.exp(-t / (bodyD * 1.2));           // Wucht
      ph += 2 * Math.PI * (f1 + (f0 - f1) * Math.exp(-t / 0.022)) / sr;
      x += Math.sin(ph) * (1.15 + k * 0.6 + pw * 0.45) * Math.min(1, t / 0.0015) * Math.exp(-t / (0.036 + k * 0.04 + pw * 0.022)); // Bassstoß
      x = Math.tanh(x * 2.4);                                               // Übersteuerung wie bei einer echten Aufnahme
      x += tail(w2)[0] * (0.1 + k * 0.08) * Math.min(1, t / 0.02) * Math.exp(-t / tailD); // leises Ausrollen
    }
    const tb = t - (silenced ? 0.03 : boltAt);
    if (tb > 0 && tb < 0.05) { let m = w * 0.25 * Math.exp(-tb / 0.002); for (const [om, a] of modes) m += Math.sin(om * tb) * a * Math.exp(-tb / 0.006); x += m * (silenced ? 0.22 : 0.12); } // Verschluss
    d[i] = x * Math.min(1, (n - i) / (sr * 0.02));
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] *= 0.98 / peak;
  set.push(buf);
  return buf;
}

// ---------- Explosionsklang ----------
// Ebenfalls vorberechnet: Druckwelle, greller Knall, grollender Körper, tiefer Bass, herabfallende Trümmer.
const boomCache = {};
function boomBuffer(big) {
  const set = boomCache[big] || (boomCache[big] = []);
  if (set.length >= 2) return set[Math.floor(Math.random() * 2)];
  const sr = ctx.sampleRate, len = big ? 3.4 : 1.7, n = Math.floor(sr * len), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const mid = svf(big ? 700 : 950, 0.9), low = svf(big ? 170 : 230, 0.7), deb = svf(3200, 0.6);
  const bodyD = big ? 0.42 : 0.2, subD = big ? 0.6 : 0.28, rumD = big ? 0.85 : 0.4;
  let ph = 0, peak = 0, grit = 0, wob = 1;
  for (let i = 0; i < n; i++) {
    const t = i / sr, w = Math.random() * 2 - 1, w2 = Math.random() * 2 - 1, u = t / (big ? 0.003 : 0.0018);
    if (i % 1200 === 0) wob = 0.7 + Math.random() * 0.6; // unruhiges Grollen
    let x = u < 14 ? (1 - u) * Math.exp(-u) * 4 : 0;
    x += w * 3 * Math.exp(-t / (big ? 0.03 : 0.018));
    x += mid(w2)[1] * 3.2 * Math.exp(-t / (bodyD * 0.55));
    x += low(w)[0] * 4.5 * Math.exp(-t / bodyD);
    ph += 2 * Math.PI * ((big ? 30 : 38) + (big ? 65 : 85) * Math.exp(-t / 0.07)) / sr;
    x += Math.sin(ph) * 2 * Math.min(1, t / 0.002) * Math.exp(-t / subD);
    x = Math.tanh(x * 1.7);
    x += low(w2)[0] * 0.5 * wob * Math.min(1, t / 0.08) * Math.exp(-t / rumD);
    if (t > 0.12 && Math.random() < (big ? 0.0011 : 0.0007)) grit = 0.4 + Math.random() * 0.6; // Trümmer
    grit *= 0.997;
    x += deb(w)[1] * grit * 0.22 * Math.exp(-t / (len * 0.35));
    d[i] = x * Math.min(1, (n - i) / (sr * 0.2));
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] *= 0.98 / peak;
  set.push(buf);
  return buf;
}

function spatial(pos, ref = 8) {
  if (!pos) return { gain: 1, pan: 0 };
  const dx = pos.x - listener.x, dy = (pos.y || 0) - listener.y, dz = pos.z - listener.z;
  const d = Math.hypot(dx, dy, dz);
  const gain = 1 / (1 + Math.pow(d / ref, 1.4));
  if (d < 0.5) return { gain, pan: 0 };
  const rx = Math.cos(listener.yaw), rz = -Math.sin(listener.yaw);
  const pan = Math.max(-1, Math.min(1, (dx * rx + dz * rz) / Math.hypot(dx, dz || 1e-6) * 0.8));
  return { gain, pan, d };
}

// Räumlicher Klang mit Kopfbezogener Übertragung (HRTF): Richtung inkl. vorne/hinten/oben.
// Für leise, taktisch wichtige Geräusche (Schritte). Lautstärke nach Entfernung rechnen wir selbst.
function outHrtf(pos, ref, vol, occl = false) {
  const s = spatial(pos, ref);
  const dry = s.gain * vol * (occl ? 0.5 : 1);
  if (dry < 0.004 || voices > MAX_VOICES) return { node: null, gain: 0 };
  const g = ctx.createGain(); g.gain.value = dry;
  // in das Hörerkoordinatensystem drehen (Hörer schaut nach -Z)
  const dx = pos.x - listener.x, dy = (pos.y || 0) - (listener.y - 1.2), dz = pos.z - listener.z;
  const c = Math.cos(listener.yaw), sn = Math.sin(listener.yaw);
  const rx = dx * c - dz * sn, rz = dx * sn + dz * c;
  // Kopfschatten: von hinten weniger Höhen (hilft auch über Lautsprecher)
  const behind = rz > 0 ? Math.min(1, rz / (Math.hypot(rx, rz) + 1e-6)) : 0;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
  lp.frequency.value = (occl ? 1400 : 9000) * (1 - behind * 0.55);
  g.connect(lp);
  if (ctx.createPanner) {
    const p = ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'linear'; p.rolloffFactor = 0; p.refDistance = 1; p.maxDistance = 10000;
    const L = Math.max(1, Math.hypot(rx, dy, rz));
    if (p.positionX) { p.positionX.value = rx / L * 2; p.positionY.value = dy / L * 2; p.positionZ.value = rz / L * 2; } else p.setPosition(rx / L * 2, dy / L * 2, rz / L * 2);
    lp.connect(p); p.connect(master);
  } else lp.connect(master);
  return { node: g, gain: s.gain };
}

// Begrenzung gleichzeitiger Stimmen: bei viel Feuer nicht hunderte WebAudio-Knoten erzeugen
let voices = 0;
const MAX_VOICES = 56;
function voice(node) { voices++; node.onended = () => { voices--; }; }

// wet: Anteil im Hall (entfernte Klänge hallen stärker); occl: hinter Wänden
function out(pos, ref, vol, wet = 0, occl = false) {
  const s = spatial(pos, ref);
  const dry = s.gain * vol * (occl ? 0.55 : 1);
  const wv = wet ? vol * wet * Math.min(1, s.gain * 2.2 + 0.08) * (occl ? 1.2 : 1) : 0;
  if ((dry < 0.004 && wv < 0.004) || (pos && voices > MAX_VOICES)) return { node: null, gain: dry < 0.004 ? 0 : s.gain };
  const g = ctx.createGain();
  g.gain.value = 1;
  const dg = ctx.createGain(); dg.gain.value = dry;
  g.connect(dg);
  if (wv >= 0.004) {
    const sg = ctx.createGain(); sg.gain.value = wv * (1 - Math.min(0.6, s.gain * 0.5));
    g.connect(sg); sg.connect(reverbIn);
  }
  if (ctx.createStereoPanner) {
    const p = ctx.createStereoPanner();
    p.pan.value = s.pan || 0;
    dg.connect(p); p.connect(master);
  } else dg.connect(master);
  return { node: g, gain: s.gain };
}

function noise(dest, t0, dur, type, freq, q = 0.7, attack = 0.002, peak = 1, sweepTo = null) {
  if (!dest) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = ctx.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(dest);
  src.start(t0, Math.random() * 1.5); src.stop(t0 + dur + 0.05);
  voice(src);
}

function tone(dest, t0, dur, freq, type = 'sine', peak = 0.5, endFreq = null, attack = 0.003) {
  if (!dest) return;
  const o = ctx.createOscillator();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest);
  o.start(t0); o.stop(t0 + dur + 0.05);
  voice(o);
}

// ---------- Umgebungsklang je Karte ----------
// Nur einzelne, seltene Geräusche; bewusst kein Dauerrauschen
const AMB = {
  oase: ['cricket', 'chirp', 'chime'],
  altstadt: ['gull', 'gull', 'bell', 'chirp'],
  borgo: ['chirp', 'chirp', 'bell'],
  tempel: ['parrot', 'chirp', 'frog', 'parrot'],
  werft: ['gull', 'horn', 'clank', 'clank'],
  zitadelle: ['hawk', 'chime', 'cricket'],
  bergdorf: ['crow', 'crow', 'bell', 'cowbell'],
  bahnhof: ['gong', 'clank', 'chirp'],
};
const EVENTS = {
  chirp: (o, t) => { const f = 2600 + Math.random() * 1400, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone(o, t + i * 0.13, 0.08, f + (i % 2) * 400, 'sine', 0.25, f * 1.25, 0.01); },
  cricket: (o, t) => { for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) tone(o, t + k * 0.5 + i * 0.045, 0.03, 4400, 'sine', 0.12, null, 0.004); },
  chime: (o, t) => { for (let i = 0; i < 4; i++) tone(o, t + i * 0.22 + Math.random() * 0.1, 0.9, [1318, 1568, 1760, 2093][Math.floor(Math.random() * 4)], 'sine', 0.08, null, 0.004); },
  gull: (o, t) => { const n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const s = t + i * 0.42; tone(o, s, 0.32, 1250, 'sawtooth', 0.07, 780, 0.04); tone(o, s, 0.32, 1900, 'triangle', 0.14, 1150, 0.04); } },
  crow: (o, t) => { for (let i = 0; i < 3; i++) { tone(o, t + i * 0.4, 0.24, 520, 'sawtooth', 0.14, 400, 0.03); noise(o, t + i * 0.4, 0.22, 'bandpass', 1300, 2, 0.03, 0.3); } },
  parrot: (o, t) => { for (let i = 0; i < 3; i++) { tone(o, t + i * 0.25, 0.18, 1500 + Math.random() * 600, 'sawtooth', 0.09, 2300, 0.02); noise(o, t + i * 0.25, 0.16, 'bandpass', 2400, 3, 0.02, 0.2); } },
  frog: (o, t) => { for (let i = 0; i < 4; i++) tone(o, t + i * 0.2, 0.12, 210, 'square', 0.08, 160, 0.01); },
  hawk: (o, t) => tone(o, t, 0.95, 2700, 'sawtooth', 0.06, 1500, 0.05),
  bell: (o, t) => { for (let i = 0; i < 3; i++) for (const [m, v] of [[1, 0.3], [2.4, 0.14], [3.76, 0.07], [0.5, 0.18]]) tone(o, t + i * 1.7, 2.6 / Math.sqrt(m), 392 * m, 'sine', v, null, 0.005); },
  cowbell: (o, t) => { for (let i = 0; i < 4; i++) { tone(o, t + i * 0.45 + Math.random() * 0.15, 0.28, 640, 'triangle', 0.16, null, 0.002); tone(o, t + i * 0.45, 0.2, 960, 'square', 0.03, null, 0.002); } },
  horn: (o, t) => { for (const f of [92, 116]) tone(o, t, 2.6, f, 'sawtooth', 0.16, f * 0.98, 0.25); },
  clank: (o, t) => { for (let i = 0; i < 2; i++) { tone(o, t + i * 0.3, 0.5, 740, 'triangle', 0.16, 700, 0.002); tone(o, t + i * 0.3, 0.3, 1930, 'square', 0.03, null, 0.002); noise(o, t + i * 0.3, 0.06, 'bandpass', 2600, 2, 0.001, 0.3); } },
  gong: (o, t) => [523, 659, 784].forEach((f, i) => { tone(o, t + i * 0.42, 1.1, f, 'sine', 0.16, null, 0.01); tone(o, t + i * 0.42, 0.7, f * 2, 'sine', 0.04, null, 0.01); }),
};
let amb = null;

export const Sound = {
  // Umgebungsklang: wird jedes Bild aufgerufen, ab und zu ertönt ein einzelnes Geräusch
  ambient(map, now) {
    if (!ctx || !AMB[map]) return;
    if (!amb || amb.map !== map) amb = { map, next: now + 5 };
    if (now > amb.next || amb.next - now > 60) {
      const L = AMB[map], k = L[Math.floor(Math.random() * L.length)], a = Math.random() * 6.28, d = 24 + Math.random() * 26;
      amb.next = now + 7 + Math.random() * 13;
      const o = out({ x: listener.x + Math.cos(a) * d, y: 8, z: listener.z + Math.sin(a) * d }, 16, 0.4, 0.5);
      if (o.node) EVENTS[k](o.node, ctx.currentTime + 0.02);
    }
  },
  // Zug auf der Hochbahn: nur die Schienenstöße, an- und abschwellend
  train(pos) {
    if (!ctx) return;
    const t = ctx.currentTime, o = out(pos, 26, 0.5, 0.4);
    if (!o.node) return;
    for (let i = 0; i < 9; i++) for (const k of [0, 0.13]) noise(o.node, t + 3 + i * 0.8 + k, 0.07, 'lowpass', 700, 1, 0.003, 0.55 * (1 - Math.abs(i - 4) / 6));
  },
  init() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
  setVolume(v) { volume = v; if (master) master.gain.value = v; },
  setListener(x, y, z, yaw) { listener.x = x; listener.y = y; listener.z = z; listener.yaw = yaw; },
  // Gewichte der Hallräume (Summe ~1), weich überblendet
  setEnv(w) {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const k of Object.keys(rooms)) rooms[k].gain.setTargetAtTime(w[k] || 0, t, 0.35);
  },

  shot(snd, pos, silenced = false, occl = false) {
    if (!ctx) return;
    silenced = silenced || !snd.t; // Waffen mit festem Schalldämpfer
    const d = pos ? Math.hypot(pos.x - listener.x, (pos.y || 0) - listener.y, pos.z - listener.z) : 0;
    // Hall nur als Andeutung; mit der Entfernung etwas mehr
    const o = silenced ? out(pos, 5, 0.42, 0.04, occl) : out(pos, 11, snd.v * (snd.p ? 2.1 : 1.5), 0.1 + Math.min(0.22, d / 180), occl);
    if (!o.node) return;
    const src = ctx.createBufferSource();
    src.buffer = shotBuffer(snd, silenced);
    src.playbackRate.value = 0.97 + Math.random() * 0.06;
    // Luft schluckt Höhen erst auf Entfernung, Wände deutlich
    const cut = (occl ? 1700 : 20000) * Math.exp(-d / 55);
    if (cut < 15000) {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.5; lp.frequency.value = Math.max(occl ? 700 : 2600, cut);
      src.connect(lp); lp.connect(o.node);
    } else src.connect(o.node);
    src.start(); voice(src);
  },
  // Schussklänge aller Waffen nach und nach im Leerlauf berechnen, damit der erste Schuss nicht stockt
  prepareShots(list) {
    if (!ctx) return;
    const jobs = list.flatMap((s) => [0, 1, 2].flatMap(() => [[s, !s.t], ...(s.sil && s.t ? [[s, true]] : [])]));
    jobs.splice(6, 0, 'he', 'he', 'c4', 'c4');
    const next = () => { const j = jobs.shift(); if (!j) return; if (typeof j === 'string') boomBuffer(j === 'c4'); else shotBuffer(j[0], j[1]); setTimeout(next, 30); };
    setTimeout(next, 200);
  },
  click(pos) { if (!ctx) return; const o = out(pos, 3, 0.5); tone(o.node, ctx.currentTime, 0.03, 1800, 'square', 0.3); },
  reload(pos, dur) {
    if (!ctx) return;
    const o = out(pos, 4, 0.5);
    const t = ctx.currentTime;
    tone(o.node, t + 0.15, 0.04, 900, 'square', 0.25);
    noise(o.node, t + 0.2, 0.06, 'bandpass', 1500, 2, 0.002, 0.5);
    tone(o.node, t + Math.max(0.4, dur - 0.35), 0.05, 1200, 'square', 0.3);
    noise(o.node, t + Math.max(0.45, dur - 0.3), 0.07, 'bandpass', 2200, 2, 0.002, 0.6);
  },
  shell(pos) { if (!ctx) return; const o = out(pos, 3, 0.4); const t = ctx.currentTime; tone(o.node, t, 0.04, 700, 'square', 0.2); noise(o.node, t + 0.05, 0.05, 'bandpass', 1800, 2, 0.002, 0.4); },
  draw(pos) { if (!ctx) return; const o = out(pos, 3, 0.35); noise(o.node, ctx.currentTime, 0.12, 'bandpass', 1200, 1.5, 0.01, 0.6, 3000); },
  zoom() { if (!ctx) return; const o = out(null, 1, 0.3); tone(o.node, ctx.currentTime, 0.03, 2400, 'square', 0.2); },
  // Schritte: eigene leise und mittig, fremde räumlich (HRTF) und je nach Untergrund verschieden
  step(pos, own, surface = 'sand', occl = false) {
    if (!ctx) return;
    const o = own ? out(null, 2, 0.36) : outHrtf(pos, 5.5, 1.25, occl);
    if (!o.node || (!own && o.gain < 0.02)) return;
    const t = ctx.currentTime, r = Math.random();
    if (surface === 'metal') {
      tone(o.node, t, 0.09, 180 + r * 40, 'triangle', 0.5, 120);
      noise(o.node, t, 0.06, 'bandpass', 2600 + r * 500, 3, 0.002, 0.5);
    } else if (surface === 'stone') {
      noise(o.node, t, 0.05, 'bandpass', 1100 + r * 400, 1.4, 0.002, 1);
      noise(o.node, t + 0.012, 0.03, 'highpass', 3500, 0.7, 0.001, 0.35);
    } else if (surface === 'wood') {
      noise(o.node, t, 0.07, 'bandpass', 600 + r * 200, 1.6, 0.003, 1);
      tone(o.node, t, 0.06, 140 + r * 30, 'sine', 0.35);
    } else if (surface === 'grass') {
      noise(o.node, t, 0.1, 'bandpass', 2200 + r * 800, 0.8, 0.01, 0.45);
      noise(o.node, t, 0.06, 'lowpass', 450, 1, 0.004, 0.5);
    } else {
      // Sand / Kies: dumpfes Knirschen
      noise(o.node, t, 0.08, 'lowpass', 520 + r * 280, 1, 0.004, 0.9);
      noise(o.node, t + 0.01, 0.07, 'bandpass', 3200 + r * 900, 1.2, 0.006, 0.28);
    }
  },
  land(pos, hard = false) {
    if (!ctx) return;
    const o = out(pos, 3, hard ? 0.9 : 0.5); const t = ctx.currentTime;
    noise(o.node, t, hard ? 0.22 : 0.12, 'lowpass', hard ? 260 : 350, 1, 0.003, 1);
    if (hard) { tone(o.node, t, 0.2, 90, 'sine', 0.8, 45); noise(o.node, t + 0.02, 0.12, 'bandpass', 1400, 1.2, 0.004, 0.4); }
  },
  // Sprossen einer Metallleiter
  ladder(pos) {
    if (!ctx) return;
    const o = pos ? outHrtf(pos, 6, 1.25) : out(null, 2, 0.45);
    if (!o.node) return;
    const t = ctx.currentTime, r = Math.random();
    tone(o.node, t, 0.12, 330 + r * 60, 'triangle', 0.45, 250);
    tone(o.node, t, 0.08, 1250 + r * 200, 'square', 0.06);
    noise(o.node, t, 0.05, 'bandpass', 2400, 2.5, 0.001, 0.35);
  },
  // Waten durchs Wasser / Aufklatschen
  water(pos, own, strength = 0.6, occl = false) {
    if (!ctx) return;
    const o = own ? out(null, 2, 0.45 * strength + 0.15) : outHrtf(pos, 6, 0.95 + strength * 0.6, occl);
    if (!o.node) return;
    const t = ctx.currentTime, r = Math.random();
    noise(o.node, t, 0.16 + strength * 0.15, 'bandpass', 900 + r * 500, 0.9, 0.01, 0.8, 2400 + r * 900);
    noise(o.node, t + 0.03, 0.22 + strength * 0.2, 'highpass', 3000, 0.6, 0.02, 0.35);
    for (let i = 0; i < 3; i++) tone(o.node, t + 0.02 + i * 0.045 + r * 0.02, 0.05, 700 + Math.random() * 900, 'sine', 0.12, 1500 + Math.random() * 800);
  },
  // Tür: Knarren beim Öffnen, dumpfer Schlag beim Schließen
  door(pos, open) {
    if (!ctx) return;
    const o = out(pos, 7, 0.75, 0.4);
    if (!o.node) return;
    const t = ctx.currentTime;
    if (open) {
      const n = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) tone(o.node, t + i * 0.07, 0.09, 260 + Math.random() * 180, 'sawtooth', 0.12, 200 + Math.random() * 300);
      noise(o.node, t, 0.4, 'bandpass', 700, 3, 0.05, 0.25, 500);
    } else {
      noise(o.node, t + 0.25, 0.18, 'lowpass', 300, 1, 0.003, 1);
      tone(o.node, t + 0.25, 0.15, 110, 'sine', 0.6, 70);
      tone(o.node, t + 0.28, 0.05, 1900, 'square', 0.08);
    }
  },
  // Zerbrechen: Glas, Holz, Metallgitter
  shatter(pos, kind) {
    if (!ctx) return;
    const o = out(pos, 9, 0.9, 0.5);
    if (!o.node) return;
    const t = ctx.currentTime;
    if (kind === 'glass') {
      noise(o.node, t, 0.5, 'highpass', 3500, 0.7, 0.001, 0.9);
      for (let i = 0; i < 9; i++) tone(o.node, t + Math.random() * 0.35, 0.06, 2500 + Math.random() * 4500, 'sine', 0.15, 2000 + Math.random() * 3000);
    } else if (kind === 'metal') {
      tone(o.node, t, 0.35, 420, 'triangle', 0.5, 300);
      tone(o.node, t, 0.25, 1650, 'square', 0.08, 1300);
      noise(o.node, t, 0.15, 'bandpass', 2200, 2, 0.001, 0.6);
      tone(o.node, t + 0.3, 0.2, 380, 'triangle', 0.35, 330);
    } else {
      noise(o.node, t, 0.3, 'bandpass', 500, 1.2, 0.002, 1, 250);
      noise(o.node, t + 0.04, 0.2, 'bandpass', 1500, 2, 0.002, 0.5);
      tone(o.node, t, 0.12, 120, 'sine', 0.5, 70);
    }
  },
  // Treffer an Glas/Holz/Gitter ohne Zerbrechen
  thunk(pos, kind) {
    if (!ctx) return;
    const o = out(pos, 4, 0.4); if (!o.node) return;
    const t = ctx.currentTime;
    if (kind === 'metal') tone(o.node, t, 0.1, 900 + Math.random() * 300, 'triangle', 0.3, 700);
    else noise(o.node, t, 0.07, 'bandpass', 700 + Math.random() * 300, 1.5, 0.001, 0.8);
  },
  hit(pos, headshot, helmet) {
    if (!ctx) return;
    const o = out(pos, 6, 0.8);
    const t = ctx.currentTime;
    noise(o.node, t, 0.08, 'lowpass', 900, 1, 0.002, 0.9);
    if (headshot) {
      if (helmet) tone(o.node, t, 0.25, 3200, 'triangle', 0.5, 2600);
      noise(o.node, t, 0.1, 'bandpass', 1800, 3, 0.002, 0.8);
    }
  },
  // eigener Treffer: kurzes Klicken, Kopfschuss heller „Ping“, Tötung tiefer Nachklang
  hitConfirm(headshot, killed, helmet) {
    if (!ctx) return;
    const o = out(null, 1, 0.45);
    const t = ctx.currentTime;
    if (headshot) {
      tone(o.node, t, 0.16, helmet ? 2400 : 1750, 'sine', 0.55, helmet ? 2300 : 1650);
      tone(o.node, t + 0.012, 0.12, helmet ? 3600 : 2600, 'triangle', 0.25, helmet ? 3400 : 2500);
    } else noise(o.node, t, 0.03, 'highpass', 2500, 1, 0.001, 0.5);
    if (killed) tone(o.node, t + 0.05, 0.28, 520, 'sine', 0.35, 330);
  },
  ricochet(pos) {
    if (!ctx || Math.random() > 0.35) return;
    const o = out(pos, 4, 0.25);
    if (o.gain < 0.05) return;
    tone(o.node, ctx.currentTime, 0.18, 2000 + Math.random() * 2500, 'sine', 0.25, 900 + Math.random() * 500);
  },
  impact(pos) { if (!ctx) return; const o = out(pos, 3, 0.35); if (o.gain < 0.05) return; noise(o.node, ctx.currentTime, 0.05, 'bandpass', 1200 + Math.random() * 1500, 1.5, 0.001, 0.8); },
  knife(pos, hitSomething) {
    if (!ctx) return;
    const o = out(pos, 4, 0.5);
    const t = ctx.currentTime;
    noise(o.node, t, 0.18, 'bandpass', 900, 2, 0.03, 0.6, 4000);
    if (hitSomething) tone(o.node, t + 0.05, 0.15, 2600, 'triangle', 0.35, 1800);
  },
  bounce(pos) { if (!ctx) return; const o = out(pos, 4, 0.5); tone(o.node, ctx.currentTime, 0.06, 800 + Math.random() * 300, 'triangle', 0.4); },
  pin(pos) { if (!ctx) return; const o = out(pos, 3, 0.4); tone(o.node, ctx.currentTime, 0.05, 2200, 'square', 0.15); noise(o.node, ctx.currentTime + 0.05, 0.08, 'highpass', 3000, 1, 0.002, 0.3); },
  explosion(pos, big = false) {
    if (!ctx) return;
    const o = out(pos, big ? 45 : 22, big ? 3 : 2.4, 0.22);
    if (!o.node) return;
    const src = ctx.createBufferSource(), d = Math.hypot(pos.x - listener.x, pos.z - listener.z);
    src.buffer = boomBuffer(big); src.playbackRate.value = 0.94 + Math.random() * 0.12;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.5; lp.frequency.value = Math.max(1400, 18000 * Math.exp(-d / 30));
    src.connect(lp); lp.connect(o.node); src.start(); voice(src);
  },
  flashbang(pos) { if (!ctx) return; const o = out(pos, 15, 1.2, 0.8); const t = ctx.currentTime; noise(o.node, t, 0.5, 'highpass', 800, 0.6, 0.001, 1); tone(o.node, t, 0.3, 120, 'sine', 0.8, 40); },
  ringing(strength) {
    if (!ctx) return;
    const g = ctx.createGain(); g.gain.value = 0.25 * strength; g.connect(master);
    tone(g, ctx.currentTime, 1 + 3 * strength, 3400, 'sine', 0.5, 3300, 0.05);
  },
  smoke(pos) { if (!ctx) return; const o = out(pos, 8, 0.6); noise(o.node, ctx.currentTime, 2.5, 'highpass', 2500, 0.6, 0.05, 0.5); },
  beep(pos, high = false) { if (!ctx) return; const o = out(pos, 10, 0.6); tone(o.node, ctx.currentTime, 0.09, high ? 2600 : 2000, 'square', 0.25); },
  keypad(pos, i) { if (!ctx) return; const o = out(pos, 4, 0.5); tone(o.node, ctx.currentTime, 0.08, 900 + (i % 5) * 180, 'square', 0.2); },
  defuseTick(pos) { if (!ctx) return; const o = out(pos, 4, 0.5); noise(o.node, ctx.currentTime, 0.04, 'bandpass', 3000, 3, 0.002, 0.5); },
  pickup(pos) { if (!ctx) return; const o = out(pos, 3, 0.4); tone(o.node, ctx.currentTime, 0.05, 1400, 'square', 0.15); tone(o.node, ctx.currentTime + 0.06, 0.05, 1000, 'square', 0.15); },
  buy() { if (!ctx) return; const o = out(null, 1, 0.3); tone(o.node, ctx.currentTime, 0.06, 1500, 'square', 0.2); },
  denied() { if (!ctx) return; const o = out(null, 1, 0.3); tone(o.node, ctx.currentTime, 0.15, 220, 'square', 0.25); },
  jingle(win) {
    if (!ctx) return;
    const o = out(null, 1, 0.3);
    const t = ctx.currentTime;
    const notes = win ? [523, 659, 784, 1046] : [392, 349, 311, 262];
    notes.forEach((f, i) => tone(o.node, t + i * 0.12, 0.35, f, 'triangle', 0.35));
  },
  radio() {
    if (!ctx) return;
    const o = out(null, 1, 0.25);
    const t = ctx.currentTime;
    noise(o.node, t, 0.15, 'bandpass', 2000, 4, 0.005, 0.5);
    tone(o.node, t + 0.15, 0.1, 1300, 'square', 0.15);
  },
};
