---
run_at: 2026-12-01
scope: feedback-and-product-pages
---

# Self-links check

Track when feedback / product surfaces were last checked for self-referential “Send feedback” links. Do not treat this file as a scan log of every page.

## Latest

- **run_at:** 2026-12-01
- **Outcome:** no self-referential feedback links found on checked surfaces

## Notes

- Popup footer **Send feedback** → `https://dannyhope.co.uk/video-speed-controller/feedback` (hop to the Netlify form; not a self link on that form).
- README feedback → same hop.
- Form page at the Netlify feedback site has no “Send feedback” link to itself (only “A Danny Hope product”).
- Product sendable page uses `/video-speed-controller/feedback`.
- Shared hop `https://dannyhope.co.uk/feedback` remains for other products; this extension uses the product-specific hop.
