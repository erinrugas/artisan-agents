# Repository instructions

This is the Artisan Agents source repository. Installed skills follow the destination project's own rules.

## Git permissions

Only the human owner, `erinrugas`, may push or merge into `main`.
Agents must work on feature branches and must never push, merge, or otherwise update `main`, even when owner credentials are available. Do not bypass protection or use the owner's credentials to evade this rule. A general request to commit, push, or open a PR does not authorize integration into `main`.

GitHub Actions may check changes and create release tags and GitHub Releases. They must not commit, push, merge, or open automated integration PRs into `main`. Do not add an admin token or a protection bypass for Actions.

Use Conventional Commits: `feat:`, `fix:`, `perf:`, `docs:`, `refactor:`, `test:`, `build:`, `ci:`, or `chore:` with an optional scope. Use `!` or a `BREAKING CHANGE:` footer for incompatible changes. Do not publish a release while testing.

## Checks

Run `npm ci`, `npm test`, skill discovery and disposable project installation checks described in `CONTRIBUTING.md`, then `git diff --check`. Keep existing work intact. Do not install into the owner's application repositories for testing.
