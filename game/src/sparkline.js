// SPARKLINE — the two small voyage charts on the tally: heel in red
// across the three legs (14, 20, 9) and wind in teal (14, 14, 18).
// Each carries its own axis label in its own colour, inside its box.
import { PALETTE } from './tokens.js';
import { drawCentered, drawLabel, setFont } from './labels.js';

export function drawSparkline(pen, box, label, labelColor, values, marks) {
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(box.posX, box.posY, box.width, box.height, 8);
  pen.fill();
  pen.stroke();
  drawLabel(pen, label, box.posX + 10, box.posY + 16, 12, labelColor, true);
  const left = box.posX + 12;
  const right = box.posX + box.width - 12;
  const top = box.posY + 24;
  const bottom = box.posY + box.height - 10;
  const min = Math.min(...values) - 2;
  const max = Math.max(...values) + 2;
  const points = values.map((value, idx) => ({
    posX: left + ((right - left) * idx) / (values.length - 1),
    posY: bottom - ((bottom - top) * (value - min)) / (max - min),
  }));
  pen.strokeStyle = labelColor;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(points[0].posX, points[0].posY);
  for (let idx = 1; idx < points.length; idx += 1) {
    pen.lineTo(points[idx].posX, points[idx].posY);
  }
  pen.stroke();
  pen.fillStyle = labelColor;
  for (const point of points) {
    pen.beginPath();
    pen.arc(point.posX, point.posY, 3.5, 0, Math.PI * 2);
    pen.fill();
  }
  setFont(pen, 11, true);
  pen.fillStyle = PALETTE.ink;
  for (let idx = 0; idx < points.length; idx += 1) {
    drawCentered(pen, String(marks[idx]), points[idx].posX, points[idx].posY - 7, 11, PALETTE.ink, true);
  }
}
