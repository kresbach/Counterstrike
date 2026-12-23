// Waffenwerte orientieren sich am klassischen 1.6-Arsenal (eigene Balance-Zahlen).
// recoil: [Grundkick°, Kick pro Schuss°, Max-Kick°, Seitenkick°, Max-Seite°]
const base = {
  auto: false, pellets: 1, airInacc: 0.25, sprayInacc: 0.003, sprayCap: 10, penetrate: 0,
  range: 0.85, draw: 0.75, zoom: null, silencer: false, burst: false, team: null, reward: 300,
};
const W = (o) => ({ ...base, ...o });

export const WEAPONS = {
  knife: W({ id: 'knife', name: 'Messer', type: 'knife', slot: 'knife', price: 0, speed: 250, draw: 0.6 }),

  // ---- Pistolen ----
  glock: W({ id: 'glock', name: 'Glock-18', type: 'pistol', slot: 'secondary', price: 400, dmg: 25, pen: 0.47, cycle: 0.15,
    mag: 20, reserve: 120, reload: 2.2, speed: 250, spread: 0.011, moveInacc: 0.03, sprayInacc: 0.007, sprayCap: 6,
    recoil: [1.4, 0.2, 5, 0.3, 1.5], range: 0.75, burst: true, snd: { f: 2600, d: 0.12, t: 150, v: 0.65 }, model: 'pistol' }),
  usp: W({ id: 'usp', name: 'USP .45', type: 'pistol', slot: 'secondary', price: 500, dmg: 34, pen: 0.5, cycle: 0.15,
    mag: 12, reserve: 100, reload: 2.7, speed: 250, spread: 0.009, moveInacc: 0.03, sprayInacc: 0.008, sprayCap: 6,
    recoil: [1.8, 0.2, 6, 0.3, 1.5], range: 0.79, silencer: true, snd: { f: 2200, d: 0.14, t: 120, v: 0.75 }, model: 'pistol' }),
  p228: W({ id: 'p228', name: 'P228', type: 'pistol', slot: 'secondary', price: 600, dmg: 32, pen: 0.62, cycle: 0.15,
    mag: 13, reserve: 52, reload: 2.7, speed: 250, spread: 0.01, moveInacc: 0.03, sprayInacc: 0.008, sprayCap: 6,
    recoil: [1.7, 0.2, 6, 0.3, 1.5], range: 0.8, snd: { f: 2500, d: 0.13, t: 130, v: 0.7 }, model: 'pistol' }),
  deagle: W({ id: 'deagle', name: 'Desert Eagle', type: 'pistol', slot: 'secondary', price: 650, dmg: 54, pen: 0.93, cycle: 0.225,
    mag: 7, reserve: 35, reload: 2.2, speed: 250, spread: 0.008, moveInacc: 0.05, sprayInacc: 0.015, sprayCap: 4,
    recoil: [3.8, 0.4, 9, 0.6, 2], range: 0.81, penetrate: 1, snd: { f: 1500, d: 0.3, t: 80, v: 1 }, model: 'deagle' }),
  elite: W({ id: 'elite', name: 'Dual Berettas', type: 'pistol', slot: 'secondary', team: 'T', price: 800, dmg: 36, pen: 0.57, cycle: 0.12,
    mag: 30, reserve: 120, reload: 4.5, speed: 250, spread: 0.012, moveInacc: 0.035, sprayInacc: 0.007, sprayCap: 6,
    recoil: [1.5, 0.2, 6, 0.4, 2], range: 0.75, snd: { f: 2400, d: 0.13, t: 140, v: 0.7 }, model: 'elite' }),
  fiveseven: W({ id: 'fiveseven', name: 'Five-SeveN', type: 'pistol', slot: 'secondary', team: 'CT', price: 750, dmg: 25, pen: 0.75, cycle: 0.15,
    mag: 20, reserve: 100, reload: 2.7, speed: 250, spread: 0.009, moveInacc: 0.03, sprayInacc: 0.006, sprayCap: 6,
    recoil: [1.3, 0.2, 5, 0.3, 1.5], range: 0.885, snd: { f: 3000, d: 0.12, t: 160, v: 0.65 }, model: 'pistol' }),

  // ---- Schrotflinten ----
  m3: W({ id: 'm3', name: 'M3 Super 90', type: 'shotgun', slot: 'primary', price: 1700, dmg: 20, pellets: 9, pen: 0.5, cycle: 0.88,
    mag: 8, reserve: 32, reload: 0.5, shellReload: true, speed: 220, spread: 0.065, moveInacc: 0.01, sprayInacc: 0,
    recoil: [5, 0, 9, 0.5, 1], range: 0.7, reward: 900, snd: { f: 1200, d: 0.4, t: 60, v: 1 }, model: 'shotgun' }),
  xm1014: W({ id: 'xm1014', name: 'XM1014', type: 'shotgun', slot: 'primary', price: 3000, dmg: 20, pellets: 6, pen: 0.5, cycle: 0.25,
    auto: true, mag: 7, reserve: 32, reload: 0.45, shellReload: true, speed: 240, spread: 0.07, moveInacc: 0.01, sprayInacc: 0,
    recoil: [3.5, 0.3, 9, 0.5, 1.5], range: 0.7, reward: 900, snd: { f: 1300, d: 0.35, t: 65, v: 1 }, model: 'autoshotgun' }),

  // ---- Maschinenpistolen ----
  mac10: W({ id: 'mac10', name: 'MAC-10', type: 'smg', slot: 'primary', team: 'T', price: 1400, dmg: 29, pen: 0.47, cycle: 0.07, auto: true,
    mag: 30, reserve: 100, reload: 3.2, speed: 250, spread: 0.012, moveInacc: 0.03, sprayInacc: 0.0035, sprayCap: 12,
    recoil: [0.9, 0.12, 6, 0.6, 3], range: 0.82, reward: 600, snd: { f: 2800, d: 0.1, t: 140, v: 0.6 }, model: 'mac10' }),
  tmp: W({ id: 'tmp', name: 'TMP', type: 'smg', slot: 'primary', team: 'CT', price: 1250, dmg: 20, pen: 0.6, cycle: 0.07, auto: true,
    mag: 30, reserve: 120, reload: 2.1, speed: 250, spread: 0.01, moveInacc: 0.025, sprayInacc: 0.003, sprayCap: 12,
    recoil: [0.7, 0.1, 5, 0.4, 2.5], range: 0.85, reward: 600, alwaysSilenced: true, snd: { f: 3000, d: 0.08, t: 0, v: 0.35 }, model: 'tmp' }),
  mp5: W({ id: 'mp5', name: 'MP5 Navy', type: 'smg', slot: 'primary', price: 1500, dmg: 26, pen: 0.5, cycle: 0.08, auto: true,
    mag: 30, reserve: 120, reload: 2.6, speed: 250, spread: 0.008, moveInacc: 0.025, sprayInacc: 0.0028, sprayCap: 12,
    recoil: [0.7, 0.1, 5, 0.4, 2.5], range: 0.84, reward: 600, snd: { f: 2900, d: 0.1, t: 140, v: 0.6 }, model: 'mp5' }),
  ump45: W({ id: 'ump45', name: 'UMP45', type: 'smg', slot: 'primary', price: 1700, dmg: 30, pen: 0.55, cycle: 0.105, auto: true,
    mag: 25, reserve: 100, reload: 3.5, speed: 250, spread: 0.009, moveInacc: 0.025, sprayInacc: 0.003, sprayCap: 12,
    recoil: [0.9, 0.12, 6, 0.4, 2.5], range: 0.82, reward: 600, snd: { f: 2400, d: 0.12, t: 120, v: 0.65 }, model: 'ump' }),
  p90: W({ id: 'p90', name: 'P90', type: 'smg', slot: 'primary', price: 2350, dmg: 26, pen: 0.65, cycle: 0.066, auto: true,
    mag: 50, reserve: 100, reload: 3.4, speed: 245, spread: 0.01, moveInacc: 0.025, sprayInacc: 0.0025, sprayCap: 14,
    recoil: [0.7, 0.09, 5.5, 0.5, 3], range: 0.885, reward: 300, snd: { f: 3100, d: 0.1, t: 150, v: 0.6 }, model: 'p90' }),

  // ---- Gewehre ----
  galil: W({ id: 'galil', name: 'Galil', type: 'rifle', slot: 'primary', team: 'T', price: 2000, dmg: 30, pen: 0.77, cycle: 0.0875, auto: true,
    mag: 35, reserve: 90, reload: 2.45, speed: 240, spread: 0.005, moveInacc: 0.07, sprayInacc: 0.0032, sprayCap: 12,
    recoil: [1.0, 0.13, 7, 0.6, 3], range: 0.98, penetrate: 1, snd: { f: 2000, d: 0.18, t: 100, v: 0.85, p: 1 }, model: 'galil' }),
  famas: W({ id: 'famas', name: 'FAMAS', type: 'rifle', slot: 'primary', team: 'CT', price: 2250, dmg: 30, pen: 0.7, cycle: 0.0825, auto: true,
    mag: 25, reserve: 90, reload: 3.3, speed: 240, spread: 0.005, moveInacc: 0.07, sprayInacc: 0.0032, sprayCap: 12,
    recoil: [1.0, 0.13, 7, 0.5, 3], range: 0.96, burst: true, penetrate: 1, snd: { f: 2200, d: 0.16, t: 110, v: 0.8, p: 1 }, model: 'famas' }),
  ak47: W({ id: 'ak47', name: 'AK-47', type: 'rifle', slot: 'primary', team: 'T', price: 2500, dmg: 36, pen: 0.775, cycle: 0.0955, auto: true,
    mag: 30, reserve: 90, reload: 2.45, speed: 221, spread: 0.0035, moveInacc: 0.09, sprayInacc: 0.004, sprayCap: 12,
    recoil: [1.3, 0.17, 9, 0.8, 4], range: 0.98, penetrate: 1, snd: { f: 1800, d: 0.22, t: 90, v: 0.95, p: 1 }, model: 'ak' }),
  m4a1: W({ id: 'm4a1', name: 'M4A1', type: 'rifle', slot: 'primary', team: 'CT', price: 3100, dmg: 33, pen: 0.7, cycle: 0.09, auto: true,
    mag: 30, reserve: 90, reload: 3.05, speed: 230, spread: 0.003, moveInacc: 0.08, sprayInacc: 0.0034, sprayCap: 12,
    recoil: [1.05, 0.14, 7.5, 0.6, 3], range: 0.97, silencer: true, penetrate: 1, snd: { f: 2300, d: 0.18, t: 110, v: 0.85, p: 1 }, model: 'm4' }),
  sg552: W({ id: 'sg552', name: 'SG 552', type: 'rifle', slot: 'primary', team: 'T', price: 3500, dmg: 33, pen: 0.7, cycle: 0.0825, auto: true,
    mag: 30, reserve: 90, reload: 3.0, speed: 235, spread: 0.003, moveInacc: 0.08, sprayInacc: 0.0035, sprayCap: 12,
    recoil: [1.0, 0.14, 8, 0.6, 3], range: 0.955, zoom: [55], zoomSpeed: 200, penetrate: 1, snd: { f: 2100, d: 0.18, t: 100, v: 0.85, p: 1 }, model: 'sg552' }),
  aug: W({ id: 'aug', name: 'AUG', type: 'rifle', slot: 'primary', team: 'CT', price: 3500, dmg: 32, pen: 0.7, cycle: 0.09, auto: true,
    mag: 30, reserve: 90, reload: 3.3, speed: 221, spread: 0.003, moveInacc: 0.08, sprayInacc: 0.0033, sprayCap: 12,
    recoil: [0.95, 0.13, 7.5, 0.5, 3], range: 0.96, zoom: [55], zoomSpeed: 200, penetrate: 1, snd: { f: 2200, d: 0.18, t: 100, v: 0.85, p: 1 }, model: 'aug' }),
  scout: W({ id: 'scout', name: 'Scout', type: 'sniper', slot: 'primary', price: 2750, dmg: 75, pen: 0.85, cycle: 1.25, bolt: true,
    mag: 10, reserve: 90, reload: 2.0, speed: 260, zoomSpeed: 220, spread: 0.0015, noScope: 0.035, moveInacc: 0.06, sprayInacc: 0,
    recoil: [3, 0, 6, 0.3, 1], range: 0.98, zoom: [40, 15], penetrate: 1, snd: { f: 1900, d: 0.3, t: 85, v: 0.95 }, model: 'scout' }),
  awp: W({ id: 'awp', name: 'AWP', type: 'sniper', slot: 'primary', price: 4750, dmg: 115, pen: 0.97, cycle: 1.45, bolt: true,
    mag: 10, reserve: 30, reload: 2.9, speed: 210, zoomSpeed: 150, spread: 0.001, noScope: 0.08, moveInacc: 0.2, sprayInacc: 0,
    recoil: [5, 0, 8, 0.3, 1], range: 0.99, zoom: [40, 10], penetrate: 2, reward: 100, draw: 1.1, snd: { f: 1100, d: 0.55, t: 55, v: 1.2 }, model: 'awp' }),
  g3sg1: W({ id: 'g3sg1', name: 'G3SG1', type: 'sniper', slot: 'primary', team: 'T', price: 5000, dmg: 80, pen: 0.82, cycle: 0.25,
    mag: 20, reserve: 90, reload: 3.5, speed: 210, zoomSpeed: 150, spread: 0.002, noScope: 0.06, moveInacc: 0.12, sprayInacc: 0.01, sprayCap: 4,
    recoil: [2.5, 0.3, 8, 0.4, 1.5], range: 0.98, zoom: [40, 15], penetrate: 1, snd: { f: 1600, d: 0.3, t: 75, v: 1 }, model: 'g3' }),
  sg550: W({ id: 'sg550', name: 'SG 550', type: 'sniper', slot: 'primary', team: 'CT', price: 4200, dmg: 70, pen: 0.72, cycle: 0.25,
    mag: 30, reserve: 90, reload: 3.35, speed: 210, zoomSpeed: 150, spread: 0.002, noScope: 0.06, moveInacc: 0.12, sprayInacc: 0.01, sprayCap: 4,
    recoil: [2.2, 0.3, 8, 0.4, 1.5], range: 0.98, zoom: [40, 15], penetrate: 1, snd: { f: 1700, d: 0.3, t: 80, v: 1 }, model: 'sg550' }),

  // ---- Maschinengewehr ----
  m249: W({ id: 'm249', name: 'M249', type: 'mg', slot: 'primary', price: 5750, dmg: 32, pen: 0.8, cycle: 0.08, auto: true,
    mag: 100, reserve: 200, reload: 4.7, speed: 220, spread: 0.006, moveInacc: 0.1, sprayInacc: 0.0035, sprayCap: 14, draw: 1.0,
    recoil: [1.0, 0.13, 8, 0.8, 4], range: 0.97, penetrate: 1, snd: { f: 1900, d: 0.2, t: 90, v: 0.95 }, model: 'm249' }),

  // ---- Granaten & Bombe ----
  he: W({ id: 'he', name: 'HE-Granate', type: 'grenade', slot: 'he', price: 300, speed: 250, max: 1 }),
  flash: W({ id: 'flash', name: 'Blendgranate', type: 'grenade', slot: 'flash', price: 200, speed: 250, max: 2 }),
  smoke: W({ id: 'smoke', name: 'Rauchgranate', type: 'grenade', slot: 'smoke', price: 300, speed: 250, max: 1 }),
  c4: W({ id: 'c4', name: 'C4-Sprengsatz', type: 'c4', slot: 'c4', price: 0, speed: 250 }),
};

