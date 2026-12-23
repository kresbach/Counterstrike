// Rasterkarten mit zwei Bombenplätzen (A/B). Mehrere eigene Karten, Auswahl im Menü.
// Alle exportierten Tabellen werden beim Laden einer Karte in-place gefüllt,
// damit andere Module ihre Referenzen behalten.
import { CELL, PLAYER_R } from './config.js';

export const W = 60;
export const H = 64;
export const grid = new Array(W * H).fill('#');
export const cellHeight = new Float32Array(W * H);
export const roof = new Uint8Array(W * H);
export const ROOF_H = 3.4;
export const DECK = ROOF_H + 0.4;      // Oberseite von Brückenplatten und Obergeschossen (begehbar)
export const attic = new Uint8Array(W * H); // 1 = Obergeschoss mit Zimmerdecke bei ATTIC_H
export const ATTIC_H = 6.5, HOUSE_H = 7.2;
export const HOUSES = [];               // begehbare Häuser der aktiven Karte: [x, z, w, h] in Zellen
// r = Wasser mit Ufermauer (nicht begeh- oder überspringbar)
export const HEIGHTS = { '#': 6, D: 6, c: 0.9, C: 2.3, p: 0.5, '.': 0, g: 0, w: 2.6, b: 1.15, S: 1.0, r: 1.3,
  // begehbare Ebenen (Treppen, Galerien): Stufen höchstens 0,55 m, herunterspringen geht immer
  q: 1.0, k: 1.5, K: 2.0, u: 2.5, U: 3.0, Y: 3.35,
  // obere Ebenen, nur über Leitern erreichbar (Herunterspringen kostet ab ~4,8 m Leben)
  V: 4.6, X: 5.6,
  // L = Leiter (am Fuß), a = flaches Wasser, O = Tür (geschlossen), x = zerbrechliche Kiste,
  // G = Fenster mit Glas (Brüstung 1 m, Sturz ab 2,7 m), H = zerbrochenes Fenster,
  // E = Lüftungsgitter, e = Lüftungsschacht (nur geduckt), m = Kistenstapel (nur per Duck-Jump)
  // Z = Ebene 3,8 m (wie Brückenplatten), W = Fensteröffnung im Obergeschoss, N = Durchgang im Obergeschoss
  Z: 3.8, W: 4.5, N: 3.8, L: 0, a: 0, O: 2.7, x: 0.9, G: 2.7, H: 1.0, E: 1.25, e: 0, m: 1.6 };
// Zeichen für begehbare erhöhte Flächen
export const PLATFORM = new Set(['p', 'q', 'k', 'K', 'u', 'U', 'Y', 'Z', 'V', 'X']);
const WALK = new Set(['.', ...PLATFORM, 'L', 'a', 'O', 'N']);
// Decken (alles darüber ist massiv): Türsturz, Fenstersturz, Lüftungsschacht
const CEIL = { W: 6.4, N: 6.4, O: 2.8, G: 2.7, H: 2.7, E: 1.25, e: 1.25 };
export const ceilHeight = new Float32Array(W * H);
// Leiter-Zelle -> Index der oberen Zelle, an deren Seite die Leiter lehnt
export const ladderTo = new Int32Array(W * H).fill(-1);
const baseGrid = new Array(W * H);
const MAX_UP = 0.56, MAX_DROP = 3.45;
// Höhe für die Wegplanung: Türen gelten als offen
const navH = (cx, cz) => (cellAt(cx, cz) === 'O' ? 0 : cellH(cx, cz));
export function ceilAt(cx, cz) { return cx < 0 || cz < 0 || cx >= W || cz >= H ? 0 : ceilHeight[cz * W + cx]; }
// Zelle zur Laufzeit ändern (Tür auf/zu, Glas/Kiste/Gitter zerstört)
export function setCell(cx, cz, ch, h = HEIGHTS[ch]) {
  const i = cz * W + cx;
  grid[i] = ch; cellHeight[i] = h; ceilHeight[i] = CEIL[ch] || 0;
}
// Rundenbeginn: alle veränderlichen Zellen zurücksetzen
export function resetCells() {
  for (let i = 0; i < W * H; i++) if (grid[i] !== baseGrid[i]) setCell(i % W, (i / W) | 0, baseGrid[i]);
}
export function baseCell(cx, cz) { return baseGrid[cz * W + cx]; }

export const MAP = {};      // Beschreibung der aktiven Karte (Deko, Namen, Thema)
export const SITES = {};
export const BUYZONES = {};
export const SPAWNS = {};
export const T_ROUTES = {};
export const CT_HOLDS = {};
export const T_HOLDS = {};

function rect(x, z, w, h, ch = '.') {
  for (let zz = z; zz < z + h; zz++)
    for (let xx = x; xx < x + w; xx++)
      if (xx > 0 && zz > 0 && xx < W - 1 && zz < H - 1) grid[zz * W + xx] = ch;
}
function set(x, z, ch) { grid[z * W + x] = ch; }
function setMany(list, ch) { for (const [x, z] of list) set(x, z, ch); }
function roofRect(x, z, w, h) { for (let zz = z; zz < z + h; zz++) for (let xx = x; xx < x + w; xx++) roof[zz * W + xx] = 1; }
// Dachplatte (3,4–3,8 m) als Brücke/Balkon: darunter laufen, darauf stehen
const deck = roofRect;
function row(x, z, str, dx = 1, dz = 0) { for (let i = 0; i < str.length; i++) if (str[i] !== ' ') set(x + dx * i, z + dz * i, str[i]); }
const STAIR = 'pqkKuUY';
// Begehbares Haus aus Zeichenzeilen: '_' = Erdgeschoss mit Obergeschoss darüber, Treppenzeichen = Treppenhaus,
// W = Fenster oben, N = Durchgang oben, G/O = Fenster/Tür unten, ' ' = unverändert, '=' = überdachter Boden außerhalb
function unroof(x, z, w, h) { for (let zz = z; zz < z + h; zz++) for (let xx = x; xx < x + w; xx++) roof[zz * W + xx] = 0; }
function house(x, z, rows) {
  const w = Math.max(...rows.map((r) => r.length)), h = rows.length;
  rows.forEach((r, j) => [...r].forEach((c, i) => {
    if (c === ' ') return;
    const k = (z + j) * W + x + i;
    if (c === '_' || c === '=') { grid[k] = '.'; roof[k] = 1; } else { grid[k] = c; roof[k] = 0; }
    if (c !== '=' && c !== '.') attic[k] = 1;
  }));
  HOUSES.push([x, z, w, h]);
}
const inR = (cx, cz, x0, z0, x1, z1) => cx >= x0 && cx <= x1 && cz >= z0 && cz <= z1;

// ======================= Karte 1: „Oase“ (Wüstenstadt) =======================
const OASE = {
  id: 'oase', name: 'Oase', theme: 'wueste',
  build() {
    rect(22, 54, 16, 8);   // T-Spawn
    rect(38, 56, 10, 4);   // T -> Langer Weg
    rect(48, 20, 6, 40);   // Langer Weg
    rect(36, 6, 18, 14);   // Bombenplatz A
    rect(27, 32, 5, 22);   // Mitte
    rect(24, 24, 12, 8);   // Mittelplatz
    rect(27, 14, 5, 10);   // CT-Mitte
    rect(22, 4, 13, 10);   // CT-Spawn
    rect(35, 8, 1, 4);     // CT -> A
    rect(12, 6, 10, 4);    // CT -> B
    rect(4, 4, 14, 14);    // Bombenplatz B
    rect(10, 54, 12, 5);   // Tunneleingang
    rect(6, 30, 5, 29);    // Oberer Tunnel
    rect(4, 22, 11, 8);    // Tunnelhalle
    rect(8, 18, 4, 4);     // B-Eingang
    rect(11, 36, 16, 3);   // Unterer Tunnel
    rect(18, 14, 9, 3);    // B-Tore
    rect(36, 22, 6, 4, 'p'); // Steg (erhöht)
    rect(38, 18, 4, 4, 'p'); // Steg-Aufgang
    // Treppe auf den Wachposten über A (zum Herunterspringen), rechte Hälfte bleibt Durchgang
    setMany([[38, 21], [39, 21]], 'q'); setMany([[38, 20], [39, 20]], 'k'); setMany([[38, 19], [39, 19]], 'K'); setMany([[38, 18], [39, 18]], 'u');
    setMany([[48, 40], [49, 40], [50, 40], [53, 40], [48, 41], [49, 41], [50, 41], [53, 41]], 'D');
    setMany([[27, 19], [28, 19], [31, 19]], 'D');
    setMany([[29, 16], [30, 16]], 'C');
    setMany([[44, 11], [45, 11], [46, 11], [40, 14], [41, 14], [51, 8], [52, 17], [53, 17]], 'c');
    setMany([[45, 10], [46, 10], [52, 8]], 'C');
    setMany([[7, 7], [8, 7], [7, 8], [13, 10], [15, 15], [16, 15]], 'c');
    setMany([[12, 10], [12, 11], [5, 5], [6, 5]], 'C');
    setMany([[52, 27], [53, 27], [53, 28]], 'c');
    setMany([[50, 23]], 'C');
    setMany([[25, 29], [26, 29], [29, 27], [31, 46]], 'c');
    setMany([[34, 30]], 'C');
    setMany([[24, 56], [25, 56], [30, 60]], 'c');
    setMany([[35, 59], [43, 58]], 'C');
    setMany([[23, 6], [24, 6]], 'c');
    setMany([[33, 11]], 'C');
    setMany([[5, 23], [12, 28], [6, 44]], 'c');
    setMany([[13, 28], [10, 34]], 'C');
    rect(33, 40, 12, 9, 'g'); setMany([[32, 41], [32, 42], [32, 43], [32, 44], [32, 45], [32, 46], [32, 47]], 'w');
    rect(13, 41, 13, 11, 'g'); setMany([[26, 43], [26, 44], [26, 45], [26, 46], [26, 47], [26, 48], [26, 49]], 'w');
    setMany([[47, 59], [53, 59], [4, 29], [17, 4], [53, 6], [36, 6], [34, 4], [21, 58]], 'b');
    setMany([[47, 18], [48, 18], [10, 15], [11, 15], [24, 12], [25, 12]], 'S');
    roofRect(6, 32, 5, 9); roofRect(6, 43, 5, 10); roofRect(12, 36, 14, 3);
  },
  guard: 0.5,
  sites: { A: [40, 8, 50, 16, [43, 13]], B: [5, 5, 14, 14, [9, 10]] },
  buy: { T: [22, 53, 38, 62], CT: [21, 3, 35, 14] },
  spawns: { T: [23, 55, 36, 60], CT: [23, 5, 33, 12] },
  routes: {
    A: [[[42, 57], [51, 50], [51, 38], [51, 26]], [[29, 45], [29, 34], [31, 27], [38, 23], [39, 19]]],
    B: [[[18, 56], [8, 50], [8, 36], [9, 26], [9, 20]], [[29, 45], [29, 38], [18, 37], [8, 33], [9, 26], [9, 20]], [[29, 45], [26, 27], [13, 27], [9, 24], [9, 20]]],
  },
  ctHolds: {
    A: [[[52, 7], [50, 20]], [[38, 16], [39, 22]], [[49, 13], [51, 24]], [[42, 13], [38, 18]]],
    B: [[[8, 11], [9, 19]], [[14, 8], [9, 19]], [[5, 15], [9, 20]], [[14, 11], [9, 19]], [[7, 5, 1], [21, 14]]],
    MID: [[[29, 14], [29, 25]], [[25, 11], [29, 21]]],
  },
  tHolds: {
    A: [[[42, 8], [35, 10]], [[47, 15], [40, 20]], [[50, 11], [51, 25]], [[38, 12], [35, 9]]],
    B: [[[6, 7], [13, 7]], [[14, 14], [19, 15]], [[9, 13], [12, 7]], [[16, 9], [21, 8]]],
  },
  paved: (cx, cz) => inR(cx, cz, 36, 6, 53, 19) || inR(cx, cz, 4, 4, 17, 17) || inR(cx, cz, 22, 4, 34, 13) ||
    inR(cx, cz, 24, 24, 35, 31) || inR(cx, cz, 27, 14, 31, 23) || inR(cx, cz, 22, 54, 37, 61),
  concrete: (cx, cz) => inR(cx, cz, 11, 36, 26, 38),
  beamAlongX: (cx, cz) => cx >= 12 && cz >= 36 && cz <= 38,
  lamps: [[8.5, 36.5], [8.5, 49.5], [18.5, 37.5], [8.5, 45.5]],
  lintels: [[104, 82, 4.4, 0], [60, 39, 4.4, 0]],
  gardens: [[33, 40, 12, 9], [13, 41, 13, 11]],
  signs: [
    ['A →', '#c23020', 66, 2.2, 48.02, 0], ['← B', '#c23020', 49, 2.2, 108.02, 0], ['A →', '#c23020', 71, 2.2, 108.02, 0],
    ['A', '#c23020', 71.98, 2.6, 19, -Math.PI / 2, 1.6, 1.6], ['B', '#c23020', 36.02, 2.6, 12, Math.PI / 2, 1.6, 1.6],
    ['OASE', '#2a6a9a', 21.98, 2.0, 66, -Math.PI / 2, 3, 1.5], ['ZONE 7', '#3a7a3a', 95.98, 2.0, 90, -Math.PI / 2, 2.6, 1.3],
    ['SANDSTURM', '#d08a20', 53.98, 2.4, 60, -Math.PI / 2, 3.6, 1.6],
  ],
  loc(cx, cz) {
    if (cz >= 53 && cx >= 22 && cx < 38) return 'T-Spawn';
    if (cz <= 13 && cx >= 21 && cx < 35) return 'CT-Spawn';
    if (cx >= 48 && cz >= 20) return 'Langer Weg';
    if (cx >= 38 && cz >= 55) return 'Weg zum langen Gang';
    if (cx >= 36 && cz >= 18 && cz < 26) return 'Steg';
    if (cx >= 27 && cx < 32 && cz >= 32) return 'Mitte';
    if (cx >= 24 && cx < 36 && cz >= 24 && cz < 32) return 'Mittelplatz';
    if (cx >= 27 && cx < 32 && cz >= 14 && cz < 24) return 'CT-Mitte';
    if (cx >= 18 && cx < 27 && cz >= 14 && cz < 17) return 'B-Tore';
    if (cz >= 36 && cz < 39 && cx >= 11 && cx < 27) return 'Unterer Tunnel';
    if (cx < 15 && cz >= 22 && cz < 30) return 'Tunnelhalle';
    if (cx < 24 && cz >= 24 && cz < 30) return 'Karawanserei';
    if (cx < 12 && cz >= 30) return 'Oberer Tunnel';
    if (cz >= 54 && cx < 22) return 'Tunneleingang';
    if (cx >= 36 && cz < 20) return 'A-Zugang';
    if (cx < 22 && cz < 22) return 'B-Bereich';
    return '';
  },
};

