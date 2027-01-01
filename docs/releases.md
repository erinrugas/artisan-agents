# Release maintenance

Skills install from `main` through the skills CLI. Version tags and GitHub Releases provide named snapshots and release notes. Artisan is not published to npm; `package.json` is private maintenance tooling. The repository does not generate a changelog file or version commits.

## Owner workflow

1. Develop on a feature branch and run the checks in `CONTRIBUTING.md`.
2. Use Conventional Commits. For squash merges, use a matching PR title and preserve breaking-change footers in the final commit message.
3. The human owner, `erinrugas`, reviews the final checks and integrates into `main`.
4. The Semantic Release workflow runs the checks again for that exact commit, then analyzes commits since the last version tag. `feat` means minor, `fix` or `perf` means patch, and `!` or `BREAKING CHANGE:` means major. Other commits alone do not release.

The owner can also run Semantic Release manually from the Actions page on `main`, for example after a temporary GitHub failure. Versions always come from commits; do not supply a manual version. With no version tags, semantic-release starts at `v1.0.0` when it finds a release-worthy commit. The initial notes cover the reachable commit history; removing tags does not erase that history. After the first release, preserve the version tags as the baseline for future versions.

The workflow uses the Node.js version in `.node-version` (26.15.1) and locked maintenance dependencies. `npm run release` calls the official `@semantic-release/core` API with our explicit plugin list. The entry point only permits owner-triggered push or manual GitHub Actions runs for this repository on `main`. Fork owners must adapt those owner/repository checks before enabling their own release workflow. The npm publisher is not installed.

The release job publishes tags and GitHub release notes using the workflow's `GITHUB_TOKEN`. It has no npm publication, asset packaging, changelog commit, PR merge, issue comments, or label updates. semantic-release may push its own Git notes; it does not update `main` with this configuration. Its upstream auth check uses a dry-run push to the release branch.

## Release notes

Notes group features, fixes, performance improvements, documentation, and maintenance changes. They include explanatory commit text, commit and issue/PR links, breaking-change details, and project update guidance. Releases after the first also link to the version comparison.

Documentation, tests, CI, and maintenance changes can appear alongside a release-worthy change; they do not trigger a release on their own.

## Main protection

Only the human owner may update `main`. Agents and Actions cannot integrate changes there. The active owner-only branch rule gives repository administrators bypass access; `erinrugas` is currently the only administrator. Actions has no bypass and receives write access only in the release job. Existing branch protection remains in place.

GitHub identifies credentials, not whether a human or agent is using them. An agent with the owner's credentials has the same administrator privileges. Repository instructions prohibit that use; use separate restricted agent credentials for a technical boundary. Recheck administrator access before adding collaborators.

## Local checks

Use the Node.js version in `.node-version`, then run `npm ci`, `npm test`, and an online `npm audit`. CI blocks high or critical dependency advisories with `npm audit --audit-level=high`. Review other advisories before enabling publishing; do not use forced dependency overrides just to suppress audit output. This runtime is needed only for repository maintenance and CI; installing skills still follows the skills CLI requirements. Tests cover release selection, notes, configuration, and a dry run against a disposable local Git remote. They do not publish to GitHub or prove the hosted Actions run. Do not test releases against the real origin. The owner must integrate the workflow before it can run on GitHub.
