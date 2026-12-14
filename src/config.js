// Grundeinheiten: 1 "Unit" ≈ 1 Zoll (wie in klassischen Taktik-Shootern üblich), Welt in Metern.
export const U = 0.0254;
export const CELL = 2; // Kantenlänge einer Kartenzelle in Metern

export const GRAVITY = 800 * U;
export const JUMP_VEL = 268 * U;
export const RUN_SPEED = 250 * U;
export const STEP = 0.55;
export const PLAYER_R = 0.4;
export const STAND_H = 1.83;
export const CROUCH_H = 1.17;
export const EYE_STAND = 1.64;
export const EYE_CROUCH = 0.98;
export const FRICTION = 4;
export const STOPSPEED = 100 * U;
export const ACCEL = 5;
export const AIRACCEL = 10;
export const AIR_WISH_CAP = 30 * U;
export const WALK_MUL = 0.52;
export const CROUCH_MUL = 0.34;

export const ROUND = {
  freeze: 10, // Startzeit, im Menü einstellbar
  time: 115,
  buy: 25,
  bomb: 35,
  end: 5,
  plant: 3.2,
  defuse: 10,
  defuseKit: 5,
  maxRounds: 30,
  winRounds: 16,
  halftime: 15,
};

export const MONEY = {
  start: 800,
  max: 16000,
  kill: 300,
  teamkill: -3300,
  win: 3250,
  winBomb: 3500,
  lossBase: 1400,
  lossStep: 500,
  lossMax: 3400,
  plantBonus: 800,
};

export const BOT_NAMES = [
  'Adler', 'Falke', 'Wolf', 'Luchs', 'Fuchs', 'Dachs', 'Otter', 'Marder', 'Kobra', 'Viper',
  'Bison', 'Hyäne', 'Kondor', 'Puma', 'Rabe', 'Skorpion', 'Wiesel', 'Habicht', 'Iltis', 'Gecko',
];

export const DIFFICULTY = {
  // reaction: Reaktionszeit (s), turn: Drehgeschwindigkeit, error: Zielfehler, head: Kopfschuss-Neigung,
  // comp: Rückstoßausgleich, fov: halber Sichtwinkel, nade: Granaten-Neigung, hear: reagiert auf Geräusche,
  // strafe: weicht im Kampf seitlich aus, burst: Feuerstoß-Disziplin, buy: kauft sinnvoll
  leicht: { key: 'leicht', label: 'Einfach', short: 'E', reaction: 0.8, turn: 3.6, error: 0.12, head: 0.04, comp: 0.15, fov: 0.85, nade: 0.2, hear: 0.35, strafe: false, burst: 1.8, buy: 0.4 },
  normal: { key: 'normal', label: 'Mittel', short: 'M', reaction: 0.42, turn: 7.5, error: 0.055, head: 0.28, comp: 0.6, fov: 1.05, nade: 0.6, hear: 0.8, strafe: true, burst: 1, buy: 0.8 },
  schwer: { key: 'schwer', label: 'Schwer', short: 'S', reaction: 0.2, turn: 14, error: 0.024, head: 0.6, comp: 0.9, fov: 1.25, nade: 1, hear: 1, strafe: true, burst: 0.75, buy: 1 },
};

export const TEAM_NAME = { T: 'Terroristen', CT: 'Antiterroreinheit' };
