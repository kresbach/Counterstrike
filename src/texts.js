// Englische Fassungen der Spieltexte. Feste Sätze werden über den deutschen Text nachgeschlagen,
// Sätze mit Namen/Zahlen über Muster. Deutsch bleibt der Originaltext im Programm.
import { lang, addTexts } from './i18n.js';

const PH = {
  // ---- HUD / Ablauf ----
  'Du trägst die Bombe! Lege sie auf Platz A oder B (E halten).': 'You carry the bomb! Plant it at site A or B (hold E).',
  'Die Terroristen gewinnen!': 'Terrorists win!', 'Die Antiterroreinheit gewinnt!': 'Counter-Terrorists win!',
  'Ziel zerstört – die Terroristen gewinnen!': 'Target destroyed – Terrorists win!',
  'Bombe entschärft – die Antiterroreinheit gewinnt!': 'Bomb defused – Counter-Terrorists win!',
  'Zeit abgelaufen – die Antiterroreinheit gewinnt!': 'Time is up – Counter-Terrorists win!',
  'Seitenwechsel!': 'Switching sides!', 'Nicht genug Geld.': 'Not enough money.', 'Du bist gestorben': 'You died',
  'Die Bombe wurde fallen gelassen!': 'The bomb has been dropped!', 'Du hast die Bombe aufgehoben!': 'You picked up the bomb!',
  'Die Bombe kann nur auf Bombenplatz A oder B gelegt werden.': 'The bomb can only be planted at bombsite A or B.',
  'Entschärfe mit Set (5 Sek.) …': 'Defusing with kit (5 s) …', 'Entschärfe ohne Set (10 Sek.) …': 'Defusing without kit (10 s) …',
  'Die Bombe wurde gelegt!': 'The bomb has been planted!', 'Los, los, los!': 'Go, go, go!',
  'Du bist tot.': 'You are dead.', 'Du bist nicht in der Kaufzone.': 'You are not in the buy zone.', 'Die Kaufzeit ist abgelaufen.': 'Buy time is over.',
  'Unbekannt': 'Unknown', 'Nicht für dein Team': 'Not for your team', 'Nicht genug Geld': 'Not enough money', 'Bereits volle Weste': 'Armour already full',
  'Bereits vorhanden': 'Already owned', 'Maximum erreicht': 'Maximum reached',
  'Nicht für dein Team.': 'Not for your team.', 'Bereits volle Weste.': 'Armour already full.', 'Bereits vorhanden.': 'Already owned.', 'Maximum erreicht.': 'Maximum reached.', 'Unbekannt.': 'Unknown.',
  'Bombe wird gelegt …': 'Planting the bomb …', 'Bombe wird entschärft …': 'Defusing the bomb …',
  'Du bist tot – warte auf die nächste Runde': 'You are dead – wait for the next round',
  'Unentschieden': 'Draw', 'Sieg!': 'Victory!', 'Niederlage': 'Defeat',
  'Rauch auf die Bombe – ich entschärfe!': 'Smoke on the bomb – I am defusing!',
  'Schalldämpfer aufgesetzt': 'Silencer attached', 'Schalldämpfer abgenommen': 'Silencer removed',
  'Feuerstoß-Modus': 'Burst mode', 'Automatik-Modus': 'Automatic mode', 'Einzelfeuer': 'Semi-automatic',
  'Halbautomatik': 'Semi-automatic', 'Vollautomatik': 'Full auto',
  'Sturz': 'Fall', 'Welt': 'World', 'TOT': 'DEAD', 'Ego-Sicht': 'first person', 'Verfolgerkamera': 'chase camera',
  // ---- Waffen & Ausrüstung ----
  'Messer': 'Knife', 'HE-Granate': 'HE grenade', 'Blendgranate': 'Flashbang', 'Rauchgranate': 'Smoke grenade', 'C4-Sprengsatz': 'C4 explosive',
  'Kevlar-Weste': 'Kevlar vest', 'Kevlar + Helm': 'Kevlar + helmet', 'Entschärfungsset': 'Defuse kit', 'Primärmunition': 'Primary ammo', 'Sekundärmunition': 'Secondary ammo',
  'Pistolen': 'Pistols', 'Schrotflinten': 'Shotguns', 'Maschinenpistolen': 'SMGs', 'Gewehre': 'Rifles', 'Maschinengewehr': 'Machine gun', 'Ausrüstung': 'Equipment',
  'Einfach': 'Easy', 'Mittel': 'Medium', 'Schwer': 'Hard',
  // ---- Ortsnamen ----
  'A-Zugang': 'A entrance', 'Arkaden': 'Arcades', 'Aufgang A': 'A stairs', 'Aufgang B': 'B stairs', 'B-Bereich': 'B area', 'B-Tore': 'B gates',
  'B-Vorhof': 'B forecourt', 'Bogen': 'Arch', 'Brunnengasse': 'Fountain alley', 'CT-Mitte': 'CT mid', 'CT-Spawn (Kirchplatz)': 'CT spawn (church square)',
  'CT-Spawn (Rathaus)': 'CT spawn (town hall)', 'CT-Spawn': 'CT spawn', 'Cantina': 'Cantina', 'Durchgang': 'Passage', 'Hafengasse': 'Harbour alley',
  'Kai': 'Quay', 'Kellereingang': 'Cellar entrance', 'Kellergang': 'Cellar corridor', 'Kirchgasse': 'Church alley', 'Klostertor': 'Monastery gate',
  'Langer Weg': 'Long path', 'Marktgasse': 'Market alley', 'Marktplatz': 'Market square', 'Mitte zu B': 'Mid to B', 'Mitte': 'Mid',
  'Mittelgang': 'Mid corridor', 'Mittelgasse': 'Mid alley', 'Mittelpfad': 'Mid path', 'Mittelplatz': 'Mid square', 'Mittelsteg': 'Mid walkway',
  'Nordstraße': 'North street', 'Obere Straße': 'Upper street', 'Oberer Tunnel': 'Upper tunnel', 'Ostausgang': 'East exit', 'Ostbrücke': 'East bridge',
  'Ostgasse': 'East alley', 'Ostpfad': 'East path', 'Oststraße': 'East street', 'Ostweg': 'East way', 'Piazza': 'Piazza', 'Rampe': 'Ramp',
  'Rathausgasse': 'Town hall alley', 'Steg': 'Walkway', 'Südstraße': 'South street', 'T-Spawn (Hafenplatz)': 'T spawn (harbour square)',
  'T-Spawn (Lager)': 'T spawn (warehouse)', 'T-Spawn (Lkw-Hof)': 'T spawn (truck yard)', 'T-Spawn (Weinberg)': 'T spawn (vineyard)', 'T-Spawn': 'T spawn',
  'Tempeltunnel': 'Temple tunnel', 'Treppe': 'Stairs', 'Tunneleingang': 'Tunnel entrance', 'Tunnelhalle': 'Tunnel hall', 'Untere Gasse': 'Lower alley',
  'Unterer Tunnel': 'Lower tunnel', 'Unterhof': 'Lower yard', 'Weg zum langen Gang': 'Way to long corridor', 'Weg zur Hafengasse': 'Way to harbour alley',
  'Weinberggasse': 'Vineyard alley', 'Weinkeller': 'Wine cellar', 'Westbrücke': 'West bridge', 'Westgasse': 'West alley', 'Westpfad': 'West path',
  'Westtunnel': 'West tunnel',
  'T-Spawn (Talstation)': 'T spawn (valley station)', 'CT-Spawn (Kapelle)': 'CT spawn (chapel)', 'Hohlweg': 'Sunken lane', 'Weg zum Hohlweg': 'Way to sunken lane',
  'Scheune': 'Barn', 'Scheunentor': 'Barn gate', 'Dorfstraße': 'Village street', 'Dorfplatz': 'Village square', 'Hüttenpfad': 'Hut path',
  'Brückengasse': 'Bridge alley', 'Waldweg': 'Forest path', 'Holzlager': 'Lumber yard', 'B-Zugang': 'B entrance', 'Kapellenweg': 'Chapel path', 'Friedhofsweg': 'Cemetery path',
  'T-Spawn (Busdepot)': 'T spawn (bus depot)', 'CT-Spawn (Vorplatz)': 'CT spawn (station square)', 'Ladestraße': 'Loading road', 'Weg zur Ladestraße': 'Way to loading road',
  'Unterführung': 'Underpass', 'Gleisfeld': 'Rail yard', 'Stellwerk': 'Signal box', 'Hallentor': 'Hall gate', 'Bahnhofstraße': 'Station street',
  'Pfarrhaus': 'Rectory', 'Kirchplatz': 'Church square', 'Kirchhof': 'Churchyard', 'Gartenweg': 'Garden path', 'Gasthof': 'Inn', 'Bauernhaus': 'Farmhouse',
  'Sägewerk': 'Sawmill', 'Osttor': 'East gate', 'Westtor': 'West gate', 'Hängebrücke': 'Rope bridge', 'Tempelkammer': 'Temple chamber', 'Ruinenfeld': 'Ruins', 'Opferhof': 'Offering court',
  'Nordufer': 'North bank', 'Südufer': 'South bank', 'Karawanserei': 'Caravanserai', 'Winzerhaus': "Winemaker's house", 'Kontrollhaus': 'Control house', 'Kranbrücke': 'Crane bridge',
  'T-Spawn (Karawanenhof)': 'T spawn (caravan yard)', 'CT-Spawn (Kommandantur)': 'CT spawn (headquarters)', 'Wehrgang': 'Battlement', 'Ostmauer': 'East wall', 'Wachhaus': 'Guardhouse',
  'Basar': 'Bazaar', 'Kaserne': 'Barracks', 'Basargasse': 'Bazaar alley', 'Torhalle': 'Gate hall', 'Westhof': 'West yard', 'Westmauer': 'West wall', 'Zwinger': 'Bailey', 'Südgang': 'South passage',
  'Postamt': 'Post office', 'Postgasse': 'Post alley', 'Taxistand': 'Taxi rank', 'Gleisbrücke': 'Footbridge', 'Lagerbüro': 'Warehouse office', 'Weichengasse': 'Switch alley', 'Ladehof': 'Loading yard',
  'Westgleis': 'West track', 'Busbahnhof': 'Bus station', 'Postweg': 'Post path', 'Nordeingang': 'North entrance', 'Zufahrt': 'Driveway', 'Platz A': 'Site A', 'Platz B': 'Site B', 'Bombenplatz A': 'Bombsite A', 'Bombenplatz B': 'Bombsite B',
};

