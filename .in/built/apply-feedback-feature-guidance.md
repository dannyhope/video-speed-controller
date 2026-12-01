# Apply feedback feature guidance
**Readiness:** built
**Roadmap:** now
**Dictated:** 2026-12-01T16:25:00Z
**Source:** session-prompt
**Helper:** _docs/feedback-setup/index.html

## Request
Apply the preferred feedback guidance (`/feedback-feature`) to Video Speed Controller: GitHub issues via Netlify as inbox, hop as public link, no public mailto.

## Done when
- Entry points and SETUP match `/feedback-feature`
- Spec/design/docs reflect the destination (GitHub issues)
- Self-links check file present with `run_at`
- Human-only Netlify/token wiring called out clearly (your-move)
- Unit tests for any Netlify function added if we ship one in this repo

## Progress
- Form + Netlify functions + site live at video-speed-controller-feedback.netlify.app
- Hop, popup, README, spec/design, label, tests done
- Remaining: Danny sets `GITHUB_FEEDBACK_TOKEN` and watches Issues (helper)
