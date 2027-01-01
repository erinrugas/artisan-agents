---
name: artisan-plan
description: >-
  Plan a feature, user story, issue, migration, or larger change using the actual project. Include acceptance criteria, tasks, and checks. A request for a plan alone does not permit implementation or publishing tickets.
---

# Plan a Change

Read the project's instructions, requirements, relevant code, and existing work.
Check the stack and app layout. Use installed Boost and frontend guidance where
available.

## Understand the request

Write down what should change for the user, what is out of scope, and how to check
success. For an empty project, start with the user's product and stack choices.
Don't scaffold an app to fill in missing decisions.

Keep the project's existing terms and approved decisions. Link to the source for
important product or security rules. If the request, code, and approved policy
disagree, explain the conflict. Current code is evidence of behavior, not approval
to change the policy. Ask only about choices the request and project cannot settle.

A small fix can use a short inline plan. Larger changes need tasks and dependencies,
not several planning documents by default.

## Stories and issues

For feature work, use the project's issue format or [the story template](references/story-template.md).
Describe who needs the change, what they need, and why. Write acceptance criteria
that can be checked, including relevant errors, permissions, and saved-data effects.
Use Given/When/Then when it helps. Give criteria stable IDs so tasks and tests can
refer to them. Don't invent product decisions to fill a template.

Split the story into small tasks for the affected backend, frontend, tests, and
docs. Link each task to the criteria it covers and show dependencies. Keep bugs
as bug reports with expected/actual behavior and reproduction steps; maintenance
tasks can state a goal without forcing them into a user-story sentence.

Record what must be settled before work starts and what counts as done: the
criteria work, required checks pass, relevant docs are current, and project review
requirements are met. Missing checks or decisions stay open. Use the project's
priority, sizing, sprint, and status conventions when present; don't invent
estimates, ceremonies, or a new tracker. A draft issue doesn't permit creating or
updating a remote ticket, labels, or project board.

## Choose an approach

Trace what exists before proposing a new structure. Compare realistic alternatives
when they matter and recommend one. Follow existing domain and framework patterns.
Read-only checks or existing isolated tests can settle questions. Editing a
prototype, adding dependencies, or creating services needs the right permission.

Use the existing requirements instead of starting a second spec system. Mark
assumptions and open decisions. Only propose glossary or decision-record changes
when this task needs them; don't require new folders or renamed domain concepts.

## Write useful tasks

Use [the plan template](references/plan-template.md) if helpful. Each substantial
task should explain:

- **Result:** the behavior it delivers and what must happen first.
- **Files:** the existing paths involved and any justified new paths. Mark guesses.
- **Scope:** affected APIs, data changes, and responsibilities across apps.
- **Checks:** the command or scenario, working directory, environment, and expected
  result. Name missing setup or access. A planned test has not passed yet.
- **Coverage:** which acceptance criteria it proves, at the API, component, or
  browser layer. For user-facing work, plan the main journey and important refusal
  or error in the existing E2E setup; keep mandatory project browser tests.
- **Release needs:** migrations, rollout, and recovery where relevant, with any
  separately required permission.

Keep tasks small enough to check on their own. If TDD is requested, describe the
first failing test, the smallest change to pass it, and the checks afterward.
Don't add automatic commits, pushes, deployments, or data resets.

## Return or save the plan

For planning only, return the plan and stop. If the user already asked to plan and
implement, continue once real blockers are resolved; don't add a routine approval.

Save a plan only when requested or allowed by the project. Use its existing
location, or `docs/plans/<change-name>.md` if saving is requested and no convention
exists. Check ownership before replacing a plan or approved spec. Keep secrets
and private chat transcripts out.

The task list can be followed directly or with `artisan-execute` if installed.
No other Artisan skill, planning package, or specialist agent is required.
