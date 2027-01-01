# Installation and maintenance

## Recommended: install selected skills

Use a Node.js version supported by the [skills CLI](https://skills.sh/docs/cli), Git, and a supported coding agent. The skills CLI is third-party tooling; Artisan does not need a separate npm package or a plugin registration.

Install with one command from your application root:

```sh
npx skills@latest add erinrugas/artisan-agents --project
```

The CLI handles interactive selection of skills and coding tools, including multiple tools, using its own terminal UI. Existing CLI preferences or an agent-managed/non-interactive environment can preselect options; run from your own interactive terminal to use the selector.

The repository source uses its default branch, `main`. New installs and requested
updates use the content merged there. Semantic releases add version tags and
GitHub release notes; downloadable bundles aren't needed. `skills@latest` refers to the CLI version. Installed project copies
don't update automatically—use the update commands below when you want changes.

To inspect the catalog without installing:

```sh
npx skills@latest add erinrugas/artisan-agents --project --list
```

Start with a small set:

```sh
npx skills@latest add erinrugas/artisan-agents --project \
  --skill artisan-workflow artisan-verify artisan-review \
  --agent codex claude-code
```

Use `--agent codex` or `--agent claude-code` if you use only one. Omit `--skill` to choose interactively. Review the CLI's destination and any collision prompts before accepting. `--project` explicitly overrides a user-wide scope preference; no `--global` flag is needed for this setup.

The CLI manages canonical skills and tool-specific paths, commonly `.agents/skills` for Codex and `.claude/skills` for Claude Code. It may use symlinks or copies and may create `skills-lock.json`. Skills-only installation does not install Artisan's specialist agents or spec templates, and does not modify framework instructions to enforce a workflow automatically.

Each skill uses a **`SKILL.md` file (singular)**, the same skill-file format used
by Boost skills. There is no combined root `SKILLS.md`. For example, a Codex
installation includes `.agents/skills/artisan-review/SKILL.md`. The CLI installs
the selected skill's folder; the repository's root `docs/` directory is user and
maintainer documentation and is not installed into your application.

Supporting files inside each selected skill are included, including its Codex
`agents/openai.yaml` display metadata and any references. This per-skill metadata
does not install the repository's root role templates. Start a fresh Codex session
to check how the installed version presents the skill; copying the file alone
does not verify its appearance in an existing session.

List the project installation:

```sh
npx skills list
```

Open a fresh agent session from this project. Follow the [first-use check](usage.md#first-use-check) to verify actual loading. Files being present is not proof that an active session has loaded them.

## Test unpublished changes from a local checkout

The GitHub source uses `main`. To test unmerged work, use the checkout's absolute path as the source:

```sh
test_project=$(mktemp -d /tmp/artisan-agents-test.XXXXXX)
cd "$test_project"

npx skills@latest add /absolute/path/to/artisan-agents --project
```

This uses the skills CLI's selector with your local branch's content, not the published GitHub version. Add `--skill <names>` and `--agent <tools>` only if you want to specify the selection instead of choosing interactively. Inspect the installed files and start a fresh session there. This is a loading check; a meaningful feature/TDD test needs an actual application and its test environment.

## First-run orientation

After installing `artisan-setup`, open a fresh agent session and ask:

```text
Use artisan-setup to orient this project. Identify the stack, existing framework
skills, frontend tools, and actual verification commands. Recommend a minimal
workflow. Do not edit files or install dependencies.
```

This onboarding runs inside your coding tool. It does not add a separate installer
or configure your application. See [the usage guide](usage.md#optional-first-run-orientation).

## Optional reference templates

The repository's `agents/` and `specs/` directories remain available as reference
material. The skills CLI installs only skills and their bundled resources; it
does not register these role templates, copy spec files, configure models/MCP,
or generate custom slash commands.

If a template is useful, adapt the individual file deliberately using your coding
tool's supported format and your project's own documentation conventions. Keep
existing instructions, framework-managed guidance, and approved requirements
authoritative. The `context_files` field is reference metadata, not a portable
native import or automatic registration mechanism.

Use the standard skills CLI with a repository or local checkout for installation.
Application scaffolding, framework dependencies, and infrastructure remain your
project's responsibility.

## Keep framework-owned content

All installable skills use the `artisan-` prefix. Keep project routing notes and
custom commands aligned with the names you install. Check installed skill sources
and preserve local customizations before replacing anything. Optional role/spec
reference filenames are separate from installable skill names.

For PHP Laravel, keep Boost-managed guideline blocks and skills. Boost documents custom skills under `.ai/skills` and publishing with `boost:update`; that integration is optional for Artisan. Use one manager per skill instead of publishing the same name through both systems.

For React/TypeScript, retain installed framework skills and the project's existing router, query, form, type-generation, and test tools. Artisan does not install frontend libraries, enable compiler strictness, or configure security controls during installation.

Use `artisan-git` for Git tasks and `artisan-verify` for project checks. Keep any
framework-owned testing or security skills alongside them.

## Update and remove skills

From the same application root, inspect your working tree, lockfile, and installed skill sources before an update. Keep local edits or a reviewable backup; do not assume an update merges custom instructions.

Check or update selected Artisan skills rather than updating every installed framework skill:

```sh
npx skills check artisan-workflow artisan-verify artisan-review
npx skills update artisan-workflow artisan-verify artisan-review --project
```

Follow the CLI's prompts and inspect the resulting diff. Updates from Git sources use upstream content; they do not publish your local changes. For unpublished local source changes, reinstall from that local path after reviewing collisions.

Remove named project skills with the CLI, checking the scope and selected agent paths in its prompt:

```sh
npx skills remove artisan-workflow artisan-verify artisan-review
```

Do not use a blanket remove-all command to uninstall Artisan from a project containing Boost or other framework skills. Review copied role/spec files separately: remove only files you identify as Artisan-owned, preserving your customizations and native tool configuration.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| New skills are missing from GitHub installation | Uncommitted or unpushed changes are local; install from the checkout path to test them. |
| Files exist but the tool does not show the skill | Start a fresh session in the correct project, run `npx skills list`, and check the selected tool's skill path. |
| A skill assumes the wrong frontend architecture | Check manifests and existing routes: an Inertia monolith and a separate React/SSR app have different boundaries. Include the actual framework guidance in the task. |
| Wrong or user-wide destination | Use `--project` on `skills add` and inspect the CLI's effective configuration and installation prompt. |
| Network or permission error | Check Git/npm access and the destination's permissions. Do not switch to a user-wide installation as an accidental workaround. |

Local installation does not mean offline inference. Hosted agents receive relevant instructions/context, and the skills CLI has its own telemetry settings. See the provider and CLI documentation for their current behavior.

See [release maintenance](releases.md) for versioning and owner-only integration rules.