// ================ Karte 2: „Altstadt“ (mediterrane Hafenstadt) ================
// Eigenes Layout: Marktplatz in der Mitte, Kirchhof (B) im Westen über einen
// überdachten Kellergang, Hafenmarkt (A) im Osten über die lange Hafengasse.
const ALTSTADT = {
  id: 'altstadt', name: 'Altstadt', theme: 'mediterran',
  build() {
    rect(24, 54, 14, 8);   // T-Spawn (Hafenplatz)
    rect(38, 56, 12, 4);   // T -> Hafengasse
    rect(47, 30, 4, 30);   // Hafengasse (lang)
    rect(42, 26, 9, 4);    // Knick der Hafengasse
    rect(42, 21, 4, 5);    // Bogen zum Hafenmarkt
    rect(40, 8, 15, 13);   // Bombenplatz A (Hafenmarkt)
    rect(28, 38, 4, 16);   // Mittelgasse
    rect(22, 28, 16, 10);  // Marktplatz
    rect(34, 22, 8, 6);    // Kurzer Weg zu A (Arkaden)
    rect(28, 11, 4, 17);   // Rathausgasse (CT-Mitte)
    rect(24, 3, 12, 8);    // CT-Spawn (Rathausplatz)
    rect(36, 6, 4, 4);     // CT -> A
    rect(19, 7, 5, 3);     // CT -> B
    rect(5, 6, 14, 12);    // Bombenplatz B (Kirchhof)
    rect(12, 55, 12, 4);   // T -> Keller
    rect(8, 36, 5, 23);    // Kellergang (überdacht)
    rect(5, 26, 12, 10);   // Weinkeller-Halle
    rect(8, 18, 5, 8);     // Kirchgasse
    rect(16, 30, 6, 3);    // Verbindung Marktplatz -> Halle
    rect(50, 9, 4, 4, 'p'); // Balkon am Hafenmarkt (erhöht)
    rect(12, 26, 3, 2, 'p'); // Podest in der Halle
    // Tore
    setMany([[47, 42], [48, 42], [50, 42]], 'D');
    setMany([[28, 18], [31, 18]], 'D');
    // Kisten
    setMany([[44, 12], [45, 12], [44, 13], [51, 16], [52, 16], [47, 19]], 'c');
    setMany([[45, 13], [41, 10]], 'C');
    setMany([[9, 9], [10, 9], [9, 10], [15, 14], [16, 14], [13, 7]], 'c');
    setMany([[10, 10], [6, 15]], 'C');
    setMany([[24, 30], [25, 30], [36, 31]], 'c');
    setMany([[35, 33], [23, 36]], 'C');
    setMany([[48, 48], [44, 28]], 'c');
    setMany([[50, 35]], 'C');
    setMany([[7, 28], [6, 33]], 'c');
    setMany([[15, 34]], 'C');
    setMany([[26, 57], [27, 57], [33, 60]], 'c');
    setMany([[36, 59]], 'C');
    setMany([[25, 5]], 'c');
    setMany([[33, 8]], 'C');
    // Innenhöfe mit Gärten hinter niedrigen Mauern
    rect(33, 39, 12, 10, 'g'); setMany([[32, 40], [32, 41], [32, 42], [32, 43], [32, 44], [32, 45], [32, 46], [32, 47]], 'w');
    rect(14, 40, 13, 11, 'g'); setMany([[27, 41], [27, 42], [27, 43], [27, 44], [27, 45], [27, 46], [27, 47], [27, 48]], 'w');
    // Fässer & Sandsäcke
    setMany([[49, 57], [37, 26], [6, 7], [18, 16], [24, 4], [13, 57], [53, 20]], 'b');
    setMany([[43, 24], [44, 24], [11, 22], [12, 22], [24, 9], [35, 9]], 'S');
    roofRect(8, 38, 5, 8); roofRect(8, 48, 5, 9); roofRect(16, 30, 6, 3); roofRect(47, 44, 4, 5);
  },
  sites: { A: [41, 9, 53, 19, [46, 15]], B: [5, 25, 16, 35, [11, 29]] },
  buy: { T: [23, 53, 38, 62], CT: [23, 2, 36, 11] },
  spawns: { T: [25, 55, 36, 60], CT: [25, 4, 34, 9] },
  routes: {
    A: [[[42, 57], [48, 50], [49, 32], [44, 27], [43, 22]], [[30, 48], [34, 45], [44, 45], [49, 40], [49, 31], [43, 22]], [[30, 48], [30, 40], [30, 31], [37, 24], [43, 23]]],
    B: [[[18, 57], [10, 50], [10, 43], [10, 37]], [[30, 48], [30, 40], [25, 31], [18, 31]]],
  },
  ctHolds: {
    A: [[[46, 10], [43, 22]], [[53, 15, 1], [43, 22]], [[41, 17], [36, 24]], [[49, 18], [43, 23]]],
    B: [[[6, 26], [10, 38]], [[15, 34], [10, 38]], [[14, 25], [19, 31]], [[16, 22, 1], [12, 34]], [[10, 22], [10, 36]]],
    MID: [[[29, 13], [30, 27]], [[26, 9], [29, 20]]],
  },
  tHolds: {
    A: [[[42, 10], [37, 8]], [[47, 17], [43, 22]], [[53, 10], [43, 22]], [[40, 14], [37, 7]]],
    B: [[[7, 35], [10, 20]], [[15, 34], [10, 20]], [[15, 28], [10, 21]], [[8, 30], [16, 24]]],
  },
  paved: (cx, cz) => !inR(cx, cz, 8, 37, 12, 58),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 40, 8, 54, 20) || inR(cx, cz, 22, 28, 37, 37) || inR(cx, cz, 24, 3, 35, 10) || inR(cx, cz, 4, 24, 17, 36),
  beamAlongX: (cx, cz) => cz >= 30 && cz <= 32 && cx >= 16 && cx <= 21,
  lamps: [[10.5, 41.5], [10.5, 52.5], [19.5, 31.5], [49, 46.5]],
  lintels: [[98, 85, 8.4, 0], [60, 37, 8.4, 0]],
  gardens: [[33, 39, 12, 4], [33, 47, 12, 2], [14, 40, 13, 11]],
  signs: [
    ['A →', '#1d5fa8', 93.98, 2.2, 112, -Math.PI / 2], ['← B', '#1d5fa8', 47.98, 2.2, 112, -Math.PI / 2],
    ['A', '#1d5fa8', 83.98, 2.6, 48, -Math.PI / 2, 1.6, 1.6], ['B', '#1d5fa8', 26.02, 2.6, 40, Math.PI / 2, 1.6, 1.6],
    ['MERCATO', '#b8502c', 44.02, 2.6, 70.5, Math.PI / 2, 3.4, 1.5], ['PORTO', '#2a6a9a', 101.98, 2.4, 80, -Math.PI / 2, 3, 1.4],
    ['ALTSTADT', '#7a4a20', 75.98, 2.4, 64, -Math.PI / 2, 3.6, 1.5],
  ],
  loc(cx, cz) {
    if (cz >= 53 && cx >= 23 && cx < 38) return 'T-Spawn (Hafenplatz)';
    if (cz <= 11 && cx >= 23 && cx < 36) return 'CT-Spawn (Rathaus)';
    if (cx >= 46 && cz >= 30) return 'Hafengasse';
    if (cx >= 38 && cz >= 55) return 'Weg zur Hafengasse';
    if (cx >= 42 && cz >= 21 && cz < 30) return 'Bogen';
    if (cx >= 34 && cz >= 22 && cz < 28) return 'Arkaden';
    if (cx >= 28 && cx < 32 && cz >= 38) return 'Mittelgasse';
    if (cx >= 22 && cx < 38 && cz >= 28 && cz < 38) return 'Marktplatz';
    if (cx >= 28 && cx < 32 && cz >= 11 && cz < 28) return 'Rathausgasse';
    if (cx >= 16 && cx < 22 && cz >= 30 && cz < 33) return 'Durchgang';
    if (cx >= 13 && cx < 20 && cz >= 18 && cz < 24) return 'Pfarrhaus';
    if (cx < 18 && cz >= 24 && cz < 37) return 'Kirchplatz';
    if (cx >= 32 && cx < 47 && cz >= 44 && cz < 46) return 'Gartenweg';
    if (cx < 13 && cz >= 37) return 'Kellergang';
    if (cz >= 54 && cx < 24) return 'Kellereingang';
    if (cx < 13 && cz >= 18 && cz < 26) return 'Kirchgasse';
    if (cx >= 36 && cz < 21) return 'A-Zugang';
    if (cx < 24 && cz < 18) return 'Kirchhof';
    return '';
  },
};

