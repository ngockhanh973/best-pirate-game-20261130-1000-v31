// SHOTS — the one file that draws all four screenshots from one voyage
// state. A shot is a leg of the same voyage, never a separate scene:
// the same ship, the same sea, the same canon, seen at sail, at port,
// in battle, and at the tally.
import { CANON, SHIP_NAME } from './tokens.js';
import {
  BANNER_DUMP, CHART_MAIN, CHART_TALLY, COMPASS, CRATES_ROW, FOOTER,
  GOLD_ARC, GULLREST_LABEL, ISLE_COPPERLAW, ISLE_MARROW, ISLE_WRECKBELL,
  LABEL_COPPERLAW, LABEL_MARROW, MARK_X, MINUS_29, MINUS_69, MOON,
  PILL_AFTER, PILL_BEFORE, PILL_ENEMY_HULL, PILL_ENEMY_NEAR, PILL_MISS,
  PILL_MINUS_29X2, RED_ARC, RINGS, SHIP, SHIP_LABEL_BASELINE, SLOOP,
  SLOOP_LABEL_BASELINE, WRECK_LABEL,
} from './geometry.js';
import { drawSea } from './sea.js';
import { drawSky } from './sky.js';
import { drawMoon } from './moon.js';
import { drawShimmer } from './shimmer.js';
import { drawWake } from './wake.js';
import { drawIsle, drawIsleLabel, drawGullrestLabel } from './isles.js';
import { drawShip } from './ship.js';
import { drawSloop, drawSloopLabel } from './sloop.js';
import { drawRings, drawRedArc, drawGoldArc, drawMarkX, drawLossMark } from './arcs.js';
import { drawCompass } from './compass.js';
import { drawChartMain } from './chart.js';
import { drawShipPanel, drawStatsPanel, drawTallyPlate, drawPanelPlate } from './panels.js';
import { drawPill, drawGoldPill } from './pills.js';
import { drawDumpBanner } from './banner.js';
import { drawCrates } from './crates.js';
import { drawFooter } from './footer.js';
import { drawTally } from './tally.js';
import { drawMarket } from './pick.js';
import { drawCentered } from './labels.js';
import { PALETTE } from './tokens.js';

function drawCommonSea(pen, moon) {
  drawSky(pen);
  drawSea(pen);
  drawShimmer(pen);
  drawMoon(pen, moon);
}

function drawSharedBattleSea(pen, voyage) {
  drawCommonSea(pen, MOON.sail);
  drawGullrestLabel(pen, GULLREST_LABEL.posX, GULLREST_LABEL.baseline);
  drawIsle(pen, ISLE_MARROW);
  drawIsleLabel(pen, 'MARROW CAY', LABEL_MARROW.posX, LABEL_MARROW.baseline);
  drawIsle(pen, ISLE_COPPERLAW);
  drawIsleLabel(pen, 'COPPERLAW REACH', LABEL_COPPERLAW.posX, LABEL_COPPERLAW.baseline);
  drawWake(pen);
  drawShip(pen, SHIP.sail.centerX, SHIP.sail.centerY, voyage.heel, 1);
  drawCentered(pen, SHIP_NAME, 340, SHIP_LABEL_BASELINE.sail, 16, PALETTE.textOnSea, true);
  drawSloop(pen, SLOOP.sail.centerX, SLOOP.sail.hullTop, SLOOP.sail.hullBottom, SLOOP.sail.sailTop, 1);
  drawSloopLabel(pen, SLOOP.sail.centerX, SLOOP_LABEL_BASELINE.sail);
  drawRings(pen, RINGS);
  drawRedArc(pen, RED_ARC);
  drawMarkX(pen, MARK_X);
  drawCompass(pen, COMPASS.centerX, COMPASS.centerY, COMPASS.radius, voyage.windDegrees);
  drawChartMain(pen, CHART_MAIN);
}

