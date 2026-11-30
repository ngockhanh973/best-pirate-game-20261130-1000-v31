// LABELS — the small text helpers every draw module shares. One font
// family everywhere (the serif from tokens), one ink for panel text.
import { FONT_DISPLAY, PALETTE } from './tokens.js';

export function setFont(pen, size, bold) {
  pen.font = `${bold ? 'bold ' : ''}${size}px ${FONT_DISPLAY}`;
}

export function drawLabel(pen, text, posX, baseline, size, color, bold) {
  setFont(pen, size, bold);
  pen.fillStyle = color || PALETTE.textOnSea;
  pen.textAlign = 'left';
  pen.textBaseline = 'alphabetic';
  pen.fillText(text, posX, baseline);
}

export function drawCentered(pen, text, centerX, baseline, size, color, bold) {
  setFont(pen, size, bold);
  pen.fillStyle = color || PALETTE.textOnSea;
  pen.textAlign = 'center';
  pen.textBaseline = 'alphabetic';
  pen.fillText(text, centerX, baseline);
  pen.textAlign = 'left';
}

export function textWidth(pen, text, size, bold) {
  setFont(pen, size, bold);
  return pen.measureText(text).width;
}

export function formatGold(amount) {
  return amount.toLocaleString('en-US');
}
