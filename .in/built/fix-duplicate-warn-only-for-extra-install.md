# Fix duplicate warn only for extra install
**Readiness:** unrefined
**Roadmap:** now
**Dictated:** 2026-12-01T12:39:00Z
**Source:** session-prompt

## Request
The “another copy” banner fires for other tabs on the same site. Rework detection/copy so it only warns when more than one install of the software is running (e.g. store + unpacked), not for multiple tabs of the same install.

## Done when
- Same extension in two tabs on one site does not show the banner
- Two different extension IDs on the same site show a clear “another install” warning
- Spec scenario + unit tests cover the distinction
