#!/usr/bin/env bash
set -euo pipefail
PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "$(dirname "$0")/.."

DOMAIN="$(tr -d '[:space:]' < .local-domain)"
PORT="$(tr -d '[:space:]' < .dev-port)"
URL="http://${DOMAIN}:${PORT}/"

if curl -fsS -o /dev/null --max-time 2 "$URL" 2>/dev/null || curl -fsS -o /dev/null --max-time 2 "http://127.0.0.1:${PORT}/" 2>/dev/null; then
  exit 0
fi

[ -d node_modules ] || npm ci
bash scripts/ensure-local-domain.sh
exec npm run dev
