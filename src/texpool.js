// Mehrere Hintergrund-Threads erzeugen die Texturen parallel, schon während das Menü offen ist.
// Klappt das nicht (alter Browser, gesperrte Worker), entstehen die Texturen wie früher beim Laden.
import { addPrebuilt, usedJobs } from './textures.js';
import { MAPS } from './map.js';

/* global __TEXWORKER_SRC__ */
const SRC = typeof __TEXWORKER_SRC__ === 'string' ? __TEXWORKER_SRC__ : '';
let workers = null, failed = !SRC, lastProgress = 0;
const queue = [], sent = new Set();
let total = 0, done = 0, fromStore = 0;
export const poolStats = () => ({ total, done, fromStore, failed });

function fail(why) {
  if (failed) return;
  failed = true;
  console.warn('Textur-Threads aus:', why);
  if (workers) for (const w of workers) w.terminate();
  workers = [];
  queue.length = 0;
}

function init() {
  if (workers || failed) return;
  try {
    const url = URL.createObjectURL(new Blob([SRC], { type: 'text/javascript' }));
    const n = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1));
    workers = [];
    cleanOldStores();
    for (let i = 0; i < n; i++) {
      const w = new Worker(url);
      w.busy = false;
      w.onmessage = (e) => {
        const d = e.data;
        if (d.bitmaps && d.key) addPrebuilt(d.key, d.bitmaps);
        if (d.cached) fromStore++;
        if (d.error) console.warn('Textur-Thread:', d.error);
        w.busy = false; done++; lastProgress = performance.now();
        pump();
      };
      w.onerror = (e) => { e.preventDefault && e.preventDefault(); fail(e.message || 'Fehler im Thread'); };
      workers.push(w);
    }
  } catch (err) { fail(err && err.message); }
}

// Texturspeicher früherer Spielversionen löschen (Name enthält die Version)
/* global __TEX_VERSION__ */
function cleanOldStores() {
  const cur = 'sandsturm-tex-' + (typeof __TEX_VERSION__ === 'string' ? __TEX_VERSION__ : 'dev');
  try {
    if (indexedDB.databases) indexedDB.databases().then((list) => { for (const d of list) if (d.name && d.name.startsWith('sandsturm-tex-') && d.name !== cur) indexedDB.deleteDatabase(d.name); }).catch(() => {});
  } catch { /* kein IndexedDB */ }
}

function pump() {
  if (failed) return;
  for (const w of workers) {
    if (w.busy || !queue.length) continue;
    w.busy = true;
    const job = queue.shift();
    w.postMessage({ job, jobKey: JSON.stringify(job) });
  }
}

// Texturen, die jede Karte braucht, plus die des Kartenthemas; dazu die beim letzten Spiel
// auf dieser Karte mitgeschriebenen (Figuren, Waffen, Fässer …)
const PV = { wueste: 0, mediterran: 4, toskana: 8, werft: 12, schnee: 16, bahnhof: 20 };
export function jobsFor(mapId) {
  const theme = (MAPS[mapId] || {}).theme || 'wueste';
  const J = (name, ...args) => [name, args];
  const list = [J('stone'), J('cobbles'), J('flagstones'), J('concrete'), J('crateWood', 0), J('crateWood', 1), J('crateWood', 2), J('doorWood'), J('burlap'), J('bark'),
    J('camo', 'desert'), J('camo', 'wood'), J('camo', 'urban'), J('paintedMetal', 0x2f5d8a), J('paintedMetal', 0x8a2f25), J('paintedMetal', 0x3e5a32), J('paintedMetal', 0x6b6f72)];
  const ground = { dschungel: 'jungleGround', werft: 'asphalt', bahnhof: 'asphalt', schnee: 'snow' }[theme] || 'sand';
  list.push(J(ground));
  if (theme === 'dschungel') for (let v = 0; v < 4; v++) list.push(J('templeStone', v));
  else for (let v = 0; v < 4; v++) list.push(J('plaster', v + (PV[theme] || 0)));
  if (theme === 'bahnhof') list.push(J('brick', 0), J('brick', 1), J('brick', 2), J('ballast'));
  if (theme !== 'dschungel' && theme !== 'schnee') list.push(J('grassDry'));
  try {
    const saved = JSON.parse(localStorage.getItem('sandsturm-tex-' + mapId) || '[]');
    for (const s of saved) list.push(JSON.parse(s));
  } catch { /* egal */ }
  return list;
}

export function prebuild(mapId) {
  init();
  if (failed) return;
  for (const j of jobsFor(mapId)) {
    const k = JSON.stringify(j);
    if (sent.has(k)) continue;
    sent.add(k); queue.push(j); total++;
  }
  pump();
}

// Warten, bis alle angeforderten Texturen da sind (mit Fortschritt). Bleibt ein Thread hängen,
// geht es nach einer Weile ohne ihn weiter – fehlende Texturen entstehen dann beim Laden.
export function waitPrebuilt(onProgress) {
  return new Promise((resolve) => {
    lastProgress = performance.now();
    const tick = () => {
      if (failed || done >= total) { onProgress && onProgress(1); resolve(); return; }
      onProgress && onProgress(done / total);
      if (performance.now() - lastProgress > 15000) { fail('keine Antwort'); resolve(); return; }
      setTimeout(tick, 50);
    };
    tick();
  });
}

// nach dem Spielstart mitschreiben, welche Texturen auf dieser Karte gebraucht wurden
export function rememberJobs(mapId) {
  try { localStorage.setItem('sandsturm-tex-' + mapId, JSON.stringify([...usedJobs])); } catch { /* voll */ }
}
export function resetJobLog() { usedJobs.clear(); }
// Komprimieren/Speichern während des Ladens anhalten, danach nachholen
export function setStorePaused(v) { if (workers && !failed) for (const w of workers) w.postMessage({ pause: v }); }
