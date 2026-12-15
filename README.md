# Sandsturm – Taktik-Shooter im Browser

Rundenbasierter Taktik-Shooter im Stil der klassischen Bomben-Entschärfungs-Spiele:
Terroristen (T) gegen Antiterroreinheit (CT), gespielt mit Bots auf der eigenen Wüstenkarte **„Oase“**
(zwei Bombenplätze A und B, langer Weg, Mitte mit Steg, Tunnelsystem).

## Spielen

`index.html` im Browser öffnen, fertig. Das gebaute Spiel liegt in `dist/game.js`, ein Server ist nicht nötig.

## Features

- **Alle Waffen des klassischen Arsenals**: Glock-18, USP .45 (Schalldämpfer), P228, Desert Eagle, Dual Berettas, Five-SeveN,
  M3, XM1014, MAC-10, TMP, MP5, UMP45, P90, Galil, FAMAS (Feuerstoß), AK-47, M4A1 (Schalldämpfer), SG 552, AUG, Scout, AWP,
  G3SG1, SG 550, M249, Messer, HE-, Blend- und Rauchgranate, C4
- Rückstoß- und Streuungsmodell (Bewegung, Sprung, Ducken, Dauerfeuer), Trefferzonen (Kopf ×4), Weste/Helm, Durchschuss durch Kisten und Holztore
- Geldsystem mit Kill-Prämien, Sieg-/Niederlagenbonus, Kaufmenü (B) in der Kaufzone
- Bombe legen (E) auf A/B, entschärfen (E, 10 s, mit Set 5 s, auch aus 1–2 m Abstand), 35 s Zünder
- Sechs eigene Karten, im Menü wählbar: **Oase** (Wüstenstadt mit Tunneln und Palmenhöfen), **Altstadt** (mediterrane Hafenstadt: Marktplatz in der Mitte, Kirchhof B über einen überdachten Kellergang, Hafenmarkt A über die lange Hafengasse und die Arkaden) und **Borgo** (toskanisches Bergdorf: Piazza, Cantina, Weinberg-Höfe mit Reben und Zypressen, Ziegeltraufen; A im Klosterhof, B auf dem Markt), **Tempel** (Dschungelruinen: bemooste Steinmauern, Fluss mit zwei Brücken, Tempeltunnel; A im Tempelhof mit Altar, B im Ruinenfeld) und **Werft** (Industriehafen: Wellblechhallen, Hafenbecken mit Mittelsteg, Containerterminal A, Lagerhalle B, Portalkräne) und **Zitadelle** (Wüstenfestung mit drei Wegen: lange Ostgasse nach A, Mittelgang mit Treppe auf eine Galerie samt Brücke über die Ostgasse und Absprung nach A, Westtunnel nach B mit Aussichtsplattform)
- Höhenebenen: Treppen, Galerien und begehbare Brücken; von erhöhten Stellen kann man herunterspringen, Bots nutzen Treppen und Absprünge
- Vollbild-Option im Menü
- Startzeit zum Waffenkauf im Menü einstellbar (3–20 s, Standard 10 s)
- Bots in drei Stufen – Einfach, Mittel, Schwer – oder „Gemischt“ (jeder Bot mit eigener Stufe, sichtbar in der Punkteliste). Die Stufen unterscheiden sich in Reaktionszeit, Treffsicherheit, Kopfschüssen, Rückstoßkontrolle, Sichtfeld, Gehör, Ausweichen, Granateneinsatz und Kaufverhalten. Außerdem: Routenplanung (A*), Teamtaktik (Plätze halten, Rotieren, Bombe holen), Gehör, Granaten
- Natürliche Bot-Bewegung: weich geschnittene Kurven, Abbremsen vor Ecken, ruhige Kopfbewegungen mit Blick in Laufrichtung und gelegentlichem Ecken-Checken, leises Gehen zur Halteposition, Gegenlenken beim Schießen; Animation mit verzögert folgendem Unterkörper, Trippelschritten beim Drehen, Körperneigung und Atmen
- Teamplay der Bots: Terroristen sammeln sich vor dem Bombenplatz, werfen Rauch- und Blendgranaten und stürmen gemeinsam; die Antiterroreinheit meldet Gegner per Funk, rotiert zum angegriffenen Platz, raucht Eingänge zu und holt den Platz nach dem Legen gemeinsam zurück (Rauch auf die Bombe). Granatwürfe werden mit derselben Physik vorausberechnet; Bots drehen sich von sichtbaren Blendgranaten weg
- Funkmeldungen der eigenen Bots im HUD
- Radar, Killfeed mit Waffensymbolen (Kopfschuss, Durchschuss), Punkteliste (Tab), Zuschauermodus nach dem Tod (Links-/Rechtsklick: Spieler wechseln, Leertaste: Verfolgerkamera), Seitenwechsel nach 15 Runden, Sieg mit 16 Runden
- Raumklang: Hall je nach Umgebung (offen, Gasse, unter Dach), Schüsse hinter Wänden gedämpft
- Alle Grafiken und Sounds werden prozedural erzeugt (keine externen Assets)
- PBR-Grafik: prozedurale Texturen mit Normal-Maps, Himmel mit Wolken, Umgebungsreflexionen, weiche Schatten, Bloom, SMAA, auf „Ultra“ zusätzlich Umgebungsverdeckung (GTAO) und MSAA
- Figuren mit Gelenkskelett und IK (je Figur wenige gehäutete Meshes für wenige Zeichenaufrufe), acht Terroristen- und sechs Polizei-Varianten, sichtbare Treffer an der Kleidung: Terroristen (Sturmhaube oder Kufiya, Tarnhose, Brustgeschirr) und Polizei-SEK (Helm mit Gehörschutz, Schutzbrille, Plattenträger mit „POLIZEI“-Aufnähern, Knieschoner)
- Detaillierte Waffenmodelle mit beweglichen Teilen (Magazin, Spannhebel, Pumpe, Kammerstängel), Ego-Ansicht mit Händen, Hülsenauswurf und Nachladeanimationen
- Verwitterung per Shader (Schmutz am Wandfuß, Laufspuren, großflächige Farbvariation), Sandverwehungen, Geröll und Kiesel, Farbkorrektur mit Vignette und Filmkorn, Gebrauchsspuren auf Waffen
- Parallax Occlusion Mapping: Pflaster, Steine, Putz, Holz und Sand mit echter Tiefenwirkung; tiefe Fensterlaibungen
- Sonnenstrahlen (God Rays) mit Linsenreflexen, exponentieller Dunst für Luftperspektive, tiefer stehende Sonne für längere Schatten
- Gut sichtbare Leuchtspuren
- Grafikstufen: Schnell / Schön / Ultra, dazu dynamische Auflösung bei niedriger Bildrate, kontrastadaptives Nachschärfen
- Auflösung im Startmenü wählbar: Auto (passt sich der Bildrate an) oder fest 100 % / 75 % / 50 % der vollen Bildschirmauflösung (Retina: 50 % = normale Bildschirmauflösung), mit stärkerem Nachschärfen bei geringerer Auflösung
- Renderer: WebGPU (Standard, wenn der Browser es kann) mit Node-Shadern (TSL) für Himmel, Verwitterung, Parallax, Sonnenstrahlen, Glühen, FXAA und Farbkorrektur; WebGL als Rückfallebene oder im Menü erzwingbar
- Ruckelfrei: Shader werden vorab übersetzt, Lichter nie umgeschaltet (keine Neukompilierung), Ego-Waffen zwischengespeichert, Schutz gegen ungültige Pixel (keine schwarzen Balken)