// Muster: [regulärer Ausdruck, Ersetzung (Funktion bekommt die Gruppen)]
const RULES = [
  [/^Runde (\d+)$/, (m) => `Round ${m[1]}`],
  [/^Getötet von (.+) \((.+?)(, Kopfschuss)?\)$/, (m) => `Killed by ${m[1]} (${tl(m[2])}${m[3] ? ', headshot' : ''})`],
  [/^Aufgehoben: (.+)$/, (m) => `Picked up: ${tl(m[1])}`],
  [/^Im Deathmatch immer dabei$/, () => 'Always included in deathmatch'],
  [/^Waffenwahl nur kurz nach dem Erscheinen\.$/, () => 'Weapon choice only shortly after spawning.'],
  [/^Sturzschaden: (\d+)$/, (m) => `Fall damage: ${m[1]}`],
  [/^Sammeln vor (.+) – warten auf das Team\.$/, (m) => `Regroup before ${m[1]} – waiting for the team.`],
  [/^Rauch auf (.+) – dann rein!$/, (m) => `Smoke ${m[1]} – then go in!`],
  [/^Blendgranate – rein auf (.+)!$/, (m) => `Flash out – push ${m[1]}!`],
  [/^Los, los, los – (.+)!$/, (m) => `Go, go, go – ${m[1]}!`],
  [/^Gegner bei (.+)!$/, (m) => `Enemy at ${m[1]}!`],
  [/^Feindkontakt – (.+)\.$/, (m) => `Enemy spotted – ${tl(m[1])}.`],
  [/^Sie kommen auf (.+) – rotiert zu mir!$/, (m) => `They are hitting ${m[1]} – rotate to me!`],
  [/^Bombe auf (.+) – sammeln zum Zurückholen!$/, (m) => `Bomb on ${m[1]} – group up for the retake!`],
  [/^Endstand (\d+) : (\d+) \(T : CT\) · Deine Bilanz: (-?\d+) Kills, (\d+) Tode$/, (m) => `Final score ${m[1]} : ${m[2]} (T : CT) · Your record: ${m[3]} kills, ${m[4]} deaths`],
];

