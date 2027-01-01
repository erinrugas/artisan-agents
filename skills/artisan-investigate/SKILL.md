---
name: artisan-investigate
description: >-
  Explain how code works or diagnose a failure by following the real flow and its history. Read-only by default; separate reproduced behavior, code findings, and guesses.
---

# Investigate a Problem

Read project instructions and pin down the question: what should happen, what
happens instead, and under which conditions? For a failure, capture a small useful
example, its inputs, and environment without secrets.

## Workflow

1. **Find the right code.** Check the stack and follow the entry point through
   validation, permissions, application logic, data, and the response or UI.
   Read callers and nearby tests. Keep browser, frontend server, and Laravel
   responsibilities clear.
2. **Use the right guidance.** Follow installed framework skills and docs for the
   project's version. Use Boost when available. For a question about why something
   was designed this way, read its change history and approved decisions; the
   code alone doesn't tell you the original reason.
3. **Check an explanation.** State a cause the evidence could support or disprove.
   Choose a small test or probe that separates it from other likely causes.
   Change your explanation when the result contradicts it. Avoid aimless retries
   or unrelated stress tests.
4. **Classify the result.** Make sure the check reached the reported behavior.
   Missing dependencies, runtime problems, unavailable services, or broken
   fixtures are setup blockers, not proof of a product bug.
5. **Report the evidence.** Name the flow, files, supported cause, and open
   questions. Separate what was reproduced, found by reading code, or inferred.
   If blocked, give the specific next check.

## Keep the scope

Tests can write data. Check isolation and permission before running them. An
investigation alone doesn't permit code edits, instrumentation, tool installs,
data resets, or shared-record changes.

If a reproduction needs unavailable access or edits, still report useful code
findings with their limits. If a fix is already approved, keep the regression
case where practical and verify the original scenario after the fix. Otherwise
propose the change without applying it. Keep diagrams and detail useful to the
question, not a report on the whole system.
