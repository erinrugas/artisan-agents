---
name: artisan-e2e
description: >-
  Plan, write, run, or diagnose E2E and browser tests for Laravel and React/TypeScript user journeys. Use the existing Playwright, Pest Browser, or project harness, with isolated data and acceptance-criteria coverage.
---

# Check a User Journey

Read project instructions, the story/issue, acceptance criteria, and existing QA
docs. Keep project-specific E2E skills authoritative. This skill works without
other Artisan skills, role templates, or root spec files.

## Check the setup first

Find the installed runner, configuration, scripts, base URL, backend/frontend
versions, and required services. Use existing Playwright, installed Pest Browser
tooling, or the project's other harness; don't guess APIs from another runner.
If browser testing is required but the setup is missing, report that blocker and
propose the needed setup without installing it or replacing existing tools.

Confirm the test target and how data is isolated. Never point the suite at
production. Shared staging needs the project's approval, dedicated test accounts,
and cleanup rules. Don't bypass login, CSRF, CAPTCHA, 2FA, rate limits, or access
gates to get a test through.

## Plan the coverage

Map criterion IDs to journeys and tests. Cover the main path and important
validation, permission, retry, and error states. For money, access, or private
data, check relevant persisted effects and what another user can see.

Use API/feature tests for server rules and component tests for local UI behavior.
Use browser tests for interactions across pages, forms, cookies, redirects,
uploads/downloads, and real API data shown to the user. Keep required project
browser coverage even when smaller tests exist.

## Write and run the test

1. **Prepare known data.** Use existing factories, API helpers, seeders, and
   approved authentication fixtures. Create only task-scoped test data. Don't
   reset shared databases, overwrite user records, or make real charges.
2. **Drive the interaction.** Prefer role/label selectors and stable user-visible
   behavior. Use test IDs when needed and supported by the allowed edit scope.
   Avoid brittle DOM chains and fixed sleeps; wait for meaningful UI/network state.
3. **Check the result.** Assert useful outcomes, not just that a page returned
   200 or a screenshot exists. Keep credentials server-side and assert relevant
   access refusals and data effects through supported helpers.
4. **Run narrowly first.** Use the existing command and required browser/device
   settings. Then run affected journeys or the full suite when project rules or
   shared flows require it. Don't hide a failure with larger timeouts or a
   retry-only pass; investigate it and follow the project's flakiness policy.
5. **Clean up owned data.** Follow fixture teardown rules and preserve records or
   artifacts the user asked to keep. Never use broad deletion as cleanup.

Keep external providers in approved test/fake mode. State every mocked or skipped
part: a browser test against mocked requests doesn't prove the Laravel/proxy
integration. A component render or API request alone isn't a browser journey.

## Diagnose and report

Classify failures as product, test, environment, or fixture problems. Use existing
traces, screenshots, logs, and tests to find the first useful cause. Fix product
code only when in scope; otherwise report the reproduction and proposed next step.

Report criterion IDs, journeys, app commits when available, exact commands,
environment/browser, results, skips, flaky cases, and remaining gaps. Keep local,
staging, and provider results separate. Treat traces, videos, and screenshots as
potentially sensitive; use approved private storage and never publish auth state,
cookies, or personal data. Don't close tickets or claim the full story done while
required checks are blocked. Tracker changes need their own permission.
