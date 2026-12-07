# Deliverables 1 & 2 – Completion Checklist

Repo checked on 2026-12-07 at commit `d276d6c` (main). All three test levels were run locally on that date.

Legend: ✅ done · ⚠️ done but has a gap · ❌ missing · ❓ can't verify from the repo

## Deliverable 1 – Source Code Repository

| # | Requirement | Status | Evidence / action |
|---|---|---|---|
| 1.1 | Instructor added as a contributor | ❓ | Check in GitHub → Settings → Collaborators (owner: Carlos) |
| 1.2 | Repo link in the submission comments **and** in the report | ❓ | Add it to the report header |
| 1.3 | Meaningful commit history, not a single dump | ✅ | 68 commits from 17 Oct to 7 Dec, all 5 members, PRs #6–#8 |
| 1.3a | – history quality | ⚠️ | No commits from 22 Oct to 11 Nov. A few vague messages ("addd API test helpers", "Missing comma in file"). Some people commit under several identities (`carlos`/`carlosgomez05`, `commercialgym`, `Warrenchris1`), so map identities to names in the report |
| 1.4 | GitHub Actions runs unit tests on **every commit** | ✅ | `ci.yml`: `on: push` (all branches) + `pull_request` to main |
| 1.5 | GitHub Actions runs API + UI tests on a reasonable cadence | ✅ | Same job runs on every push (stated in the report as the team's chosen trigger) |
| 1.5a | – a green run on main is visible | ❓ | Check the Actions tab and screenshot the latest green run for the report |
| 1.6 | AI tool + prompting documented | ✅ | Fixed: `docs/AI_USAGE.md` §1 now names Claude Sonnet 5.5 (Carlos) and describes the layer-by-layer prompting |
| 1.7 | README useful | ⚠️ | README is only a list of names. Add run commands, the test commands and a CI badge |
| 1.8 | Docs match the code | ✅ | Fixed: `ARCHITECTURE.md` now lists `tests/unit`, `tests/api` and `tests/e2e` and the real npm scripts |

## Deliverable 2 – Test Artifacts

| # | Requirement | Status | Evidence / action |
|---|---|---|---|
| 2.1 | Unit tests on core logic | ✅ | 16 files, 162 tests: 158 pass + 4 `it.fails` known defects. Coverage on domain + services is 98.5% statements / 94.3% branches |
| 2.1a | – duplication | ⚠️ | Overlapping files left over from the merges (`slotsForDay.test.js` ×2, `availability.test.js` + `availability.carlos.test.js`). DEFECT-5 is tested in two files. Fine to keep, but mention it as a maintenance note |
| 2.2 | API tests on key endpoints | ✅ | 4 files, 79 tests: 75 pass + 4 known defects. Covers auth, providers/slots and appointment CRUD. Writes a JUnit report |
| 2.3 | UI tests on critical flows | ✅ | 8 Playwright journeys, all passing: guest book/change/cancel/double-book and patron register/book-for-other/change/cancel |
| 2.3a | – UI coverage gaps | ⚠️ | No UI test for a provider setting availability or block durations, for the vendor "require registration" setting, or for **concurrent bookings with different providers**. The UI doesn't support the first two, so they are API-only. Say so in the report |
| 2.4 | Test results / output **in the repository** | ⚠️ | `coverage/`, `reports/` and `playwright-report/` are git-ignored and exist only as Actions artifacts, which expire. Commit a snapshot (e.g. `docs/test-results/` with the coverage summary, API JUnit and Playwright HTML or screenshots) or link run summaries |
| 2.5 | AI-testing approval from the instructor | ❓ | `AI_USAGE.md` says it was approved. Keep the instructor's email or message as evidence |
| 2.6 | Two-member AI test rule + comparison report | ❌ | `docs/AI_TESTING_COMPARISON.md` covers only Warren. The **second member, their tool, files, results, the differences table and the "implications" section are all blank** |
| 2.7 | Defect log consistent | ⚠️ | DEFECT-1…7 exist in test comments only. Build one table (ID, level, severity, status: open / accepted / fixed) for the "What was found" section |

## Local run results (2026-12-07)

```
Unit:  16 files – 158 passed | 4 expected fail (162)   coverage 98.52% stmts / 94.32% branch
API:    4 files –  75 passed | 4 expected fail (79)
UI:     8 Playwright tests – 8 passed
```

## Highest-priority gaps before submission

1. **2.6** Complete the second member's AI-testing comparison. This is a stated condition of using AI for tests.
2. **2.4** Put the test output in the repo itself.
3. **1.1 / 1.5a** Confirm the instructor has access and that a green CI run exists on main.
