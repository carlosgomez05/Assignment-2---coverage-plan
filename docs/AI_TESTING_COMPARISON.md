# AI-Based Testing Comparison (two-member rule)

The instructor approved AI-assisted testing on the condition that two team
members create tests separately and the team reports the differences. This
document is that report.

## Warren's tests (OpenCode)

- Files: tests/e2e/bookingJourneys.spec.js (4 guest journeys) and
  tests/e2e/patronJourneys.spec.js (4 patron journeys).
- Style: one journey per test, risk-based selection from the A1 register,
  unique future dates per test so runs are independent; helpers (openProvider,
  book, cancelAsGuest) kept in-file.
- Results: all 8 pass locally and in GitHub Actions (see the latest green
  run). One defect found and fixed during creation: the date helper returned
  "today" when run on the target weekday, which failed only on Tuesdays.

## Juan Jose's tests (Claude)

- Tool: Claude (Anthropic), used in a chat during Assignment 3, after the unit
  test merge.
- How it was prompted: after merging the five unit-test branches I ran the
  coverage report (about 45% statements; providerService and settingsService
  at 0%, and update/get/list appointments and login not covered). I gave
  Claude that report and asked it to write Vitest unit tests for the
  uncovered code, using our existing fakes (createFakeStore, makeProvider,
  fixedClock), our naming style (method_Scenario_Expected) and the
  requirements/assumptions in ARCHITECTURE.md. I then ran them, reviewed
  them and committed them myself.
- Files: tests/unit/appointmentManage.test.js, tests/unit/providerService.test.js,
  tests/unit/settingsService.test.js, tests/unit/login.test.js (53 tests).
  Claude also converted Carlos's tests from node:test + chai to Vitest
  (tests/unit/appointments.test.js, tests/unit/availability.carlos.test.js);
  that was a syntax change only, the test cases are Carlos's.
- Style: unit level, one rule per test, a fresh in-memory fake store and a
  fixed clock in every test; boundary values with it.each (slotMinutes
  4/5/480/481, invalid weeklyHours shapes).
- Results: all 53 pass locally and in GitHub Actions. Unit coverage went from
  about 45% to 94.6% statements with these files (98.5% after Asim's and
  Warren's tests were merged). They found no new app defects.

## Differences found

| Aspect | Warren | Juan Jose |
|---|---|---|
| Tool | OpenCode (coding agent) | Claude (chat) |
| Level | UI/system (Playwright) | Unit (Vitest) |
| How the areas were chosen | A1 risk register | Coverage report (code that no test executed) |
| Journeys/areas chosen | guest book/change/cancel/double-booking + patron register/book-for-other/change/cancel | update/get/list appointments, provider service validation and slots, settings permissions, login/logout/sessions |
| Data strategy | unique future weekday per test, unique patron emails | fresh fake store per test, fixed clock with dates in 2030, so results don't depend on today's date |
| Assertions | UI text + slot disabled/enabled state | return values and error status/code (e.g. 403, 409 SLOT_TAKEN) |
| Defects found | date-helper (test defect) | none; every test passed on the first run |
| Human work | iterated on failures found by running the suite | gave the coverage report, reviewed, ran and committed the tests |

## Implications of using AI tools for test creation

- **Speed:** both tools produced working tests quickly (53 unit tests in one
  session, 8 UI journeys). Most of the time went into reviewing and running
  them, not writing them.
- **Coverage is not the same as finding bugs:** when the AI is driven by a
  coverage report it fills the lines that weren't executed, but it tends to
  assert what the code does today. My 53 tests all passed on the first run
  and found no defects; the real defects came from tests the team chose from
  the requirements (A2) and from the API tests. High coverage made the suite
  look strong without proving the behaviour is correct.
- **Risk-driven vs coverage-driven:** Warren's prompts started from the risk
  register, so his tests follow what matters to users. Mine started from
  coverage, so they fill gaps evenly whether the code is risky or not. The
  two approaches complement each other but neither is enough alone.
- **Environment and time:** the AI did not think about the test running on a
  different day (Warren's date-helper defect). My tests avoided this only
  because the team's fakes already used a fixed clock. The prompt and the
  existing helpers decide a lot of the quality.
- **Duplication:** the AI didn't know what other members had already written,
  so some cases overlap with existing tests.
- **Responsibility:** a generated test is still ours. If it asserts the wrong
  thing it can lock a bug in, so every generated test has to be read and
  checked against the requirements before it counts as evidence.
