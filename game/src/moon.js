// MOON — the pale dusk moon with a thin gold ring and a soft halo.
// The halo is kept clear of the GULLREST label: halo bottom sits at
// least 15px above the label's cap-top in every shot that shows both.
import { PALETTE } from './tokens.js';

export function drawMoon(pen, moon) {
  const halo = pen.createRadialGradient(
    moon.posX, moon.posY, moon.radius,
    moon.posX, moon.posY, moon.halo + 26,
  );
  halo.addColorStop(0, 'rgba(246, 239, 220, 0.28)');
  halo.addColorStop(1, 'rgba(246, 239, 220, 0)');
  pen.fillStyle = halo;
  pen.beginPath();
  pen.arc(moon.posX, moon.posY, moon.halo + 26, 0, Math.PI * 2);
  pen.fill();
  pen.fillStyle = PALETTE.moonFace;
  pen.beginPath();
  pen.arc(moon.posX, moon.posY, moon.radius, 0, Math.PI * 2);
  pen.fill();
  pen.strokeStyle = PALETTE.moonRing;
  pen.lineWidth = 3;
  pen.beginPath();
  pen.arc(moon.posX, moon.posY, moon.radius + 4, 0, Math.PI * 2);
  pen.stroke();
}
