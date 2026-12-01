#!/usr/bin/env bash
# Cheap manifest smoke checks for Chrome, Firefox, and Safari source builds.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

npm run pack:unpacked >/dev/null
npm run pack:firefox >/dev/null
npm run pack:safari >/dev/null

node <<'NODE'
const fs = require('fs');
const path = require('path');

const checks = [
  { dir: 'dist', forbid: [] },
  { dir: 'dist-firefox', forbid: ['sidePanel', 'side_panel'] },
  { dir: 'dist-safari', forbid: ['sidePanel', 'side_panel'] },
];

for (const { dir, forbid } of checks) {
  const manifestPath = path.join(dir, 'manifest.json');
  const raw = fs.readFileSync(manifestPath, 'utf8');
  const json = JSON.parse(raw);
  for (const key of forbid) {
    if (raw.includes(`"${key}"`)) {
      throw new Error(`${dir}/manifest.json must not reference ${key}`);
    }
  }
  if (dir === 'dist' && !json.side_panel) {
    throw new Error('Chrome dist must keep side_panel');
  }
  if (dir === 'dist-firefox' && !json.browser_specific_settings?.gecko?.id) {
    throw new Error('Firefox dist needs gecko id');
  }
}

console.log('verify-browser-packages: dist, dist-firefox, dist-safari OK');
NODE