// ================= Karte 3: „Borgo“ (toskanisches Bergdorf) =================
// Eigenes Layout: T im Südwesten (Weinberg), CT im Nordosten (Kirche),
// Piazza in der Mitte, Bombenplatz A im Nordwesten (Klosterhof), B im Südosten (Markt).
const BORGO = {
  id: 'borgo', name: 'Borgo', theme: 'toskana',
  build() {
    rect(3, 50, 14, 11);   // T-Spawn (Weinberg)
    rect(43, 3, 14, 10);   // CT-Spawn (Kirchplatz)
    rect(4, 4, 15, 13);    // Bombenplatz A (Klosterhof)
    rect(41, 46, 15, 13);  // Bombenplatz B (Markt)
    rect(22, 24, 16, 14);  // Piazza
    rect(6, 17, 4, 33);    // Weinberggasse (T -> A)
    rect(16, 44, 4, 7);    // Treppe zur Piazza
    rect(16, 38, 8, 6);    // Brunnengasse
    rect(17, 54, 25, 4);   // Untere Gasse (T -> B)
    rect(8, 21, 15, 4);    // Querweg Piazza -> A
    rect(14, 17, 4, 4);    // Klostertor
    rect(38, 34, 4, 12);   // Marktgasse (Piazza -> B)
    rect(19, 6, 24, 4);    // Obere Straße (CT -> A)
    rect(30, 10, 4, 14);   // Kirchgasse (CT -> Piazza)
    rect(50, 13, 4, 33);   // Ostweg (CT -> B)
    rect(38, 28, 12, 3);   // Cantina (überdacht)
    rect(33, 25, 4, 3, 'p'); // Bühne auf der Piazza
    rect(52, 55, 3, 3, 'p'); // Laderampe am Markt
    // Tore
    setMany([[34, 54], [34, 55], [34, 57]], 'D');
    setMany([[50, 36], [52, 36], [53, 36]], 'D');
    // Kisten
    setMany([[8, 8], [9, 8], [8, 9], [14, 12], [15, 12], [12, 5]], 'c');
    setMany([[9, 9], [17, 14]], 'C');
    setMany([[45, 50], [46, 50], [45, 51], [52, 49], [43, 56]], 'c');
    setMany([[46, 51], [49, 55]], 'C');
    setMany([[25, 27], [26, 27], [29, 32], [35, 35]], 'c');
    setMany([[24, 35], [31, 27]], 'C');
    setMany([[40, 40], [22, 55], [38, 57], [7, 30], [52, 20], [5, 52], [6, 52], [45, 5]], 'c');
    setMany([[39, 43], [28, 54], [8, 40], [51, 40], [14, 58], [55, 10]], 'C');
    // Weinberg-Höfe hinter niedrigen Mauern
    rect(11, 26, 8, 10, 'g'); setMany([[10, 27], [10, 28], [10, 29], [10, 30], [10, 31], [10, 32], [10, 33], [10, 34]], 'w');
    rect(40, 14, 9, 10, 'g'); setMany([[49, 15], [49, 16], [49, 17], [49, 18], [49, 19], [49, 20], [49, 21], [49, 22]], 'w');
    // Fässer & Sandsäcke
    setMany([[4, 59], [16, 5], [37, 24], [55, 47], [43, 4], [21, 40], [39, 29]], 'b');
    setMany([[14, 18], [15, 18], [38, 9], [39, 9], [50, 44], [51, 44]], 'S');
    roofRect(38, 28, 12, 3); roofRect(24, 54, 8, 4); roofRect(26, 6, 6, 4);
  },
  guard: 0.15,
  sites: { A: [5, 5, 17, 15, [10, 11]], B: [42, 46, 54, 57, [50, 48]] },
  buy: { T: [3, 49, 17, 61], CT: [42, 2, 57, 16] },
  spawns: { T: [3, 55, 12, 60], CT: [44, 6, 51, 13] },
  routes: {
    A: [[[8, 45], [8, 30], [8, 22], [8, 15]], [[17, 47], [20, 40], [25, 31], [18, 23], [16, 18], [12, 12]]],
    B: [[[20, 56], [30, 56], [38, 56], [45, 53]], [[17, 47], [20, 40], [30, 34], [39, 38], [40, 44], [47, 48]]],
  },
  ctHolds: {
    A: [[[12, 7], [20, 8]], [[16, 10], [8, 20]], [[9, 7], [8, 19]], [[11, 15], [16, 19]], [[14, 6], [18, 14]]],
    B: [[[48, 49], [51, 40]], [[41, 51], [36, 55]], [[54, 48], [42, 47]], [[51, 50], [40, 55]]],
    MID: [[[20, 9], [18, 17]], [[51, 43], [43, 46]]],
  },
  tHolds: {
    A: [[[7, 6], [25, 8]], [[13, 9], [16, 19]], [[17, 7], [25, 8]], [[5, 11], [8, 20]]],
    B: [[[44, 55], [30, 56]], [[54, 50], [51, 40]], [[49, 47], [51, 40]], [[42, 49], [39, 42]]],
  },
  paved: (cx, cz) => !inR(cx, cz, 3, 50, 16, 60),
  concrete: (cx, cz) => inR(cx, cz, 38, 28, 49, 30),
  flag: (cx, cz) => inR(cx, cz, 22, 24, 37, 37) || inR(cx, cz, 4, 4, 18, 16) || inR(cx, cz, 43, 3, 56, 12),
  beamAlongX: () => true,
  lamps: [[43.5, 29.5], [28, 55.5], [29, 7.5], [47, 29.5]],
  lintels: [[69, 112, 8.4, Math.PI / 2], [104, 73, 8.4, 0]],
  gardens: [[11, 26, 8, 10], [40, 14, 9, 10]],
  signs: [
    ['← A', '#8a2a1a', 26, 2.2, 100.02, 0], ['A', '#8a2a1a', 20, 2.6, 8.02, 0, 1.6, 1.6],
    ['B', '#8a2a1a', 96, 2.6, 117.98, Math.PI, 1.6, 1.6], ['PIAZZA', '#7a3a1a', 52, 2.6, 48.02, 0, 3.4, 1.5],
    ['BORGO', '#2a5a8a', 6.02, 2.4, 110, Math.PI / 2, 3, 1.4], ['CANTINA', '#6a2a4a', 88, 2.4, 56.02, 0, 3, 1.4],
  ],
  loc(cx, cz) {
    if (cx <= 17 && cz >= 49) return 'T-Spawn (Weinberg)';
    if (cx >= 42 && cz <= 13) return 'CT-Spawn (Kirchplatz)';
    if (cz >= 54 && cx > 17) return 'Untere Gasse';
    if (cx >= 6 && cx <= 9 && cz >= 17) return 'Weinberggasse';
    if (cx >= 24 && cx <= 31 && cz >= 38 && cz <= 43) return 'Winzerhaus';
    if (cx >= 16 && cx <= 23 && cz >= 38) return 'Brunnengasse';
    if (cx >= 22 && cx <= 37 && cz >= 24 && cz <= 37) return 'Piazza';
    if (cx >= 38 && cz >= 28 && cz <= 30 && cx <= 49) return 'Cantina';
    if (cx >= 38 && cx <= 41 && cz >= 34) return 'Marktgasse';
    if (cx >= 50 && cz >= 13) return 'Ostweg';
    if (cx >= 30 && cx <= 33 && cz >= 10) return 'Kirchgasse';
    if (cz >= 6 && cz <= 9 && cx >= 19) return 'Obere Straße';
    if (cz >= 17 && cz <= 24) return 'Klostertor';
    return '';
  },
};

// ============== Karte 4: „Tempel“ (Dschungelruinen am Fluss) ==============
// Eigenes Layout: Fluss quer durch die Mitte mit zwei Steinbrücken,
// Tempelhof (A) im Nordosten mit Altar, Ruinenfeld (B) im Nordwesten.
const TEMPEL = {
  id: 'tempel', name: 'Tempel', theme: 'dschungel', fog: [0xaebaa0, 0.0045],
  build() {
    rect(22, 52, 16, 9);   // T-Spawn (Expeditionslager)
    rect(23, 3, 14, 8);    // CT-Spawn
    rect(40, 6, 15, 14);   // Bombenplatz A (Tempelhof)
    rect(5, 6, 15, 13);    // Bombenplatz B (Ruinenfeld)
    rect(4, 26, 52, 12);   // Flusstal
    rect(4, 30, 52, 3, 'r'); // Fluss
    rect(14, 30, 4, 3, 'p'); // Westbrücke
    rect(42, 30, 4, 3, 'p'); // Ostbrücke
    rect(12, 50, 10, 4);   // Lager -> Westpfad
    rect(12, 38, 5, 15);   // Westpfad
    rect(38, 50, 7, 4);    // Lager -> Ostpfad
    rect(44, 38, 5, 15);   // Ostpfad
    rect(28, 38, 4, 14);   // Mittelpfad
    rect(10, 19, 5, 7);    // Aufgang B
    rect(46, 20, 5, 6);    // Aufgang A
    rect(28, 11, 4, 15);   // Tempeltunnel (CT -> Tal)
    rect(20, 7, 3, 4);     // CT -> B
    rect(37, 8, 3, 4);     // CT -> A
    rect(45, 10, 4, 4, 'p'); // Altar
    // Säulen und Mauerreste im Tal
    setMany([[20, 27], [36, 27], [24, 35], [40, 35], [8, 36], [52, 27]], '#');
    setMany([[28, 45], [31, 45]], 'D');
    setMany([[8, 9], [9, 9], [8, 10], [15, 14], [16, 14], [43, 9], [44, 9], [50, 16], [51, 16]], 'c');
    setMany([[9, 10], [13, 7], [44, 10], [52, 8]], 'C');
    setMany([[10, 28], [11, 28], [25, 28], [33, 36], [48, 36], [38, 27], [14, 45], [25, 55], [26, 55], [25, 5]], 'c');
    setMany([[22, 36], [49, 28], [46, 42], [35, 58], [34, 8]], 'C');
    rect(33, 40, 10, 9, 'g'); setMany([[32, 41], [32, 42], [32, 43], [32, 44], [32, 45], [32, 46], [32, 47]], 'w');
    rect(18, 40, 9, 9, 'g'); setMany([[27, 41], [27, 42], [27, 43], [27, 44], [27, 46], [27, 47]], 'w');
    setMany([[23, 59], [6, 7], [53, 18], [30, 12]], 'b');
    setMany([[29, 24], [12, 24], [13, 24], [47, 24], [48, 24]], 'S');
    roofRect(28, 14, 4, 8); roofRect(12, 40, 5, 6);
  },
  guard: 0.8,
  sites: { A: [41, 7, 53, 18, [47, 11]], B: [5, 21, 17, 28, [8, 25]] },
  buy: { T: [21, 51, 38, 61], CT: [22, 2, 37, 11] },
  spawns: { T: [23, 53, 36, 59], CT: [24, 4, 35, 9] },
  routes: {
    A: [[[40, 52], [46, 46], [46, 39], [44, 34], [44, 31], [49, 23], [48, 20]], [[30, 48], [30, 40], [34, 35], [43, 34], [44, 31], [49, 23]]],
    B: [[[18, 52], [14, 46], [14, 39], [15, 35], [15, 30]], [[30, 48], [30, 40], [27, 34], [31, 30], [24, 27], [19, 26]]],
  },
  ctHolds: {
    A: [[[45, 8], [39, 9]], [[51, 15], [48, 22]], [[42, 18], [48, 22]], [[50, 10], [38, 9]]],
    B: [[[6, 21], [15, 31]], [[17, 22], [15, 31]], [[8, 28], [21, 27]], [[20, 22, 1], [10, 27]], [[12, 17], [12, 26]]],
    MID: [[[30, 14], [30, 28]], [[26, 8], [30, 13]]],
  },
  tHolds: {
    A: [[[42, 8], [38, 9]], [[48, 17], [48, 22]], [[53, 12], [48, 22]], [[44, 15], [38, 9]]],
    B: [[[5, 29], [12, 18]], [[17, 28], [12, 18]], [[14, 22], [19, 21]], [[5, 22], [12, 19]]],
  },
  paved: (cx, cz) => inR(cx, cz, 4, 26, 55, 37) && (cz === 29 || cz === 33),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 40, 6, 54, 19) || inR(cx, cz, 5, 6, 19, 18) || inR(cx, cz, 4, 20, 18, 28) || inR(cx, cz, 23, 3, 36, 10) || inR(cx, cz, 28, 11, 31, 25),
  beamAlongX: () => false,
  lamps: [[30, 16.5], [14.5, 42.5], [30, 20.5]],
  lintels: [[60, 91, 8.4, 0]],
  gardens: [[33, 40, 10, 9], [18, 40, 9, 9]],
  signs: [
    ['A →', '#c8a040', 67, 2.2, 104.02, 0], ['← B', '#c8a040', 49, 2.2, 104.02, 0],
    ['A', '#c8a040', 95, 2.6, 12.02, 0, 1.6, 1.6], ['B', '#c8a040', 14, 2.6, 40.02, 0, 1.6, 1.6],
    ['EXPEDITION 7', '#d8d0b0', 44.02, 2.2, 112, Math.PI / 2, 3.4, 1.3],
  ],
  loc(cx, cz) {
    if (cz >= 51 && cx >= 21 && cx <= 38) return 'T-Spawn (Lager)';
    if (cz <= 10 && cx >= 22 && cx <= 37) return 'CT-Spawn';
    if (cz >= 30 && cz <= 32 && cx >= 14 && cx <= 17) return 'Westbrücke';
    if (cz >= 30 && cz <= 32 && cx >= 42 && cx <= 45) return 'Ostbrücke';
    if (cx >= 28 && cx <= 29 && cz >= 29 && cz <= 33) return 'Hängebrücke';
    if (cx < 19 && cz >= 20 && cz <= 29) return 'Opferhof';
    if (cz >= 26 && cz <= 37) return cz < 30 ? 'Nordufer' : 'Südufer';
    if (cx >= 28 && cx <= 31 && cz >= 11 && cz < 26) return 'Tempeltunnel';
    if (cx >= 28 && cx <= 31 && cz >= 38) return 'Mittelpfad';
    if (cx <= 22 && cz >= 38) return 'Westpfad';
    if (cx >= 38 && cz >= 38) return 'Ostpfad';
    if (cx >= 19 && cx <= 25 && cz >= 19 && cz <= 24) return 'Tempelkammer';
    if (cx < 20 && cz < 19) return 'Ruinenfeld';
    if (cx < 20 && cz === 19) return 'Aufgang B';
    if (cx > 40 && cz >= 20) return 'Aufgang A';
    return '';
  },
};