// deutscher Text -> aktuelle Sprache
export function tl(s) {
  if (lang() !== 'en' || s == null || s === '') return s;
  const str = String(s);
  if (PH[str] != null) return PH[str];
  for (const [re, f] of RULES) { const m = str.match(re); if (m) return f(m); }
  return str;
}

// Schlüsseltexte des Spiels
addTexts({
  rEco: 'Spar-Runde – nichts kaufen, Geld für die nächste Runde!', rForce: 'Force-Buy – alles reinstecken!', rFull: 'Volle Ausrüstung – wir kaufen alles!',
  rDrop: 'Ich kaufe dir ein Gewehr, {0}.', radio: 'Funk', silenced: ' (Schalldämpfer)', burstMode: ' (Feuerstoß)',
  spec: 'Zuschauer: {0} · {1} HP · {2}  —  Linksklick/Rechtsklick: Spieler wechseln · Leertaste: {3}',
  mate: 'Teamkamerad: {0} · {1} HP', foe: 'Gegner: {0}', round: 'Runde {0}', onlyT: 'nur T', onlyCT: 'nur CT',
  buyTitle: 'Kaufmenü · ${0}', buyFoot: '[{0}] oder [Esc] schließen · [Rücktaste] zurück', buyChoose: 'Wähle eine Kategorie',
  buyInfo: 'Kaufe mit Mausklick oder Zifferntasten. Kaufen ist nur in der Kaufzone und in den ersten Sekunden der Runde möglich.',
  buyStats: 'Rechtsklick: Zoom / Schalldämpfer / Feuerstoß je nach Waffe. Automatikwaffen haben ein festes Rückstoßmuster: nach unten und gegen die Seitenbewegung ziehen.',
  teamT: 'Terroristen', teamCTlong: 'Antiterroreinheit', colName: 'Name', colKills: 'Kills', colDeaths: 'Tode', colMoney: 'Geld',
  boardFoot: 'Runde {0} · Gewonnen hat, wer zuerst {1} Runden holt · Seitenwechsel nach {2} Runden',
  bombIcon: '💣 Bombe', buyIcon: '🛒 Kaufzone [{0}]', pauseText: 'Klicke, um weiterzuspielen.', loading: 'Lade …',
}, {
  rEco: 'Eco round – don’t buy, save for next round!', rForce: 'Force buy – spend everything!', rFull: 'Full buy – we buy everything!',
  rDrop: 'Buying you a rifle, {0}.', radio: 'radio', silenced: ' (silenced)', burstMode: ' (burst)',
  spec: 'Spectating: {0} · {1} HP · {2}  —  Left/right click: switch player · Space: {3}',
  mate: 'Teammate: {0} · {1} HP', foe: 'Enemy: {0}', round: 'Round {0}', onlyT: 'T only', onlyCT: 'CT only',
  buyTitle: 'Buy menu · ${0}', buyFoot: '[{0}] or [Esc] close · [Backspace] back', buyChoose: 'Choose a category',
  buyInfo: 'Buy with a mouse click or number keys. Buying is only possible in the buy zone during the first seconds of the round.',
  buyStats: 'Right click: zoom / silencer / burst depending on the weapon. Automatic weapons have a fixed recoil pattern: pull down and against the sideways drift.',
  teamT: 'Terrorists', teamCTlong: 'Counter-Terrorists', colName: 'Name', colKills: 'Kills', colDeaths: 'Deaths', colMoney: 'Money',
  boardFoot: 'Round {0} · First to {1} rounds wins · Sides switch after {2} rounds',
  bombIcon: '💣 Bomb', buyIcon: '🛒 Buy zone [{0}]', pauseText: 'Click to continue.', loading: 'Loading …',
});

