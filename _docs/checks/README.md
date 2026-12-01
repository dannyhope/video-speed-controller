# Video Speed Controller — Checker results

> Shared contract for connected product checkers. Latest result files use the
> checker command name: `_docs/checks/{checker}.md`.

## Freshness

`/dannify` treats a result as fresh for 14 days. Fresh means only that the
checker ran; it does not mean the project passed.

Each result records:

- `checker` — slash-command checker name
- `run_at` — ISO 8601 completion time
- `checker_version` — result format version
- `scope` — what was checked
- `mode` — `automated`, `synthetic`, or `human`
- `status` — `complete`, `partial`, or `failed`

## Connected checkers

| Checker | Scope | Applies when |
| --- | --- | --- |
| `product-check` | Product validity, evidence, viability, and expressed goals | Product or user-facing project |
| `usability-test` | Participant tasks and observed usability | Product with a usable surface |
| `evidence` | Evidence of need for shipped features | Product with user-facing features |
| `design-system` | Visual and interaction standards | Product with a UI |
| `accessibility` | Inclusive operation and stated accessibility level | Product with a UI or interactive CLI |
| `security` | Security and privacy risks | Any project handling data, credentials, or network access |
| `performance` | Loading and runtime performance | Product with a running application |
| `deployment` | Install, local run, build, and release readiness | Product intended to be run or shipped |
| `self-links` | Tracker that feedback pages avoid self-referential links (`run_at` only; no scan in Dannify) | User-facing projects with feedback |

Projects may add or disable a checker here, but must record the reason and
scope. Human-only work is never marked passed by an automated run.