// ============== Karte 5: „Werft“ (Industriehafen mit Containern) ==============
// Eigenes Layout: Hafenbecken mit Mittelsteg, Containerterminal (A) im Südosten,
// Lagerhalle (B) im Nordwesten, Straßen außen herum.
const WERFT = {
  id: 'werft', name: 'Werft', theme: 'werft', fog: [0xc4c8cc, 0.0035],
  build() {
    rect(4, 52, 16, 9);    // T-Spawn (Lkw-Hof)
    rect(42, 4, 14, 9);    // CT-Spawn (Verwaltung)
    rect(36, 40, 20, 16);  // Bombenplatz A (Containerterminal)
    rect(5, 5, 17, 15);    // Bombenplatz B (Lagerhalle)
    rect(23, 14, 23, 22);  // Kai
    rect(27, 19, 14, 12, 'r'); // Hafenbecken
    rect(27, 24, 14, 2, 'p');  // Mittelsteg
    rect(20, 56, 20, 4);   // Südstraße
    rect(12, 36, 4, 13);   // Westgasse (Zugang nur durch das Kontrollhaus)
    rect(12, 50, 4, 2);    // Nische am Lkw-Hof
    rect(12, 32, 11, 4);   // Zufahrt Kai
    rect(24, 36, 4, 20);   // Mittelgasse
    rect(42, 36, 4, 4);    // Kai -> A
    rect(22, 16, 1, 2);    // Hallentor
    rect(8, 20, 4, 16);    // Rampe zur Halle
    rect(22, 6, 20, 4);    // Nordstraße
    rect(42, 13, 4, 1);    // CT -> Kai
    rect(50, 13, 4, 27);   // Oststraße
    rect(46, 22, 4, 3);    // Kai -> Oststraße
    setMany([[31, 6], [31, 7], [31, 9]], 'D');
    setMany([[50, 30], [51, 30], [53, 30]], 'D');
    // Container (hoch) und Paletten (niedrig)
    setMany([[39, 43], [40, 43], [41, 43], [45, 46], [45, 47], [45, 48], [50, 43], [51, 43], [40, 51], [41, 51], [42, 51], [48, 52], [49, 52], [24, 50], [25, 50], [26, 42], [27, 42], [36, 57], [36, 58]], 'C');
    setMany([[38, 48], [53, 50], [44, 53]], 'c');
    setMany([[24, 15], [25, 15], [43, 32], [44, 32], [24, 33], [9, 9], [17, 7], [12, 16], [30, 58], [51, 25], [36, 7], [17, 59], [54, 11]], 'C');
    setMany([[30, 16], [36, 33], [44, 20], [8, 8], [9, 8], [14, 12], [15, 12], [18, 17], [22, 57], [52, 32], [30, 8], [6, 54], [7, 54], [45, 6]], 'c');
    setMany([[5, 60], [20, 6], [35, 58], [55, 54], [44, 14], [23, 35]], 'b');
    setMany([[12, 34], [13, 34], [51, 38], [52, 38], [25, 39], [26, 39]], 'S');
    roofRect(5, 5, 9, 15);
  },
  guard: 0.3,
  sites: { A: [37, 41, 54, 54, [51, 45]], B: [6, 6, 20, 18, [17, 8]] },
  buy: { T: [3, 51, 20, 61], CT: [41, 8, 56, 26] },
  spawns: { T: [5, 53, 18, 59], CT: [41, 15, 45, 24] },
  routes: {
    A: [[[18, 57], [30, 57], [38, 57], [46, 54]], [[26, 50], [25, 38], [30, 33], [42, 34], [43, 38], [47, 44]]],
    B: [[[26, 50], [21, 46], [13, 45], [13, 40], [10, 33], [10, 25], [10, 20], [12, 15]], [[26, 50], [25, 38], [24, 30], [24, 18], [22, 16], [18, 15]]],
  },
  ctHolds: {
    A: [[[52, 42], [44, 37]], [[38, 45], [30, 57]], [[47, 41], [43, 37]], [[53, 53], [37, 57]]],
    B: [[[19, 13], [23, 16]], [[6, 19], [10, 24]], [[14, 7], [25, 8]], [[20, 16], [24, 17]]],
    MID: [[[21, 11], [23, 16]], [[14, 14], [10, 21]]],
  },
  tHolds: {
    A: [[[39, 41], [43, 37]], [[53, 45], [52, 35]], [[42, 54], [33, 57]], [[48, 48], [52, 38]]],
    B: [[[6, 6], [25, 8]], [[19, 8], [25, 8]], [[13, 18], [10, 22]], [[20, 13], [23, 16]]],
  },
  paved: (cx, cz) => inR(cx, cz, 36, 40, 55, 55) || inR(cx, cz, 23, 14, 45, 35) || inR(cx, cz, 42, 4, 55, 12) || inR(cx, cz, 5, 5, 21, 19),
  concrete: (cx, cz) => inR(cx, cz, 5, 5, 21, 19),
  flag: () => false,
  beamAlongX: () => false,
  lamps: [[9, 8.5], [9, 15.5], [12, 12]],
  lintels: [[63, 16, 8.4, Math.PI / 2], [104, 61, 8.4, 0]],
  gardens: [],
  signs: [
    ['B ↑', '#e8c020', 17, 2.2, 104.02, 0], ['A →', '#e8c020', 35, 2.2, 104.02, 0],
    ['TERMINAL A', '#e8c020', 97, 2.6, 111.98, Math.PI, 3.6, 1.4], ['HALLE B', '#e8c020', 25, 2.6, 10.02, 0, 3.2, 1.4],
    ['DOCK 4', '#f0f0f0', 46.02, 2.4, 50, Math.PI / 2, 3, 1.4],
  ],
  loc(cx, cz) {
    if (cx <= 20 && cz >= 51) return 'T-Spawn (Lkw-Hof)';
    if (cx >= 41 && cz >= 14 && cz <= 24 && cx <= 54) return 'CT-Spawn';
    if (cz >= 56) return 'Südstraße';
    if (cx >= 27 && cx <= 28 && cz >= 17 && cz <= 31) return 'Kranbrücke';
    if (cx >= 27 && cx <= 40 && cz >= 24 && cz <= 25) return 'Mittelsteg';
    if (cx >= 23 && cx <= 45 && cz >= 14 && cz <= 35) return 'Kai';
    if (cx >= 50 && cz >= 13) return 'Oststraße';
    if (cz >= 6 && cz <= 9 && cx >= 22) return 'Nordstraße';
    if (cx >= 24 && cx <= 27 && cz >= 36) return 'Mittelgasse';
    if (cx >= 16 && cx <= 23 && cz >= 42 && cz <= 47) return 'Kontrollhaus';
    if (cx >= 12 && cx <= 15 && cz >= 36) return 'Westgasse';
    if (cx >= 8 && cx <= 11 && cz >= 20) return 'Rampe';
    if (cx >= 12 && cz >= 32 && cz <= 35) return 'Zufahrt';
    return '';
  },
};


