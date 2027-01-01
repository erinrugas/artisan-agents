# Using Artisan in a project

## First-use check

Install the starter set from the [installation guide](installation.md), then launch a fresh coding-agent session in your application root.

| Tool | Explicit invocation |
| --- | --- |
| Codex | `$artisan-workflow` or select the skill in its picker |
| Claude Code | `/artisan-workflow` or select the installed skill |
| Other supported tools | Use their skill picker or ask for the skill by name |

Start read-only:

```text
Use the artisan-workflow skill to identify this project's framework and test commands.
Read its instructions and relevant installed framework skills. Cite the files you checked.
Do not edit files, install dependencies, or run migrations.
```

Check the response against your actual manifests and documentation. Laravel should use installed Boost guidance where available. React/TypeScript should use the existing router/query/form tools and actual test scripts. It should distinguish an Inertia monolith from a separate frontend or SSR application. Check the working tree afterward to confirm the read-only task did not change files.

This tests skill selection and orientation. To evaluate execution quality, use a disposable application checkout and a real scoped issue, with its normal dependencies and isolated test environment. Installation tests do not establish the quality of model decisions.

### Optional first-run orientation

Install `artisan-setup` if you want a guided first pass. It is optional and is not
part of the minimal three-skill recommendation:

```sh
npx skills@latest add erinrugas/artisan-agents --project --skill artisan-setup
```

Then ask:

```text
Use artisan-setup to orient this project for my coding tool.
Identify the stack, existing instructions and framework skills, product decision
sources, and actual test commands. Recommend a minimal Artisan selection.
Do not edit files or install dependencies.
```

For a Laravel + Inertia monolith or separate React frontend, expect Boost and
frontend skills to remain authoritative. Setup explains detected tools, existing
type/schema generation and compiler settings, missing guidance, and available
checks. It does not install frontend libraries or promise security/type safety.
Setup does not create a tracker, Git remote, glossary, or a new
specification hierarchy. If you later request a local routing note, it should
preserve existing instructions and stay outside generated framework blocks.

## Tool-specific invocation

Use a skill that you actually installed; the examples below assume `artisan-review` is selected.

| Tool | Invocation | Project-local setup |
| --- | --- | --- |
| Claude Code | `/artisan-review <scope>` | Native skill in `.claude/skills`; no extra command file |
| Codex | `$artisan-review`, or `/skills` to pick it | Native skill in `.agents/skills`; no custom project slash command is generated |
| Cursor | `/artisan-review` in the skill menu | Native skill discovery includes `.agents/skills` |
| GitHub Copilot | `/artisan-review` in supported clients' skill menus | Native skill discovery includes shared project skills; client/version support varies |
| OpenCode | Use native skill support or ask for `artisan-review` by name | Project skill path managed by the skills CLI; no custom command file is generated |
| Gemini CLI | Use native skill support or ask for `artisan-review` by name | Project skill path managed by the skills CLI; no custom command file is generated |
| Antigravity, Hermes, Pi, and other compatible tools | Tool's skill picker or ask for the skill by name | Shared `.agents/skills`; use each tool's supported invocation syntax |

Restart or refresh the coding tool after installation. Supported menus and discovery paths depend on the client and version. Existing custom commands in a project are separate from skill installation; Artisan does not generate or update them. Commands do not imply permission to deploy, commit, or reset data.

