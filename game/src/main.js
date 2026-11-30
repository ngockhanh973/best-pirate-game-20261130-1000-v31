// MAIN — boot, keyboard play and the four screenshot legs. The page
// opens on one leg of the voyage (?shot=1..4) or on the live game;
// either way the same state and the same draw code produce the screen,
// so a screenshot is always a render of the real game, never a mock.
import { FIELD } from './tokens.js';
import { drawShot } from './shots.js';
import { makeVoyage, snapshot, voyageForShot } from './state.js';

const canvas = document.getElementById('game');
const pen = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const shotParam = Number(params.get('shot') || '0');
let voyage = shotParam >= 1 && shotParam <= 4 ? voyageForShot(shotParam) : makeVoyage();
let fireFlash = 0;

function render() {
  pen.clearRect(0, 0, FIELD.width, FIELD.height);
  const leg = voyage.phase === 'port' ? 2 : voyage.phase === 'battle' ? 3 : voyage.phase === 'tally' ? 4 : 1;
  drawShot(pen, leg, voyage);
  if (fireFlash > 0) {
    pen.fillStyle = `rgba(233, 180, 76, ${fireFlash / 40})`;
    pen.beginPath();
    pen.arc(640, 360, 60 + (12 - fireFlash) * 4, 0, Math.PI * 2);
    pen.fill();
    fireFlash -= 1;
  }
  statusLine.textContent = `Mistdusk: gold ${voyage.gold}, hull ${voyage.hull}%, heel ${voyage.heel} degrees, phase ${voyage.phase}.`;
  window.__GAME__ = { snapshot: snapshot(voyage), phase: voyage.phase, ready: true };
  window.__SHOT_READY__ = true;
}

function buyPicked() {
  if (voyage.phase !== 'port' || voyage.bought) return;
  voyage.bought = true;
  if (voyage.picked === '1') {
    Object.assign(voyage, { gold: voyage.gold - 180, cacao: 24, heel: 20, speed: 7.8 });
  } else if (voyage.picked === '2') {
    Object.assign(voyage, { gold: voyage.gold - 140, powder: 16, reload: '1.6s', heel: 17 });
  } else {
    Object.assign(voyage, { gold: voyage.gold - 200, crew: 30, reload: '2.6s', speed: 9.8 });
  }
}

function dumpCargo() {
  if (voyage.phase !== 'battle' || voyage.dumped) return;
  Object.assign(voyage, {
    dumped: true, ballast: 60, heel: 9, speed: 8.4, wind: 'W 18', windDegrees: -180,
    reload: '4.1s', gold: voyage.gold + 1400, hull: 31, kills: 1, ports: '2/6', enemyHull: 42,
  });
}

function sailOnward() {
  if (voyage.phase === 'sail') voyage.phase = 'port';
  else if (voyage.phase === 'port') voyage.phase = 'battle';
  else if (voyage.phase === 'battle') {
    voyage.phase = 'tally';
    voyage.gold += 640 - 240;
    voyage.cacao = 18;
    voyage.powder = 6;
  }
}

function handleKey(event) {
  const key = event.key.toLowerCase();
  const phaseAtPress = voyage.phase;
  if (key === 'r') {
    voyage = makeVoyage();
    fireFlash = 0;
    render();
    return;
  }
  if (phaseAtPress === 'sail') {
    if (key === 'a') voyage.heel = Math.max(10, voyage.heel - 1);
    // Before the first shot D is the helm; once the arc has been fired
    // and missed, D is the order to sail on to Copperlaw.
    if (key === 'd') {
      if (voyage.fired) sailOnward();
      else voyage.heel = Math.min(18, voyage.heel + 1);
    }
    if (key === 'w') voyage.speed = Math.round((voyage.speed + 0.1) * 10) / 10;
    if (key === 's') voyage.speed = Math.round((voyage.speed - 0.1) * 10) / 10;
    if (key === ' ') {
      voyage.fired = true;
      fireFlash = 12;
    }
  }
  if (phaseAtPress === 'port') {
    if (key === '1' || key === '2' || key === '3') voyage.picked = key;
    if (event.key === 'Enter') buyPicked();
    if (key === 'd') sailOnward();
  }
  if (phaseAtPress === 'battle') {
    if (key === 'c') dumpCargo();
    if (key === ' ') {
      voyage.fired = true;
      voyage.enemyHull = 42;
      fireFlash = 12;
    }
    if (key === 'd') sailOnward();
  }
  if (phaseAtPress === 'tally' && (key === '1' || key === '2' || key === '3')) voyage.nextVoyage = key;
  render();
}

window.addEventListener('keydown', handleKey);

function animate() {
  if (fireFlash > 0) render();
  requestAnimationFrame(animate);
}

render();
animate();
