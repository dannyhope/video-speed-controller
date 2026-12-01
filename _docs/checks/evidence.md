---
checker: evidence
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: repository-sources
mode: automated
status: complete
---

# Evidence check result

- **Outcome:** strong for core speed + shortcuts (Danny as user); weak/none for several settings surfaces
- **Open issues:** 3 features with no external evidence
- **Human validation required:** yes

## Findings

### Strong (Danny as user)
- **Keyboard speed up / down / reset** — default A/D/S; repeated inbox work and built shortcut-discovery task.
- **Speed preferences entry** — `.in/built/settings-button-in-controls.md`, YouTube bar sync, visible labels.
- **YouTube embed control** — `.in/built/bug--controls-dont-work-embedded-youtube.md`.

### Weak
- **Skip silence** — Danny-built (`.in/built/skip-sections-with-no-captions.md`); no stranger confirmation.
- **Customisable shortcut chords / YouTube `<` `>` acquisition** — asked in auto-refined inbox; not validated with users.
- **Pausing resets speed** — present in settings; no request evidence found.

### None found — consider removing or validating
- **`enableNumberShortcuts` reserved setting** (spec: not exposed in popup) — no user evidence; keep hidden or delete debt.
- **Analytics / usage-time tracking idea** (`.in/auto-refined/track-speed-usage-time.md`) — not shipped; do not add without evidence.
- **Seeking shortcuts (j/l/arrows)** — auto-refined note says assumption may be wrong; not a shipped need.

### Excluded
- Developer pack scripts, publish helper, operator CSS, Jest harness.
