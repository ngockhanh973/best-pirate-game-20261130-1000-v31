// SHIP — our three-sail sloop, drawn in plain world coordinates so the
// two angles the brief measures are exactly the heel: the deck rises
// toward the bow by the heel angle, and each sail's edge leans from
// vertical by the same heel angle. Three large sails only: no jib, no
// stray white cloth forward of the bow.
import { PALETTE } from './tokens.js';

const HALF_LENGTH = 190;
const HULL_DEPTH = 52;
const SAILS = [
  { baseOffset: -150, width: 92, height: 160 },
  { baseOffset: -48, width: 100, height: 184 },
  { baseOffset: 62, width: 80, height: 164 },
];
const PORT_HOLES = [-150, -75, 0, 75, 150];

export function drawShip(pen, centerX, centerY, heelDegrees, scale) {
  const size = scale || 1;
  const slope = Math.tan((heelDegrees * Math.PI) / 180);
  const deckY = (worldX) => centerY - (worldX - centerX) * slope;
  const halfLen = HALF_LENGTH * size;
  const depth = HULL_DEPTH * size;
  pen.fillStyle = PALETTE.hullWood;
  pen.beginPath();
  pen.moveTo(centerX - halfLen, deckY(centerX - halfLen));
  pen.lineTo(centerX + halfLen, deckY(centerX + halfLen));
  pen.lineTo(centerX + halfLen - 16 * size, deckY(centerX + halfLen - 16 * size) - 14 * size);
  pen.lineTo(centerX + halfLen - 34 * size, deckY(centerX + halfLen - 34 * size) + 8 * size);
  pen.lineTo(centerX + halfLen - 60 * size, deckY(centerX + halfLen - 60 * size) + depth);
  pen.lineTo(centerX - halfLen + 24 * size, deckY(centerX - halfLen + 24 * size) + depth);
  pen.lineTo(centerX - halfLen, deckY(centerX - halfLen) + depth - 18 * size);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.hullWoodDark;
  pen.fillRect(centerX - halfLen, deckY(centerX - halfLen) - 4 * size, halfLen * 2, 7 * size);
  for (const hole of PORT_HOLES) {
    const holeX = centerX + hole * size;
    pen.fillStyle = PALETTE.goldArc;
    pen.beginPath();
    pen.arc(holeX, deckY(holeX) + 26 * size, 7 * size, 0, Math.PI * 2);
    pen.fill();
  }
  for (const sail of SAILS) {
    const baseLeft = centerX + sail.baseOffset * size;
    const baseRight = baseLeft + sail.width * size;
    const height = sail.height * size;
    const lean = slope * height;
    pen.fillStyle = PALETTE.sailCloth;
    pen.beginPath();
    pen.moveTo(baseLeft, deckY(baseLeft));
    pen.lineTo(baseRight, deckY(baseRight));
    pen.lineTo(baseRight + lean, deckY(baseRight) - height);
    pen.lineTo(baseLeft + lean, deckY(baseLeft) - height);
    pen.closePath();
    pen.fill();
    pen.strokeStyle = 'rgba(42, 29, 18, 0.25)';
    pen.lineWidth = 2;
    pen.stroke();
  }
  const flagBaseX = centerX + (SAILS[1].baseOffset + 8) * size;
  const flagBaseY = deckY(flagBaseX) - SAILS[1].height * size;
  pen.fillStyle = PALETTE.crimson;
  pen.beginPath();
  pen.moveTo(flagBaseX, flagBaseY);
  pen.lineTo(flagBaseX + 30 * size, flagBaseY + 8 * size);
  pen.lineTo(flagBaseX, flagBaseY + 16 * size);
  pen.closePath();
  pen.fill();
}