// Team-Deathmatch
addTexts({
  dmTitle: 'Team-Deathmatch', dmRound: 'Deathmatch',
  dmHelp: 'Team-Deathmatch: Jeder Abschuss zählt für dein Team. Nach dem Tod geht es sofort weiter. [{0}] öffnet die kostenlose Waffenwahl.',
  dmPick: '[{0}]: Waffe wählen (kostenlos)',
  dmResult: 'Abschüsse {0} : {1} (T : CT) · Deine Bilanz: {2} Kills, {3} Tode',
  dmBoardFoot: 'Team-Deathmatch · Das Team mit den meisten Abschüssen gewinnt · Wiedereinstieg nach wenigen Sekunden',
  dmBuyInfo: 'Deathmatch: Alle Waffen sind kostenlos. Die Wahl gilt auch für jedes weitere Erscheinen. Wählen kannst du in den ersten Sekunden nach dem Erscheinen.',
  dmBuyTitle: 'Waffenwahl (kostenlos)', dmRespawn: 'Wiedereinstieg in {0} s',
  kcTitle: 'KILLCAM', kcSkip: 'Leertaste oder Klick: überspringen',
}, {
  dmTitle: 'Team Deathmatch', dmRound: 'Deathmatch',
  dmHelp: 'Team Deathmatch: every kill counts for your team. You respawn right after dying. [{0}] opens the free weapon menu.',
  dmPick: '[{0}]: choose weapon (free)',
  dmResult: 'Kills {0} : {1} (T : CT) · Your record: {2} kills, {3} deaths',
  dmBoardFoot: 'Team Deathmatch · The team with the most kills wins · Respawn after a few seconds',
  dmBuyInfo: 'Deathmatch: all weapons are free. Your choice is kept for every respawn. You can choose during the first seconds after spawning.',
  dmBuyTitle: 'Weapon menu (free)', dmRespawn: 'Respawn in {0} s',
  kcTitle: 'KILLCAM', kcSkip: 'Space or click: skip',
});
