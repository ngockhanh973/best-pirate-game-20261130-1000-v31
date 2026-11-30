// GAUGE — the hull bar on the ship plate: a parchment slot with a
// fill that runs teal while the hull holds and crimson once it is
// shot through. The bar's edge never touches the "HULL n%" text.
import { PALETTE } from './tokens.js';

export function drawHullBar(pen, posX, posY, width, height, hullPercent) {
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.ink;
  pen.lineWidth = 1;
  pen.fillRect(posX, posY, width, height);
  pen.strokeRect(posX, posY, width, height);
  pen.fillStyle = hullPercent >= 50 ? PALETTE.hullBar : PALETTE.hullBarLow;
  pen.fillRect(posX + 1, posY + 1, (width - 2) * (hullPercent / 100), height - 2);
}
