// SLOOP — the crimson enemy on the horizon: a low dark hull with two
// red sails, dark red to port and bright red to starboard, split by
// the mast so the two reds never bleed into one shape.
import { PALETTE } from './tokens.js';
import { drawCentered } from './labels.js';

export function drawSloop(pen, centerX, hullTop, hullBottom, sailTop, scale) {
  const size = scale || 1;
  const halfBeam = 85 * size;
  const mastTop = sailTop;
  const deckY = hullTop;
  pen.fillStyle = PALETTE.crimsonDark;
  pen.beginPath();
  pen.moveTo(centerX - halfBeam, deckY + 6 * size);
  pen.lineTo(centerX - halfBeam - 14 * size, deckY);
  pen.lineTo(centerX - halfBeam - 8 * size, deckY + 18 * size);
  pen.lineTo(centerX - halfBeam, deckY + 24 * size);
  pen.lineTo(centerX + halfBeam, deckY + 24 * size);
  pen.lineTo(centerX + halfBeam + 8 * size, deckY + 18 * size);
  pen.lineTo(centerX + halfBeam + 14 * size, deckY);
  pen.lineTo(centerX + halfBeam, deckY + 6 * size);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.crimsonDark;
  pen.beginPath();
  pen.moveTo(centerX - halfBeam, deckY);
  pen.lineTo(centerX + halfBeam, deckY);
  pen.lineTo(centerX + halfBeam - 18 * size, deckY - 8 * size);
  pen.lineTo(centerX - halfBeam + 18 * size, deckY - 8 * size);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.crimsonDark;
  pen.beginPath();
  pen.moveTo(centerX - halfBeam, deckY - 8 * size);
  pen.lineTo(centerX, mastTop);
  pen.lineTo(centerX, deckY - 8 * size);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.crimsonBright;
  pen.beginPath();
  pen.moveTo(centerX, deckY - 8 * size);
  pen.lineTo(centerX + halfBeam, deckY - 8 * size);
  pen.lineTo(centerX, mastTop);
  pen.closePath();
  pen.fill();
  pen.strokeStyle = PALETTE.ink;
  pen.lineWidth = 3;
  pen.beginPath();
  pen.moveTo(centerX, mastTop);
  pen.lineTo(centerX, deckY);
  pen.stroke();
}

export function drawSloopLabel(pen, centerX, baseline) {
  drawCentered(pen, 'CRIMSON SLOOP', centerX, baseline, 15, PALETTE.textOnSea, true);
}
