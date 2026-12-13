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
  freeze: 5,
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
  leicht: { reaction: 0.65, turn: 4.5, error: 0.09, head: 0.1, comp: 0.3, fov: 0.9 },
  normal: { reaction: 0.38, turn: 8, error: 0.055, head: 0.3, comp: 0.6, fov: 1.05 },
  schwer: { reaction: 0.22, turn: 13, error: 0.03, head: 0.55, comp: 0.85, fov: 1.2 },
};

export const TEAM_NAME = { T: 'Terroristen', CT: 'Antiterroreinheit' };
