# Video Speed Controller — Product check

> Living document. Last updated: 2026-12-01.
> Distinguishes hypotheses, evidence, issues, and collected feedback.

## Verdict

**test first** — confidence **medium**. The job (change HTML5 / YouTube playback speed without hunting each site’s menus) is coherent and Danny has dogfooded it, but there is no recorded external demand, no current KPI in `_docs/now.md`, and the Notion 🎯 Goals page could not be refreshed (MCP is on UX Brighton, not dannyhope). Ship/share remains gated on an unlisted store path and stranger-readable install docs.

## Expressed goals

### local-kpi-missing
- **Source:** `_docs/now.md` (absent)
- **Quote:** n/a
- **Relationship:** no demonstrated relationship — no project KPI is written
- **Evidence needed:** choose a KPI with `/goal` (candidates were listed in Dannify status)

### canonical-goals-unverified
- **Source:** Notion 🎯 Goals (https://app.notion.com/p/3d026cb627c081e59e29d1e3aff4b54c)
- **Quote:** not fetched — wrong Notion workspace connected
- **Relationship:** no demonstrated relationship (unverified)
- **Evidence needed:** switch Notion MCP to personal dannyhope workspace and re-check parent goals

### tester-outreach-intent
- **Source:** `_docs/tester-outreach.md`
- **Quote:** “Aim: 3–5 people… Gareth · casual try · WhatsApp. Still need 2–4 more.”
- **Relationship:** supports learning whether strangers can change speed without coaching
- **Evidence needed:** at least one observed try with notes in `_docs/feedback/`

## Hypotheses and evidence

### hyp-speed-without-menus
- **Belief:** People who watch video in Chrome/Firefox/Safari want faster/slower playback without using each site’s native speed UI.
- **User / job:** Watch courses, talks, YouTube; change rate quickly and repeatedly.
- **Evidence:** Danny’s own use and inbox tasks (shortcut discovery, YouTube bar sync, embed fixes). No external quotes in `_docs/feedback/`. Tester outreach drafted but not recorded as completed observation.
- **Confidence:** medium (founder use) / low (external demand)
- **Status:** untested externally
- **Next experiment:** one facilitated session: install → open a video they actually watch → change speed → open Speed preferences

### hyp-keyboard-primary
- **Belief:** Keyboard shortcuts (default A/D/S, `?` help) are the primary path; on-video chrome should stay minimal.
- **User / job:** Keep hands on keys while watching.
- **Evidence:** Spec and design emphasise keyboard; `.in/built/add-shortcut-discovery-help.md` and visible-label work. No participant confirmation that A/D/S are discoverable without help.
- **Confidence:** medium
- **Status:** untested
- **Next experiment:** usability task “speed up this video without opening settings” without mentioning keys

### hyp-skip-silence
- **Belief:** Skipping caption gaps is worth the settings surface.
- **User / job:** Skip quiet / no-caption stretches.
- **Evidence:** `.in/built/skip-sections-with-no-captions.md` (Danny-originated). No feedback that strangers used or valued it.
- **Confidence:** low
- **Status:** untested
- **Next experiment:** ask whether testers notice or need Skip silence; prune if unused

## Issues

### issue-no-kpi
- **Category:** product
- **User goal:** Know whether this project is advancing a chosen outcome
- **Failure:** No `_docs/now.md`
- **Evidence:** file missing this audit
- **Severity:** medium
- **Status:** open
- **Recommended action:** `/goal` with a measurable We’ll know when
- **Verification task:** `_docs/now.md` exists and names parent goal

### issue-firefox-safari-docs
- **Category:** operations
- **User goal:** Load the extension on Firefox or Safari
- **Failure:** README/CLAUDE only document Chrome load-unpacked; packs exist
- **Evidence:** README vs `_docs/browser-support.md` / pack scripts
- **Severity:** medium
- **Status:** open
- **Recommended action:** Add Firefox/Safari load steps to README
- **Verification task:** stranger can follow README on each browser

### issue-e2e-suite-broken
- **Category:** functional / operations
- **User goal:** Automated confidence that core flows work
- **Failure:** Puppeteer e2e suite fails to launch (5 failed tests); unit constants suite passes
- **Evidence:** `npm test` 2026-12-01
- **Severity:** medium
- **Status:** open
- **Recommended action:** Fix or quarantine e2e; add behaviour-rule unit coverage for speed cycling
- **Verification task:** `npm test` green for intended suites

## Next experiments

1. Set `_docs/now.md` (or explicitly defer the project).
2. One observed try with Gareth or another tester; store notes under `_docs/feedback/`.
3. Document Firefox + Safari load paths before wider multi-browser claims.

## Human validation needed

- Switch Notion to dannyhope and confirm parent goal.
- Real participant usability session (not synthetic).
- Side-projects Notion row and product subdomain confirmation (ops / presence).
