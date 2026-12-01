# Video Speed Controller — Current goal

> Living document. Update when the current KPI changes. Last updated: 2026-12-01.
>
> This is **not** the project's purpose. Purpose lives in `_docs/spec.md` (and Bombay's raison d'etre). This file is the current focus: one goal, how we'll know, which higher-level goal it serves, and what to ignore for now. The canonical hierarchy lives on the [🎯 Goals page](https://app.notion.com/p/3d026cb627c081e59e29d1e3aff4b54c).

## Goal

Extension loads and passes a smoke test in Chrome, Firefox and Safari.

## Parent goal

**Canonical source:** [🎯 Goals](https://app.notion.com/p/3d026cb627c081e59e29d1e3aff4b54c) (refreshed 2026-12-01; UX Brighton workspace)

**Hierarchy path:** Level 2 → Work / career (portfolio for a new job / freelance) · Personal brand (public side projects the market can see), both aiming at high-paying, low-stress work. Personal time saved also serves the operating north star *feel focused and calm* / *Simplify my life*.

**Relationship:** A documented load path and a passing smoke test in each browser is the proof the product can run where I actually watch videos (especially Safari). Shipping it live afterward turns that into a public portfolio example others can benefit from.

## We'll know when

I can pack and load the extension in Chrome (`dist/`), Firefox (`dist-firefox/`), and Safari (the macOS host app), open a video I would normally watch in each, and change speed with **D** / **A** / **S** (and open Speed preferences) without fighting packaging, signing, or missing controls.

Manual smoke steps live in [`_docs/browser-support.md`](./browser-support.md).

## Not now

- Chrome Web Store / AMO public listing polish (comes after the three-browser smoke test)
- Evocative product rename (Igor)
- Full in-extension Netlify→GitHub feedback pipeline beyond the hop
- Deploy of the `video-speed-controller.dannyhope.co.uk` hop on dannyhope.co.uk (redirects are prepared locally but not live)

## History

- 2026-12-01: Extension loads and passes a smoke test in Chrome, Firefox and Safari (set; parent: Work/career + Personal brand → live portfolio example). Replaces the earlier same-day Safari-only wording.
- 2026-12-01: Get Video Speed Controller running reliably in Safari so I can speed through videos and save time (set earlier the same day; parent: Work/career + Personal brand → live portfolio example)
