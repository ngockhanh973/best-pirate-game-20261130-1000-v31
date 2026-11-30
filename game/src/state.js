// STATE — the single voyage state every shot is drawn from. A shot is
// not a separate scene: it is this state at one leg of the voyage, so
// the gold, the heel, the cargo and the ballast cannot disagree
// between shots. Live keys move the state along the same legs.
import { CANON, SHIP_NAME } from './tokens.js';

export function makeVoyage() {
  return {
    shipName: SHIP_NAME,
    phase: 'sail',
    gold: CANON.goldStart,
    cacao: CANON.cacaoStart,
    powder: CANON.powderStart,
    crew: CANON.crew,
    hull: CANON.hullStart,
    heel: CANON.heelSail,
    heelBefore: CANON.heelPort,
    speed: CANON.speedSail,
    speedBefore: CANON.speedPort,
    wind: CANON.windSail,
    windDegrees: -135,
    reload: CANON.reloadSail,
    ballast: CANON.ballastStart,
    ballastMax: CANON.ballastMax,
    ports: CANON.portsStart,
    kills: CANON.killsStart,
    picked: '1',
    fired: false,
    dumped: false,
    enemyHull: 100,
  };
}

// The four canonical legs, each a full voyage state, for the screenshots.
export function voyageForShot(shotIndex) {
  const voyage = makeVoyage();
  if (shotIndex === 2) {
    voyage.phase = 'port';
    return voyage;
  }
  if (shotIndex === 3) {
    voyage.phase = 'battle';
    voyage.gold = CANON.goldAfterPort;
    voyage.cacao = CANON.cacaoAfterPort;
    voyage.hull = CANON.hullFinal;
    voyage.heel = CANON.heelBattle;
    voyage.speed = CANON.speedBattle;
    voyage.wind = CANON.windBattle;
    voyage.windDegrees = -180;
    voyage.reload = CANON.reloadBattle;
    voyage.ballast = CANON.ballastFinal;
    voyage.ports = CANON.portsFinal;
    voyage.kills = CANON.killsFinal;
    voyage.dumped = true;
    voyage.enemyHull = CANON.enemyHull;
    return voyage;
  }
  if (shotIndex === 4) {
    voyage.phase = 'tally';
    voyage.gold = CANON.goldFinal;
    voyage.cacao = CANON.cacaoFinal;
    voyage.powder = CANON.powderFinal;
    voyage.hull = CANON.hullFinal;
    voyage.heel = CANON.heelBattle;
    voyage.speed = CANON.speedBattle;
    voyage.wind = CANON.windBattle;
    voyage.windDegrees = -180;
    voyage.reload = CANON.reloadBattle;
    voyage.ballast = CANON.ballastFinal;
    voyage.ports = CANON.portsFinal;
    voyage.kills = CANON.killsFinal;
    voyage.dumped = true;
    voyage.enemyHull = CANON.enemyHull;
    return voyage;
  }
  return voyage;
}

export function snapshot(voyage) {
  return {
    phase: voyage.phase,
    gold: voyage.gold,
    cacao: voyage.cacao,
    powder: voyage.powder,
    crew: voyage.crew,
    hull: voyage.hull,
    heel: voyage.heel,
    speed: voyage.speed,
    wind: voyage.wind,
    ballast: voyage.ballast,
    ports: voyage.ports,
    kills: voyage.kills,
    enemyHull: voyage.enemyHull,
  };
}
