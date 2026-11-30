// PILLS — the small parchment capsules that carry one fact each. Text
// is ink on parchment, centred, with at least 12px of parchment
// between the first letter and the pill's left edge.
import { PALETTE } from './tokens.js';
import { drawCentered, setFont } from './labels.js';

export function drawPill(pen, pill, text, size) {
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(pill.posX, pill.posY, pill.width, pill.height, pill.height / 2);
  pen.fill();
  pen.stroke();
  drawCentered(pen, text, pill.posX + pill.width / 2, pill.posY + pill.height / 2 + size * 0.36, size, PALETTE.ink, true);
}

export function drawGoldPill(pen, pill, text, size) {
  pen.fillStyle = PALETTE.goldArc;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(pill.posX, pill.posY, pill.width, pill.height, pill.height / 2);
  pen.fill();
  pen.stroke();
  drawCentered(pen, text, pill.posX + pill.width / 2, pill.posY + pill.height / 2 + size * 0.36, size, PALETTE.ink, true);
}

export function pillTextFits(pen, pill, text, size) {
  setFont(pen, size, true);
  return pen.measureText(text).width <= pill.width - 24;
}
