# Make and test Safari extension version
**Readiness:** built
**Roadmap:** now
**Dictated:** 2026-03-01T12:07:00
**Source:** session-prompt
**Helper:** `_docs/safari-smoke-test/index.html`

## Request
Make and test a new version of the extension for Safari. Hand remaining blocked steps to Grok Bot if needed.

## Done when
- Fresh Safari package (`dist-safari`) and Xcode project are generated from current sources
- App builds successfully for macOS Safari Web Extension
- Core smoke test attempted in Safari (speed shortcuts / settings), or blockers documented with a Grok handoff

## Progress
- `npm run pack:safari` + `pack:safari-xcode` OK
- macOS Debug build **BUILD SUCCEEDED** (ad-hoc sign)
- Host app launches; Safari asks for Mac password for **Allow unsigned extensions** — blocked there
- Helper + `npm run build:safari-macos` added for repeat builds
- **2026-12-01:** Danny allowed unsigned extensions. Extension enabled + Always Allow on Every Website.
- Smoke test on `http://127.0.0.1:5238/`: content script injects (`#vsc-ui-root`); **d** → 1.5/1.75; **a** → 1.25; **s** → 1.0. Pass.
