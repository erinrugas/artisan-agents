---
name: artisan-workflow
description: >-
  Choose a practical workflow for a coding task, from reading the project through implementation and checks. Use for an end-to-end fix or feature, or when asked to follow the Artisan workflow.
---

# Work Through a Task

Start with the project's instructions, the requested change, and the working tree.
Keep existing work intact. Read only the code and docs needed for this task.

## Check the project

- **Laravel:** check Composer files and use installed Boost guidance and docs for
  the project's version. If the needed tools or docs are missing, say so.
- **React and TypeScript:** check package scripts, routes, and components. Work out
  whether this is an Inertia app, a separate frontend, or an app with an SSR server.
- **Several apps:** identify who owns the behavior and how their APIs fit together.

Keep existing framework skills and instructions. Don't replace Boost blocks or
assume one project's commands will work in another.

## Choose the work

A small fix needs a short plan, a focused change, and useful checks. A larger
feature needs clear acceptance criteria and tasks in dependency order. For a new
product, use the user's chosen stack and deliver one useful part at a time.
Use the project's story/issue format, link tasks and tests to acceptance criteria,
and check its ready/done rules. Use existing sprint and tracker conventions when
present; don't create ceremonies, tickets, or a board just to follow this skill.

| Request | What to do |
| --- | --- |
| Explain or investigate | Trace the code and report what you found. Leave files alone unless a fix was requested. |
| Plan only | Propose the approach, tasks, and checks. Stop before implementation. |
| Fix a bug or use TDD | Reproduce it with a focused test where practical, show the failure, make the fix, and rerun the test. |
| Implement a plan | Check it against the current code, then finish authorized tasks in order. |
| Review code or security | Report concrete findings and evidence. A review alone doesn't permit repairs. |
| E2E or browser testing | Use the existing test stack to check a real user journey, important errors, and permissions; record the environment and any mocked parts. |
| Clean up text or comments | Edit the requested text or diff. Keep facts, useful comments, and tool directives. |
| Check best practices | Follow installed framework guidance and address real issues within scope. |
| Measure performance | Compare the same work under comparable conditions and report the measurements. |
| Assess or run a deployment | Check the release and recovery steps. Deploy only with the required permission. |
| Resume work | Compare the checkpoint with current code and find the next authorized task. |

Use a matching Artisan skill if installed, or follow these steps directly. Load
only relevant skills. Cleanup, benchmarking, and full security reviews aren't
required stages of every task.

## Finish with evidence

Use the project's own test commands and UI tools. Report what changed, which
checks ran, their results, and anything still untested. Keep local tests, browser
checks, remote integrations, and deployment results separate.

Use `artisan-e2e` for browser work if installed, or the project's own procedure.
Required quality checks can include Pest, Pint, linting, types, and configured
Rector rules. Discover the actual commands and respect required project checks;
don't add missing tools or run bulk fixes automatically. Unmet criteria or checks
stay open even if the code is written.

If planning and implementation are already approved, continue without another
routine approval. Ask when a real decision or permission is missing. A plan-only
request stays plan-only.

Delegation is optional unless project rules require it. Use other agents only
when available, allowed, and useful. Don't claim independent review unless it
happened. Follow project permissions for Git, data, dependencies, and deployment;
this workflow grants no extra permissions.
