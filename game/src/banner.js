// BANNER — the red order to dump cargo and level the guns. It hangs
// clear of the gold arc below it and clear of the BEFORE pill beside
// it, so the arc's peak and the banner's edge never meet.
import { PALETTE } from './tokens.js';
import { drawCentered } from './labels.js';

export function drawDumpBanner(pen, banner, voyage) {
  pen.fillStyle = PALETTE.crimson;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(banner.posX, banner.posY, banner.width, banner.height, 8);
  pen.fill();
  pen.stroke();
  drawCentered(pen, 'DUMP CARGO TO LEVEL GUNS', banner.posX + banner.width / 2, banner.posY + 18, 16, PALETTE.parchment, true);
  drawCentered(
    pen,
    `HEEL ${voyage.heelBefore}° → ${voyage.heel}° · SPEED ${voyage.speedBefore} → ${voyage.speed} kn`,
    banner.posX + banner.width / 2, banner.posY + 36, 12, PALETTE.parchment, true,
  );
}
