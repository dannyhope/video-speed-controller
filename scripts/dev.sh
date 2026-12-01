#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DOMAIN="$(tr -d '[:space:]' < "$ROOT/.local-domain")"

bash "$ROOT/scripts/ensure-local-domain.sh"
PORT="$(bash "$ROOT/scripts/resolve-dev-port.sh")"
echo "Serving http://${DOMAIN}/ (bound 127.0.0.1:${PORT})" >&2
exec python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT"
