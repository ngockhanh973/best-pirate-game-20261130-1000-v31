// BALLAST — the ballast readout inside the footer pill: tonnes, heel,
// a fill bar and the percent. The bar never touches the text: at least
// 5px of parchment sits between the last letter and the bar's edge,
// and between the bar and the percent.
import { PALETTE } from './tokens.js';
import { setFont, textWidth } from './labels.js';

export function drawBallastPill(pen, pill, voyage) {
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(pill.posX, pill.posY, pill.width, pill.height, pill.height / 2);
  pen.fill();
  pen.stroke();
  const label = `BALLAST ${voyage.ballast}t / ${voyage.ballastMax}t · HEEL ${voyage.heel}°`;
  setFont(pen, 15, true);
  pen.fillStyle = PALETTE.ink;
  pen.textAlign = 'left';
  pen.textBaseline = 'alphabetic';
  const textX = pill.posX + 16;
  const textY = pill.posY + pill.height / 2 + 5;
  pen.fillText(label, textX, textY);
  const barX = textX + textWidth(pen, label, 15, true) + 10;
  const barWidth = 90;
  const barY = pill.posY + 9;
  const barHeight = 12;
  pen.strokeStyle = PALETTE.ink;
  pen.lineWidth = 1;
  pen.strokeRect(barX, barY, barWidth, barHeight);
  const ratio = voyage.ballast / voyage.ballastMax;
  pen.fillStyle = PALETTE.goldArc;
  pen.fillRect(barX + 1, barY + 1, (barWidth - 2) * ratio, barHeight - 2);
  const pct = `${Math.round(ratio * 100)}%`;
  pen.fillStyle = PALETTE.ink;
  pen.fillText(pct, barX + barWidth + 10, textY);
}
