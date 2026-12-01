#!/usr/bin/env bash
# Build dist-firefox/ for temporary install in Firefox (about:debugging).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
dest="$root/dist-firefox"

rm -rf "$dest"
mkdir -p "$dest/icons"

cp "$root/manifest.firefox.json" "$dest/manifest.json"
cp "$root/background.js" \
  "$root/content.js" \
  "$root/constants.js" \
  "$root/speed-logic.js" \
  "$root/page-contract.js" \
  "$root/duplicate-instance.js" \
  "$root/youtube-embed.js" \
  "$root/popup.html" \
  "$root/popup.js" \
  "$root/popup.css" \
  "$root/styles.css" \
  "$dest/"

cp "$root/icons/icon-16.png" \
  "$root/icons/icon-48.png" \
  "$root/icons/icon-128.png" \
  "$dest/icons/"

echo "Load temporary add-on from: $dest"
