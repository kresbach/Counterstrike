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
- Bombe legen (E) auf A/B, entschärfen (E, 10 s, mit Set 5 s), 35 s Zünder
- Bots mit drei Schwierigkeitsstufen: Routenplanung (A*), Teamtaktik (Plätze halten, Rotieren, Bombe holen), Gehör, Granaten
- Radar, Killfeed, Punkteliste (Tab), Zuschauermodus nach dem Tod, Seitenwechsel nach 15 Runden, Sieg mit 16 Runden
- Alle Grafiken und Sounds werden prozedural erzeugt (keine externen Assets)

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
npm run build   # erzeugt dist/game.js
npm run dev     # baut bei Änderungen neu
```

Quellcode in `src/` (Three.js + esbuild): `map.js` (Karte, Raycast, Wegfindung), `weapons.js`, `entity.js` (Bewegung/Waffen),
`bot.js` (KI), `game.js` (Runden, Treffer, Bombe), `hud.js`, `models.js`, `world.js`, `effects.js`, `audio.js`.
