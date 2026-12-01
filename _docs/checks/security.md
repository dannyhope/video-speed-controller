---
checker: security
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: static-permissions-and-privacy
mode: automated
status: complete
---

# Security check result

- **Outcome:** privacy model is clear; host permission breadth is the main residual risk
- **Open issues:** 2
- **Human validation required:** yes (store privacy justification review)

## Findings

- Manifest V3 with `storage` and `sidePanel` only; no remote code / no developer backend per privacy policy.
- Content scripts match `<all_urls>` — required for generic video control; justified in `privacy-policy.html` but remains broad host access.
- Settings use `chrome.storage.sync` / `local` only; no analytics package (recorded intentional in `.dannify.json`).
- YouTube IFrame Player API may load on embed pages (third party = Google/YouTube, disclosed).
- Popup builds some UI with `innerHTML` for fixed markup; no `eval` found in core scripts.
- Publish pack and privacy URL (`https://dannyhope.co.uk/video-speed-controller/`) respond 200.
- Residual: confirm store listing single-purpose and permission justifications still match shipped behaviour before submit.
