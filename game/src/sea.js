// SEA — the charted water: a flat deep-teal field with a faint survey
// grid, so the cannon arcs and the route read as drawn on a chart.
import { FIELD, PALETTE } from './tokens.js';
import { SKY_HEIGHT } from './geometry.js';

export function drawSea(pen) {
  pen.fillStyle = PALETTE.seaDeep;
  pen.fillRect(0, SKY_HEIGHT, FIELD.width, FIELD.height - SKY_HEIGHT);
  pen.strokeStyle = PALETTE.seaGrid;
  pen.lineWidth = 1;
  pen.beginPath();
  for (let gridX = 64; gridX < FIELD.width; gridX += 64) {
    pen.moveTo(gridX, SKY_HEIGHT);
    pen.lineTo(gridX, FIELD.height);
  }
  for (let gridY = SKY_HEIGHT + 48; gridY < FIELD.height; gridY += 64) {
    pen.moveTo(0, gridY);
    pen.lineTo(FIELD.width, gridY);
  }
  pen.stroke();
}
