// Spielerstatistik: wird im Browser gespeichert und lässt sich exportieren.
const KEY = 'sandsturm-stats';

export function emptyStats() {
  return {
    v: 1, since: Date.now(),
    games: 0, wins: 0, losses: 0, ties: 0,
    rounds: 0, roundsWon: 0,
    kills: 0, deaths: 0, headshots: 0,
    shots: 0, hits: 0, damage: 0,
    plants: 0, defuses: 0,
    bestGame: 0, playSec: 0,
    weapons: {}, // id -> Kills
    maps: {},    // id -> { games, wins }
  };
}

export const Stats = {
  data: emptyStats(),
  dirty: false,
  shotId: 0, lastHitShot: -1,
  load() {
    try { this.data = sanitize(JSON.parse(localStorage.getItem(KEY) || 'null')) || emptyStats(); } catch { this.data = emptyStats(); }
    return this.data;
  },
  save() {
    if (!this.dirty) return;
    this.dirty = false;
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* voll */ }
  },
  replace(d) { this.data = d; this.dirty = true; this.save(); },
  reset() { this.replace(emptyStats()); },
  add(k, n = 1) { this.data[k] = (this.data[k] || 0) + n; this.dirty = true; },
  shot() { this.shotId++; this.add('shots'); },
  hit(dmg) {
    if (this.lastHitShot !== this.shotId) { this.lastHitShot = this.shotId; this.add('hits'); }
    this.add('damage', Math.max(0, Math.round(dmg)));
  },
  kill(weaponId, hs) {
    this.add('kills'); if (hs) this.add('headshots');
    const w = this.data.weapons; w[weaponId] = (w[weaponId] || 0) + 1;
  },
  round(won) { this.add('rounds'); if (won) this.add('roundsWon'); this.save(); },
  game(mapId, result, kills, secs) {
    this.add('games');
    this.add(result === 'win' ? 'wins' : result === 'loss' ? 'losses' : 'ties');
    this.data.bestGame = Math.max(this.data.bestGame || 0, kills | 0);
    this.add('playSec', Math.round(secs));
    const m = this.data.maps[mapId] || (this.data.maps[mapId] = { games: 0, wins: 0 });
    m.games++; if (result === 'win') m.wins++;
    this.save();
  },
};

const NUMS = ['games', 'wins', 'losses', 'ties', 'rounds', 'roundsWon', 'kills', 'deaths', 'headshots', 'shots', 'hits', 'damage', 'plants', 'defuses', 'bestGame', 'playSec'];
const num = (v) => (Number.isFinite(+v) && +v >= 0 ? Math.min(Math.round(+v), 1e12) : 0);
const idOk = (k) => /^[a-z0-9_-]{1,32}$/i.test(k);

// Prüft fremde Daten (Import) und übernimmt nur bekannte Felder.
export function sanitize(src) {
  if (!src || typeof src !== 'object') return null;
  const d = emptyStats();
  for (const k of NUMS) d[k] = num(src[k]);
  if (Number.isFinite(+src.since) && +src.since > 0) d.since = +src.since;
  if (src.weapons && typeof src.weapons === 'object') for (const [k, v] of Object.entries(src.weapons)) if (idOk(k)) d.weapons[k] = num(v);
  if (src.maps && typeof src.maps === 'object') {
    for (const [k, v] of Object.entries(src.maps)) {
      if (idOk(k) && v && typeof v === 'object') d.maps[k] = { games: num(v.games), wins: Math.min(num(v.wins), num(v.games)) };
    }
  }
  return d;
}

// Zwei Statistiken zusammenzählen (Import „hinzufügen“).
export function mergeStats(a, b) {
  const d = sanitize(a) || emptyStats(), e = sanitize(b) || emptyStats();
  for (const k of NUMS) d[k] = k === 'bestGame' ? Math.max(d[k], e[k]) : d[k] + e[k];
  d.since = Math.min(d.since, e.since);
  for (const [k, v] of Object.entries(e.weapons)) d.weapons[k] = (d.weapons[k] || 0) + v;
  for (const [k, v] of Object.entries(e.maps)) {
    const m = d.maps[k] || (d.maps[k] = { games: 0, wins: 0 });
    m.games += v.games; m.wins += v.wins;
  }
  return d;
}
