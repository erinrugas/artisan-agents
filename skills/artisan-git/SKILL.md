---
name: artisan-git
description: >-
  Handle a requested Git task: inspect changes, work with branches, prepare commits or PRs, and perform allowed remote operations. Keep existing work and follow project permissions.
---

# Handle a Git Task

Read the project's rules and the user's request. Work out whether they want
inspection, draft text, a local change, or a remote action. Use existing approval
without asking again. A commit request alone doesn't permit a push; drafting a
PR description doesn't permit opening the PR.

Use this project's branch conventions and commit rules. Don't set up remotes, account
settings, hooks, or a new branching model just to use the skill. No other Artisan
skill, role template, or spec file is required.

## Check the starting point

Confirm the repo, branch, HEAD, staged changes, unstaged changes, untracked files,
and relevant base/upstream. Read the actual diffs. Check each repo separately
when a task crosses repositories, including its permissions. Don't expose tokens
stored in remote URLs or config.

Keep existing files, staged work, stashes, and branches intact. Don't fetch, pull,
stash, switch branches, or rewrite history for a read-only review. Use project
conventions to settle routine details; ask when an important target, owner, or
permission is unclear.

## Do the requested work

- **Inspect or draft:** read the diff/history and return findings or text. Don't
  stage, commit, or publish anything.
- **Create or switch a branch:** confirm the base, name, and any work affected.
  Check for an existing branch with that name. Don't add a push or cleanup step.
- **Stage or commit:** check the intended paths and existing index. Stage only
  covered files and review the staged diff. Run required checks and hooks. Use
  the project commit style, or Conventional Commits if none is set. Check the
  resulting commit and leave unrelated staged work out of it.
- **Prepare or open a PR:** confirm head/base and the change range. Describe the
  behavior, checks, and known limits. Open or update the PR only when allowed;
  any needed push still follows project permissions.
- **Push or change history:** confirm the remote, branch, commits, and requested
  strategy. Follow project rules, read conflicts before resolving them, and keep
  unrelated work intact. Don't add a rebase, force push, or branch deletion to a
  routine task.

## Write Conventional Commits

Use Conventional Commits unless the project explicitly requires another format:
`type(scope): short description`. The scope is optional.

- `feat:` adds behavior and normally triggers a minor release.
- `fix:` and `perf:` normally trigger a patch release.
- `docs:`, `test:`, `refactor:`, `build:`, `ci:`, and `chore:` describe other work and normally do not trigger a release.
- Use `!` after the type or scope, or a `BREAKING CHANGE:` footer, when an incompatible change requires a major release. Describe the migration.

For example: `feat(plan): add acceptance criteria` or `fix(git): preserve staged files`.
When the project generates release notes from commits, explain the user-visible outcome and any upgrade steps in the commit body. Include issue or PR references when known; do not invent them or include private details.

For squash merges, make the PR title a suitable Conventional Commit and preserve the explanatory body and any breaking-change footer in the final squash message. Read the actual release config; projects can override these defaults. Never add a release-triggering type just to force a version bump.

## Keep the safeguards

Leave integration into `main` or other protected branches to the human project owner. Do not push or merge into them, or bypass protection using owner credentials. Follow any stricter destination-project policy. Don't bypass hooks or required checks. Separate failures caused by this change
from unrelated blockers and fix only work in scope. If a conflict needs a product
decision or edits outside the task, report it rather than guessing.

Resetting or discarding work, stashing user changes, amending or rewriting
history, branch deletion, and force pushes need explicit permission or an
established project rule that covers them. `--force-with-lease` is still a force
push. Never force-push protected branches. Recheck the repo before an irreversible
operation.

Report the repo, branch, changed files or commits, checks, and what happened
locally versus remotely. A draft, commit, push, PR, merge, and release are separate
results. A successful Git command doesn't prove CI, merge, or deployment readiness.