export const EQUIP = {
  vest: { id: 'vest', name: 'Kevlar-Weste', price: 650 },
  vesthelm: { id: 'vesthelm', name: 'Kevlar + Helm', price: 1000 },
  kit: { id: 'kit', name: 'Entschärfungsset', price: 200, team: 'CT' },
};

export const BUY_MENU = [
  { name: 'Pistolen', items: ['glock', 'usp', 'p228', 'deagle', 'elite', 'fiveseven'] },
  { name: 'Schrotflinten', items: ['m3', 'xm1014'] },
  { name: 'Maschinenpistolen', items: ['mac10', 'tmp', 'mp5', 'ump45', 'p90'] },
  { name: 'Gewehre', items: ['galil', 'famas', 'ak47', 'm4a1', 'sg552', 'aug', 'scout', 'awp', 'g3sg1', 'sg550'] },
  { name: 'Maschinengewehr', items: ['m249'] },
  { name: 'Primärmunition', action: 'ammo1' },
  { name: 'Sekundärmunition', action: 'ammo2' },
  { name: 'Ausrüstung', items: ['vest', 'vesthelm', 'flash', 'he', 'smoke', 'kit'] },
];

export function itemInfo(id) { return WEAPONS[id] || EQUIP[id]; }

export function newGun(id) {
  const def = WEAPONS[id];
  return { id, def, mag: def.mag, reserve: def.reserve, silenced: false, burstMode: false };
}

