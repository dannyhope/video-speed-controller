#!/usr/bin/env bash
# Pack Safari source, generate Xcode project, build the macOS host app (Debug, ad-hoc sign).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

npm run pack:safari
npm run pack:safari-xcode

proj="$root/safari-xcode/Video Speed Controller/Video Speed Controller.xcodeproj"
derived="$root/safari-xcode/DerivedData"

xcodebuild \
  -project "$proj" \
  -scheme "Video Speed Controller (macOS)" \
  -configuration Debug \
  -derivedDataPath "$derived" \
  CODE_SIGN_IDENTITY="-" \
  CODE_SIGNING_ALLOWED=YES \
  CODE_SIGNING_REQUIRED=NO \
  build

app="$derived/Build/Products/Debug/Video Speed Controller.app"
echo "Built: $app"
echo "Open with: open \"$app\""
echo "Then allow unsigned extensions in Safari → Settings → Developer (needs your Mac password)."
