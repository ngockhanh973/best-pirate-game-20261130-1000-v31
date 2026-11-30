// WAKE — the pale streaks trailing the stern, the only motion in the
// still water. Placed left of the hull, clear of the COPPERLAW label
// below and of the "−69" mark above, so neither reads as touching it.
import { WAKE_STREAKS } from './geometry.js';

export function drawWake(pen) {
  pen.strokeStyle = 'rgba(242, 232, 206, 0.55)';
  pen.lineWidth = 3;
  pen.lineCap = 'round';
  pen.beginPath();
  for (const streak of WAKE_STREAKS) {
    pen.moveTo(streak.posX, streak.posY);
    pen.lineTo(streak.posX + streak.length, streak.posY);
  }
  pen.stroke();
  pen.lineCap = 'butt';
}
