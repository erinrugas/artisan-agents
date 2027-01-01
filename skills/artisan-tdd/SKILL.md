---
name: artisan-tdd
description: >-
  Use red-green-refactor for an authorized feature or bug fix. Apply when TDD or a failing regression test is requested, or when a bug has a practical test target. Reuse the project test tools.
---

# Test First

Make the behavior testable before changing its implementation. The test should
fail for the reported problem and pass after the fix.

## Workflow

1. **Check the task.** Read project instructions, the expected behavior, nearby
   code, and tests. A request to plan tests doesn't permit product changes.
2. **Choose the test.** Use the nearest useful public behavior and existing
   fixtures. For Laravel, follow installed Boost/Pest guidance. For React, use
   the existing component or browser tools. Don't add another test framework.
   Link the case to an acceptance criterion when the story has IDs. A focused
   regression doesn't replace required E2E/browser or final quality checks.
3. **Write one failing case.** Keep the implementation as it is. Check inputs,
   relevant conditions, and the expected response or side effect. Avoid tests
   tied to private methods or a large set of mocks.
4. **Run it before the fix.** Inspect why it fails. Missing credentials, a broken
   database, syntax errors, or an incompatible runtime aren't the bug's failing
   test. If it passes, check whether the behavior already works or the test
   misses the reported case; don't invent a failure.
5. **Make it pass.** Make the smallest suitable change and rerun the same test.
   Keep its assertions and expected behavior intact.
6. **Clean up while green.** Improve names, duplication, or structure only where
   useful. Rerun affected tests. Repeat for the next behavior rather than writing
   every test and implementation before checking any of them.

If a new API doesn't exist yet, a compile failure can be an initial API-level
failure. Say so, then get a behavioral failure once the API can be exercised.

## When the test is blocked

Explain the missing setup or decision. Use another useful check within scope
when possible and state its limits. Keep all tests required by the project;
this fallback doesn't waive its test rules. Documentation or formatting changes
don't need invented behavior tests.

If implementation already exists in the worktree, test it as found. Don't delete,
reset, or stash it to manufacture a red state. A test added after implementation
can help, but it doesn't establish a failure-before history.

## Report the result

Give the test path, command, environment, observed failure, passing result, and
any useful cleanup. Separate behavioral failures, missing-API failures, setup
problems, and checks that weren't run. Run nearby or broader checks when the
change or project rules require them.

One passing test doesn't prove browser behavior, concurrency, provider integration,
or deployment readiness. Follow existing permissions for dependencies, data,
Git, and deployments.

After useful refactors or approved Rector/formatter changes, rerun affected tests
and the project's required Pint, lint, type, and other checks. Don't apply bulk
fixes or change the toolchain just to complete the TDD loop.