function drawShotSail(pen, voyage) {
  drawSharedBattleSea(pen, voyage);
  drawPill(pen, PILL_MISS, 'ARC BENDS WITH HEEL — MISS', 15);
  drawPill(pen, PILL_ENEMY_NEAR, `ENEMY ${CANON.enemyDistanceSail}`, 15);
  if (voyage.fired) {
    drawGoldPill(pen, { posX: 555, posY: 590, width: 170, height: 28 }, 'SAIL ON — PRESS D', 14);
  }
  drawShipPanel(pen, { posX: 20, posY: 10, width: 390, height: 135 }, voyage);
  drawStatsPanel(pen, { posX: 825, posY: 10, width: 435, height: 135 }, voyage);
  drawFooter(pen, FOOTER.standard, voyage, false);
}

function drawShotPort(pen, voyage) {
  drawCommonSea(pen, MOON.port);
  drawMarket(pen, voyage.picked);
  drawShip(pen, SHIP.port.centerX, SHIP.port.centerY, SHIP.port.heel, 0.4);
  drawCentered(pen, SHIP_NAME, 210, SHIP_LABEL_BASELINE.port, 16, PALETTE.textOnSea, true);
  drawSloop(pen, SLOOP.port.centerX, SLOOP.port.hullTop, SLOOP.port.hullBottom, SLOOP.port.sailTop, 1);
  drawSloopLabel(pen, SLOOP.port.centerX, SLOOP_LABEL_BASELINE.port);
  drawGoldPill(pen, { posX: 925, posY: 705, width: 110, height: 30 }, 'SAIL ON', 14);
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(390, 650, 470, 50, 25);
  pen.fill();
  pen.stroke();
  drawCentered(pen, 'HEEL 14° → 20°', 625, 672, 17, PALETTE.ink, true);
  drawCentered(pen, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 625, 692, 13, PALETTE.ink, true);
  drawFooter(pen, FOOTER.standard, voyage, false);
}

function drawShotBattle(pen, voyage) {
  drawSharedBattleSea(pen, voyage);
  drawGoldArc(pen, GOLD_ARC);
  drawLossMark(pen, '−69', MINUS_69.posX, MINUS_69.posY);
  drawLossMark(pen, '−29', MINUS_29.posX, MINUS_29.posY);
  drawDumpBanner(pen, BANNER_DUMP, voyage);
  drawPill(pen, PILL_BEFORE, 'BEFORE — HEEL 20° · WIDE', 14);
  drawPill(pen, PILL_AFTER, 'AFTER DUMP — HEEL 9° · ON TARGET', 15);
  drawPill(pen, PILL_ENEMY_HULL, `ENEMY HULL ${voyage.enemyHull}%`, 15);
  drawPill(pen, PILL_MINUS_29X2, '−29 ×2', 15);
  drawIsle(pen, ISLE_WRECKBELL);
  drawCrates(pen, CRATES_ROW);
  drawCentered(pen, 'WRECKBELL SOUND — 6 CRATES OVERBOARD', WRECK_LABEL.posX, WRECK_LABEL.baseline, 16, PALETTE.textOnSea, true);
  drawShipPanel(pen, { posX: 20, posY: 10, width: 390, height: 135 }, voyage);
  drawStatsPanel(pen, { posX: 825, posY: 10, width: 435, height: 135 }, voyage);
  drawFooter(pen, FOOTER.battle, voyage, true);
}

function drawShotTally(pen, voyage) {
  drawCommonSea(pen, MOON.tally);
  drawTallyPlate(pen, { posX: 90, posY: 40, width: 1100, height: 660 });
  drawTally(pen, { posX: 90, posY: 40, width: 1100, height: 660 }, CHART_TALLY);
  drawFooter(pen, FOOTER.standard, voyage, false);
}

export function drawShot(pen, shotIndex, voyage) {
  if (shotIndex === 2) drawShotPort(pen, voyage);
  else if (shotIndex === 3) drawShotBattle(pen, voyage);
  else if (shotIndex === 4) drawShotTally(pen, voyage);
  else drawShotSail(pen, voyage);
}
