#!/usr/bin/env bash
# Generate Xcode Safari Web Extension project from dist-safari/ (macOS + iOS/iPadOS targets).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
source_dir="$root/dist-safari"
out_dir="$root/safari-xcode"

if [[ ! -d "$source_dir" ]]; then
  echo "Run npm run pack:safari first." >&2
  exit 1
fi

if ! command -v xcrun >/dev/null 2>&1; then
  echo "xcrun not found — install Xcode on macOS to generate the Safari project." >&2
  exit 1
fi

rm -rf "$out_dir"
mkdir -p "$out_dir"

xcrun safari-web-extension-converter "$source_dir" \
  --project-location "$out_dir" \
  --app-name "Video Speed Controller" \
  --bundle-identifier "uk.co.dannyhope.video-speed-controller" \
  --swift \
  --copy-resources \
  --force \
  --no-prompt \
  --no-open

echo "Open in Xcode: $out_dir/Video Speed Controller/Video Speed Controller.xcodeproj"
echo "App Store: archive macOS + iOS targets, upload via App Store Connect."
