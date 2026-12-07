#!/usr/bin/env bash
# Renders build-print/*.html to public/assets/docs/*.pdf with headless Chrome, then rebuilds the site.
# Usage: node build.mjs && bash scripts/make-pdfs.sh
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
command -v google-chrome >/dev/null 2>&1 && CHROME="$(command -v google-chrome)"
[ -x "$CHROME" ] || { echo "Chrome not found. Set CHROME=/path/to/chrome"; exit 1; }
mkdir -p public/assets/docs
for f in build-print/*.html; do
  name="$(basename "$f" .html)"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=4000 \
    --print-to-pdf="public/assets/docs/$name.pdf" "file://$PWD/$f" >/dev/null 2>&1
  echo "✓ $name.pdf"
done
node build.mjs
