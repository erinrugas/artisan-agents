# Run the project's checks

Read project instructions, Makefile/task runners, Composer/package scripts, tool
config, lockfiles, and CI before choosing commands. Prefer project wrappers over
raw tool commands, especially for containers and isolated databases. Use the
installed version's help/docs when flags or path filtering are unclear.

## Choose checks for the change

| Tool or layer | What it checks | How to use it |
| --- | --- | --- |
| Pest / PHPUnit | PHP unit, feature, API, and integration behavior | Use existing framework skills, fixtures, and the project command with a focused file/filter first. Confirm database and service isolation. |
| Laravel Pint | PHP formatting | Use the project formatter command. In a check-only task, prefer its configured check mode, commonly `--test`; formatting without that may edit files. |
| Rector | Configured PHP refactoring and upgrade rules | Read the project's Rector config and command. Use its check/dry-run mode, commonly `process --dry-run`, when reviewing. Applying transformations is a code change. |
| PHPStan / Larastan | PHP static analysis | Use the project's configuration, level, baseline, and wrapper. Don't lower rules or add ignores to hide failures. |
| ESLint | Frontend lint and hook rules | Use configured scripts or scoped local commands. Avoid `--fix` during a check-only task. Follow project restrictions on full-repo lint runs. |
| Prettier / frontend formatter | Frontend formatting | Use the existing check command, commonly `--check`. Write modes need editing scope. |
| TypeScript | Types and server/client contracts | Run the project's typecheck command, often using `tsc --noEmit`; don't assume a build performs all type checks. |
| Vitest / component tests | Frontend behavior at a smaller layer | Use existing helpers and test configuration. A mocked API tests that setup, not the actual Laravel integration. |
| Playwright / installed Pest Browser tooling | Browser interactions and E2E journeys | Follow the project's browser procedure, safe targets, fixtures, and version-specific APIs. Keep browser-only checks distinct from full-stack runs. |
| App build / SSR build | Bundling and relevant server build paths | Run the required build when routing, SSR, imports, or assets are affected. A build can generate files; keep that within the task's permissions. |
| Dependency audit / CI gates | Required dependency and remote release checks | Use the existing policy and lockfile. Don't run automatic audit fixes or substitute local checks for required current-commit CI evidence. |

These are tool examples, not commands every project must install or run. An
unconfigured tool is not automatically a blocker unless the task or project
requires it. If a required tool, service, or credential is missing, report the
specific blocker instead of fetching a package or changing the toolchain.

## Check mode versus changes

For a review-only request, don't run write/fix modes or rewrite configuration.
If project rules require a formatter's write mode, apply it only during authorized
editing; otherwise describe the check that couldn't be run without edits.

Even a dry run may write caches, contact services, or load application code.
Inspect the wrapper and environment before running it. In implementation work,
keep formatting and approved Rector edits within scope and inspect the full diff.
Don't add rulesets, perform a framework upgrade, or rewrite unrelated files as an
incidental cleanup. Rerun affected behavior tests after fixes or transformations.
Never bypass hooks, weaken tests, or suppress diagnostics just to obtain green.

## Record useful evidence

For each relevant acceptance criterion, name the test or scenario, command,
working directory, environment, expected result, and observed result. Include
counts or diagnostic summaries when available. Use plain statuses such as passed,
failed, blocked, skipped with reason, or not run. A retry-only pass remains a
flakiness concern; don't hide it in a green summary.

Start with focused checks, then run broader checks required by the project's
definition of done or affected integrations. Don't repeat expensive completed
suites without a change or unresolved concern. Never mark a story fully done
while its required criteria, checks, or reviews remain unverified.
