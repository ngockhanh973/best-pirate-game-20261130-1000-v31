# Mistdusk — A Pirate Game

Sail the dusk sea in the three-sail sloop **Mist Meridian**, trade cacao at
Copperlaw Reach, dump cargo to level the guns against the crimson sloop,
and tally the voyage. One look across all four shots: a dusk sky, a
deep-teal charted sea, parchment ledger panels, one ink for every line of
panel text, and one thick gold cannon arc as the single bold mark.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` statically).
No network requests, no build step.

- **WASD** — helm (heel and speed; the cannon arc bends with the heel)
- **SPACE** — fire (the first shot misses wide; then **D** sails on)
- **1 / 2 / 3** — pick a card at Copperlaw Reach, **ENTER** to buy
- **D** — sail on to the next leg
- **C** — dump cargo in battle (ballast 44t → 60t, heel 20° → 9°)
- **R** — restart the voyage

## The voyage (canon)

Gold 1,240 → 1,060 (cacao −180) → 2,460 (prize +1,400) → 2,860
(cargo +640, wages −240). Heel 14° → 20° → 9°. Hull 100% → 31%.
Ports 2/6 · Kills 1 · Reload 4.1s. Six ports on the chart: Copperlaw,
Marrow, Gullrest, Saltpire, Wreckbell, Blacktide.

## Screenshots

`?shot=1` sail · `?shot=2` port · `?shot=3` battle · `?shot=4` tally —
each a render of the same voyage state, taken from the game itself.

## Structure

`game/src/` holds one file per job: `tokens` (identity + canon),
`geometry` (every coordinate), `state` (the single voyage state),
`shots` (the four legs), and one draw module per element
(`ship`, `sloop`, `arcs`, `chart`, `compass`, `panels`, `pills`,
`banner`, `crates`, `ballast`, `tally`, `pick`, `sea`, `sky`, `moon`,
`shimmer`, `wake`, `isles`, `gauge`, `sparkline`, `labels`, `footer`,
`help`). `main.ts` hands the game in with the vendored make.fun library.
