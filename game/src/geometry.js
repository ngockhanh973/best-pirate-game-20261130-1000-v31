// GEOMETRY — every fixed coordinate on the 1280x800 canvas, in one place.
// The v31 fixes live here: the WRECKBELL cluster in shot 3 is stacked
// island, crates, one-line label, then the hint, each gap measured, and
// the hint in shot 3 sits lower (baseline 738) with the footer pills at
// y 752 so the island clears the hint by ~90px. All other shots keep
// the hint at baseline 716 and the footer at y 745.

export const SKY_HEIGHT = 112;

export const MOON = {
  sail: { posX: 520, posY: 56, radius: 44, halo: 56 },
  port: { posX: 88, posY: 56, radius: 44, halo: 56 },
  battle: { posX: 520, posY: 56, radius: 44, halo: 56 },
  tally: { posX: 640, posY: 26, radius: 44, halo: 56 },
};

export const GULLREST_LABEL = { posX: 505, baseline: 142 };

export const PANEL_SHIP = { posX: 20, posY: 10, width: 390, height: 135 };
export const PANEL_STATS = { posX: 825, posY: 10, width: 435, height: 135 };

export const PILL_MISS = { posX: 175, posY: 160, width: 320, height: 28 };
export const BANNER_DUMP = { posX: 255, posY: 160, width: 245, height: 42 };
export const PILL_BEFORE = { posX: 25, posY: 170, width: 210, height: 28 };
export const PILL_AFTER = { posX: 185, posY: 570, width: 310, height: 30 };
export const PILL_ENEMY_HULL = { posX: 510, posY: 555, width: 170, height: 30 };
export const PILL_ENEMY_NEAR = { posX: 555, posY: 545, width: 170, height: 28 };
export const PILL_ENEMY_FAR = { posX: 870, posY: 130, width: 210, height: 30 };

export const RINGS = { centerX: 640, centerY: 360, radii: [55, 110, 165] };
export const MARK_X = { posX: 590, posY: 145, radius: 12 };

export const RED_ARC = {
  start: { posX: 520, posY: 368 },
  control: { posX: 405, posY: 295 },
  end: { posX: 590, posY: 145 },
};

export const GOLD_ARC = {
  start: { posX: 370, posY: 465 },
  control: { posX: 481, posY: 353 },
  end: { posX: 640, posY: 360 },
};

export const SHIP = {
  sail: { centerX: 340, centerY: 415, heel: 14 },
  battle: { centerX: 340, centerY: 415, heel: 9 },
  port: { centerX: 210, centerY: 632, heel: 12 },
};
export const SHIP_LABEL_BASELINE = { sail: 554, battle: 554, port: 694 };

export const SLOOP = {
  sail: { centerX: 905, hullTop: 235, hullBottom: 265, sailTop: 150 },
  battle: { centerX: 905, hullTop: 235, hullBottom: 265, sailTop: 150 },
  port: { centerX: 980, hullTop: 625, hullBottom: 653, sailTop: 565 },
};
export const SLOOP_LABEL_BASELINE = { sail: 292, battle: 292, port: 688 };

export const ISLE_MARROW = { centerX: 105, centerY: 270, radiusX: 105, radiusY: 14 };
export const ISLE_COPPERLAW = { centerX: 105, centerY: 615, radiusX: 105, radiusY: 14 };
export const ISLE_WRECKBELL = { centerX: 330, centerY: 622, radiusX: 95, radiusY: 12 };

export const LABEL_MARROW = { posX: 40, baseline: 192 };
export const LABEL_COPPERLAW = { posX: 20, baseline: 545 };

export const MINUS_69 = { posX: 105, posY: 340 };
export const MINUS_29 = { posX: 465, posY: 475 };
export const PILL_MINUS_29X2 = { posX: 445, posY: 646, width: 110, height: 30 };
export const CRATES_ROW = { startX: 190, posY: 646, size: 32, gap: 8, count: 6 };
export const WRECK_LABEL = { posX: 330, baseline: 708 };

export const COMPASS = { centerX: 1065, centerY: 400, radius: 62 };

export const CHART_MAIN = { posX: 825, posY: 505, width: 435, height: 195 };
export const CHART_TALLY = { posX: 130, posY: 245, width: 490, height: 195 };

export const FOOTER = {
  standard: { posY: 745, height: 30, hintBaseline: 716 },
  battle: { posY: 752, height: 30, hintBaseline: 738 },
  pillIdentity: { posX: 20, width: 325 },
  pillBallast: { posX: 360, width: 410 },
  pillStruck: { posX: 845, width: 415 },
};

export const WAKE_STREAKS = [
  { posX: 35, posY: 468, length: 60 },
  { posX: 55, posY: 482, length: 45 },
  { posX: 90, posY: 470, length: 40 },
];
