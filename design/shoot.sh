#!/bin/sh
# Screenshots of every direction: desktop 1440 and mobile 390, full page.
cd "$(dirname "$0")/directions" || exit 1
OUT="$1"; mkdir -p "$OUT"
for f in punch-list-a punch-list-b dusk-a dusk-b; do
  npx --yes playwright screenshot --channel=chrome --viewport-size=1440,860 --full-page --wait-for-timeout=1200 "file:///$(cygpath -m "$PWD")/$f.html" "$OUT/$f-1440.png" &
  npx --yes playwright screenshot --channel=chrome --viewport-size=390,844 --full-page --wait-for-timeout=1200 "file:///$(cygpath -m "$PWD")/$f.html" "$OUT/$f-390.png" &
done; wait
