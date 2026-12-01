---
checker: accessibility
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: static-and-spec
mode: automated
status: complete
---

# Accessibility check result

- **Outcome:** basic labels present; stated level missing; formal audit pending
- **Open issues:** 2
- **Human validation required:** yes

## Findings

- Popup uses `aria-label` on primary controls and `role="status"` / `aria-live="polite"` for save status.
- On-page Speed preferences control sets `aria-label`.
- Spec does **not** state an accessibility level (honest “none / no thought given” is the Dannify Should).
- No assistive-technology session or WCAG audit was run.
- Content overlays are not in a shadow root; host-page styles may affect focus and contrast unpredictably.
