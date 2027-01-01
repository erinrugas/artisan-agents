# Contributing

This is my personal Laravel, React, and TypeScript setup. You're welcome to fork it and make it your own. If you have a suggestion or find a bug, open an [issue](https://github.com/erinrugas/artisan-agents/issues) or send a [PR](https://github.com/erinrugas/artisan-agents/pulls). I'll review contributions and decide what fits here; changes for your own workflow can stay in your fork.

## How to contribute
- Keep changes focused and tied to a clear outcome.
- Write skills as practical instructions: familiar words, short explanations, and clear steps. Keep the details that affect behavior or permissions; avoid job-title personas, inflated claims, and process for its own sake.
- Keep agents and skills reusable across different projects.
- Avoid hard-coding company/product-specific assumptions in templates.
- Update role-specific specs when role behavior changes.
- Keep project-local setup as the default. This repository does not distribute a plugin marketplace.
- Skills must work when installed alone through the skills CLI, without the repository's agents or specs.
- Reuse framework skills instead of copying them. Name every distributed skill with the `artisan-` prefix to avoid collisions with Boost and framework-provided skills. Optional role/spec reference filenames do not need this prefix.
- Focus maintained guidance on Laravel, React, and TypeScript. Discover the actual architecture from manifests and installed docs; broader framework support belongs in a separately scoped follow-up.
- Security guidance must follow actual trust boundaries and approved policy. Keep examples generic, preserve review-only scope, and never copy project-private records, secrets, or security settings into reusable skills.
- Keep the quick start short and link to `docs/installation.md` and `docs/usage.md` for detail. Document the difference between file installation, actual skill loading, and behavior tested in an AI session.
- Default new role templates to the tool's inherited model. Do not add native-looking tool/MCP settings that the installer cannot configure correctly.

## Adding a new agent
1. Create a new file in `agents/` with YAML frontmatter.
2. Include `specs/specs.md` plus one role-specific spec file.

```yaml
context_files:
  - specs/specs.md
  - specs/<role-spec>.md
```

3. Keep the role description short and explicit.
4. Prefer framework-agnostic guidance unless intentionally stack-specific.

`context_files` records intended context; do not assume every agent runtime loads it. Explain how to locate relevant project instructions when a workflow needs them.

## Adding a new skill
1. Create `skills/<skill-name>/SKILL.md`.
2. Use clear `name` and `description` frontmatter fields.
3. Keep workflow steps concise and deterministic where needed.
4. Do not include project-private data or environment-specific secrets.
5. Read the destination project's authoritative instructions and docs. Do not require root-level `specs/` templates that a skills-only installation does not include. Bundle any genuinely required supporting resource inside the skill folder and link it relatively.
6. Include `agents/openai.yaml` with quoted `interface.display_name`, `short_description` (25–64 characters), and a concise `default_prompt` naming `$<skill-name>`. Keep the display name consistent with Artisan naming and the prompt within the skill's scope. Omit icons and tool dependencies unless needed. Preserve default automatic selection; change invocation policy only for an explicitly requested policy change.

## Commits and main

Use Conventional Commits. `feat` releases a minor version; `fix` and `perf` release a patch. Use `!` or a `BREAKING CHANGE:` footer for incompatible changes. Other types normally do not release. Keep descriptions clear and preserve relevant details when squash-merging so the release notes explain the change.

Only the human owner, `erinrugas`, may push or merge into `main`. Agents and Actions must not update `main`, including through owner credentials or protection bypasses. Work on feature branches and leave integration to the owner. GitHub's owner-only rule currently allows only repository administrators to bypass its update restriction; the owner is the sole administrator. An agent using owner credentials has the same GitHub identity, so keep those credentials separate when technical enforcement is required.

See [release maintenance](docs/releases.md) for semantic-release behavior and GitHub permissions.

## Testing

- Run `npm ci` and `npm test` with the Node.js version in `.node-version`. Run `npm audit --audit-level=high` as CI does. The npm package is private maintenance tooling, not the skill installer.
- Check skill discovery with `npx skills@latest add . --project --list`.
- Test selected skills in a disposable project with `npx skills@latest add /path/to/artisan-agents --project --skill artisan-workflow --agent codex --yes`. Keep generated files out of this repository and existing user projects.
- Check that installed skills include their supporting resources and preserve unrelated project instructions and framework skills. `.github/workflows/checks.yml` runs discovery and installation through a pinned skills CLI version for reproducibility; review the pin when updating CLI compatibility.
- Check each changed skill's frontmatter, description, relative resource links, and Codex metadata. Ensure skills work independently and the docs describe actual client support. Installation checks cover bundled metadata; verify presentation separately in a fresh client session.
- For behavior changes, use a scoped task in a disposable application with its existing tests. Distinguish installation checks from model behavior, framework execution, and browser or deployment coverage.
- Run `git diff --check` before opening a PR. Changes merged into `main` are available to repository-based skill installs and updates, so check the final content and required CI before merging.

## License
By contributing, you agree that your contributions are licensed under the MIT License.
