---
checker: design-system
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: fast-audit
mode: automated
status: complete
---

# Design-system check result

- **Outcome:** pass with open misses
- **Open issues:** 3
- **Source of truth:** `_docs/design.md`

## Findings

- `_docs/design.md` covers overlay, on-page controls, popup, and icons.
- No appearance / theme picker in product UI; OS-only expected.
- Attribution “A Danny Hope product” → `https://dannyhope.co.uk` in popup footer (Cool Grey 60 per design.md).
- Shortcut help overlay via `?` / Shift+/ exists on the page.
- **Miss:** `popup.css` uses invented blues/reds (`#0066cc`, `#D32F2F`) outside brand.md extension tokens.
- **Miss:** `publish/index.html` invents a `:root` palette instead of sibling `operator.css` (file exists unused).
- **Miss:** Injected on-page UI is appended to `document.body` without a shadow root (host CSS risk).
- Vanilla MV3 popup (not shadcn) is a justified extension-stack exception — do not Plasmo-migrate for this alone.
