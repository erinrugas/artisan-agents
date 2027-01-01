---
name: artisan-review
description: >-
  Review a diff or design for bugs, security, performance, and missing checks. Report concrete findings and limits. A review alone does not permit repairs.
---

# Review a Change

Review the requested change against what it is meant to do. Keep the review
read-only unless the user also asked for fixes.

## Workflow

1. **Set the scope.** Inspect the actual diff, including relevant uncommitted
   work. Don't fetch, change branches, or repair files just to prepare the review
   unless that is allowed.
2. **Read the project rules.** Check approved decisions and installed Laravel,
   React, and TypeScript guidance. Identify which app owns each changed part.
3. **Follow the behavior.** Read callers, permission checks, state changes, and
   error paths. Check concurrency, repeated requests, queries, UI behavior, and
   API contracts where the change touches them. Don't invent infrastructure work.
4. **Check suspected problems.** Use an existing isolated test or small probe
   when practical. Clear code evidence can still support a finding without a
   runnable reproduction; label the difference. Missing runtime access isn't
   evidence that everything is safe.
5. **Report findings first.** Order them by impact. Give the trigger, expected
   and actual behavior, file location, and evidence. State what was checked and
   what remains untested.

No findings is a valid result, not proof that no defects exist. Proposed fixes,
Git actions, and extra reviewers need the task's permissions. Don't claim an
independent or multi-model review when only one agent checked the change.