## Steuerung

| Taste | Aktion |
|---|---|
| WASD / Maus | Bewegen / Zielen |
| Linksklick / Rechtsklick | Schießen / Zoom, Schalldämpfer, Feuerstoß |
| Leertaste, C/Strg, Shift | Springen, Ducken, Gehen |
| R, G, E | Nachladen, Waffe fallen lassen, Benutzen (Bombe, Waffe aufheben) |
| 1–5, Q, Mausrad | Waffenwahl |
| B, Tab, Esc | Kaufmenü, Punkteliste, Pause |

## Entwicklung

```bash
npm install
npm run build   # erzeugt dist/game.js (tools/build.mjs: three, three/webgpu und three/tsl aus einer gemeinsamen Quelle)
npm run dev     # baut bei Änderungen neu
```

Quellcode in `src/` (Three.js + esbuild): `map.js` (Karte, Raycast, Wegfindung), `weapons.js`, `entity.js` (Bewegung/Waffen),
`bot.js` (KI), `game.js` (Runden, Treffer, Bombe), `hud.js`, `world.js` (Karte), `textures.js` (Texturen), `env.js` (Himmel, Licht, Nachbearbeitung), `realism.js` (Verwitterung, Farbkorrektur), `characters.js` (Figuren), `guns.js` (Waffen & Ego-Ansicht), `effects.js`, `audio.js`.