// ============== Karte 6: „Zitadelle“ (Wüstenfestung, umgekehrte Lage) ==============
// Eigenes Layout: T kommt von Norden (Karawanenhof), CT hält den Süden (Kommandantur).
// A ist der erhöhte Burghof in der Mitte mit Wehrgang über dem Osttor, B die Zisterne im Südwesten.
const ZITADELLE = {
  id: 'zitadelle', name: 'Zitadelle', theme: 'wueste',
  build() {
    rect(20, 3, 18, 8);    // T-Spawn (Karawanenhof)
    rect(14, 6, 6, 4);     // T -> Westhof
    rect(5, 6, 9, 5);      // Westhof
    rect(6, 11, 4, 20);    // Westmauer
    rect(5, 31, 12, 7);    // Torhalle
    rect(8, 38, 4, 6);     // Torhalle -> B
    rect(4, 44, 17, 14);   // Bombenplatz B (Zisterne)
    rect(38, 5, 12, 4);    // T -> Osttor
    rect(46, 9, 5, 12);    // Ostmauer
    rect(46, 21, 4, 3);    // Osttor
    rect(32, 24, 20, 14);  // Bombenplatz A (Burghof)
    rect(26, 11, 4, 11);   // Mittelgang
    rect(20, 22, 9, 14);   // Basar
    rect(29, 28, 3, 4);    // Basar -> A
    rect(20, 36, 4, 8);    // Basar -> B
    rect(21, 44, 3, 2);
    rect(17, 33, 3, 3);    // Torhalle <-> Basar
    rect(38, 46, 17, 13);  // CT-Spawn (Kommandantur)
    rect(46, 38, 4, 8);    // CT -> A (Rampe)
    rect(34, 38, 4, 12);   // CT -> A (Zwinger)
    rect(21, 50, 17, 4);   // CT -> B (Südgang)
    rect(37, 14, 9, 3);    // Wachhaus -> Ostmauer
    // Burghof: Podest mit Bergfried-Sockel, Wehrgang über dem Osttor
    rect(37, 28, 8, 7, 'p'); rect(39, 29, 5, 4, 'q');
    row(33, 24, STAIR); deck(40, 24, 12, 2); row(51, 26, 'YUuKkqp', 0, 1);
    rect(33, 35, 2, 2, 'V'); set(35, 35, 'L');
    // Zisterne: Wasserbecken, Podest und Steg an der Südmauer
    rect(9, 49, 5, 4, 'a'); rect(4, 46, 3, 7, 'p');
    row(5, 57, STAIR); deck(12, 56, 6, 2);
    house(30, 12, [
      '#######',
      '#pqkKu#',
      'O____U#',
      'W____YW',
      'W_____O',
      '#######']);
    house(12, 38, [
      '#O#####',
      '#pqkKu#',
      '#____U#',
      '#____Y#',
      '#_____#',
      '#WOWGW#']);
    setMany([[46, 12], [49, 12], [50, 12]], 'D'); setMany([[20, 38], [21, 38]], 'D');
    setMany([[34, 39], [35, 39], [36, 39], [37, 39]], 'O');
    // Deckung
    setMany([[36, 27], [45, 33], [45, 32], [48, 29], [33, 32], [25, 24], [24, 6], [8, 21], [7, 34], [41, 49], [50, 53], [17, 47], [17, 48], [7, 54], [47, 42], [25, 32]], 'C');
    setMany([[41, 28], [38, 33], [47, 29], [34, 30], [46, 37], [22, 27], [23, 27], [27, 17], [32, 5], [33, 5], [12, 7], [9, 27], [12, 34], [13, 34], [15, 53], [16, 53], [15, 46], [35, 44], [48, 16], [47, 6], [44, 53]], 'c');
    setMany([[22, 34], [21, 4], [36, 9], [49, 26], [14, 55], [42, 57], [5, 9]], 'b');
    setMany([[33, 28], [33, 29], [47, 34], [48, 34], [17, 51], [17, 52], [27, 27], [26, 52], [8, 45], [9, 45]], 'S');
    setMany([[43, 36], [19, 45], [24, 23]], 'x'); setMany([[50, 36], [11, 55]], 'm');
    rect(28, 54, 4, 3, 'g');
    roofRect(5, 31, 7, 7); roofRect(26, 14, 4, 5); roofRect(24, 50, 6, 4);
  },
  guard: 0.35,
  sites: { A: [36, 27, 48, 35, [41, 31]], B: [6, 46, 18, 55, [16, 50]] },
  buy: { T: [12, 2, 36, 12], CT: [37, 45, 56, 60] },
  spawns: { T: [14, 6, 28, 9], CT: [39, 47, 53, 57] },
  routes: {
    A: [[[42, 7], [48, 13], [48, 19], [47, 25]], [[28, 14], [27, 23], [27, 30], [32, 30]]],
    B: [[[14, 8], [8, 14], [8, 28], [10, 35], [10, 43]], [[28, 14], [26, 24], [22, 33], [22, 41], [21, 45]]],
  },
  ctHolds: {
    A: [[[46, 35], [47, 22]], [[36, 36], [30, 30]], [[44, 36], [47, 22]], [[35, 27], [30, 30]], [[42, 25, 1], [30, 30]]],
    B: [[[18, 55], [21, 45]], [[7, 53], [10, 43]], [[19, 49], [10, 43]], [[19, 56], [12, 44]]],
    MID: [[[32, 30], [26, 24]], [[22, 37], [24, 26]]],
  },
  tHolds: {
    A: [[[46, 28], [47, 39]], [[38, 27], [36, 39]], [[34, 26], [36, 39]], [[45, 24, 1], [47, 39]]],
    B: [[[16, 46], [22, 52]], [[7, 47], [21, 52]], [[14, 54], [22, 52]], [[15, 42, 1], [17, 52]]],
  },
  paved: (cx, cz) => inR(cx, cz, 26, 11, 29, 21) || inR(cx, cz, 38, 5, 50, 20),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 32, 24, 51, 37) || inR(cx, cz, 4, 44, 20, 57) || inR(cx, cz, 38, 46, 54, 58),
  beamAlongX: (cx, cz) => inR(cx, cz, 5, 31, 16, 37) || inR(cx, cz, 24, 50, 29, 53),
  lamps: [[8.5, 33.5], [28, 16.5], [27, 52]],
  lintels: [],
  gardens: [[28, 54, 4, 3]],
  signs: [
    ['A →', '#c8a040', 74, 2.2, 8.02, 0], ['← B', '#c8a040', 41.98, 2.2, 21, -Math.PI / 2, 2, 1],
    ['A', '#c8a040', 90, 2.6, 48.02, 0, 1.6, 1.6], ['B', '#c8a040', 14, 2.6, 88.02, 0, 1.6, 1.6],
    ['ZITADELLE', '#8a4a20', 98, 2.8, 92.02, 0, 3.6, 1.4],
  ],
  loc(cx, cz) {
    if (cz <= 10 && cx >= 12 && cx <= 37) return 'T-Spawn (Karawanenhof)';
    if (cz >= 46 && cx >= 38) return 'CT-Spawn (Kommandantur)';
    if (cx >= 32 && cx <= 51 && cz >= 24 && cz <= 25) return 'Wehrgang';
    if (cx >= 46 && cx <= 49 && cz >= 21 && cz <= 23) return 'Osttor';
    if (cx >= 38 && cz <= 20) return 'Ostmauer';
    if (cx >= 30 && cx <= 45 && cz >= 12 && cz <= 17) return 'Wachhaus';
    if (cx >= 26 && cx <= 29 && cz <= 21) return 'Mittelgang';
    if (cx >= 20 && cx <= 31 && cz >= 22 && cz <= 35) return 'Basar';
    if (cx >= 12 && cx <= 18 && cz >= 38 && cz <= 43) return 'Kaserne';
    if (cx >= 20 && cx <= 23 && cz >= 36 && cz <= 45) return 'Basargasse';
    if (cx <= 19 && cz >= 31 && cz <= 43) return 'Torhalle';
    if (cx <= 13 && cz <= 10) return 'Westhof';
    if (cx <= 9 && cz <= 30) return 'Westmauer';
    if (cx >= 46 && cz >= 38) return 'Rampe';
    if (cx >= 34 && cx <= 37 && cz >= 38 && cz <= 49) return 'Zwinger';
    if (cz >= 50 && cx >= 21 && cx <= 37) return 'Südgang';
    return '';
  },
};

// ============== Karte 7: „Bergdorf“ (Alpendorf im Schnee) ==============
// Eigenes Layout: Dorfplatz in der Mitte, Sägewerk (A) im Nordosten über den langen Hohlweg oder
// durch die überdachte Scheune, Berghütte (B) im Nordwesten über den Waldweg oder den Hüttenpfad.
const BERGDORF = {
  id: 'bergdorf', name: 'Bergdorf', theme: 'schnee', fog: [0xdfe6ee, 0.0042],
  build() {
    rect(22, 54, 16, 8);   // T-Spawn (Talstation)
    rect(24, 3, 12, 8);    // CT-Spawn (Kapelle)
    rect(40, 6, 15, 14);   // Bombenplatz A (Sägewerk)
    rect(5, 6, 15, 13);    // Bombenplatz B (Berghütte)
    rect(38, 56, 12, 4);   // T -> Hohlweg
    rect(48, 22, 5, 38);   // Hohlweg
    rect(46, 20, 7, 2);    // Hohlweg -> A
    rect(28, 36, 4, 18);   // Dorfstraße
    rect(22, 26, 16, 10);  // Dorfplatz
    rect(38, 28, 6, 4);    // Scheunentor
    rect(40, 20, 4, 8);    // Scheune (überdacht)
    rect(28, 11, 4, 15);   // Kirchgasse
    rect(36, 6, 4, 4);     // CT -> A
    rect(19, 7, 5, 3);     // CT -> B
    rect(10, 54, 12, 5);   // Holzlager
    rect(6, 24, 5, 34);    // Waldweg
    rect(5, 19, 8, 5);     // B-Zugang
    rect(11, 30, 11, 4);   // Brückengasse
    rect(16, 19, 4, 11);   // Hüttenpfad
    rect(51, 8, 3, 4, 'p'); // Laderampe am Sägewerk
    setMany([[48, 40], [49, 40], [52, 40]], 'D');
    setMany([[28, 19], [31, 19]], 'D');
    // Holzstapel (hoch), Kisten, Fässer, Sandsäcke
    setMany([[44, 10], [45, 10], [44, 11], [10, 10], [11, 10], [10, 11], [33, 27], [50, 26], [8, 32], [30, 59], [33, 9], [17, 24]], 'C');
    setMany([[48, 14], [49, 14], [42, 8], [52, 17], [7, 8], [15, 14], [16, 14], [13, 7], [25, 28], [34, 33], [30, 30], [51, 30], [49, 47], [7, 40], [9, 48], [24, 56], [35, 60], [25, 5], [13, 31], [42, 29]], 'c');
    setMany([[53, 7], [5, 17], [37, 31], [22, 57]], 'b');
    setMany([[46, 18], [47, 18], [11, 17], [12, 17], [29, 33], [30, 33]], 'S');
    // verschneite Felder mit Tannen hinter niedrigen Mauern
    rect(33, 40, 12, 9, 'g'); setMany([[32, 41], [32, 42], [32, 43], [32, 44], [32, 45], [32, 46], [32, 47]], 'w');
    rect(13, 38, 14, 11, 'g'); setMany([[27, 40], [27, 41], [27, 42], [27, 43], [27, 44], [27, 45], [27, 46]], 'w');
    roofRect(40, 20, 4, 8);
  },
  sites: { A: [23, 27, 36, 34, [32, 31]], B: [6, 7, 18, 17, [11, 13]] },
  buy: { T: [22, 53, 38, 62], CT: [23, 2, 36, 11] },
  spawns: { T: [23, 55, 36, 60], CT: [25, 4, 34, 9] },
  routes: {
    A: [[[42, 57], [50, 50], [50, 34], [48, 30], [42, 30]], [[30, 50], [30, 44], [30, 36]]],
    B: [[[16, 56], [8, 50], [8, 30], [8, 25], [8, 20]], [[30, 45], [30, 37], [24, 31], [18, 31], [18, 24], [17, 20]]],
  },
  ctHolds: {
    A: [[[23, 27], [30, 38]], [[36, 27], [30, 38]], [[34, 31], [45, 30]], [[25, 33], [30, 38]], [[33, 37, 1], [30, 46]]],
    B: [[[9, 9], [8, 22]], [[16, 9], [17, 21]], [[6, 15], [8, 23]], [[14, 12], [17, 20]]],
    MID: [[[30, 13], [30, 26]], [[26, 8], [29, 20]]],
  },
  tHolds: {
    A: [[[36, 34], [30, 24]], [[23, 33], [18, 31]], [[24, 27], [30, 23]], [[37, 27], [42, 23]], [[35, 37, 1], [30, 26]]],
    B: [[[6, 7], [20, 8]], [[17, 16], [21, 8]], [[10, 15], [8, 22]], [[13, 8], [21, 8]]],
  },
  paved: (cx, cz) => inR(cx, cz, 22, 26, 37, 35) || inR(cx, cz, 28, 11, 31, 25) || inR(cx, cz, 24, 3, 35, 10),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 51, 8, 53, 11),
  beamAlongX: () => false,
  lamps: [[42, 22], [42, 26]],
  lintels: [],
  gardens: [[33, 42, 12, 7], [13, 38, 14, 11]],
  signs: [
    ['A →', '#c23020', 71, 2.2, 108.02, 0], ['← B', '#c23020', 49, 2.2, 108.02, 0],
    ['A', '#c23020', 48, 2.8, 52.02, 0, 1.6, 1.6], ['B', '#c23020', 40.02, 2.6, 24, Math.PI / 2, 1.6, 1.6],
    ['GASTHOF', '#7a2a1a', 71, 3.6, 71.98, Math.PI, 3.2, 1.0], ['SÄGEWERK', '#5a3a1a', 110.02, 2.8, 28, Math.PI / 2, 3.4, 1.3],
  ],
  loc(cx, cz) {
    if (cz >= 54 && cx >= 22 && cx < 38) return 'T-Spawn (Talstation)';
    if (cz <= 10 && cx >= 24 && cx < 36) return 'CT-Spawn (Kapelle)';
    if (cx >= 48 && cz >= 22) return 'Hohlweg';
    if (cx >= 38 && cz >= 55) return 'Weg zum Hohlweg';
    if (cx >= 40 && cx <= 43 && cz >= 20 && cz <= 27) return 'Scheune';
    if (cx >= 38 && cx <= 43 && cz >= 28 && cz <= 31) return 'Scheunentor';
    if (cx >= 32 && cx <= 38 && cz >= 36 && cz <= 41) return 'Gasthof';
    if (cx >= 20 && cx <= 27 && cz >= 14 && cz <= 19) return 'Bauernhaus';
    if (cx >= 40 && cz <= 21) return 'Sägewerk';
    if (cx >= 44 && cx <= 47 && cz >= 29 && cz <= 30) return 'Osttor';
    if (cx >= 28 && cx <= 31 && cz >= 36) return 'Dorfstraße';
    if (cx >= 22 && cx <= 37 && cz >= 26 && cz <= 35) return 'Dorfplatz';
    if (cx >= 28 && cx <= 31 && cz >= 11 && cz <= 25) return 'Kirchgasse';
    if (cx >= 16 && cx <= 19 && cz >= 19 && cz <= 29) return 'Hüttenpfad';
    if (cx >= 11 && cx <= 21 && cz >= 30 && cz <= 33) return 'Brückengasse';
    if (cx <= 10 && cz >= 24) return 'Waldweg';
    if (cz >= 54 && cx < 22) return 'Holzlager';
    if (cx <= 12 && cz >= 19 && cz <= 23) return 'B-Zugang';
    if (cx >= 36 && cx <= 39 && cz <= 9) return 'Kapellenweg';
    if (cx >= 19 && cx <= 23 && cz <= 9) return 'Friedhofsweg';
    return '';
  },
};

