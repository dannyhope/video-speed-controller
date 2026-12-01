# Setup — feedback → GitHub issues

Public feedback still opens [dannyhope.co.uk/feedback](https://dannyhope.co.uk/feedback). To land feedback as issues in **this** repo (`dannyhope/video-speed-controller`):

1. Create a fine-grained GitHub token for this repo only, **Issues** read and write, everything else no access.
2. On the Netlify site that hosts the feedback form, set `GITHUB_FEEDBACK_TOKEN` (secret) and `FEEDBACK_REPO=dannyhope/video-speed-controller`.
3. Create the `feedback` label in the repo if missing.
4. Watch the repo → Custom → **Issues** so you get email on new issues. Do **not** add Netlify Forms email notifications as a second inbox.
5. Publish, send a test from the feedback page, confirm an issue opens.

Until that is wired, the popup **Send feedback** link uses the shared hop.
