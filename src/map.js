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
// r = Wasser mit Ufermauer (nicht begeh- oder überspringbar)
export const HEIGHTS = { '#': 6, D: 6, c: 0.9, C: 2.3, p: 0.5, '.': 0, g: 0, w: 2.6, b: 1.15, S: 1.0, r: 1.3,
  // begehbare Ebenen (Treppen, Galerien): Stufen höchstens 0,55 m, herunterspringen geht immer
  q: 1.0, k: 1.5, K: 2.0, u: 2.5, U: 3.0, Y: 3.35,
  // obere Ebenen, nur über Leitern erreichbar (Herunterspringen kostet ab ~4,8 m Leben)
  V: 4.6, X: 5.6,
  // L = Leiter (am Fuß), a = flaches Wasser, O = Tür (geschlossen), x = zerbrechliche Kiste,
  // G = Fenster mit Glas (Brüstung 1 m, Sturz ab 2,7 m), H = zerbrochenes Fenster,
  // E = Lüftungsgitter, e = Lüftungsschacht (nur geduckt), m = Kistenstapel (nur per Duck-Jump)
  L: 0, a: 0, O: 2.7, x: 0.9, G: 2.7, H: 1.0, E: 1.25, e: 0, m: 1.6 };
// Zeichen für begehbare erhöhte Flächen
export const PLATFORM = new Set(['p', 'q', 'k', 'K', 'u', 'U', 'Y', 'V', 'X']);
const WALK = new Set(['.', ...PLATFORM, 'L', 'a', 'O']);
// Decken (alles darüber ist massiv): Türsturz, Fenstersturz, Lüftungsschacht
const CEIL = { O: 2.8, G: 2.7, H: 2.7, E: 1.25, e: 1.25 };
export const ceilHeight = new Float32Array(W * H);
// Leiter-Zelle -> Index der oberen Zelle, an deren Seite die Leiter lehnt
export const ladderTo = new Int32Array(W * H).fill(-1);
const baseGrid = new Array(W * H);
const MAX_UP = 0.56, MAX_DROP = 3.45;
// Höhe für die Wegplanung: Türen gelten als offen
const navH = (cx, cz) => (cellAt(cx, cz) === 'O' ? 0 : cellH(cx, cz));
// Darf man von Zelle a nach Zelle b gehen (Stufe hoch / herunterspringen)?
export function stepOK(ax, az, bx, bz) {
  if (ladderTo[az * W + ax] === bz * W + bx || ladderTo[bz * W + bx] === az * W + ax) return true;
  const d = navH(bx, bz) - navH(ax, az);
  return d <= MAX_UP && d >= -MAX_DROP;
}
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
  sites: { A: [40, 8, 50, 16, [43, 13]], B: [5, 5, 14, 14, [9, 10]] },
  buy: { T: [22, 53, 38, 62], CT: [21, 3, 35, 14] },
  spawns: { T: [23, 55, 36, 60], CT: [23, 5, 33, 12] },
  routes: {
    A: [[[42, 57], [51, 50], [51, 38], [51, 26]], [[29, 45], [29, 34], [31, 27], [38, 23], [39, 19]]],
    B: [[[18, 56], [8, 50], [8, 36], [9, 26], [9, 20]], [[29, 45], [29, 38], [18, 37], [8, 33], [9, 26], [9, 20]]],
  },
  ctHolds: {
    A: [[[42, 9], [51, 21]], [[38, 16], [39, 22]], [[49, 13], [51, 24]], [[44, 17], [39, 23]]],
    B: [[[8, 11], [9, 19]], [[14, 8], [9, 19]], [[5, 15], [9, 20]], [[16, 12], [22, 15]]],
    MID: [[[29, 14], [29, 25]], [[25, 15], [29, 24]]],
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
  sites: { A: [41, 9, 53, 19, [46, 15]], B: [6, 7, 17, 16, [11, 12]] },
  buy: { T: [23, 53, 38, 62], CT: [23, 2, 36, 11] },
  spawns: { T: [25, 55, 36, 60], CT: [25, 4, 34, 9] },
  routes: {
    A: [[[42, 57], [48, 50], [49, 32], [44, 27], [43, 22]], [[30, 48], [30, 40], [30, 31], [37, 24], [43, 23]]],
    B: [[[18, 57], [10, 50], [10, 38], [10, 30], [10, 20]], [[30, 48], [30, 40], [26, 31], [18, 31], [10, 29], [10, 20]]],
  },
  ctHolds: {
    A: [[[46, 10], [43, 22]], [[53, 12], [43, 22]], [[41, 17], [36, 24]], [[49, 18], [43, 23]]],
    B: [[[10, 8], [10, 19]], [[16, 9], [10, 19]], [[6, 12], [10, 20]], [[17, 11], [10, 19]]],
    MID: [[[29, 13], [30, 27]], [[26, 9], [29, 20]]],
  },
  tHolds: {
    A: [[[42, 10], [37, 8]], [[47, 17], [43, 22]], [[53, 10], [43, 22]], [[40, 14], [37, 7]]],
    B: [[[7, 8], [20, 8]], [[15, 10], [20, 8]], [[10, 14], [10, 20]], [[17, 13], [21, 8]]],
  },
  paved: (cx, cz) => !inR(cx, cz, 8, 36, 12, 58) && !inR(cx, cz, 5, 26, 16, 35),
  concrete: (cx, cz) => inR(cx, cz, 5, 26, 16, 35),
  flag: (cx, cz) => inR(cx, cz, 40, 8, 54, 20) || inR(cx, cz, 22, 28, 37, 37) || inR(cx, cz, 24, 3, 35, 10),
  beamAlongX: (cx, cz) => cz >= 30 && cz <= 32 && cx >= 16 && cx <= 21,
  lamps: [[10.5, 41.5], [10.5, 52.5], [18.5, 31.5], [49, 46.5], [10.5, 30.5]],
  lintels: [[98, 85, 8.4, 0], [60, 37, 8.4, 0]],
  gardens: [[33, 39, 12, 10], [14, 40, 13, 11]],
  signs: [
    ['A →', '#1d5fa8', 93.98, 2.2, 112, -Math.PI / 2], ['← B', '#1d5fa8', 47.98, 2.2, 112, -Math.PI / 2],
    ['A', '#1d5fa8', 83.98, 2.6, 48, -Math.PI / 2, 1.6, 1.6], ['B', '#1d5fa8', 26.02, 2.6, 40, Math.PI / 2, 1.6, 1.6],
    ['MERCATO', '#b8502c', 44.02, 2.6, 66, Math.PI / 2, 3.4, 1.5], ['PORTO', '#2a6a9a', 101.98, 2.4, 80, -Math.PI / 2, 3, 1.4],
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
    if (cx < 17 && cz >= 26 && cz < 36) return 'Weinkeller';
    if (cx < 13 && cz >= 36) return 'Kellergang';
    if (cz >= 54 && cx < 24) return 'Kellereingang';
    if (cx < 13 && cz >= 18 && cz < 26) return 'Kirchgasse';
    if (cx >= 36 && cz < 21) return 'A-Zugang';
    if (cx < 24 && cz < 18) return 'B-Bereich';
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
  sites: { A: [5, 5, 17, 15, [10, 11]], B: [42, 47, 54, 57, [48, 52]] },
  buy: { T: [3, 49, 17, 61], CT: [42, 2, 57, 13] },
  spawns: { T: [4, 51, 15, 59], CT: [44, 4, 55, 11] },
  routes: {
    A: [[[8, 45], [8, 30], [8, 22], [8, 15]], [[17, 47], [20, 40], [25, 31], [18, 23], [16, 18], [12, 12]]],
    B: [[[20, 56], [30, 56], [38, 56], [45, 53]], [[17, 47], [20, 40], [30, 34], [39, 38], [40, 44], [47, 48]]],
  },
  ctHolds: {
    A: [[[12, 7], [20, 8]], [[16, 10], [8, 20]], [[6, 14], [8, 20]], [[11, 15], [16, 19]]],
    B: [[[48, 49], [51, 40]], [[53, 53], [40, 55]], [[44, 48], [39, 44]], [[50, 57], [40, 56]]],
    MID: [[[31, 15], [30, 25]], [[35, 8], [25, 8]]],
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
  sites: { A: [41, 7, 53, 18, [47, 15]], B: [6, 7, 18, 17, [11, 12]] },
  buy: { T: [21, 51, 38, 61], CT: [22, 2, 37, 11] },
  spawns: { T: [23, 53, 36, 59], CT: [24, 4, 35, 9] },
  routes: {
    A: [[[40, 52], [46, 46], [46, 39], [44, 34], [44, 31], [49, 23], [48, 20]], [[30, 48], [30, 40], [34, 35], [43, 34], [44, 31], [49, 23]]],
    B: [[[18, 52], [14, 46], [14, 39], [15, 35], [15, 31], [12, 25], [12, 20]], [[30, 48], [30, 40], [26, 36], [16, 34], [15, 31], [11, 24]]],
  },
  ctHolds: {
    A: [[[45, 8], [39, 9]], [[52, 15], [48, 22]], [[42, 17], [48, 22]], [[50, 10], [38, 9]]],
    B: [[[8, 8], [21, 8]], [[16, 16], [12, 22]], [[6, 14], [12, 22]], [[17, 10], [21, 8]]],
    MID: [[[30, 14], [30, 28]], [[26, 8], [30, 13]]],
  },
  tHolds: {
    A: [[[42, 8], [38, 9]], [[48, 17], [48, 22]], [[53, 12], [48, 22]], [[44, 15], [38, 9]]],
    B: [[[7, 8], [21, 8]], [[14, 10], [21, 8]], [[11, 16], [12, 22]], [[18, 15], [12, 21]]],
  },
  paved: (cx, cz) => inR(cx, cz, 4, 26, 55, 37) && (cz === 29 || cz === 33),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 40, 6, 54, 19) || inR(cx, cz, 5, 6, 19, 18) || inR(cx, cz, 23, 3, 36, 10) || inR(cx, cz, 28, 11, 31, 25),
  beamAlongX: () => false,
  lamps: [[30, 16.5], [14.5, 42.5], [30, 20.5]],
  lintels: [[60, 91, 8.4, 0]],
  gardens: [[33, 40, 10, 9], [18, 40, 9, 9]],
  signs: [
    ['A →', '#c8a040', 67, 2.2, 104.02, 0], ['← B', '#c8a040', 49, 2.2, 104.02, 0],
    ['A', '#c8a040', 95, 2.6, 12.02, 0, 1.6, 1.6], ['B', '#c8a040', 25, 2.6, 12.02, 0, 1.6, 1.6],
    ['EXPEDITION 7', '#d8d0b0', 44.02, 2.2, 112, Math.PI / 2, 3.4, 1.3],
  ],
  loc(cx, cz) {
    if (cz >= 51 && cx >= 21 && cx <= 38) return 'T-Spawn (Lager)';
    if (cz <= 10 && cx >= 22 && cx <= 37) return 'CT-Spawn';
    if (cz >= 30 && cz <= 32 && cx >= 14 && cx <= 17) return 'Westbrücke';
    if (cz >= 30 && cz <= 32 && cx >= 42 && cx <= 45) return 'Ostbrücke';
    if (cz >= 26 && cz <= 37) return cz < 30 ? 'Nordufer' : 'Südufer';
    if (cx >= 28 && cx <= 31 && cz >= 11 && cz < 26) return 'Tempeltunnel';
    if (cx >= 28 && cx <= 31 && cz >= 38) return 'Mittelpfad';
    if (cx <= 22 && cz >= 38) return 'Westpfad';
    if (cx >= 38 && cz >= 38) return 'Ostpfad';
    if (cx < 20 && cz >= 19) return 'Aufgang B';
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
    rect(12, 36, 4, 16);   // Westgasse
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
    setMany([[39, 43], [40, 43], [41, 43], [45, 46], [45, 47], [45, 48], [50, 43], [51, 43], [40, 51], [41, 51], [42, 51], [48, 52], [49, 52]], 'C');
    setMany([[38, 48], [53, 50], [44, 53]], 'c');
    setMany([[24, 15], [25, 15], [43, 32], [44, 32], [24, 33], [9, 9], [17, 7], [12, 16], [30, 58], [51, 25], [36, 7], [17, 59], [54, 11]], 'C');
    setMany([[30, 16], [36, 33], [44, 20], [8, 8], [9, 8], [14, 12], [15, 12], [18, 17], [22, 57], [52, 32], [30, 8], [6, 54], [7, 54], [45, 6]], 'c');
    setMany([[5, 60], [20, 6], [35, 58], [55, 54], [44, 14], [23, 35]], 'b');
    setMany([[12, 34], [13, 34], [51, 38], [52, 38], [25, 39], [26, 39]], 'S');
    roofRect(5, 5, 9, 15);
  },
  sites: { A: [37, 41, 54, 54, [46, 50]], B: [6, 6, 20, 18, [12, 12]] },
  buy: { T: [3, 51, 20, 61], CT: [41, 3, 56, 13] },
  spawns: { T: [5, 53, 18, 59], CT: [43, 5, 54, 11] },
  routes: {
    A: [[[18, 57], [30, 57], [38, 57], [46, 54]], [[25, 50], [25, 38], [30, 33], [42, 34], [43, 38], [47, 44]]],
    B: [[[13, 50], [13, 40], [10, 33], [10, 25], [10, 20], [12, 15]], [[25, 50], [25, 38], [24, 30], [24, 18], [22, 16], [18, 15]]],
  },
  ctHolds: {
    A: [[[52, 42], [44, 37]], [[38, 45], [30, 57]], [[47, 41], [43, 37]], [[53, 53], [37, 57]]],
    B: [[[19, 10], [23, 16]], [[8, 15], [10, 22]], [[14, 7], [25, 8]], [[20, 16], [24, 17]]],
    MID: [[[44, 16], [30, 20]], [[40, 8], [30, 8]]],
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
    if (cx >= 41 && cz <= 13 && cz >= 3 && cx <= 56 && cx >= 42) return 'CT-Spawn';
    if (cz >= 56) return 'Südstraße';
    if (cx >= 27 && cx <= 40 && cz >= 24 && cz <= 25) return 'Mittelsteg';
    if (cx >= 23 && cx <= 45 && cz >= 14 && cz <= 35) return 'Kai';
    if (cx >= 50 && cz >= 13) return 'Oststraße';
    if (cz >= 6 && cz <= 9 && cx >= 22) return 'Nordstraße';
    if (cx >= 24 && cx <= 27 && cz >= 36) return 'Mittelgasse';
    if (cx >= 12 && cx <= 15 && cz >= 36) return 'Westgasse';
    if (cx >= 8 && cx <= 11 && cz >= 20) return 'Rampe';
    if (cx >= 12 && cz >= 32 && cz <= 35) return 'Zufahrt';
    return '';
  },
};


// ============== Karte 6: „Zitadelle“ (Wüstenfestung, drei Wege, Galerie und Brücke) ==============
// Eigenes Layout: lange Ostgasse nach A, Mittelgang mit Treppe auf die Galerie (Brücke über die
// Ostgasse, Absprung nach A), Westtunnel nach B mit Aussichtsplattform am Bombenplatz.
const ZITADELLE = {
  id: 'zitadelle', name: 'Zitadelle', theme: 'wueste',
  build() {
    rect(22, 53, 16, 8);   // T-Spawn
    rect(24, 3, 12, 7);    // CT-Spawn
    rect(42, 6, 16, 14);   // Bombenplatz A
    rect(3, 7, 15, 12);    // Bombenplatz B
    rect(38, 54, 15, 4);   // T -> Ostgasse
    rect(50, 20, 5, 34);   // Ostgasse (lang)
    rect(28, 20, 4, 33);   // Mittelgang
    rect(28, 10, 4, 10);   // CT -> Mitte
    rect(36, 3, 6, 3);     // CT -> A (versetzt, keine Sichtlinie quer über die Karte)
    rect(42, 3, 3, 3);
    rect(18, 5, 6, 3);     // CT -> B
    rect(32, 19, 18, 4);   // Unterhof (Mitte -> A)
    rect(55, 20, 3, 3);    // Absprungzone vor A
    rect(10, 54, 12, 4);   // T -> Westtunnel
    rect(10, 30, 4, 24);   // Westtunnel
    rect(6, 19, 10, 11);   // B-Vorhof
    rect(16, 24, 12, 3);   // Mitte -> B
    // Galerie: Treppe vom Mittelgang hoch, Brücke über die Ostgasse, Sims über A
    const stairs = ['p', 'q', 'k', 'K', 'u', 'U', 'Y'];
    stairs.forEach((c, i) => rect(32 + i, 23, 1, 3, c));
    rect(39, 23, 11, 3, 'Y');
    rect(50, 23, 5, 3);    // Ostgasse unter der Brücke (Brückenplatte = Dach)
    rect(55, 23, 3, 5, 'Y');
    // Aussichtsplattform an B mit Treppe
    ['p', 'q', 'k', 'K'].forEach((c, i) => rect(10 - i, 12, 1, 3, c));
    rect(3, 12, 4, 3, 'u');
    setMany([[50, 44], [51, 44]], 'D');
    setMany([[28, 32], [29, 32]], 'D');
    // Deckung
    setMany([[46, 12], [47, 12], [52, 9], [12, 8], [13, 8], [31, 45], [52, 36], [20, 57], [57, 15]], 'C');
    setMany([[44, 16], [45, 16], [54, 15], [48, 8], [8, 16], [15, 11], [16, 11], [30, 38], [53, 30], [40, 56], [24, 58], [33, 20], [26, 4], [11, 26], [39, 4]], 'c');
    setMany([[4, 8], [57, 7], [37, 55], [12, 50], [35, 9]], 'b');
    setMany([[51, 27], [52, 27], [29, 22], [8, 22], [9, 22]], 'S');
    rect(32, 57, 4, 3, 'g');
    roofRect(10, 36, 4, 10);
    roofRect(50, 23, 5, 3);
  },
  sites: { A: [43, 7, 57, 19, [50, 14]], B: [4, 7, 17, 18, [13, 15]] },
  buy: { T: [21, 52, 38, 61], CT: [23, 2, 36, 10] },
  spawns: { T: [23, 54, 31, 59], CT: [25, 4, 34, 8] },
  routes: {
    A: [[[40, 55], [51, 55], [52, 46], [53, 33], [52, 21], [50, 15]], [[30, 50], [30, 27], [32, 24], [38, 24], [46, 24], [47, 21], [48, 15]]],
    B: [[[24, 55], [12, 55], [12, 46], [12, 32], [10, 24], [12, 16]], [[30, 48], [30, 27], [22, 25], [14, 25], [12, 20], [13, 16]]],
  },
  ctHolds: {
    A: [[[46, 9], [51, 21]], [[56, 17], [52, 22]], [[44, 18], [36, 21]], [[55, 9], [46, 21]]],
    B: [[[5, 13], [11, 25]], [[16, 8], [21, 6]], [[16, 17], [14, 25]], [[9, 8], [10, 24]]],
    MID: [[[30, 14], [30, 30]], [[27, 8], [30, 20]]],
  },
  tHolds: {
    A: [[[46, 10], [39, 6]], [[54, 18], [52, 26]], [[56, 10], [40, 7]], [[45, 17], [36, 21]]],
    B: [[[6, 8], [21, 6]], [[14, 9], [21, 6]], [[12, 17], [12, 25]], [[5, 13], [21, 6]]],
  },
  paved: (cx, cz) => inR(cx, cz, 28, 10, 31, 52) || inR(cx, cz, 32, 19, 49, 22),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 42, 6, 57, 19) || inR(cx, cz, 3, 7, 17, 18),
  beamAlongX: (cx, cz) => inR(cx, cz, 50, 23, 54, 25),
  lamps: [[11.5, 38.5], [11.5, 43.5], [52, 24.5]],
  lintels: [[59, 64.5, 8.4, 0]],
  gardens: [[32, 57, 4, 3]],
  signs: [
    ['A →', '#c8a040', 76, 2.2, 106.02, 0], ['← B', '#c8a040', 46, 2.2, 106.02, 0],
    ['A', '#c8a040', 101, 2.6, 12.02, 0, 1.6, 1.6], ['B', '#c8a040', 31, 2.6, 14.02, 0, 1.6, 1.6],
  ],
  loc(cx, cz) {
    if (cz >= 53 && cx >= 22 && cx <= 37) return 'T-Spawn';
    if (cz <= 9 && cx >= 24 && cx <= 35) return 'CT-Spawn';
    if (cx >= 39 && cx <= 57 && cz >= 23 && cz <= 27) return cx >= 50 && cx <= 54 ? 'Brücke' : 'Galerie';
    if (cx >= 32 && cx <= 38 && cz >= 23 && cz <= 25) return 'Treppe';
    if (cx >= 50 && cx <= 54 && cz >= 20) return 'Ostgasse';
    if (cx >= 32 && cx <= 49 && cz >= 19 && cz <= 22) return 'Unterhof';
    if (cx >= 28 && cx <= 31 && cz >= 10) return 'Mittelgang';
    if (cx >= 10 && cx <= 13 && cz >= 30) return 'Westtunnel';
    if (cx <= 15 && cz >= 19 && cz <= 29) return 'B-Vorhof';
    if (cx >= 16 && cx <= 27 && cz >= 24 && cz <= 26) return 'Mitte zu B';
    if (cx >= 38 && cz >= 54) return 'Ostausgang';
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
  sites: { A: [41, 7, 53, 18, [46, 13]], B: [6, 7, 18, 17, [11, 13]] },
  buy: { T: [22, 53, 38, 62], CT: [23, 2, 36, 11] },
  spawns: { T: [23, 55, 36, 60], CT: [25, 4, 34, 9] },
  routes: {
    A: [[[42, 57], [50, 50], [50, 32], [50, 23]], [[30, 45], [30, 37], [36, 30], [41, 29], [42, 22]]],
    B: [[[16, 56], [8, 50], [8, 30], [8, 25], [8, 20]], [[30, 45], [30, 37], [24, 31], [18, 31], [18, 24], [17, 20]]],
  },
  ctHolds: {
    A: [[[44, 8], [50, 22]], [[52, 10], [50, 21]], [[48, 12], [42, 20]], [[42, 15], [42, 22]]],
    B: [[[9, 9], [8, 22]], [[16, 9], [17, 21]], [[6, 15], [8, 23]], [[14, 12], [17, 20]]],
    MID: [[[30, 13], [30, 26]], [[26, 8], [29, 20]]],
  },
  tHolds: {
    A: [[[41, 7], [37, 8]], [[53, 16], [50, 22]], [[47, 9], [38, 8]], [[44, 17], [42, 22]]],
    B: [[[6, 7], [20, 8]], [[17, 16], [21, 8]], [[10, 15], [8, 22]], [[13, 8], [21, 8]]],
  },
  paved: (cx, cz) => inR(cx, cz, 22, 26, 37, 35) || inR(cx, cz, 28, 11, 31, 25) || inR(cx, cz, 24, 3, 35, 10),
  concrete: () => false,
  flag: (cx, cz) => inR(cx, cz, 51, 8, 53, 11),
  beamAlongX: () => false,
  lamps: [[42, 22], [42, 26]],
  lintels: [],
  gardens: [[33, 40, 12, 9], [13, 38, 14, 11]],
  signs: [
    ['A →', '#c23020', 71, 2.2, 108.02, 0], ['← B', '#c23020', 49, 2.2, 108.02, 0],
    ['A', '#c23020', 79.98, 2.6, 26, -Math.PI / 2, 1.6, 1.6], ['B', '#c23020', 40.02, 2.6, 24, Math.PI / 2, 1.6, 1.6],
    ['GASTHOF', '#7a2a1a', 48, 2.6, 52.02, 0, 3.2, 1.4], ['SÄGEWERK', '#5a3a1a', 110.02, 2.8, 28, Math.PI / 2, 3.4, 1.3],
  ],
  loc(cx, cz) {
    if (cz >= 54 && cx >= 22 && cx < 38) return 'T-Spawn (Talstation)';
    if (cz <= 10 && cx >= 24 && cx < 36) return 'CT-Spawn (Kapelle)';
    if (cx >= 48 && cz >= 22) return 'Hohlweg';
    if (cx >= 38 && cz >= 55) return 'Weg zum Hohlweg';
    if (cx >= 40 && cx <= 43 && cz >= 20 && cz <= 27) return 'Scheune';
    if (cx >= 38 && cx <= 43 && cz >= 28 && cz <= 31) return 'Scheunentor';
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

// ============== Karte 8: „Bahnhof“ (Stadtbahnhof mit Gleisfeld) ==============
// Eigenes Layout: offenes Gleisfeld mit Güterwagen in der Mitte, Güterbahnhof (A) im Osten über die
// Ladestraße oder das Stellwerk, Bahnhofshalle (B) im Westen über das Westgleis oder das Hallentor.
// Von T aus führt eine überdachte Unterführung auf das Gleisfeld.
const BAHNHOF = {
  id: 'bahnhof', name: 'Bahnhof', theme: 'bahnhof', fog: [0xbcc0c4, 0.0036],
  build() {
    rect(22, 54, 16, 8);   // T-Spawn (Busdepot)
    rect(24, 3, 12, 8);    // CT-Spawn (Vorplatz)
    rect(40, 8, 15, 14);   // Bombenplatz A (Güterbahnhof)
    rect(4, 10, 16, 14);   // Bombenplatz B (Bahnhofshalle)
    rect(14, 26, 34, 10);  // Gleisfeld
    rect(38, 56, 12, 4);   // T -> Ladestraße
    rect(50, 22, 4, 38);   // Ladestraße
    rect(28, 36, 4, 18);   // Unterführung
    rect(42, 22, 4, 4);    // Stellwerk
    rect(14, 24, 4, 2);    // Hallentor
    rect(10, 54, 12, 5);   // Busbahnhof
    rect(6, 24, 5, 34);    // Westgleis
    rect(28, 11, 4, 15);   // Bahnhofstraße
    rect(36, 6, 4, 4);     // CT -> A
    rect(19, 6, 5, 4);     // CT -> B
    rect(5, 11, 14, 2, 'p'); // Bahnsteig 1
    rect(5, 20, 14, 2, 'p'); // Bahnsteig 2
    rect(51, 10, 3, 5, 'p'); // Laderampe
    setMany([[50, 40], [53, 40]], 'D');
    setMany([[6, 40], [7, 40], [10, 40]], 'D');
    // Güterwagen (hoch, lange Reihen), Kisten, Fässer, Sandsäcke
    setMany([[18, 28], [19, 28], [20, 28], [21, 28], [34, 28], [35, 28], [36, 28], [37, 28], [24, 31], [25, 31], [26, 31], [40, 31], [41, 31], [42, 31], [43, 31],
      [16, 34], [17, 34], [18, 34], [36, 34], [37, 34], [38, 34], [39, 34]], 'C');
    setMany([[43, 12], [44, 12], [45, 12], [46, 12], [48, 17], [49, 17], [50, 17], [7, 17], [8, 17], [9, 17]], 'C');
    setMany([[44, 29], [21, 32], [31, 27], [42, 20], [53, 9], [47, 13], [14, 15], [15, 15], [25, 56], [35, 59], [8, 46], [51, 33], [26, 5], [33, 4]], 'c');
    setMany([[46, 33], [15, 27], [53, 21], [4, 22], [30, 58]], 'b');
    setMany([[33, 30], [33, 31], [11, 18], [12, 18], [29, 37], [30, 37]], 'S');
    roofRect(4, 10, 16, 14); roofRect(28, 40, 4, 14);
  },
  sites: { A: [41, 9, 53, 20, [46, 15]], B: [5, 13, 18, 19, [12, 15]] },
  buy: { T: [22, 53, 38, 62], CT: [23, 2, 36, 11] },
  spawns: { T: [23, 55, 36, 60], CT: [25, 4, 34, 9] },
  routes: {
    A: [[[42, 57], [51, 50], [51, 32], [51, 24]], [[30, 48], [30, 38], [33, 33], [44, 27], [44, 23]]],
    B: [[[16, 56], [8, 50], [8, 32], [8, 26], [8, 22]], [[30, 48], [30, 38], [26, 33], [16, 30], [15, 26], [15, 23]]],
  },
  ctHolds: {
    A: [[[44, 10], [51, 23]], [[52, 12], [51, 22]], [[48, 15], [44, 23]], [[42, 18], [44, 24]]],
    B: [[[9, 14], [8, 23]], [[17, 13], [15, 23]], [[6, 18], [8, 24]], [[13, 17], [15, 24]]],
    MID: [[[30, 14], [30, 27]], [[26, 9], [30, 22]]],
  },
  tHolds: {
    A: [[[41, 9], [37, 8]], [[53, 19], [51, 24]], [[47, 10], [38, 8]], [[44, 19], [44, 24]]],
    B: [[[5, 14], [20, 8]], [[17, 18], [21, 8]], [[10, 19], [8, 24]], [[13, 13], [21, 8]]],
  },
  paved: (cx, cz) => inR(cx, cz, 24, 3, 35, 10) || inR(cx, cz, 28, 11, 31, 25),
  concrete: (cx, cz) => inR(cx, cz, 4, 10, 19, 23) || inR(cx, cz, 40, 8, 54, 21) || inR(cx, cz, 22, 54, 37, 61),
  ballast: (cx, cz) => inR(cx, cz, 14, 26, 47, 35) || inR(cx, cz, 5, 13, 18, 19),
  flag: () => false,
  beamAlongX: (cx, cz) => cx < 20,
  rails: [[14, 28, 47], [14, 31, 47], [14, 34, 47], [5, 14, 18], [5, 17, 18]],
  wires: [[18, 26, 35], [26, 26, 35], [34, 26, 35], [42, 26, 35]],
  lamps: [[8, 12.5], [14, 12.5], [8, 20.5], [14, 20.5], [30, 44], [30, 50]],
  lintels: [],
  gardens: [],
  signs: [
    ['A →', '#e8c020', 71, 2.2, 108.02, 0], ['← B', '#e8c020', 49, 2.2, 108.02, 0],
    ['A', '#e8c020', 79.98, 2.6, 30, -Math.PI / 2, 1.6, 1.6], ['B', '#e8c020', 40.02, 2.6, 32, Math.PI / 2, 1.6, 1.6],
    ['GLEIS 1', '#1d4f91', 20, 2.4, 20.02, 0, 3, 1.1], ['BAHNHOF', '#1d4f91', 52, 3.0, 21.98, Math.PI, 3.6, 1.4],
    ['GÜTERBAHNHOF', '#e8c020', 100, 2.8, 16.02, 0, 4.2, 1.3],
  ],
  loc(cx, cz) {
    if (cz >= 54 && cx >= 22 && cx < 38) return 'T-Spawn (Busdepot)';
    if (cz <= 10 && cx >= 24 && cx < 36) return 'CT-Spawn (Vorplatz)';
    if (cx >= 50 && cz >= 22) return 'Ladestraße';
    if (cx >= 38 && cz >= 55) return 'Weg zur Ladestraße';
    if (cx >= 28 && cx <= 31 && cz >= 36) return 'Unterführung';
    if (cx >= 14 && cx <= 47 && cz >= 26 && cz <= 35) return 'Gleisfeld';
    if (cx >= 42 && cx <= 45 && cz >= 22 && cz <= 25) return 'Stellwerk';
    if (cx >= 14 && cx <= 17 && cz >= 24 && cz <= 25) return 'Hallentor';
    if (cx >= 28 && cx <= 31 && cz >= 11 && cz <= 25) return 'Bahnhofstraße';
    if (cx <= 10 && cz >= 24) return 'Westgleis';
    if (cz >= 54 && cx < 22) return 'Busbahnhof';
    if (cx >= 36 && cx <= 39 && cz <= 9) return 'Postweg';
    if (cx >= 19 && cx <= 23 && cz <= 9) return 'Nordeingang';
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
const pts = (list) => list.map(([x, z]) => cellCenter(x, z));

export function loadMap(id) {
  const def = MAPS[id] || OASE;
  grid.fill('#'); roof.fill(0);
  def.build();
  if (def.extra) def.extra();
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = grid[z * W + x];
    let hgt = HEIGHTS[ch];
    // Blöcke unterschiedlich hoch (wirkt wie einzelne Häuser)
    if (ch === '#') hgt = 6 + [0, 1.5, 3, 1.5, 4.5, 0][Math.floor(hsh(Math.floor((x + 1) / 4), Math.floor((z + 2) / 5)) * 6)];
    if (ch === 'D') hgt = 6;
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
  const holds = (h) => Object.fromEntries(Object.entries(h).map(([k, v]) => [k, v.map(([a, b]) => [cellCenter(...a), cellCenter(...b)])]));
  replace(CT_HOLDS, holds(def.ctHolds));
  replace(T_HOLDS, holds(def.tHolds));
}

export function roofAt(cx, cz) { return cx >= 0 && cz >= 0 && cx < W && cz < H && roof[cz * W + cx] === 1; }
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
  const c = ceilAt(cx, cz);
  if (c > 0 && y > c) return true;
  return cellH(cx, cz) > y;
}

// ---------------- Wegfindung (A* auf Raster) ----------------
export function walkable(cx, cz) { return WALK.has(cellAt(cx, cz)); }

export function findPath(sx, sz, gx, gz) {
  let scx = Math.floor(sx / CELL), scz = Math.floor(sz / CELL);
  let gcx = Math.floor(gx / CELL), gcz = Math.floor(gz / CELL);
  if (!walkable(scx, scz)) [scx, scz] = nearestWalkable(scx, scz);
  if (!walkable(gcx, gcz)) [gcx, gcz] = nearestWalkable(gcx, gcz);
  const N = W * H;
  const g = new Float32Array(N).fill(Infinity);
  const came = new Int32Array(N).fill(-1);
  const closed = new Uint8Array(N);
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
  const s = scz * W + scx, goal = gcz * W + gcx;
  g[s] = 0; push(s, hfun(scx, scz));
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  let found = false;
  while (heap.length) {
    const i = pop();
    if (closed[i]) continue;
    closed[i] = 1;
    if (i === goal) { found = true; break; }
    const x = i % W, z = (i / W) | 0;
    for (const [ddx, ddz, c] of dirs) {
      const nx = x + ddx, nz = z + ddz;
      if (!walkable(nx, nz) || !stepOK(x, z, nx, nz)) continue;
      if (ddx && ddz && (!walkable(x + ddx, z) || !walkable(x, z + ddz) || !stepOK(x, z, x + ddx, z) || !stepOK(x, z, x, z + ddz)
        || Math.abs(navH(x + ddx, z) - navH(x, z + ddz)) > MAX_UP)) continue;
      // Wände meiden: Zellen neben Hindernissen etwas teurer
      const ni = nz * W + nx;
      const ng = g[i] + c + wallPenalty(nx, nz);
      if (ng < g[ni]) { g[ni] = ng; came[ni] = i; push(ni, ng + hfun(nx, nz)); }
    }
  }
  if (!found) return null;
  const cells = [];
  for (let i = goal; i !== -1; i = came[i]) cells.push(i);
  cells.reverse();
  const pts = cells.map((i) => cellCenter(i % W, (i / W) | 0));
  if (pts.length) pts[pts.length - 1] = { x: gx, z: gz };
  return smoothPath({ x: sx, z: sz }, pts);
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
export function walkLineClear(a, b, r = PLAYER_R + 0.05) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.01) return true;
  const nx = -dz / d, nz = dx / d;
  const steps = Math.ceil(d / 0.4);
  let pcx = Math.floor(a.x / CELL), pcz = Math.floor(a.z / CELL);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = a.x + dx * t, z = a.z + dz * t;
    const ccx = Math.floor(x / CELL), ccz = Math.floor(z / CELL);
    // Höhenwechsel nur über zulässige Stufen
    if ((ccx !== pcx || ccz !== pcz) && !stepOK(pcx, pcz, ccx, ccz)) return false;
    pcx = ccx; pcz = ccz;
    const hc = navH(ccx, ccz);
    for (const o of [-r, 0, r]) {
      const ox = Math.floor((x + nx * o) / CELL), oz = Math.floor((z + nz * o) / CELL);
      if (!walkable(ox, oz) || navH(ox, oz) - hc > MAX_UP) return false;
    }
  }
  return true;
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
};
OASE.ctHolds.A.push([[34, 15], [45, 12]]);
ALTSTADT.extra = () => {
  rect(36, 12, 4, 4, 'V'); set(40, 13, 'L');          // Dachterrasse am Platz A
  set(28, 18, 'O'); set(31, 18, 'O');                  // Türen zur Mittelgasse
  rect(28, 32, 3, 3, 'a');                             // Brunnenbecken
  setMany([[44, 12], [9, 9]], 'x'); setMany([[15, 14], [16, 14]], 'm');
};
ALTSTADT.ctHolds.A.push([[38, 13], [47, 14]]);
BORGO.extra = () => {
  set(34, 55, 'G'); set(34, 56, 'O'); set(34, 57, 'G'); // Tor mit Fenstern
  set(51, 36, 'O');
  rect(26, 30, 2, 2, 'a');                             // Brunnen
  setMany([[14, 12], [45, 50]], 'x'); setMany([[25, 27], [26, 27]], 'm');
};
TEMPEL.extra = () => {
  rect(24, 30, 10, 3, 'a');                            // Furt durch den Fluss
  setMany([[25, 28], [44, 9]], 'x'); setMany([[15, 14], [16, 14]], 'm');
};
WERFT.extra = () => {
  rect(46, 14, 4, 5, 'V'); set(45, 16, 'L');          // Laufsteg auf der Hallenmauer
  set(22, 15, 'G'); set(22, 18, 'G'); set(22, 16, 'O'); set(22, 17, 'O'); // Werkstatt: Fenster und Doppeltür
  set(46, 33, 'E'); set(47, 33, 'e'); set(48, 33, 'e'); set(49, 33, 'E'); // Lüftungsschacht durch die Mauer
  setMany([[44, 20], [9, 8]], 'x'); set(30, 16, 'm');
};
WERFT.ctHolds.A.push([[47, 16], [51, 28]]);
ZITADELLE.extra = () => {
  rect(38, 12, 4, 3, 'V'); set(42, 13, 'L');          // Wehrgang über Platz A
  set(50, 44, 'O'); set(51, 44, 'O');                  // Doppeltür
  set(16, 11, 'x'); setMany([[44, 16], [45, 16]], 'm');
};
ZITADELLE.ctHolds.A.push([[40, 13], [50, 13]]);
BERGDORF.extra = () => {
  rect(6, 12, 2, 2, 'X'); set(8, 12, 'L');            // Wachturm auf Platz B
  set(29, 19, 'O'); set(30, 19, 'O'); set(50, 40, 'O'); set(51, 40, 'O'); // Scheunentore
  rect(23, 30, 4, 2, 'a');                             // Bach
  set(42, 29, 'x'); setMany([[15, 14], [16, 14]], 'm');
};
BERGDORF.ctHolds.B.push([[7, 12], [10, 22]]);
BAHNHOF.extra = () => {
  rect(46, 29, 2, 2, 'X'); set(45, 30, 'L');          // Stellwerksturm im Güterbahnhof
  set(8, 40, 'O'); set(9, 40, 'O'); set(51, 40, 'O'); set(52, 40, 'O'); // Bahnsteigtüren
  set(48, 33, 'E'); set(49, 33, 'E');                  // Lüftungsgitter durch die Mauer
  setMany([[33, 4], [47, 13], [21, 32]], 'x'); set(44, 29, 'm');
};
BAHNHOF.ctHolds.A.push([[46, 30], [30, 30]]);

loadMap('oase');
