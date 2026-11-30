// MISTDUSK — identity tokens for the pirate game (v31).
// One look across all four shots: a dusk sky, a deep-teal charted sea,
// parchment ledger panels, a single ink for every line of panel text,
// and one thick gold cannon arc as the single bold mark. The brief pins
// this look, so the tokens below follow the brief, not a generic theme:
// no eyebrow meta lines, no numbered markers, no monospace data labels,
// no SaaS-card kit — panels are parchment ledger plates with a double
// rule, and every number is set in the same serif as the story text.

export const IDENTITY = 'MISTDUSK';
export const SHIP_NAME = 'MIST MERIDIAN';
export const FIELD = { width: 1280, height: 800 };
export const HINT = 'WASD HELM · SPACE FIRE · C DUMP';

export const PALETTE = {
  seaDeep: '#0d3a38',
  seaShimmer: '#2f7a6e',
  seaGrid: 'rgba(242, 232, 206, 0.05)',
  parchment: '#f2e2b0',
  parchmentEdge: '#8a6d3b',
  ink: '#2a1d12',
  inkSoft: '#5a4632',
  goldArc: '#e9b44c',
  goldDark: '#a67c2e',
  crimson: '#c23b2a',
  crimsonBright: '#e8603c',
  crimsonDark: '#8e2418',
  hullWood: '#4a2e1b',
  hullWoodDark: '#33200f',
  sailCloth: '#f6efdc',
  moonFace: '#f6efdc',
  moonRing: '#c9a227',
  skyTop: '#2a1a3e',
  skyMid: '#7a3b4e',
  skyHorizon: '#dd7434',
  textOnSea: '#f2e8ce',
  hullBar: '#2f7a6e',
  hullBarLow: '#c23b2a',
  isleSand: '#e8d9a8',
};

export const FONT_DISPLAY = "Georgia, 'Liberation Serif', 'DejaVu Serif', serif";

// The voyage canon. Every number on screen comes from here, never from
// a literal at a draw site, so the four shots cannot disagree with each
// other or with the ledger. Gold: 1240 - 180 = 1060, +1400 = 2460,
// +640 - 240 = 2860. Prize = 100 hull x 14g. Cargo = 18 x 35 + 2 x 5.
// Wages = 24 x 10. No profit line is ever printed.
export const CANON = {
  goldStart: 1240,
  goldAfterPort: 1060,
  goldAfterPrize: 2460,
  goldFinal: 2860,
  cacaoStart: 12,
  cacaoAfterPort: 24,
  cacaoFinal: 18,
  powderStart: 8,
  powderFinal: 6,
  crew: 24,
  hullStart: 100,
  hullFinal: 31,
  hullLost: 69,
  heelSail: 14,
  heelPort: 20,
  heelBattle: 9,
  speedSail: 9.2,
  speedPort: 7.8,
  speedBattle: 8.4,
  windSail: 'NW 14',
  windBattle: 'W 18',
  reloadSail: '3.6s',
  reloadBattle: '4.1s',
  ballastStart: 44,
  ballastFinal: 60,
  ballastMax: 120,
  portsStart: '1/6',
  portsFinal: '2/6',
  killsStart: 0,
  killsFinal: 1,
  enemyHull: 42,
  enemyDistanceSail: '2.1 nm',
  enemyDistancePort: '4.5 nm',
  cratesOverboard: 6,
};

export const PORTS = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];

export const NEXT_VOYAGES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];