// ============== Karte 8: „Bahnhof“ (Stadtbahnhof, Ost-West-Karte) ==============
// Eigenes Layout: T kommt von Westen (Busdepot), CT von Osten (Vorplatz). Dazwischen das Gleisfeld mit
// Fußgängerbrücke, im Norden die Bahnhofshalle (A), im Süden der Güterschuppen (B).
const BAHNHOF = {
  id: 'bahnhof', name: 'Bahnhof', theme: 'bahnhof', fog: [0xbcc0c4, 0.0036],
  build() {
    rect(3, 26, 10, 13);   // T-Spawn (Busdepot)
    rect(13, 30, 4, 5);    // Westtor
    rect(17, 25, 24, 15);  // Gleisfeld
    rect(41, 30, 6, 4);    // Osttor
    rect(47, 27, 10, 11);  // CT-Spawn (Vorplatz)
    rect(30, 5, 20, 13);   // Bombenplatz A (Bahnhofshalle)
    rect(52, 12, 4, 15);   // CT -> A (Taxistand)
    rect(50, 12, 2, 4);
    rect(4, 12, 5, 14);    // T -> Bahnhofstraße
    rect(4, 7, 26, 5);     // Bahnhofstraße
    rect(36, 18, 4, 7);    // Unterführung (Gleisfeld -> A)
    rect(20, 12, 4, 13);   // Postgasse (Bahnhofstraße -> Gleisfeld)
    rect(28, 46, 21, 13);  // Bombenplatz B (Güterschuppen)
    rect(51, 38, 4, 12);   // CT -> B (Ladehof)
    rect(49, 46, 2, 4);
    rect(4, 39, 5, 16);    // T -> Ladestraße
    rect(4, 51, 24, 4);    // Ladestraße
    rect(23, 40, 4, 9);    // Gleisfeld -> B
    rect(27, 46, 1, 3);
    // Halle: Bahnsteige und Galerie; Schuppen: Laderampe
    rect(33, 10, 12, 2, 'p');
    deck(31, 5, 11, 2); row(42, 5, 'YUuKkqp');
    rect(37, 55, 9, 4, 'p'); rect(39, 56, 5, 3, 'q');
    // Fußgängerbrücke über das Gleisfeld
    row(21, 26, STAIR); deck(28, 26, 2, 13); row(30, 38, 'YUuKkqp');
    // Stellwerksturm
    rect(39, 26, 2, 2, 'X'); set(39, 28, 'L');
    house(13, 12, [
      '#WOWGW#',
      '#_____O',
      '#____YW',
      '#____U#',
      '#pqkKu#',
      '#######']);
    house(30, 40, [
      '#O#####',
      '#pqkKu#',
      '#____U#',
      '#____Y#',
      '#_____#',
      '#WOWGW#']);
    setMany([[29, 7], [29, 11], [13, 30], [13, 34]], 'D');
    set(4, 40, 'D'); set(5, 40, 'D'); set(6, 40, 'O'); set(7, 40, 'O'); set(8, 40, 'D');
    setMany([[50, 17], [51, 17]], 'E');
    // Wagen (hoch, lange Reihen), Kisten, Fässer, Sandsäcke
    setMany([[18, 28], [19, 28], [20, 28], [33, 28], [34, 28], [35, 28], [24, 31], [25, 31], [26, 31], [33, 34], [34, 34], [35, 34], [19, 34], [20, 34], [21, 34]], 'C');
    setMany([[34, 13], [35, 13], [36, 13], [37, 13], [45, 8], [46, 8], [47, 8]], 'C');
    setMany([[33, 50], [34, 50], [35, 50], [42, 50], [42, 51], [45, 54], [30, 56]], 'C');
    setMany([[53, 21], [8, 10], [14, 53], [53, 44]], 'C');
    setMany([[42, 10], [32, 9], [47, 14], [47, 15], [39, 16], [20, 31], [30, 32], [37, 31], [24, 36], [38, 29], [22, 18], [6, 22], [6, 47], [22, 52], [38, 51], [37, 48], [46, 50], [31, 53], [47, 57], [43, 31], [5, 36], [55, 29], [24, 45]], 'c');
    setMany([[31, 16], [49, 6], [17, 25], [40, 39], [29, 58], [48, 47], [4, 7], [27, 54], [56, 37]], 'b');
    setMany([[43, 15], [44, 15], [31, 12], [31, 13], [30, 29], [30, 30], [39, 53], [40, 53], [18, 10], [18, 11], [53, 16]], 'S');
    setMany([[48, 11], [46, 49], [12, 27]], 'x'); setMany([[40, 14], [36, 53]], 'm');
    roofRect(36, 18, 4, 6); roofRect(12, 51, 8, 4);
  },
  guard: 0.8,
  sites: { A: [33, 7, 47, 15, [41, 13]], B: [31, 48, 46, 56, [38, 53]] },
  buy: { T: [2, 25, 14, 40], CT: [46, 26, 58, 39] },
  spawns: { T: [4, 27, 11, 37], CT: [48, 28, 55, 36] },
  routes: {
    A: [[[6, 20], [8, 9], [22, 9], [31, 9]], [[15, 32], [23, 29], [37, 26], [37, 19]]],
    B: [[[6, 45], [10, 53], [23, 53], [28, 51]], [[15, 32], [20, 36], [25, 41], [27, 47]]],
  },
  ctHolds: {
    A: [[[44, 10], [31, 9]], [[46, 14], [37, 19]], [[39, 5, 1], [31, 9]], [[42, 16], [37, 20]]],
    B: [[[44, 49], [28, 51]], [[46, 53], [31, 50]], [[37, 54], [28, 51]], [[40, 48], [27, 47]]],
    MID: [[[45, 31], [30, 31]], [[29, 30, 1], [16, 32]], [[37, 22], [36, 28]]],
  },
  tHolds: {
    A: [[[33, 8], [51, 13]], [[45, 11], [51, 13]], [[43, 14], [51, 14]], [[36, 6, 1], [51, 13]]],
    B: [[[31, 48], [50, 48]], [[46, 55], [50, 48]], [[36, 52], [50, 48]], [[34, 44, 1], [46, 50]]],
  },
  paved: (cx, cz) => inR(cx, cz, 4, 7, 29, 11) || inR(cx, cz, 20, 12, 23, 24) || inR(cx, cz, 47, 27, 56, 37),
  concrete: (cx, cz) => inR(cx, cz, 28, 46, 48, 58) || inR(cx, cz, 3, 26, 12, 38),
  ballast: (cx, cz) => inR(cx, cz, 17, 25, 40, 39) || (inR(cx, cz, 30, 7, 49, 15) && cz !== 10 && cz !== 11),
  flag: (cx, cz) => inR(cx, cz, 30, 5, 49, 17),
  beamAlongX: (cx, cz) => inR(cx, cz, 12, 51, 19, 54),
  rails: [[17, 28, 40], [17, 31, 40], [17, 34, 40], [30, 8, 49], [30, 13, 49]],
  wires: [[19, 25, 39], [32, 25, 39], [38, 28, 39]],
  lamps: [[38, 21], [15, 53], [18.5, 53], [34, 6]],
  lintels: [],
  gardens: [],
  signs: [
    ['← A', '#e8c020', 21.5, 2.2, 52.02, 0], ['← B', '#e8c020', 21.5, 2.2, 77.98, Math.PI],
    ['A', '#e8c020', 84, 5.4, 10.02, 0, 1.6, 1.6], ['B', '#e8c020', 78, 3.0, 92.02, 0, 1.6, 1.6],
    ['GLEIS 1', '#1d4f91', 90, 2.4, 35.98, Math.PI, 3, 1.1], ['BAHNHOF', '#1d4f91', 100.02, 3.2, 14, -Math.PI / 2, 3.6, 1.4],
    ['GÜTER', '#e8c020', 92, 3.0, 92.02, 0, 3.4, 1.3],
  ],
  loc(cx, cz) {
    if (cx <= 12 && cz >= 26 && cz <= 38) return 'T-Spawn (Busdepot)';
    if (cx >= 47 && cz >= 27 && cz <= 37) return 'CT-Spawn (Vorplatz)';
    if (cx >= 13 && cx <= 19 && cz >= 12 && cz <= 17) return 'Postamt';
    if (cx >= 20 && cx <= 23 && cz >= 12 && cz <= 24) return 'Postgasse';
    if (cz >= 7 && cz <= 25 && cx <= 29) return 'Bahnhofstraße';
    if (cx >= 50 && cz <= 26) return 'Taxistand';
    if (cx >= 36 && cx <= 39 && cz >= 18 && cz <= 24) return 'Unterführung';
    if (cx >= 28 && cx <= 29 && cz >= 25 && cz <= 39) return 'Gleisbrücke';
    if (cx >= 17 && cx <= 40 && cz >= 25 && cz <= 39) return 'Gleisfeld';
    if (cx >= 13 && cx <= 16) return cz < 40 ? 'Westtor' : 'Ladestraße';
    if (cx >= 41 && cx <= 46 && cz >= 30 && cz <= 33) return 'Osttor';
    if (cx >= 30 && cx <= 36 && cz >= 40 && cz <= 45) return 'Lagerbüro';
    if (cx >= 23 && cx <= 27 && cz >= 40 && cz <= 48) return 'Weichengasse';
    if (cx >= 49 && cz >= 38) return 'Ladehof';
    if (cx <= 27 && cz >= 39) return 'Ladestraße';
    return '';
  },
};

export const MAPS = { oase: OASE, altstadt: ALTSTADT, borgo: BORGO, tempel: TEMPEL, werft: WERFT, zitadelle: ZITADELLE, bergdorf: BERGDORF, bahnhof: BAHNHOF };

function hsh(x, z) { let h = (Math.imul(x, 374761393) + Math.imul(z, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export const cellCenter = (cx, cz) => ({ x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });
const zone = (x0, z0, x1, z1, plant) => ({
  x0: x0 * CELL, z0: z0 * CELL, x1: (x1 + 1) * CELL, z1: (z1 + 1) * CELL,
  center: { x: ((x0 + x1 + 1) / 2) * CELL, z: ((z0 + z1 + 1) / 2) * CELL },
  plant: cellCenter(plant[0], plant[1]),
});
const replace = (obj, val) => { for (const k of Object.keys(obj)) delete obj[k]; Object.assign(obj, val); };
// Punkt mit drittem Wert 1 = oben auf Platte/Obergeschoss
const at3 = ([x, z, up]) => (up ? { ...cellCenter(x, z), y: DECK } : cellCenter(x, z));
const pts = (list) => list.map(at3);

export function loadMap(id) {
  const def = MAPS[id] || OASE;
  grid.fill('#'); roof.fill(0); attic.fill(0); HOUSES.length = 0;
  def.build();
  if (def.extra) def.extra();
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = grid[z * W + x];
    let hgt = HEIGHTS[ch];
    // Blöcke unterschiedlich hoch (wirkt wie einzelne Häuser)
    if (ch === '#') hgt = 6 + [0, 1.5, 3, 1.5, 4.5, 0][Math.floor(hsh(Math.floor((x + 1) / 4), Math.floor((z + 2) / 5)) * 6)];
    if (ch === 'D') hgt = 6;
    if (attic[z * W + x] && (ch === '#' || ch === 'D')) hgt = HOUSE_H;
    else if (ch === '#') for (let q = 0; q < 9; q++) { const nx = x + (q % 3) - 1, nz = z + Math.floor(q / 3) - 1; if (nx >= 0 && nz >= 0 && nx < W && nz < H && attic[nz * W + nx]) { hgt = Math.max(hgt, HOUSE_H); break; } }
    cellHeight[z * W + x] = hgt;
    ceilHeight[z * W + x] = CEIL[ch] || 0;
    baseGrid[z * W + x] = ch;
  }
  ladderTo.fill(-1);
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (grid[z * W + x] !== 'L') continue;
    let best = -1, bh = 0;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz;
      if (PLATFORM.has(cellAt(nx, nz)) && cellH(nx, nz) > bh) { bh = cellH(nx, nz); best = nz * W + nx; }
    }
    ladderTo[z * W + x] = best;
  }
  replace(MAP, def);
  replace(SITES, { A: zone(...def.sites.A), B: zone(...def.sites.B) });
  const bz = (b) => ({ x0: b[0] * CELL, z0: b[1] * CELL, x1: b[2] * CELL, z1: b[3] * CELL });
  replace(BUYZONES, { T: bz(def.buy.T), CT: bz(def.buy.CT) });
  replace(SPAWNS, {
    T: freeCells(...def.spawns.T).filter((_, i) => i % 3 === 0),
    CT: freeCells(...def.spawns.CT).filter((_, i) => i % 3 === 0),
  });
  replace(T_ROUTES, { A: def.routes.A.map(pts), B: def.routes.B.map(pts) });
  const holds = (h) => Object.fromEntries(Object.entries(h).map(([k, v]) => [k, v.map(([a, b]) => [at3(a), at3(b)])]));
  replace(CT_HOLDS, holds(def.ctHolds));
  replace(T_HOLDS, holds(def.tHolds));
}

