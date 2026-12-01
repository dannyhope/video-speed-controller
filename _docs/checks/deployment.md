---
checker: deployment
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: pack-verify-docs
mode: automated
status: complete
---

# Deployment check result

- **Outcome:** local packs ready; store publish and multi-browser README still open
- **Open issues:** 3
- **Human validation required:** yes (Chrome Web Store / AMO / Safari App Store steps)

## Findings

- Preferred local hostname `video-speed-controller.local` and port `5237` are committed; hosts maps to loopback; `ensure-local-domain.sh` wired into `npm run dev`.
- `npm run pack:unpacked` writes Chrome-safe `dist/`; Firefox and Safari packs verify OK.
- `publish/index.html` pack exists for Chrome Web Store first listing.
- README documents Chrome load-unpacked only — Firefox/Safari load steps missing from README/CLAUDE.
- Sheepdog `scripts/launch.sh` + `launch.json` not present.
- Store upload / signing / App Store submission not performed this run (human-only).
