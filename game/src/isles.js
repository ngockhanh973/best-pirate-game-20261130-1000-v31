// ISLES — the sand islands of the charted sea: flat ovals with three
// sounding dots (dark, gold, dark). Each island sits well clear of its
// label and of every line of text: the WRECKBELL isle in shot 3 is the
// v31 fix — it rides above the crates row, never down by the hint line.
import { PALETTE } from './tokens.js';
import { drawCentered, drawLabel } from './labels.js';

export function drawIsle(pen, isle) {
  pen.fillStyle = PALETTE.isleSand;
  pen.beginPath();
  pen.ellipse(isle.centerX, isle.centerY, isle.radiusX, isle.radiusY, 0, 0, Math.PI * 2);
  pen.fill();
  const dots = [-52, 0, 52];
  const shades = [PALETTE.ink, PALETTE.goldDark, PALETTE.ink];
  for (let idx = 0; idx < dots.length; idx += 1) {
    pen.fillStyle = shades[idx];
    pen.beginPath();
    pen.arc(isle.centerX + dots[idx], isle.centerY, 5, 0, Math.PI * 2);
    pen.fill();
  }
}

export function drawIsleLabel(pen, text, posX, baseline) {
  drawLabel(pen, text, posX, baseline, 16, PALETTE.textOnSea, true);
}

export function drawGullrestLabel(pen, posX, baseline) {
  drawCentered(pen, 'GULLREST', posX, baseline, 16, PALETTE.textOnSea, true);
}
