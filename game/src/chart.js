// CHART — the six-port inset. Two routes share Copperlaw: the north
// road runs Copperlaw, Marrow, Gullrest, Saltpire, and the south road
// runs Copperlaw, Wreckbell, Blacktide, so Marrow is on the route, not
// a stray dot. Every label sits clear of its line and its neighbours.
import { PALETTE } from './tokens.js';
import { drawCentered, drawLabel, setFont } from './labels.js';

const MAIN_PORTS = [
  { name: 'COPPERLAW', dotX: 880, dotY: 662, labelX: 880, labelY: 684, align: 'center' },
  { name: 'MARROW', dotX: 905, dotY: 608, labelX: 890, labelY: 612, align: 'right' },
  { name: 'GULLREST', dotX: 985, dotY: 568, labelX: 985, labelY: 556, align: 'center' },
  { name: 'SALTPIRE', dotX: 1205, dotY: 568, labelX: 1205, labelY: 556, align: 'center' },
  { name: 'WRECKBELL', dotX: 1062, dotY: 662, labelX: 1062, labelY: 684, align: 'center' },
  { name: 'BLACKTIDE', dotX: 1205, dotY: 662, labelX: 1205, labelY: 684, align: 'center' },
];
const MAIN_ROUTES = [
  [[880, 662], [905, 608], [985, 568], [1205, 568]],
  [[880, 662], [1062, 662], [1205, 662]],
];

const TALLY_PORTS = [
  { name: 'COPPERLAW', dotX: 175, dotY: 392, labelX: 175, labelY: 414, align: 'center' },
  { name: 'MARROW', dotX: 205, dotY: 338, labelX: 193, labelY: 342, align: 'right' },
  { name: 'GULLREST', dotX: 280, dotY: 298, labelX: 280, labelY: 286, align: 'center' },
  { name: 'SALTPIRE', dotX: 500, dotY: 298, labelX: 500, labelY: 286, align: 'center' },
  { name: 'WRECKBELL', dotX: 357, dotY: 392, labelX: 357, labelY: 414, align: 'center' },
  { name: 'BLACKTIDE', dotX: 500, dotY: 392, labelX: 500, labelY: 414, align: 'center' },
];
const TALLY_ROUTES = [
  [[175, 392], [205, 338], [280, 298], [500, 298]],
  [[175, 392], [357, 392], [500, 392]],
];

function drawChartBox(pen, box, ports, routes, labelSize) {
  pen.fillStyle = PALETTE.seaDeep;
  pen.fillRect(box.posX, box.posY, box.width, box.height);
  pen.strokeStyle = PALETTE.crimson;
  pen.lineWidth = 2;
  pen.strokeRect(box.posX, box.posY, box.width, box.height);
  drawLabel(pen, 'CHART — 6 PORTS', box.posX + 20, box.posY + 24, 18, PALETTE.goldArc, true);
  pen.strokeStyle = PALETTE.goldArc;
  pen.lineWidth = 2;
  for (const route of routes) {
    pen.beginPath();
    pen.moveTo(route[0][0], route[0][1]);
    for (let idx = 1; idx < route.length; idx += 1) {
      pen.lineTo(route[idx][0], route[idx][1]);
    }
    pen.stroke();
  }
  for (const port of ports) {
    pen.fillStyle = PALETTE.goldArc;
    pen.beginPath();
    pen.arc(port.dotX, port.dotY, 6, 0, Math.PI * 2);
    pen.fill();
    setFont(pen, labelSize, true);
    pen.fillStyle = PALETTE.textOnSea;
    pen.textAlign = port.align;
    pen.textBaseline = 'alphabetic';
    pen.fillText(port.name, port.labelX, port.labelY);
    pen.textAlign = 'left';
  }
  const lastPort = ports[3];
  pen.fillStyle = PALETTE.sailCloth;
  pen.beginPath();
  pen.arc(lastPort.dotX, lastPort.dotY, 6, 0, Math.PI * 2);
  pen.fill();
}

export function drawChartMain(pen, box) {
  drawChartBox(pen, box, MAIN_PORTS, MAIN_ROUTES, 13);
}

export function drawChartTally(pen, box) {
  drawChartBox(pen, box, TALLY_PORTS, TALLY_ROUTES, 13);
}
