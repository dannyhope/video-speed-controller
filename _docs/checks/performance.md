---
checker: performance
run_at: 2026-12-01T11:47:00Z
checker_version: 1
scope: package-size-and-scripts
mode: automated
status: complete
---

# Performance check result

- **Outcome:** package builds; content script is large; no runtime profiling
- **Open issues:** 2
- **Human validation required:** production runtime measurement on heavy video pages

## Findings

- `npm run pack:unpacked` and `npm run verify:browsers` succeeded (dist / dist-firefox / dist-safari OK).
- `content.js` ≈ 84 KB — central path for every page with `<all_urls>`; worth watching for MutationObserver / listener cost on busy sites.
- No Core Web Vitals (N/A for extension content) and no measured keyboard → overlay latency this run.
- Puppeteer e2e harness failed to launch Chrome in this environment, so automated interaction timing was not collected.
