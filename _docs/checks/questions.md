# Video Speed Controller — Check questions

> Questions needing a person, account, or decision are recorded here so they
> remain visible without blocking automated checks.

## Open

### check-question-notion-goals

- **Question:** Which Level 1/2 goal should this extension advance, and what is this month’s KPI?
- **Owner:** Danny
- **Context:** Notion MCP is connected to UX Brighton; personal dannyhope Goals page and Side-projects DB were not readable. `_docs/now.md` is missing. Resolution (2026-12-01): KPI set in `_docs/now.md` to “Extension loads and passes a smoke test in Chrome, Firefox and Safari”, with parent Work/career + Personal brand from the Goals page. Side-projects row updated in the Danny Hope workspace (`user-Notion`), not the family personal workspace.
- **Next action:** None unless the KPI changes.
- **Status:** closed

### check-question-external-try

- **Question:** Can someone who is not Danny install the extension and change speed on a video they actually watch, without coaching?
- **Owner:** Danny
- **Context:** Product-check and usability-test both need one observed participant; outreach draft for Gareth exists.
- **Next action:** Send install path (unlisted store or sit-together load), run tasks in `usability-test.html`, file notes in `_docs/feedback/`.
- **Status:** open

### check-question-skip-silence-keep

- **Question:** Should Skip silence stay in the settings UI?
- **Owner:** Danny
- **Context:** Evidence check found only founder-built evidence; usability issue `ui-skip-silence-meaning` is open.
- **Next action:** Ask one tester what they think it does; keep, rewrite, or remove.
- **Status:** open

### check-question-store-submit

- **Question:** Is the Chrome Web Store (and later AMO / Safari) listing ready for unlisted or public submit?
- **Owner:** Danny
- **Context:** Deployment check packs locally; upload/signing/payment/identity are human-only.
- **Next action:** Complete `publish/index.html` ticks and submit when privacy + screenshots are accepted.
- **Status:** open

### check-question-self-links

- **Question:** Do feedback / product pages link to themselves?
- **Owner:** agent
- **Context:** Checked 2026-12-01; `run_at` set; no self-referential feedback links found.
- **Next action:** None unless the feedback surface changes.
- **Status:** closed

### check-question-product-subdomain

- **Question:** Is `video-speed-controller.dannyhope.co.uk` live?
- **Owner:** Danny
- **Context:** `_redirects` entry added on dannyhope.co.uk; Netlify still needs the domain alias attached. Resolution (2026-12-01): Domain alias `video-speed-controller.dannyhope.co.uk` attached to the dannyhope.co.uk Netlify site, with a managed NETLIFY DNS record in the dannyhope.co.uk zone. The hop redirects exist only as uncommitted local changes in the dannyhope.co.uk repo, so the subdomain does not yet redirect to `/video-speed-controller/` until that site is committed, pushed, and deployed.
- **Next action:** Commit, push, and deploy the two subdomain lines in dannyhope.co.uk `_redirects` (uncommitted on gh-pages), then confirm HTTPS and the 301 hop with curl.
- **Status:** closed
