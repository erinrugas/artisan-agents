# QA Spec Template

Use this file to define testing strategy and release quality gates.

## Test Strategy
- Test levels (unit/integration/e2e):
- Prioritized risk areas:
- Required test coverage focus:

## Test Data
- Seed data strategy:
- Data isolation strategy:
- Fixtures/factories:

## Acceptance Matrix
- Story/task and acceptance-criterion IDs:
- Functional scenarios:
- Role-based scenarios:
- Error/retry scenarios:
- API, component, and browser journey mapped to each relevant criterion:
- Environment, fixtures, test/fake providers, and data cleanup:

## Project Toolchain
- Pest/PHPUnit and isolated backend test command:
- Pint check/write commands and allowed scope:
- Configured Rector dry-run/write commands:
- PHPStan/Larastan, lint, formatting, and typecheck commands:
- E2E/browser runner, configuration, targets, and commands:
- Build/SSR and required CI gates:

## Performance and Reliability
- SLO/SLA checks:
- Load thresholds:
- Flaky test policy:

## Release Gate
- Minimum checks to pass:
- Manual QA checklist:
- Regression checklist:
- Final-code evidence for the story's definition of done:
- Failed, flaky, skipped, blocked, and not-run checks with reasons:
