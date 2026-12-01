# Setup — feedback → GitHub issues

Public **Send feedback** opens [dannyhope.co.uk/video-speed-controller/feedback](https://dannyhope.co.uk/video-speed-controller/feedback) (hop to this project’s form). The form posts to `/api/feedback` on the Netlify site for this repo. Every verified submission becomes a GitHub issue labelled `feedback` in **dannyhope/video-speed-controller**. People sending feedback never see GitHub.

**Inbox = GitHub issues.** Alert email comes from GitHub notifications (Watch → Custom → Issues). Do **not** add Netlify Forms email notifications for `feedback`.

Operator checklist: [`_docs/feedback-setup/index.html`](_docs/feedback-setup/index.html).

## 1. Create a GitHub token (Danny)

1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Name it e.g. `vsc-feedback (Netlify)`. Resource owner: dannyhope. Repository access: **Only select repositories** → `dannyhope/video-speed-controller`.
3. Repository permissions: **Issues – Read and write** (Metadata read-only is added automatically). Nothing else.
4. Pick an expiry, generate, copy the token. Put a reminder in the calendar to rotate it before it expires.

## 2. Set environment variables on Netlify

On the Netlify site linked to this repo → Project configuration → Environment variables (scope: Functions, Production and Deploy Previews):

- `GITHUB_FEEDBACK_TOKEN` = the token from step 1 (mark as secret)
- `FEEDBACK_REPO` = `dannyhope/video-speed-controller`

## 3. Create the `feedback` label if missing

https://github.com/dannyhope/video-speed-controller/labels → New label → `feedback`. (GitHub may also create it on first use.)

## 4. Get email when issues open

On **dannyhope/video-speed-controller**: Watch → Custom → **Issues** (or confirm GitHub notification settings already email you on new issues). Do **not** set up Netlify Forms email notifications for `feedback`.

## 5. Deploy and test

Deploy this site (or push the branch Netlify builds). Confirm `/feedback/` and `/api/feedback` are live.

Send a test from the feedback page and from the extension popup link. An issue labelled `feedback` should appear in this repo, and a GitHub notification email should arrive. If not, see Netlify → Logs → Functions → `feedback` / `submission-created`.

If sending fails in the browser, the form keeps the text and offers **Try again** (and a fallback to the shared hop).

## Tests

`npm test -- tests/unit/feedback`
