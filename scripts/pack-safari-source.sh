#!/usr/bin/env bash
# Build dist-safari/ — source folder for safari-web-extension-converter (Xcode).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
dest="$root/dist-safari"

rm -rf "$dest"
mkdir -p "$dest/icons"

cp "$root/manifest.safari.json" "$dest/manifest.json"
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

echo "Safari source package: $dest"
echo "Next: npm run pack:safari-xcode (macOS with Xcode)"