export function roofAt(cx, cz) { return cx >= 0 && cz >= 0 && cx < W && cz < H && roof[cz * W + cx] === 1; }
export function atticAt(cx, cz) { return cx >= 0 && cz >= 0 && cx < W && cz < H && attic[cz * W + cx] === 1; }
// Boden unter einem Punkt (Kiste, Podest oder Brückenplatte)
export function floorBelow(x, z, y) {
  const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  const h = Math.max(0, cellH(cx, cz));
  if (roofAt(cx, cz) && y >= DECK - 0.15 && h < DECK) return DECK;
  return h;
}
export function cellAt(cx, cz) {
  if (cx < 0 || cz < 0 || cx >= W || cz >= H) return '#';
  return grid[cz * W + cx];
}
export function cellH(cx, cz) {
  if (cx < 0 || cz < 0 || cx >= W || cz >= H) return 100;
  return cellHeight[cz * W + cx];
}
export function heightAtWorld(x, z) { return cellH(Math.floor(x / CELL), Math.floor(z / CELL)); }

export function siteAt(x, z) {
  for (const k of ['A', 'B']) {
    const s = SITES[k];
    if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) return k;
  }
  return null;
}
export function inBuyZone(team, x, z) {
  const b = BUYZONES[team];
  return x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1;
}
function freeCells(x0, z0, x1, z1) {
  const out = [];
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (cellAt(x, z) === '.') out.push(cellCenter(x, z));
  return out;
}


// ---------------- Raycast durch das Raster (3D-DDA) ----------------
export function isPenetrable(ch) { return ch === 'c' || ch === 'C' || ch === 'D' || ch === 'O' || ch === 'x' || ch === 'G' || ch === 'E' || ch === 'm'; }
// Sichtprüfung: intaktes Glas ist durchsichtig
let seeGlass = false;

export function raycastWorld(ox, oy, oz, dx, dy, dz, maxDist) {
  let cx = Math.floor(ox / CELL), cz = Math.floor(oz / CELL);
  const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
  const adx = Math.abs(dx), adz = Math.abs(dz);
  const tDeltaX = adx > 1e-9 ? CELL / adx : Infinity;
  const tDeltaZ = adz > 1e-9 ? CELL / adz : Infinity;
  let tMaxX = adx > 1e-9 ? ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL) / adx) : Infinity;
  let tMaxZ = adz > 1e-9 ? ((dz > 0 ? (cz + 1) * CELL - oz : oz - cz * CELL) / adz) : Infinity;
  let t = 0, axis = -1;
  for (let guard = 0; guard < 400; guard++) {
    const tExit = Math.min(tMaxX, tMaxZ, maxDist);
    const h = cellH(cx, cz);
    const y0 = oy + dy * t, y1 = oy + dy * tExit;
    const ci = cz * W + cx;
    const ceil = cx >= 0 && cz >= 0 && cx < W && cz < H ? ceilHeight[ci] : 0;
    if (ceil > 0) {
      // massiv oberhalb der Decke (Sturz über Tür/Fenster, Schachtdecke)
      if (y0 > ceil) {
        const n = axis === 0 ? [-stepX, 0, 0] : axis === 1 ? [0, 0, -stepZ] : [0, -1, 0];
        return hitResult(ox, oy, oz, dx, dy, dz, t, n, cx, cz, false, 'wall');
      }
      if (dy > 0 && y1 > ceil) return hitResult(ox, oy, oz, dx, dy, dz, (ceil - oy) / dy, [0, -1, 0], cx, cz, false, 'wall');
    }
    if (h > 0 && !(seeGlass && grid[ci] === 'G' && Math.min(y0, y1) > 1.0)) {
      if (y0 < h) {
        const n = axis === 0 ? [-stepX, 0, 0] : axis === 1 ? [0, 0, -stepZ] : [0, 1, 0];
        return hitResult(ox, oy, oz, dx, dy, dz, t, n, cx, cz);
      }
      if (y1 < h && dy < 0) {
        const th = (h - oy) / dy;
        return hitResult(ox, oy, oz, dx, dy, dz, th, [0, 1, 0], cx, cz);
      }
    }
    if (roof[cz * W + cx] === 1 && cx >= 0 && cz >= 0 && cx < W && cz < H) {
      const r = ROOF_H;
      if (dy > 0 && y0 < r && y1 >= r) return hitResult(ox, oy, oz, dx, dy, dz, (r - oy) / dy, [0, -1, 0], cx, cz, false, 'roof');
      if (dy < 0 && y0 > r + 0.4 && y1 <= r + 0.4) return hitResult(ox, oy, oz, dx, dy, dz, (r + 0.4 - oy) / dy, [0, 1, 0], cx, cz, false, 'roof');
    }
    if (attic[ci] === 1 && cx >= 0 && cz >= 0 && cx < W && cz < H) {
      if (dy > 0 && y0 < ATTIC_H && y1 >= ATTIC_H) return hitResult(ox, oy, oz, dx, dy, dz, (ATTIC_H - oy) / dy, [0, -1, 0], cx, cz, false, 'roof');
      if (dy < 0 && y0 > HOUSE_H && y1 <= HOUSE_H) return hitResult(ox, oy, oz, dx, dy, dz, (HOUSE_H - oy) / dy, [0, 1, 0], cx, cz, false, 'roof');
    }
    if (dy < 0 && y1 < 0) {
      const tf = -oy / dy;
      if (tf >= t - 1e-6) return hitResult(ox, oy, oz, dx, dy, dz, tf, [0, 1, 0], cx, cz, true);
    }
    if (tExit >= maxDist) return null;
    if (tMaxX < tMaxZ) { t = tMaxX; tMaxX += tDeltaX; cx += stepX; axis = 0; }
    else { t = tMaxZ; tMaxZ += tDeltaZ; cz += stepZ; axis = 1; }
  }
  return null;
}
function hitResult(ox, oy, oz, dx, dy, dz, t, n, cx, cz, floor = false, kind = null) {
  const ch = kind === 'roof' ? 'r' : kind === 'wall' ? '#' : floor ? '.' : cellAt(cx, cz);
  const outside = cx <= 0 || cz <= 0 || cx >= W - 1 || cz >= H - 1;
  return {
    dist: t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t, nx: n[0], ny: n[1], nz: n[2],
    cell: ch, pen: !floor && isPenetrable(ch), sky: outside && oy + dy * t > 6,
  };
}

export function lineOfSight(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
  const d = Math.hypot(dx, dy, dz);
  if (d < 1e-4) return true;
  seeGlass = true;
  const hit = raycastWorld(a.x, a.y, a.z, dx / d, dy / d, dz / d, d);
  seeGlass = false;
  return !hit;
}

export function pointInSolid(x, y, z) {
  if (y < 0) return true;
  const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  if (roofAt(cx, cz) && y >= ROOF_H && y <= ROOF_H + 0.4) return true;
  if (atticAt(cx, cz) && y >= ATTIC_H && y <= HOUSE_H) return true;
  const c = ceilAt(cx, cz);
  if (c > 0 && y > c) return true;
  return cellH(cx, cz) > y;
}

// ---------------- Wegfindung (A* auf Raster) ----------------
export function walkable(cx, cz) { return WALK.has(cellAt(cx, cz)); }

// Standhöhe beim Betreten einer Zelle aus Höhe y, -1 = nicht betretbar. Zellen mit Dachplatte haben zwei
// Ebenen: darunter (Boden) und darauf (DECK); welche gilt, entscheidet die Höhe, aus der man kommt.
function stand(cx, cz, y) {
  if (roofAt(cx, cz)) {
    if (y + MAX_UP >= DECK) return DECK;
    if (y > 1.55) return -1; // stößt mit dem Kopf an die Platte
  }
  if (!walkable(cx, cz)) return -1;
  const h = navH(cx, cz);
  return h - y > MAX_UP || y - h > MAX_DROP ? -1 : h;
}
// Übergang zwischen Nachbarzellen einschließlich Leitern
function stepTo(ax, az, y, bx, bz) {
  const h = stand(bx, bz, y);
  if (h >= 0) return h;
  if (ladderTo[az * W + ax] === bz * W + bx || ladderTo[bz * W + bx] === az * W + ax) return navH(bx, bz);
  return -1;
}
const layerOf = (cx, cz, y) => (roofAt(cx, cz) && y > ROOF_H - 0.2 ? 1 : 0);
export function findPath(sx, sz, gx, gz, sy = 0, gy = 0) {
  let scx = Math.floor(sx / CELL), scz = Math.floor(sz / CELL);
  let gcx = Math.floor(gx / CELL), gcz = Math.floor(gz / CELL);
  const sl = layerOf(scx, scz, sy), gl = layerOf(gcx, gcz, gy || 0);
  if (!sl && !walkable(scx, scz)) [scx, scz] = nearestWalkable(scx, scz);
  if (!gl && !walkable(gcx, gcz)) [gcx, gcz] = nearestWalkable(gcx, gcz);
  const N = W * H;
  const g = new Float32Array(N * 2).fill(Infinity);
  const came = new Int32Array(N * 2).fill(-1);
  const closed = new Uint8Array(N * 2);
  const heap = [];
  const push = (i, f) => {
    heap.push([f, i]); let k = heap.length - 1;
    while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; }
  };
  const pop = () => {
    const top = heap[0]; const last = heap.pop();
    if (heap.length) {
      heap[0] = last; let k = 0;
      for (;;) {
        const l = 2 * k + 1, r = l + 1; let m = k;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m;
      }
    }
    return top[1];
  };
  const hfun = (x, z) => { const ax = Math.abs(x - gcx), az = Math.abs(z - gcz); return Math.max(ax, az) + 0.414 * Math.min(ax, az); };
  const s = scz * W + scx + sl * N, goal = gcz * W + gcx + gl * N;
  g[s] = 0; push(s, hfun(scx, scz));
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  const nodeY = (i) => (i >= N ? DECK : navH(i % W, (i / W) | 0));
  let found = false;
  while (heap.length) {
    const i = pop();
    if (closed[i]) continue;
    closed[i] = 1;
    if (i === goal) { found = true; break; }
    const x = i % W, z = ((i % N) / W) | 0, y = nodeY(i);
    for (const [ddx, ddz, c] of dirs) {
      const nx = x + ddx, nz = z + ddz;
      if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
      let nh;
      if (ddx && ddz) {
        nh = stand(nx, nz, y);
        if (nh < 0) continue;
        const h1 = stand(nx, z, y), h2 = stand(x, nz, y);
        if (h1 < 0 || h2 < 0 || Math.abs(h1 - h2) > MAX_UP) continue;
      } else {
        nh = stepTo(x, z, y, nx, nz);
        if (nh < 0) continue;
      }
      // Wände meiden: Zellen neben Hindernissen etwas teurer
      const up = nh === DECK && roofAt(nx, nz) ? 1 : 0;
      const ni = nz * W + nx + up * N;
      const ng = g[i] + c + wallPenalty(nx, nz);
      if (ng < g[ni]) { g[ni] = ng; came[ni] = i; push(ni, ng + hfun(nx, nz)); }
    }
  }
  if (!found) return null;
  const cells = [];
  for (let i = goal; i !== -1; i = came[i]) cells.push(i);
  cells.reverse();
  const pts = cells.map((i) => { const p = cellCenter(i % W, ((i % N) / W) | 0); p.y = nodeY(i); return p; });
  if (pts.length) pts[pts.length - 1] = { x: gx, z: gz, y: pts[pts.length - 1].y };
  return smoothPath({ x: sx, z: sz, y: sl ? DECK : navH(scx, scz) }, pts);
}
function wallPenalty(x, z) {
  let p = 0;
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!walkable(x + dx, z + dz)) p += 0.15;
  return p;
}
function nearestWalkable(cx, cz) {
  for (let r = 1; r < 6; r++)
    for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++)
      if (walkable(cx + dx, cz + dz)) return [cx + dx, cz + dz];
  return [cx, cz];
}
// Gerade Strecke frei begehbar? a.y = Starthöhe (sonst Bodenhöhe), b.y = verlangte Zielhöhe (optional)
export function walkLineClear(a, b, r = PLAYER_R + 0.05) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.01) return true;
  const nx = -dz / d, nz = dx / d;
  const steps = Math.ceil(d / 0.4);
  let pcx = Math.floor(a.x / CELL), pcz = Math.floor(a.z / CELL);
  let y = a.y > 0.3 ? a.y : navH(pcx, pcz);
  if (layerOf(pcx, pcz, y)) y = DECK; else if (walkable(pcx, pcz)) y = navH(pcx, pcz);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = a.x + dx * t, z = a.z + dz * t;
    const ccx = Math.floor(x / CELL), ccz = Math.floor(z / CELL);
    // Höhenwechsel nur über zulässige Stufen
    if (ccx !== pcx || ccz !== pcz) {
      y = stepTo(pcx, pcz, y, ccx, ccz);
      if (y < 0) return false;
    }
    pcx = ccx; pcz = ccz;
    for (const o of [-r, r]) {
      const ox = Math.floor((x + nx * o) / CELL), oz = Math.floor((z + nz * o) / CELL);
      if (ox === ccx && oz === ccz) continue;
      if (roofAt(ox, oz)) { if (y + MAX_UP >= DECK) continue; if (y > 1.55) return false; }
      if (!walkable(ox, oz) || navH(ox, oz) - y > MAX_UP) return false;
    }
  }
  return b.y === undefined || Math.abs(b.y - y) < 0.7;
}
function smoothPath(start, pts) {
  const out = [];
  let cur = start, i = 0;
  // linear: so weit vorwärts gehen, wie die Linie frei ist (früher quadratisch -> Ruckler bei langen Wegen)
  while (i < pts.length) {
    let j = i;
    while (j + 1 < pts.length && walkLineClear(cur, pts[j + 1])) j++;
    out.push(pts[j]);
    cur = pts[j];
    i = j + 1;
  }
  return out;
}

