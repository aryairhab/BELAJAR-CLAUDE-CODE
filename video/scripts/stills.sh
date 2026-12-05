#!/bin/sh
# usage: scripts/stills.sh <globalFrame>...   renders stills into out/s-<frame>.png
for f in "$@"; do npx remotion still src/index.ts Furnishare out/s-$f.png --frame=$f >/dev/null 2>&1 && echo "ok $f" || echo "FAIL $f"; done
