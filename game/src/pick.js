// PICK — the Copperlaw Reach market on shot 2: three cards, one choice.
// Cacao is the voyage's road: it costs 180g, loads 12 crates, heels
// the ship to 20° and slows her to 7.8 kn. Powder and crew are real
// choices too, with their own prices and their own consequences.
import { PALETTE } from './tokens.js';
import { drawCentered, drawLabel } from './labels.js';
import { drawGoldPill, drawPill } from './pills.js';

export const MARKET_CARDS = [
  {
    key: '1', name: 'CACAO', bonus: '+12 crates', price: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    buyHint: 'Press 1 · ENTER to buy',
  },
  {
    key: '2', name: 'POWDER', bonus: '+8 kegs', price: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    buyHint: 'Press 2 · ENTER to buy',
  },
  {
    key: '3', name: 'CREW', bonus: '+6 hands', price: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    buyHint: 'Press 3 · ENTER to buy',
  },
];

const CARD_SPOTS = [
  { posX: 150, posY: 185, width: 250, height: 365 },
  { posX: 510, posY: 185, width: 250, height: 365 },
  { posX: 870, posY: 185, width: 250, height: 365 },
];

export function drawMarket(pen, pickedKey) {
  drawCentered(pen, 'COPPERLAW REACH', 640, 62, 44, PALETTE.textOnSea, true);
  drawCentered(pen, 'Cheap cacao — load deep, sell far.', 640, 118, 16, PALETTE.textOnSea, false);
  drawCentered(pen, 'PICK 1 OF 3 — GOLD 1,240', 640, 148, 20, PALETTE.goldArc, true);
  drawPill(pen, { posX: 870, posY: 130, width: 210, height: 30 }, 'ENEMY 4.5 nm', 15);
  MARKET_CARDS.forEach((card, idx) => {
    const spot = CARD_SPOTS[idx];
    const picked = card.key === pickedKey;
    pen.fillStyle = PALETTE.parchment;
    pen.strokeStyle = picked ? PALETTE.goldDark : PALETTE.parchmentEdge;
    pen.lineWidth = picked ? 4 : 3;
    pen.beginPath();
    pen.roundRect(spot.posX, spot.posY, spot.width, spot.height, 12);
    pen.fill();
    pen.stroke();
    drawCentered(pen, card.name, spot.posX + spot.width / 2, spot.posY + 65, 30, PALETTE.ink, true);
    drawCentered(pen, card.bonus, spot.posX + spot.width / 2, spot.posY + 97, 16, PALETTE.crimson, false);
    drawCentered(pen, card.price, spot.posX + spot.width / 2, spot.posY + 160, 44, PALETTE.ink, true);
    pen.strokeStyle = PALETTE.inkSoft;
    pen.lineWidth = 1;
    pen.beginPath();
    pen.moveTo(spot.posX + 30, spot.posY + 190);
    pen.lineTo(spot.posX + spot.width - 30, spot.posY + 190);
    pen.stroke();
    card.lines.forEach((line, lineIdx) => {
      drawCentered(pen, line, spot.posX + spot.width / 2, spot.posY + 230 + lineIdx * 28, 15, PALETTE.ink, true);
    });
    drawCentered(pen, card.buyHint, spot.posX + spot.width / 2, spot.posY + 340, 14, PALETTE.ink, false);
  });
  if (pickedKey === '1') {
    drawGoldPill(pen, { posX: 215, posY: 172, width: 120, height: 26 }, '✓ PICKED', 13);
  }
}
