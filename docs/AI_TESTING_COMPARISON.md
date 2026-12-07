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

## Second member's tests

- [Name], tool: [to be filled]
- Files: [to be filled]
- Style: [to be filled]
- Results: [to be filled]

## Differences found

| Aspect | Warren | Second member |
|---|---|---|
| Journeys chosen | guest book/change/cancel/double-booking + patron register/book-for-other/change/cancel | |
| Data strategy | unique future weekday per test, unique patron emails | |
| Assertions | UI text + slot disabled/enabled state | |
| Defects found | date-helper (test defect) | |

## Implications of using AI tools for test creation

- [To be completed by the team once both sets exist - speed, coverage
  blindspots, who is responsible when a generated test is wrong, etc.]
