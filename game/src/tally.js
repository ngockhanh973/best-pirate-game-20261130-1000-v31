// TALLY — the voyage ledger on shot 4: the gold in and out, the final
// gold, the hull and wind summary, and the next voyage's three roads.
// The ledger adds up: 1240 - 180 + 1400 + 640 - 240 = 2860.
import { CANON, NEXT_VOYAGES, PALETTE } from './tokens.js';
import { drawLabel } from './labels.js';
import { drawChartTally } from './chart.js';
import { drawSparkline } from './sparkline.js';

const LEDGER_ROWS = [
  { text: 'START GOLD', value: '1,240' },
  { text: 'PORT: CACAO', value: '−180' },
  { text: 'PRIZE', value: '+1,400' },
  { text: 'CARGO SOLD 18 crates', value: '+640' },
  { text: 'CREW WAGES 24 hands', value: '−240' },
];

export function drawTally(pen, plate, chartBox) {
  drawLabel(pen, 'THE VOYAGE', 130, 228, 20, PALETTE.ink, true);
  drawChartTally(pen, chartBox);
  drawLabel(pen, 'Copperlaw Reach → Gullrest → Saltpire', 130, 468, 14, PALETTE.ink, false);
  drawSparkline(pen, { posX: 130, posY: 485, width: 170, height: 60 }, 'HEEL °', PALETTE.crimson, [14, 20, 9], [14, 20, 9]);
  drawSparkline(pen, { posX: 330, posY: 485, width: 170, height: 60 }, 'WIND kt', PALETTE.hullBar, [14, 14, 18], [14, 14, 18]);
  drawLabel(pen, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 130, 592, 18, PALETTE.ink, true);
  drawLabel(pen, 'LEDGER', 640, 228, 20, PALETTE.ink, true);
  LEDGER_ROWS.forEach((row, idx) => {
    const baseline = 268 + idx * 32;
    drawLabel(pen, row.text, 640, baseline, 17, PALETTE.ink, true);
    drawLabel(pen, row.value, 1060, baseline, 17, PALETTE.ink, true);
  });
  pen.strokeStyle = PALETTE.ink;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(640, 420);
  pen.lineTo(1130, 420);
  pen.stroke();
  drawLabel(pen, 'FINAL GOLD', 640, 462, 20, PALETTE.ink, true);
  drawLabel(pen, '2,860', 1060, 462, 20, PALETTE.ink, true);
  drawLabel(pen, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 640, 520, 16, PALETTE.ink, true);
  drawLabel(pen, 'NEXT VOYAGE — PICK 1 OF 3', 640, 568, 18, PALETTE.ink, true);
  NEXT_VOYAGES.forEach((line, idx) => {
    drawLabel(pen, line, 640, 600 + idx * 28, 15, PALETTE.ink, false);
  });
}
