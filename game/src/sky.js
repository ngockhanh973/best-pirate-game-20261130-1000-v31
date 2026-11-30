// SKY — the dusk band: deep violet at the top melting to a burnt-orange
// horizon, with a sparse scatter of stars. The gradient is the depth of
// the scene: sky, then sea, then the ship and its foreground pills.
import { FIELD, PALETTE } from './tokens.js';
import { SKY_HEIGHT } from './geometry.js';

const STAR_SPOTS = [
  [60, 22], [150, 48], [240, 18], [330, 60], [430, 26], [610, 34],
  [700, 18], [790, 52], [880, 24], [980, 44], [1080, 20], [1180, 46],
  [1240, 26], [700, 70], [1010, 76], [180, 84], [520, 90], [1150, 88],
];

export function drawSky(pen) {
  const wash = pen.createLinearGradient(0, 0, 0, SKY_HEIGHT);
  wash.addColorStop(0, PALETTE.skyTop);
  wash.addColorStop(0.55, PALETTE.skyMid);
  wash.addColorStop(1, PALETTE.skyHorizon);
  pen.fillStyle = wash;
  pen.fillRect(0, 0, FIELD.width, SKY_HEIGHT);
  pen.fillStyle = 'rgba(246, 239, 220, 0.85)';
  for (const spot of STAR_SPOTS) {
    pen.beginPath();
    pen.arc(spot[0], spot[1], 1.6, 0, Math.PI * 2);
    pen.fill();
  }
  pen.fillStyle = 'rgba(221, 116, 52, 0.55)';
  pen.fillRect(0, SKY_HEIGHT - 3, FIELD.width, 3);
}
