// COMPASS — the rose that reads the wind. The needle points where the
// wind blows from: north-west on the sail out, due west in the battle.
// Tick marks, four letters, one needle: nothing else competes with it.
import { PALETTE } from './tokens.js';
import { drawCentered } from './labels.js';

const LETTERS = [
  { text: 'N', posX: 0, posY: -82 },
  { text: 'E', posX: 82, posY: 5 },
  { text: 'S', posX: 0, posY: 90 },
  { text: 'W', posX: -82, posY: 5 },
];

export function drawCompass(pen, centerX, centerY, radius, windDegrees) {
  pen.fillStyle = '#241608';
  pen.beginPath();
  pen.arc(centerX, centerY, radius, 0, Math.PI * 2);
  pen.fill();
  pen.strokeStyle = PALETTE.goldArc;
  pen.lineWidth = 3;
  pen.beginPath();
  pen.arc(centerX, centerY, radius, 0, Math.PI * 2);
  pen.stroke();
  pen.strokeStyle = 'rgba(242, 232, 206, 0.5)';
  pen.lineWidth = 1;
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick * Math.PI) / 6;
    const inner = radius - (tick % 3 === 0 ? 12 : 6);
    pen.beginPath();
    pen.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
    pen.lineTo(centerX + Math.cos(angle) * (radius - 3), centerY + Math.sin(angle) * (radius - 3));
    pen.stroke();
  }
  const wind = (windDegrees * Math.PI) / 180;
  const tipX = centerX + Math.cos(wind) * (radius - 10);
  const tipY = centerY + Math.sin(wind) * (radius - 10);
  const tailX = centerX - Math.cos(wind) * (radius - 10);
  const tailY = centerY - Math.sin(wind) * (radius - 10);
  const sideX = Math.cos(wind + Math.PI / 2) * 8;
  const sideY = Math.sin(wind + Math.PI / 2) * 8;
  pen.fillStyle = PALETTE.sailCloth;
  pen.beginPath();
  pen.moveTo(tipX, tipY);
  pen.lineTo(centerX + sideX, centerY + sideY);
  pen.lineTo(centerX - sideX, centerY - sideY);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.goldArc;
  pen.beginPath();
  pen.moveTo(tailX, tailY);
  pen.lineTo(centerX + sideX, centerY + sideY);
  pen.lineTo(centerX - sideX, centerY - sideY);
  pen.closePath();
  pen.fill();
  pen.fillStyle = PALETTE.crimson;
  pen.beginPath();
  pen.arc(centerX, centerY, 6, 0, Math.PI * 2);
  pen.fill();
  for (const letter of LETTERS) {
    drawCentered(pen, letter.text, centerX + letter.posX, centerY + letter.posY, 14, PALETTE.textOnSea, true);
  }
}
