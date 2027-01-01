# <Story or issue title>

Use the project's existing issue format first. Keep this as a draft unless saving
or publishing it is allowed. Remove sections that add no useful information.

## User story

As a <role>, I want <capability>, so that <benefit>.

For a bug, replace this with expected behavior, actual behavior, and reproduction
steps. For maintenance, state the goal and reason directly.

## Context and scope

- Source issue, requirements, and approved decisions:
- Affected apps and existing behavior:
- In scope:
- Out of scope:
- Dependencies and open decisions:
- Priority, owner, estimate, or sprint: only if known and used by the project

## Acceptance criteria

- AC-01: Given <starting condition>, when <action>, then <checkable result>.
- AC-02: <Relevant invalid-input or failure case and its expected effect>.
- AC-03: <Relevant permission/ownership case and its expected effect>.

Use as many criteria as the change needs. Include saved data, side effects,
accessibility, and API compatibility where relevant. Cite policy instead of
guessing thresholds, access rules, or error codes.

## Tasks

| ID | Task and files/scope | Covers | Depends on | Check | Status |
| --- | --- | --- | --- | --- | --- |
| T-01 | <Small deliverable> | AC-01 | None | <Command or scenario> | Planned |
| T-02 | <Next deliverable> | AC-02 | T-01 | <Command or scenario> | Planned |

## Test coverage

| Criteria | Layer and test/scenario | Environment/data | Result/evidence |
| --- | --- | --- | --- |
| AC-01 | <Pest/API, component, or browser check> | <Isolated test setup> | Not run |
| AC-02 | <Relevant refusal or failure> | <Isolated test setup> | Not run |

Add an E2E/browser journey for user interactions when relevant or required by the
project. A component test or mocked API doesn't prove full-stack behavior.

## Ready to start

- The expected behavior and scope are clear enough for the next task.
- Blocking product decisions and dependencies are identified.
- Required access, fixtures, and test services are available or listed as blockers.
- Implementation is authorized; the issue itself is not blanket approval.

## Done

- Each required acceptance criterion has recorded passing evidence. List unmet
  criteria as blockers instead of marking them done.
- Required backend, frontend, browser, formatting, lint, type, and refactoring
  checks passed for the final code; any gap prevents claiming full completion.
- Relevant docs are updated where authorized and required review is complete.
- No unrelated edits, hidden skips, or weakened checks were used to finish.

Implementation, acceptance, review readiness, merge, and deployment are different
states. Use the destination project's workflow and report the state actually met.

## Delivery notes

- Migrations, release, and rollback needs:
- Checks run with commands, environment, and results:
- Remaining blockers and next task:
