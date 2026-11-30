// CRATES — the six crates thrown overboard to lighten the ship. Brown
// boxes with a dark cross, in a single row under the WRECKBELL isle,
// clear of the label line below and of the "−29 ×2" pill beside them.
import { PALETTE } from './tokens.js';

export function drawCrates(pen, row) {
  for (let idx = 0; idx < row.count; idx += 1) {
    const posX = row.startX + idx * (row.size + row.gap);
    pen.fillStyle = '#6b4423';
    pen.strokeStyle = PALETTE.ink;
    pen.lineWidth = 2;
    pen.fillRect(posX, row.posY, row.size, row.size);
    pen.strokeRect(posX, row.posY, row.size, row.size);
    pen.strokeStyle = PALETTE.ink;
    pen.beginPath();
    pen.moveTo(posX + 5, row.posY + 5);
    pen.lineTo(posX + row.size - 5, row.posY + row.size - 5);
    pen.moveTo(posX + row.size - 5, row.posY + 5);
    pen.lineTo(posX + 5, row.posY + row.size - 5);
    pen.stroke();
  }
}
