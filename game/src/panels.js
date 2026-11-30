// PANELS — the parchment ledger plates. The ship plate carries the
// name, the gold, the hull bar and the crew line; the stats plate
// carries heel, speed and wind. The crew line is drawn in the single
// ink in every shot — never teal, never red, whatever the numbers do.
import { CANON, PALETTE } from './tokens.js';
import { drawCentered, drawLabel, setFont } from './labels.js';
import { drawHullBar } from './gauge.js';

export function drawPanelPlate(pen, plate) {
  pen.fillStyle = PALETTE.parchment;
  pen.strokeStyle = PALETTE.parchmentEdge;
  pen.lineWidth = 3;
  pen.beginPath();
  pen.roundRect(plate.posX, plate.posY, plate.width, plate.height, 12);
  pen.fill();
  pen.stroke();
}

export function drawShipPanel(pen, plate, voyage) {
  drawPanelPlate(pen, plate);
  drawLabel(pen, voyage.shipName, plate.posX + 20, plate.posY + 38, 27, PALETTE.ink, true);
  drawLabel(pen, `GOLD ${voyage.gold.toLocaleString('en-US')}`, plate.posX + 20, plate.posY + 72, 23, PALETTE.ink, true);
  drawLabel(pen, `HULL ${voyage.hull}%`, plate.posX + 20, plate.posY + 102, 15, PALETTE.ink, true);
  drawHullBar(pen, plate.posX + 110, plate.posY + 90, 150, 14, voyage.hull);
  // One ink for the crew line in all four shots (the v31 fix).
  drawLabel(
    pen,
    `CREW ${voyage.crew} · CACAO ${voyage.cacao} · POWDER ${voyage.powder}`,
    plate.posX + 20, plate.posY + 122, 15, PALETTE.ink, true,
  );
}

export function drawStatsPanel(pen, plate, voyage) {
  drawPanelPlate(pen, plate);
  drawLabel(pen, `HEEL ${voyage.heel}°`, plate.posX + 20, plate.posY + 38, 25, PALETTE.ink, true);
  drawLabel(pen, `SPEED ${voyage.speed} kn`, plate.posX + 20, plate.posY + 72, 25, PALETTE.ink, true);
  drawLabel(pen, `WIND ${voyage.wind}`, plate.posX + 20, plate.posY + 106, 25, PALETTE.ink, true);
  setFont(pen, 14, false);
  pen.fillStyle = PALETTE.ink;
  pen.fillText(
    `Reload ${voyage.reload} · Kills ${voyage.kills} · Ports ${voyage.ports}`,
    plate.posX + 20, plate.posY + 126,
  );
}

export function drawTallyPlate(pen, plate) {
  drawPanelPlate(pen, plate);
  drawCentered(pen, 'THE TALLY', 640, 100, 52, PALETTE.ink, true);
  drawCentered(pen, `GOLD ${CANON.goldFinal.toLocaleString('en-US')}`, 640, 142, 32, PALETTE.goldDark, true);
}
