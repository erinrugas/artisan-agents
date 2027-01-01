---
name: artisan-verify
description: >-
  Check acceptance criteria and run the project's relevant tests and quality tools, including Pest, Pint, linting, types, configured Rector, and E2E/browser checks. Report results, missing coverage, and blockers.
---

# Check a Change

Start with the expected behavior, affected code, project rules, and existing
checks. Find the smallest useful proof before adding another test harness.

## Choose the tools

- **Laravel:** use installed Boost/testing guidance and the project's PHP test
  command, with a focused file or filter first.
- **React and TypeScript:** use installed frontend guidance and actual package
  scripts for types, lint, components, and browser tests.
- **Several apps:** check each changed app and the behavior they share.

Don't assume a package manager or command name. Use the project's wrappers and
test isolation rules.

Read [the quality-check guide](references/quality-checks.md) when choosing or
running the project's toolchain. Discover installed tools and their configuration;
don't add Pest, Pint, Rector, a linter, or browser tooling just to complete a pass.

## Workflow

1. **Check the reported behavior.** For a bug with a useful test target, show it
   failing before the fix and passing afterward. If that isn't possible, say why
   and explain the evidence used instead.
2. **Cover relevant failures.** Check input errors, permissions, and side effects
   as well as the success case. Use existing fixtures and safe test environments.
3. **Run focused checks.** Add nearby or integration checks when the change or
   project rules require them. A passing build doesn't prove a user journey.
   Include configured formatting, lint, static analysis, and Rector checks where
   required. Check-only modes and autofixes are different operations.
4. **Check the UI flow.** Use the existing browser/device tools where relevant
   and follow mandatory project checks. Keep local, staging, and device results
   separate.
5. **Report accurately.** Give commands, environments, results, skips, and
   blockers. A mocked service or an unrun check isn't a verified live integration.

Map results back to the story/issue's acceptance criteria. Use criterion IDs when
present and name the API, component, or browser test that proves each result.
Check the project's definition of done and required review/CI gates. Missing or
failed required evidence stays open; passing local checks doesn't close a ticket,
approve a product decision, or prove merge/deployment readiness.

For frontend contract changes, compare types with the actual Laravel response or
Inertia props: nullability, enums, validation errors, and generated types. Run
relevant type/lint checks. Passing types don't prove valid runtime inputs,
authorization, or browser behavior.

For sensitive changes, check denied access and data exposure at the server. Use
`artisan-security` if useful and installed, or the existing security tests.

For TDD, record the real failing and passing runs. Tests added after a fix can
add coverage, but don't prove a red-green cycle. Keep tests repeatable, check
behavior rather than internals, and never weaken assertions to get a pass.

Stay within the task. Installing tools, resetting data, deploying, and other
external actions still need their own permissions.
