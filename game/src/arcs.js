// ARCS — the range rings, the red dashed BEFORE arc that ends exactly
// at the X marker (never a pixel past it toward the rings), and the
// thick gold AFTER arc that lands on the rings' heart. The gold arc is
// the single bold mark of the whole game: 7px, long, low, and clear of
// the red banner above it.
import { PALETTE } from './tokens.js';
import { drawCentered } from './labels.js';

export function drawRings(pen, rings) {
  pen.strokeStyle = PALETTE.parchment;
  pen.lineWidth = 2;
  for (const radius of rings.radii) {
    pen.beginPath();
    pen.arc(rings.centerX, rings.centerY, radius, 0, Math.PI * 2);
    pen.stroke();
  }
  pen.fillStyle = PALETTE.crimson;
  pen.beginPath();
  pen.arc(rings.centerX, rings.centerY, 7, 0, Math.PI * 2);
  pen.fill();
}

export function drawRedArc(pen, arc) {
  pen.strokeStyle = PALETTE.crimson;
  pen.lineWidth = 3;
  pen.setLineDash([12, 9]);
  pen.beginPath();
  pen.moveTo(arc.start.posX, arc.start.posY);
  pen.quadraticCurveTo(arc.control.posX, arc.control.posY, arc.end.posX, arc.end.posY);
  pen.stroke();
  pen.setLineDash([]);
}

export function drawGoldArc(pen, arc) {
  pen.strokeStyle = PALETTE.goldArc;
  pen.lineWidth = 7;
  pen.lineCap = 'round';
  pen.beginPath();
  pen.moveTo(arc.start.posX, arc.start.posY);
  pen.quadraticCurveTo(arc.control.posX, arc.control.posY, arc.end.posX, arc.end.posY);
  pen.stroke();
  pen.lineCap = 'butt';
}

export function drawMarkX(pen, mark) {
  pen.fillStyle = PALETTE.parchment;
  pen.beginPath();
  pen.arc(mark.posX, mark.posY, mark.radius, 0, Math.PI * 2);
  pen.fill();
  pen.strokeStyle = PALETTE.crimson;
  pen.lineWidth = 3;
  pen.beginPath();
  pen.arc(mark.posX, mark.posY, mark.radius, 0, Math.PI * 2);
  pen.stroke();
  pen.beginPath();
  pen.moveTo(mark.posX - 6, mark.posY - 6);
  pen.lineTo(mark.posX + 6, mark.posY + 6);
  pen.moveTo(mark.posX + 6, mark.posY - 6);
  pen.lineTo(mark.posX - 6, mark.posY + 6);
  pen.stroke();
}

export function drawLossMark(pen, text, posX, posY) {
  drawCentered(pen, text, posX, posY, 17, PALETTE.crimson, true);
}

// Sample a quadratic curve into points, for the measurer's length and
// separation checks (arc length, apex height, distance between arcs).
export function sampleQuadratic(arc, steps) {
  const points = [];
  for (let step = 0; step <= steps; step += 1) {
    const ratio = step / steps;
    const inv = 1 - ratio;
    points.push({
      posX: inv * inv * arc.start.posX + 2 * inv * ratio * arc.control.posX + ratio * ratio * arc.end.posX,
      posY: inv * inv * arc.start.posY + 2 * inv * ratio * arc.control.posY + ratio * ratio * arc.end.posY,
    });
  }
  return points;
}

export function curveLength(arc, steps) {
  const points = sampleQuadratic(arc, steps);
  let total = 0;
  for (let idx = 1; idx < points.length; idx += 1) {
    total += Math.hypot(points[idx].posX - points[idx - 1].posX, points[idx].posY - points[idx - 1].posY);
  }
  return total;
}
