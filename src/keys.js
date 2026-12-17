// Tastenbelegung: Aktionen mit Standardtasten, Anzeige-Namen der Tasten
import { addTexts, t } from './i18n.js';

export const ACTIONS = [
  ['forward', 'KeyW'], ['back', 'KeyS'], ['left', 'KeyA'], ['right', 'KeyD'],
  ['jump', 'Space'], ['crouch', 'ControlLeft'], ['walk', 'ShiftLeft'], ['use', 'KeyE'],
  ['reload', 'KeyR'], ['drop', 'KeyG'], ['buy', 'KeyB'], ['last', 'KeyQ'],
  ['radioZ', 'KeyZ'], ['radioX', 'KeyX'], ['radioC', 'KeyC'], ['inspect', 'KeyF'],
  ['slot1', 'Digit1'], ['slot2', 'Digit2'], ['slot3', 'Digit3'], ['slot4', 'Digit4'], ['slot5', 'Digit5'],
];
export const DEFAULT_KEYS = Object.fromEntries(ACTIONS);

addTexts({
  k_forward: 'Vorwärts', k_back: 'Rückwärts', k_left: 'Links', k_right: 'Rechts', k_jump: 'Springen', k_crouch: 'Ducken',
  k_walk: 'Gehen (leise)', k_use: 'Benutzen / Bombe', k_reload: 'Nachladen', k_drop: 'Waffe fallen lassen', k_buy: 'Kaufmenü', k_radioZ: 'Funk: Befehle', k_radioX: 'Funk: Team', k_radioC: 'Funk: Meldungen', k_inspect: 'Waffe ansehen',
  k_last: 'Letzte Waffe', k_slot1: 'Hauptwaffe', k_slot2: 'Pistole', k_slot3: 'Messer', k_slot4: 'Granaten', k_slot5: 'Bombe',
  key_Space: 'Leertaste', key_ShiftLeft: 'Shift links', key_ShiftRight: 'Shift rechts', key_ControlLeft: 'Strg links', key_ControlRight: 'Strg rechts',
  key_AltLeft: 'Alt links', key_AltRight: 'Alt rechts', key_CapsLock: 'Feststell', key_Enter: 'Eingabe', key_Backspace: 'Rücktaste',
  key_ArrowUp: 'Pfeil hoch', key_ArrowDown: 'Pfeil runter', key_ArrowLeft: 'Pfeil links', key_ArrowRight: 'Pfeil rechts', key_wait: 'Taste drücken …',
  help1: '{0} Bewegen · Maus Zielen', help2: 'Linksklick Schießen · Rechtsklick Zoom / Schalldämpfer / Feuerstoß',
  help3: '{0} Springen · {1} / Strg Ducken', help4: '{0} Gehen (leise)', help5: '{0} Nachladen · {1} Waffe fallen lassen',
  help6: '{0} Waffen · {1} letzte Waffe · Mausrad', help7: '{0} Bombe legen/entschärfen, aufheben', help8: '{0} Kaufmenü · Tab Punkteliste', help9: 'Esc Pause', help10: '{0} / {1} / {2} Funk · {3} Waffe ansehen',
}, {
  k_forward: 'Forward', k_back: 'Back', k_left: 'Left', k_right: 'Right', k_jump: 'Jump', k_crouch: 'Crouch',
  k_walk: 'Walk (quiet)', k_use: 'Use / bomb', k_reload: 'Reload', k_drop: 'Drop weapon', k_buy: 'Buy menu', k_radioZ: 'Radio: commands', k_radioX: 'Radio: team', k_radioC: 'Radio: reports', k_inspect: 'Inspect weapon',
  k_last: 'Last weapon', k_slot1: 'Primary', k_slot2: 'Pistol', k_slot3: 'Knife', k_slot4: 'Grenades', k_slot5: 'Bomb',
  key_Space: 'Space', key_ShiftLeft: 'Left Shift', key_ShiftRight: 'Right Shift', key_ControlLeft: 'Left Ctrl', key_ControlRight: 'Right Ctrl',
  key_AltLeft: 'Left Alt', key_AltRight: 'Right Alt', key_CapsLock: 'Caps Lock', key_Enter: 'Enter', key_Backspace: 'Backspace',
  key_ArrowUp: 'Arrow up', key_ArrowDown: 'Arrow down', key_ArrowLeft: 'Arrow left', key_ArrowRight: 'Arrow right', key_wait: 'Press a key …',
  help1: '{0} Move · Mouse Aim', help2: 'Left click Shoot · Right click Zoom / silencer / burst',
  help3: '{0} Jump · {1} / Ctrl Crouch', help4: '{0} Walk (quiet)', help5: '{0} Reload · {1} Drop weapon',
  help6: '{0} Weapons · {1} last weapon · Mouse wheel', help7: '{0} Plant/defuse bomb, pick up', help8: '{0} Buy menu · Tab Scoreboard', help9: 'Esc Pause', help10: '{0} / {1} / {2} radio · {3} inspect weapon',
});

export function keyName(code) {
  if (!code) return '–';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  const n = t('key_' + code);
  return n === 'key_' + code ? code : n;
}
