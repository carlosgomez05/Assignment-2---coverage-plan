# AI Usage Disclosure

The term project requires documenting which AI tools were used and how they
were prompted. The instructor has approved AI-assisted development and testing
for this project.

## 1. Application code generation

| What | Tool | How it was prompted |
|---|---|---|
| Domain logic (availability, time), repository, services, routes, UI, ARCHITECTURE.md | Claude (Sonnet 5.5) and Claude Code (Opus 5.5), used by Carlos Gomez Guerrero | Layer-by-layer prompts, one per concern (domain, repository, auth, availability/settings, appointments, REST API, UI), each giving the relevant project requirements plus constraints: Node 20 + Express, in-memory store, injectable store and clock for testability, and "list any assumptions you make". Output was reviewed, run and committed per layer (commits dd92b78..5db97a1, 17 Oct). Claude's assumptions were recorded as A1-A8 in ARCHITECTURE.md |

All generated code was reviewed by the team, run through the unit/API/UI
suites, and changed where the tests or requirements showed a problem.

## 2. Test generation (two-member AI rule)

The instructor's AI-based testing permission requires two team members to
create tests separately, with a comparison report (see
docs/AI_TESTING_COMPARISON.md).

- **Warren Bwogi** - UI/system tests: OpenCode (an LLM-based coding agent).
  Prompts: "write Playwright journeys for book/change/cancel chosen from the
  A1 risk register", then iterated on failures found by running the suite.
  Warren's suites: tests/e2e/bookingJourneys.spec.js (guest journeys) and
  tests/e2e/patronJourneys.spec.js (patron journeys).
- **Juan Jose Bejarano Herrera** - unit tests: Claude (chat). Prompt: the
  A3 coverage report plus "write Vitest unit tests for the uncovered code
  using our existing fakes, naming style and the requirements in
  ARCHITECTURE.md", then reviewed and run. Files:
  tests/unit/appointmentManage.test.js, providerService.test.js,
  settingsService.test.js and login.test.js. Claude was also used to convert
  Carlos's node:test/chai tests to Vitest and to plan the merge-conflict
  resolution in A3.

## 3. Pipeline and analysis

- **Warren Bwogi** - OpenCode for .github/workflows/ci.yml, the failure
  triage (it.fails wrapping), and the Release Readiness Report draft.
  Prompts: "create a GitHub Actions workflow that runs unit, API and e2e
  tests and uploads artifacts", then verified against real runs.

## 4. Human review notes

- The e2e date helper initially picked "today" when run on the target
  weekday; caught by running the suite on a Tuesday, fixed by hand.
- Port 3000 ownership between API tests and Playwright was resolved by hand
  (workflow stops the app between the two levels).
- Four unit tests exposing real app defects were wrapped in it.fails by
  hand, following the team convention in tests/api/knownDefects.api.test.js.
