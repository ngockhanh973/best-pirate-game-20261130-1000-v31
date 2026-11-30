// FOOTER — the bottom strip every shot shares: the keyboard hint on
// the left and the pill row beneath it. The hint never meets an
// island: in shot 3 the WRECKBELL isle rides high above the crates,
// and the hint itself sits lower, so the gap is ~90px, not ~7px.
import { HINT, IDENTITY, PALETTE } from './tokens.js';
import { drawLabel } from './labels.js';
import { drawBallastPill } from './ballast.js';
import { drawPill } from './pills.js';

export function drawHint(pen, baseline) {
  drawLabel(pen, HINT, 20, baseline, 13, PALETTE.textOnSea, true);
}

export function drawFooter(pen, footer, voyage, struck) {
  drawHint(pen, footer.hintBaseline);
  const posY = footer.posY;
  drawPill(
    pen,
    { posX: 20, posY, width: 325, height: footer.height },
    `CHART OF THE SIX PORTS — ${IDENTITY}`,
    14,
  );
  drawBallastPill(pen, { posX: 360, posY, width: 410, height: footer.height }, voyage);
  if (struck) {
    drawPill(
      pen,
      { posX: 845, posY, width: 415, height: footer.height },
      'STRUCK — PRIZE +1,400g',
      15,
    );
  }
}