Consult the [skills CLI agent catalog](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), [Codex skills guide](https://developers.openai.com/codex/skills), and [Claude skills guide](https://code.claude.com/docs/en/skills) for client-specific discovery and invocation. Installation checks do not establish that a particular client's skill menu has refreshed; use a fresh session to verify discovery.

### Codex skill metadata

Each skill bundles a small `agents/openai.yaml` file:

```text
skills/artisan-review/
  SKILL.md
  agents/openai.yaml
```

`SKILL.md` contains the portable instructions. `agents/openai.yaml` provides the
Codex display name, short description, and suggested prompt, such as “Use
$artisan-review to review the requested diff and report actionable findings
without editing files.” Other tools use their supported skill-discovery formats.

The metadata leaves invocation policy unspecified, preserving Codex's default
automatic skill selection. It does not grant permission to commit, push, deploy,
or perform other operations. The suggested prompt is a starting point you can
edit; selecting a skill does not make missing task details or approvals implicit.

This per-skill `agents/` directory is distinct from the repository's optional
root `agents/` role templates. It neither defines a specialist/subagent nor adds
models, MCP dependencies, marketplace registration, or user-wide configuration.

## Choose the task, not every skill

`artisan-workflow` coordinates the relevant procedure. Individual skills also work alone; they do not require installing the whole catalog or registering delegates.

| Task | Start with |
| --- | --- |
| Understand code or investigate a failure | `artisan-investigate`, or `artisan-auth-debug` for an auth issue |
| Design a larger feature without coding yet | `artisan-plan` |
| Implement an agreed plan | `artisan-execute` |
| Fix a bug test-first | `artisan-tdd` |
| Plan, write, run, or diagnose browser/E2E journeys | `artisan-e2e` |
| Deliver a page/form or endpoint | `artisan-ui` or `artisan-api-endpoint` |
| Check behavior or review a diff | `artisan-verify` or `artisan-review` |
| Review security or harden a sensitive boundary | `artisan-security` |
| Inspect changes or handle branches, commits, or PRs | `artisan-git` |
| Continue after a break | `artisan-resume` |
| Clean prose, comments, or scoped quality issues | `artisan-unslop`, `artisan-no-comments`, or `artisan-best-practices` |
| Assess a speedup or a deployment | `artisan-benchmark` or `artisan-deploy` |

## Plan and implement a feature

For planning only:

```text
Use artisan-plan to plan booking cancellation in this project.
Follow the existing product decisions and installed framework skills.
Include observable acceptance criteria, affected files, and verification commands.
Save a plan using this project's established location. Do not implement yet.
```

For authorized execution afterward:

```text
Use artisan-execute to implement the agreed booking cancellation plan at <actual-plan-path>.
Use TDD for practical behavioral increments and the project's existing tests.
Report verified, implemented-but-unverified, and blocked work separately.
```

For a small fix, one request is enough:

```text
Use artisan-workflow to fix <reported behavior> in <scope>.
Follow existing conventions, add a meaningful regression check, and verify the result.
```

If you ask to plan and implement together, the workflow can continue within that authorization. It does not require an extra routine approval after planning. Unresolved product decisions and operations outside scope still need a decision under your project's rules.

Plans reuse your existing domain vocabulary and approved decisions. If a request
conflicts with an approved policy, the plan should identify that conflict and its
source instead of quietly changing product semantics. No new glossary or ADR
folder is required.

## Stories, tasks, and done

Use the project's issue template and sprint workflow when it has one. Otherwise,
`artisan-plan` can draft a short story using its bundled
[story template](../skills/artisan-plan/references/story-template.md). This example
shows the shape; the actual behavior and permissions come from your project:

```markdown
# Let a user update their display name

As a signed-in user, I want to update my display name so that my account shows
the name I choose.

## Acceptance criteria

- AC-01: A valid name is saved and still appears after reloading the page.
- AC-02: Invalid input shows the expected error and leaves the saved name unchanged.
- AC-03: Another account cannot change this user's name; use the project's denial policy.

## Tasks

- T-01: Update the server validation/permissions and API tests (AC-01–03).
- T-02: Update the form, typed errors, and component tests (AC-01–02); depends on T-01.
- T-03: Add the browser save/reload and invalid-input journeys (AC-01–02).
- T-04: Run required formatting, lint, types, configured Rector checks, and review.

## Ready to start

Expected behavior, affected apps, dependencies, safe fixtures, and open decisions
are identified. Implementation permission is established.

## Done

The criteria have passing evidence, required checks/review are complete, and
relevant docs are current. Missing or blocked checks stay visible, not checked off.
```

Link actual test paths and results to the criterion/task IDs as work progresses.
Use bugs' expected/actual behavior and reproduction steps or a maintenance goal
instead of forcing every ticket into “As a...” wording. Keep project status names,
priorities, estimates, and sprint choices; don't invent them. Drafting an issue
does not publish it or update a tracker, labels, or board.

```text
Use artisan-plan to draft this feature as a user story with acceptance criteria,
small linked tasks, dependencies, and ready/done checks. Include API, component,
browser, and quality-tool coverage. Do not implement or publish tickets.

Use artisan-execute to implement the agreed story within the authorized scope.
Keep task status and test evidence linked to each acceptance criterion.
```

## Investigate a failure

```text
Use artisan-investigate to diagnose <scenario and observed failure>.
Trace the relevant code and tests. Use an existing isolated test if safe.
Distinguish reproduced behavior, inspection findings, and hypotheses.
Do not edit files or change shared data.
```

Expect a specific hypothesis and a check that can distinguish it from alternatives.
A runtime or service failure that prevents reaching the scenario is an environment
blocker, not a reproduced product bug. If you authorize a fix, verify the original
scenario afterward and retain a regression test where practical.

## TDD and verification

```text
Use artisan-tdd to fix duplicate booking submissions.
Show the test failing for the reported reason before the fix and passing afterward.
Preserve existing changes and use the installed framework testing skill.
```

TDD records red, green, and any useful refactor. A setup failure is not a behavioral red. Tests written after an existing implementation can add useful coverage, but do not establish a failure-before history. Do not delete user work to reconstruct one.

Use `artisan-verify` for appropriate broader checks and `artisan-review` for a scoped read-only review. Tests, compilation, browser/device checks, and remote integrations are different evidence. Confirm material failures at the right boundary instead of accepting a generic "all done" report.

### E2E and browser tests

```text
Use artisan-e2e to cover this story's main journey and important refusal/error.
Read our existing QA instructions and use the installed browser test tools.
Identify the environment, safe fixtures, and acceptance criteria before running.
Report exact commands, results, flaky cases, mocks, and missing coverage.
```

The skill can write tests when authorized, run existing journeys, or diagnose a
failure. It uses the existing Playwright, installed Pest Browser tooling, or other
project harness. Missing browser setup is a blocker to report, not permission to
install packages or browsers, create shared accounts, or weaken security controls.
Never run the suite against production; follow the project's staging approval
and cleanup rules. Keep traces and auth state private.

Use Pest/API tests for server rules and component tests for small UI behavior.
Browser tests prove interactions across pages, forms, cookies, redirects, uploads,
and real data. State whether the API/provider was real in an isolated environment,
in test mode, or mocked. A mocked browser run doesn't prove the full integration.

### Pest, Pint, lint, Rector, and other checks

`artisan-setup` identifies available tools; `artisan-verify` uses the project's
commands and configuration. The bundled [quality-check guide](../skills/artisan-verify/references/quality-checks.md)
covers Pest/PHPUnit, Pint, Rector, PHPStan/Larastan, ESLint, Prettier, TypeScript,
component/browser tests, builds, and required audit/CI gates.

Check-only and write/fix modes are different. Pint formatting, ESLint fixes, and
Rector transformations need editing scope. A configured dry run can still load
application code or write caches; inspect the command and environment. Don't add
Rector rules, change baselines, run broad rewrites, or install missing tools merely
to pass a checklist. Follow stricter project rules, including required browser
tests and restrictions on full-repository lint runs.

## Frontend quality and security

The maintained focus is Laravel, React, and TypeScript, including Inertia
monoliths and separate frontends such as TanStack Start. Existing framework skills
own version-specific APIs; Artisan coordinates their use and verification.

```text
Use artisan-ui to implement <interaction> using our existing components and tools.
Keep React state/effects focused and align types with the Laravel response or Inertia props.
Run the existing typecheck/lint and relevant interaction tests.

Use artisan-security to review <diff or flow> without editing files.
Trace browser, frontend server/proxy, and Laravel trust boundaries where present.
Check relevant permissions, session/CSRF, sensitive data, and denied-access cases.
Report concrete findings and verification gaps; preserve approved security policy.
```

TypeScript checking does not validate untrusted JSON or authorize a request.
Reuse existing generated contracts and runtime schemas where present, validate
at the server boundary, and test relevant owner/role/tenant failures. Sensitive
data should not leak into browser bundles, serialized props, logs, or shared
caches. For uploads and webhooks, check server ownership, content constraints,
provider verification, and duplicate delivery where applicable.

Security review uses existing isolated tests and redacted evidence. It does not
automatically install scanners, run external scans, fix dependencies, change
rate limits/session policy, rotate credentials, or call live payment services.
Installing skills does not certify the app as secure; the project's required
independent review and release gates still apply.

## Resume without trusting stale status

```text
Use artisan-resume to compare <actual-plan-path> with the current working tree.
Identify completed work, recorded verification, drift, and the next task.
Continue only the remaining authorized implementation.
```

Plans are optional local Markdown artifacts, not a new source of product policy. Prefer existing plan/checkpoint locations. Persist or update them only when requested or permitted. Task state distinguishes planned, in-progress, implemented, verified, and blocked work.

## Git tasks across projects

`artisan-git` is one reusable skill for branch, commit, and PR work. Install it
locally in each project where you want it; reuse does not require user-wide
installation or a global Git configuration.

```text
Use artisan-git to inspect this diff and draft a commit message. Do not commit.
Use artisan-git to commit only <paths>, following this project's checks. Do not push.
Use artisan-git to draft a PR description against <base>. Do not open a PR.
```

Ask for a remote action explicitly when you want it, subject to existing project
permissions. A workflow does not automatically push after a commit, rebase a
branch, or delete branches. Existing authorization is reused without redundant
confirmation, and unrelated staged or unstaged work is preserved.

## Cleanup, performance, and deployment

```text
Use artisan-unslop to tighten this PR description without changing its factual claims.
Use artisan-no-comments to clean redundant narration in this diff, preserving docs and directives.
Use artisan-best-practices to review this change using installed framework guidance. Do not edit.
Use artisan-benchmark to assess this optimization against a comparable baseline.
Use artisan-deploy to prepare a staging readiness report for <artifact>. Do not deploy yet.
```

Cleanup is optional and scoped. Useful public API docs, doctests, type information, compiler/linter directives, and non-obvious constraints survive a comment pass. Best-practice review does not justify unrelated architecture changes. Performance claims need comparable configurations, correct outputs, and enough repeated samples to assess variation.

Deployment uses the project's existing target, release scripts, checks, and recovery procedure. A readiness question is not deployment authorization. A queued workflow is not a verified deployment, and artifact rollback does not automatically undo schema changes. Specify the environment and release when you actually authorize a rollout.

## Optional project instructions and role templates

No new root instruction file is required to use a selected skill. Keep the project's existing `AGENTS.md`, `CLAUDE.md`, Boost blocks, and framework skills. If you want a short routing note, add it deliberately to the appropriate existing user-owned section, outside generated blocks, for example:

```markdown
## Artisan workflows

Use installed Artisan skills when relevant to the requested task. Follow this project's
approved requirements and installed framework guidance. Load only task-relevant skills.
Report exact checks and unverified behavior. Planning-only requests remain read-only
with respect to product code, and Git/deployment operations follow our existing rules.
```

This is optional guidance, not a hook that forces every runtime to load every skill. Do not paste it over an existing root file or a generated framework section.

Optional reference role templates cover fullstack, product, security, QA, DevOps, UI, and Git responsibilities. They remain in the repository and are not installed by the skills CLI; adapt them manually if needed. The normal workflow needs no delegate. Native registration depends on the tool. The `context_files` frontmatter is template metadata and is not a cross-tool automatic import. Read the relevant spec files explicitly when using those templates, and keep existing approved requirements authoritative.

Templates omit a model by default. Configure native models and MCP servers using the coding tool's supported settings. Installation does not configure Boost or install a framework for you.
