# AI Usage Disclosure

The term project requires documenting which AI tools were used and how they
were prompted. The instructor has approved AI-assisted development and testing
for this project.

## 1. Application code generation

| What | Tool | How it was prompted |
|---|---|---|
| Domain logic (availability, time), services, routes, UI | Team members' LLM of choice (ChatGPT / Claude - each member to confirm) | Feature-level prompts per requirement: "generate an Express service that ...", followed by requirements from the A1 strategy and ARCHITECTURE.md assumptions |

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
- **Second member** - [name]: [tool and prompts to be added].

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
