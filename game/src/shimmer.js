// SHIMMER — short pale dashes scattered on the water, the light of the
// dusk sky broken on the swell. Kept away from every label and island
// so no dash ever reads as an underline or a smudge under text.
import { PALETTE } from './tokens.js';

const DASHES = [
  [180, 210, 46], [420, 250, 38], [700, 180, 52], [980, 240, 44],
  [1120, 330, 40], [60, 340, 42], [240, 420, 36], [760, 470, 48],
  [1080, 520, 40], [180, 580, 44], [560, 620, 38], [900, 660, 46],
  [1180, 700, 40], [330, 700, 42], [700, 730, 36], [60, 760, 40],
  [980, 160, 34], [1240, 470, 36], [420, 160, 30], [840, 300, 30],
];

export function drawShimmer(pen) {
  pen.strokeStyle = PALETTE.seaShimmer;
  pen.lineWidth = 3;
  pen.lineCap = 'round';
  pen.beginPath();
  for (const dash of DASHES) {
    pen.moveTo(dash[0], dash[1]);
    pen.lineTo(dash[0] + dash[2], dash[1]);
  }
  pen.stroke();
  pen.lineCap = 'butt';
}