// ======================= Zusätze: Leitern, obere Ebenen, Türen, Fenster, Schächte, Wasser =======================
// V = Dachterrasse (4,6 m), X = Turm (5,6 m), L = Leiter, O = Tür, G = Fenster, E/e = Lüftungsgitter/-schacht,
// a = flaches Wasser, x = zerbrechliche Kiste, m = Kistenstapel (Duck-Jump)
OASE.extra = () => {
  rect(32, 14, 4, 3, 'V'); set(36, 15, 'L');          // Dachterrasse über CT-Mitte, Leiter von A
  rect(30, 25, 4, 3, 'a');                             // Wasserbecken der Oase am Mittelplatz
  set(31, 19, 'O');                                    // Tür CT-Mitte
  setMany([[44, 11], [13, 10], [25, 29]], 'x'); setMany([[52, 17], [53, 17]], 'm');
  // Karawanserei: Haus zwischen Tunnelhalle und Mittelplatz
  house(15, 24, [
    '#########',
    '#pqkKuUY#',
    '#_______#',
    'O_______O',
    'W_______W',
    '#########']);
  // Platz B: Galerie an der Nordmauer; Platz A: Podest an der Ostmauer
  row(10, 4, 'YUuKkqp'); deck(4, 4, 6, 2); setMany([[5, 13], [6, 13], [17, 10]], 'S'); set(7, 13, 'm'); set(5, 16, 'C');
  rect(50, 10, 4, 4, 'p'); rect(51, 11, 3, 2, 'q'); setMany([[47, 14], [40, 9], [41, 9]], 'c'); set(46, 8, 'C'); set(39, 13, 'm');
};
OASE.ctHolds.A.push([[46, 7], [49, 20]]);
ALTSTADT.extra = () => {
  rect(36, 12, 4, 4, 'V'); set(40, 13, 'L');          // Dachterrasse am Platz A
  set(28, 18, 'O'); set(31, 18, 'O');                  // Türen zur Mittelgasse
  rect(28, 32, 3, 3, 'a');                             // Brunnenbecken
  setMany([[44, 12], [9, 9]], 'x'); setMany([[15, 14], [16, 14]], 'm');
  // Bombenplatz B: offener Kirchplatz auf halber Höhe der Karte statt im Norden
  rect(4, 24, 14, 13); set(4, 25, '.'); unroof(16, 30, 2, 3);
  rect(5, 31, 4, 4, 'p'); rect(5, 32, 2, 2, 'q');
  setMany([[7, 27], [7, 28], [13, 33], [16, 26]], 'C'); setMany([[8, 27], [12, 33], [9, 32], [14, 36], [5, 24]], 'c');
  setMany([[10, 25], [11, 25], [14, 31], [14, 32]], 'S'); set(16, 35, 'x'); set(6, 25, 'm'); set(17, 24, 'b');
  house(13, 18, [
    '#O#####',
    '#pqkKu#',
    '#____U#',
    'W____Y#',
    '#_____#',
    '#WOWG##']);
  // Hafenmarkt: Balkon über der Ostseite mit Treppe an der Südmauer
  row(47, 20, STAIR); deck(53, 13, 2, 7); set(54, 20, '.'); deck(54, 20, 1, 1);
  // Gartenweg: neue Verbindung Mittelgasse <-> Hafengasse
  rect(32, 44, 15, 2); rect(33, 43, 12, 1, 'w'); rect(33, 46, 12, 1, 'w'); setMany([[45, 43], [45, 46]], '#');
  set(39, 44, 'c');
};
ALTSTADT.ctHolds.A.push([[38, 13], [47, 14]]);
BORGO.extra = () => {
  set(34, 55, 'G'); set(34, 56, 'O'); set(34, 57, 'G'); // Tor mit Fenstern
  set(51, 36, 'O');
  rect(26, 30, 2, 2, 'a');                             // Brunnen
  setMany([[14, 12], [45, 50]], 'x'); setMany([[25, 27], [26, 27]], 'm');
  // Haus des Winzers: zweiter Weg Brunnengasse -> Piazza
  house(25, 38, [
    '#WOWGW#',
    '#_____#',
    'W____Y#',
    'W____U#',
    'OpqkKu#',
    '#######']);
  setMany([[24, 40], [24, 41]], 'W'); set(24, 42, '.');
  // Klosterhof: Wehrgang an der Westmauer; Markt: Loggia an der Südmauer
  row(4, 7, STAIR, 0, 1); deck(4, 14, 3, 3); setMany([[14, 8], [12, 13]], 'S'); set(17, 8, 'C'); set(9, 12, 'c');
  row(44, 58, STAIR); deck(51, 57, 5, 2); setMany([[50, 52], [51, 52]], 'S'); set(53, 50, 'C'); set(42, 52, 'm');
};
TEMPEL.extra = () => {
  rect(24, 30, 10, 3, 'a');                            // Furt durch den Fluss
  set(25, 28, 'x'); setMany([[15, 14], [16, 14]], 'm');
  // Bombenplatz B: Opferhof am Nordufer westlich des Tempels
  rect(4, 20, 15, 6); setMany([[10, 28], [11, 28]], '.');
  rect(9, 23, 5, 3, 'p'); rect(10, 24, 3, 1, 'q');
  setMany([[7, 22], [16, 21], [5, 27], [15, 26]], 'C'); setMany([[8, 22], [16, 22], [6, 27], [12, 28], [4, 24]], 'c');
  setMany([[12, 21], [13, 21], [18, 27], [18, 28]], 'S'); set(17, 25, 'm'); set(7, 28, 'x');
  house(19, 19, [
    '#######',
    '#pqkKu#',
    'O____U#',
    'W____Y#',
    'W_____O',
    '#######']);
  rect(26, 23, 2, 1);
  // Bombenplatz A: Stufenpyramide, gelegt wird oben
  rect(43, 8, 8, 7, 'p'); rect(44, 9, 6, 5, 'q'); rect(45, 10, 4, 3, 'k');
  setMany([[44, 9], [49, 13]], 'C'); setMany([[41, 12], [52, 13], [42, 16], [46, 17]], 'c'); set(53, 11, 'm');
  // Hängebrücke über den Fluss
  row(21, 29, STAIR); deck(28, 29, 2, 5); row(30, 33, 'YUuKkqp');
};
WERFT.extra = () => {
  rect(46, 14, 4, 5, 'V'); set(45, 16, 'L');          // Laufsteg auf der Hallenmauer
  set(22, 15, 'G'); set(22, 18, 'G'); set(22, 16, 'O'); set(22, 17, 'O'); // Werkstatt: Fenster und Doppeltür
  set(46, 33, 'E'); set(47, 33, 'e'); set(48, 33, 'e'); set(49, 33, 'E'); // Lüftungsschacht durch die Mauer
  setMany([[44, 20], [9, 8]], 'x'); set(30, 16, 'm');
  // Kontrollhaus zwischen West- und Mittelgasse
  house(16, 42, [
    '#######',
    '#pqkKu#',
    'W____U#',
    'O____YW',
    '#_____O',
    '#######']);
  set(23, 45, 'W'); set(23, 46, '.');
  // Kranbrücke über das Hafenbecken
  row(20, 31, STAIR); deck(27, 17, 2, 15); row(29, 17, 'YUuKkqp');
  // Lagerhalle: Rampe; Terminal: Containerstufen
  rect(6, 14, 4, 3, 'p'); rect(6, 15, 2, 2, 'q'); setMany([[14, 11], [15, 11]], 'S'); set(16, 14, 'C');
  setMany([[48, 53], [49, 53]], 'C'); set(50, 53, 'm'); setMany([[42, 50], [52, 47]], 'c');
};
BERGDORF.extra = () => {
  rect(6, 12, 2, 2, 'X'); set(8, 12, 'L');            // Wachturm auf Platz B
  set(29, 19, 'O'); set(30, 19, 'O'); set(50, 40, 'O'); set(51, 40, 'O'); // Scheunentore
  rect(23, 30, 4, 2, 'a');                             // Bach
  set(42, 29, 'x'); setMany([[15, 14], [16, 14]], 'm');
  // Bombenplatz A ist der Dorfplatz in der Mitte; Osttor vom Hohlweg, Gasthof im Süden, Bauernhaus zu B
  rect(44, 29, 4, 2); set(45, 29, 'O'); set(45, 30, 'O');
  rect(22, 26, 5, 3, 'p'); rect(22, 26, 3, 2, 'q');
  setMany([[34, 28], [27, 33], [27, 34]], 'C'); setMany([[28, 34], [35, 28], [32, 27], [24, 34]], 'c'); set(36, 33, 'm');
  house(32, 36, [
    '#WOWGW#',
    '#_____#',
    'W____Y#',
    'W____U#',
    'OpqkKu#',
    '#######']);
  house(21, 14, [
    '#######',
    '#pqkKu#',
    'O____U#',
    'W____YW',
    '#_____O',
    '#######']);
  set(20, 16, '.'); set(20, 17, 'W');
  // Berghütte: Terrasse mit Stufen
  rect(12, 6, 7, 3, 'p'); rect(14, 6, 4, 2, 'q'); set(16, 8, 'c');
};
BERGDORF.ctHolds.B.push([[7, 12], [10, 22]]);
loadMap('oase');
