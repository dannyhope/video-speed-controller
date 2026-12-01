# Run recurring Dannify checks
**Readiness:** built
**Roadmap:** now
**Dictated:** 2026-12-01T11:45:00Z
**Source:** session-prompt

## Request
Run all recurring / connected checkers from the Dannify status page (product-check, usability-test, evidence, design-system, accessibility, security, performance, deployment, self-links) and refresh the status.

## Done when
Each applicable checker has a `_docs/checks/{checker}.md` result with `run_at`; human-only follow-ups are in `_docs/checks/questions.md`; `_docs/dannify-status.html` shows fresh recurring-check rows.
