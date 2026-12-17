# Grounded 2 Creature Weakness and Drops Finder

Unofficial fan tool for the game Grounded 2. Look up a creature's tier,
habitat, weak points, weaknesses, resistances, and drops, or search by a
drop item name to see which creatures drop it and at what chance.

Single source; verify in game.

## Data

All 133 creature entries (full census, confirmed against the source page's
own "Showing 70 of 133 items" / expected total) are copied field-for-field
from https://bloxodes.com/wiki/grounded-2/creatures (fetched 2026-12-16).
No game assets, logos, or trademarked images are included.

## Files

- `index.html` - the page
- `data.js` - the creature data (also loadable from Node for tests)
- `test.js` - known-answer tests (`node test.js`)

## Run locally

```
python3 -m http.server 8080
```

Then open http://localhost:8080/index.html
