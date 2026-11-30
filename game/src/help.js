// HELP — the keyboard map, kept in one place so the hint line, the
// port cards and the tally never spell a key differently. The game is
// played entirely on keys: helm, fire, dump, pick, buy, sail, restart.
export const KEYS = {
  helmLeft: 'a',
  helmRight: 'd',
  helmUp: 'w',
  helmDown: 's',
  fire: ' ',
  dump: 'c',
  buy: 'Enter',
  restart: 'r',
  picks: ['1', '2', '3'],
};

export function keyHint(key) {
  const names = {
    a: 'A', d: 'D', w: 'W', s: 'S', ' ': 'SPACE', c: 'C', Enter: 'ENTER', r: 'R',
  };
  return names[key] || key.toUpperCase();
}

export function describeKeys() {
  return 'WASD helm · SPACE fire · C dump · 1/2/3 pick · ENTER buy · D sail on (after firing) · R restart';
}