// ---- Lernbare Rückstoßmuster ----
// Automatikwaffen folgen bei Dauerfeuer immer demselben Muster: erst steil nach oben, dann in
// waffentypischen Bögen zur Seite. Wer es kennt, gleicht es mit der Maus aus (nach unten und
// gegen die Seitenbewegung ziehen). Werte je Schuss: [hoch°, seitlich°] (Ziel des Rückstoßes).
const patternCache = new Map();
export function sprayPattern(def) {
  if (!def.auto || !def.recoil || def.type === 'shotgun') return null;
  if (patternCache.has(def.id)) return patternCache.get(def.id);
  let h = 2166136261; for (const ch of def.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return ((h >>> 0) % 10000) / 10000; };
  const [k0, k1, maxUp, , maxSide] = def.recoil;
  const first = rnd() < 0.5 ? -1 : 1;           // erste Seitenrichtung
  const waveLen = 7 + Math.floor(rnd() * 5);     // Schüsse je Bogen
  const out = [];
  let up = 0;
  for (let n = 0; n < def.mag; n++) {
    // senkrechter Anstieg, nach etwa 10 Schüssen am Höchstwert (leichtes Nachwippen)
    up = Math.min(maxUp, up + k0 * 0.55 + k1 * Math.min(n, 10) * 0.9);
    const wob = n > 10 ? Math.sin(n * 1.7) * 0.25 : 0;
    // seitlich: die ersten Schüsse fast gerade, danach Bögen links/rechts
    const t = Math.max(0, n - 4);
    const side = first * maxSide * 0.85 * Math.sin((t / waveLen) * Math.PI) * Math.min(1, t / 3);
    out.push([up + wob, side + (rnd() - 0.5) * 0.12]);
  }
  patternCache.set(def.id, out);
  return out;
}
