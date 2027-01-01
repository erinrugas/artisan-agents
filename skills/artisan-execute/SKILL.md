---
name: artisan-execute
description: >-
  Implement an agreed plan or task list. Check it against current code, work through dependencies, and report completed checks and remaining blockers.
---

# Implement a Plan

Read the named plan, its requirements, project instructions, and current changes.
Check the files it mentions. A plan can be stale; it doesn't prove that work is
approved, implemented, or tested.

A planning-only request doesn't permit implementation. If implementation is
already approved, continue without asking again. Use a short inline task list
for a small change without a saved plan. Don't pick an unrelated plan.

## Workflow

1. **Check the starting point.** Compare the plan with the actual code. Preserve
   existing work and report important differences. Resolve routine details within
   scope; new product decisions, repos, dependencies, or external actions may need
   separate permission.
2. **Pick the next task.** Finish dependencies before work that relies on them.
   Use installed Boost, frontend skills, and existing API contracts as needed.
   Keep its story/issue and acceptance-criteria IDs attached to the work. Use the
   project's ready-to-start requirements and don't invent missing product rules.
3. **Implement the behavior.** Follow current patterns. For a bug with a useful
   regression test, show its failure before the fix and success afterward. For a
   feature, cover relevant success, error, and permission cases.
4. **Run the checks.** Start with the task's focused checks. Add integration checks
   when the change or project rules require them. Don't rely on an unchecked task
   as if it were complete.
   Include planned E2E/browser coverage and required Pest, Pint, lint, type, and
   configured Rector checks using existing project commands. Use `artisan-e2e`
   if installed, or follow the existing browser-testing procedure directly.
5. **Record the result.** Use `implemented` when code exists but checks remain,
   `verified` for what actually passed, and `blocked` with the reason. A skip,
   retry, build, or mocked response isn't proof that a live integration works.

When TDD is requested, use the existing test tools and work through small
red-green-refactor steps. Don't remove user code to recreate a failing state.
Explain missing failure-before evidence or broken test setup honestly. Refactor
only where useful and rerun affected checks.

Work in order by default. Delegation and worktrees are optional and need the
available tools and permission. Don't claim independent review from your own pass.

## Finish or hand off

Review the final diff against the plan and fix issues within scope. Follow project
review requirements and keep implementation, merge readiness, and deployment
separate.

Check the story's acceptance criteria and definition of done against final-code
evidence. Keep missing, failed, skipped, or blocked checks visible; don't close a
ticket or mark a story done because the implementation task exists. Tracker or
board updates still need their own applicable permission.

Update a saved checkpoint only when that file is allowed to change. Otherwise
report progress in the response. If blocked, leave the next task, relevant paths,
checks run, and missing decision or access. Don't keep retrying the same broken
setup.

Report completed work, passed checks, untested behavior, and blockers. Git,
releases, deployments, and destructive data operations keep their own permissions.
