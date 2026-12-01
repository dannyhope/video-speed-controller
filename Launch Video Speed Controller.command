#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if ! command -v npm >/dev/null 2>&1; then
  printf 'npm is required to launch Video Speed Controller.\n' >&2
  exit 1
fi

if [ ! -d "$ROOT/node_modules" ]; then
  printf 'Installing dependencies…\n'
  npm install
fi

npm run pack:unpacked
open -a "Google Chrome" "chrome://extensions/"
printf '\nVideo Speed Controller is ready.\n'
printf 'Load the unpacked extension from:\n%s/dist\n' "$ROOT"
printf '\nPress Ctrl-C to stop the local server.\n'
npm run dev
