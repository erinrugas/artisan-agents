# Artisan Agents

This is my personal coding-agent setup for the projects and products I build with **Laravel, React, and TypeScript**. It brings together the workflows I want for planning, building, testing, reviewing, and shipping changes.

I keep it project-local and use it alongside Laravel Boost and the project's own instructions. It covers Laravel + Inertia apps and separate React frontends, including TanStack Start. The role and spec templates are optional.

Use the skills that fit your projects and leave the rest. No plugin marketplace is needed.

## Quick start

Requires Git, a coding agent, and a Node.js version supported by the [skills CLI](https://skills.sh/docs/cli). Run from your application repository:

```sh
cd /path/to/your-project
npx skills@latest add erinrugas/artisan-agents --project
```

The skills CLI provides interactive skill and coding-tool selection, including multiple tools. `--project` keeps the installation in this project even if your skills CLI has a user-wide default. Start with `artisan-workflow`, `artisan-verify`, and `artisan-review`, then optionally add `artisan-setup` for first-run orientation and other skills as needed.

This installs from the repository's default branch, `main`. Changes merged there
are available to new installations and skill updates. Semantic releases add version
tags and GitHub release notes; they are not required for this install command.
`skills@latest` selects the skills CLI version, not an Artisan release. Existing
project copies need an explicit update to receive new content.

If you prefer to specify the selection directly:

```sh
npx skills@latest add erinrugas/artisan-agents --project \
  --skill artisan-workflow artisan-verify artisan-review \
  --agent codex claude-code
```

You can preview the catalog without installing:

```sh
npx skills@latest add erinrugas/artisan-agents --project --list
```

Open a **fresh coding-agent session in that project** and start with a read-only task:

```text
Use the artisan-workflow skill to explain this project's stack and test commands.
Read the relevant project instructions and framework skills. Do not edit files.
```

Codex also supports `$artisan-workflow`; Claude Code exposes installed skills as `/artisan-workflow`. Use the tool's skill picker when available. Expect an explanation grounded in your manifests and actual file locations, not an assumed Laravel/Pest setup.

Each skill includes `agents/openai.yaml` with a Codex display name, short description, and suggested starting prompt. Automatic skill selection keeps its default enabled behavior; operation permissions still come from the user's request and project rules. This metadata is bundled with the skill and does not register a specialist agent or publish it globally.

This installs skills only. Specialist role and spec files remain optional [reference templates](docs/installation.md#optional-reference-templates); adapt them manually only when needed.

### Slash commands

Claude Code, Cursor, and supported Copilot clients expose installed skills in their native slash menus. Codex uses `$artisan-review` or the `/skills` picker. For OpenCode, Gemini, and other compatible tools, use native skill support or ask for the skill by name. Artisan does not generate custom slash-command adapters. See [tool-specific invocation](docs/usage.md#tool-specific-invocation).

## Choose a starting set

| What you need | Skills |
| --- | --- |
| First-run project orientation | Optionally add `artisan-setup` |
| Existing project, minimal setup | `artisan-workflow`, `artisan-verify`, `artisan-review` |
| Larger feature or new product | Add `artisan-plan`, `artisan-execute`, `artisan-resume` |
| Test-first development | Add `artisan-tdd` |
| Browser journeys and E2E regression tests | Add `artisan-e2e` |
| Investigation or UI work | Add `artisan-investigate`, `artisan-ui`, or the applicable domain skill |
| Security reviews or sensitive changes | Add `artisan-security` |
| Branch, commit, or PR tasks | Add `artisan-git` |
| Cleanup and code quality | Add `artisan-unslop`, `artisan-no-comments`, `artisan-best-practices` |
| Performance or release work | Add `artisan-benchmark` or `artisan-deploy` |

All installable skills use the `artisan-` prefix for consistent discovery and to avoid collisions with framework-provided skills. Each works on its own. References to other Artisan skills are optional conveniences. You do not need all 21 skills or all specialist roles to start.

## Everyday use

```text
Use artisan-plan to plan this feature. Do not implement it yet.
Use artisan-execute to implement docs/plans/my-feature.md using TDD.
Use artisan-review to review the current diff without editing files.
Use artisan-e2e to test this story's main browser journey and important failure cases.
Use artisan-deploy to assess staging readiness. Do not deploy yet.
```

Small fixes can use a short inline plan. Larger work can keep a local Markdown plan when requested. Planning-only requests stop before implementation; planning and implementation can proceed together when already authorized. Git, data, and deployment actions follow the project's own permissions.

Read [the usage guide](docs/usage.md) for complete examples, framework integration, and optional project instructions. Read [installation and maintenance](docs/installation.md) for local-checkout testing, updates, removal, and troubleshooting.

## Stories, tasks, and checks

For larger features, I use a user story, checkable acceptance criteria, and small tasks linked to those criteria. `artisan-plan` can draft these in the project's existing issue format, with dependencies, readiness checks, and a definition of done. Bugs and maintenance tasks can use their own simpler format. Priority, sizing, and sprints follow the project; no tracker, board, or ceremony is created automatically.

`artisan-e2e` covers browser journeys using the existing Playwright, installed Pest Browser tooling, or project harness. `artisan-verify` ties the evidence back to acceptance criteria and uses configured checks such as Pest, Pint, PHPStan/Larastan, ESLint, Prettier, TypeScript, Rector, and builds. These tools aren't installed or run blindly: use the project's commands, safe test data, and check/fix permissions. A story with missing required checks stays open.

See the [story example](docs/usage.md#stories-tasks-and-done) and [quality-check guide](skills/artisan-verify/references/quality-checks.md).

## Framework ownership

| Project | Framework guidance | Artisan's role |
| --- | --- | --- |
| PHP Laravel | Installed Boost guidelines, package skills, and version-aware docs/tools | Plan, implement, and verify using that guidance |
| Laravel + Inertia + React | Boost/Inertia guidance, existing components and props/forms | Verify typed contracts and the full interaction within the monolith |
| Separate React/TypeScript frontend, including TanStack Start | Installed frontend guidance, router/query/form tools, and existing API contracts | Coordinate browser, SSR/proxy, and Laravel checks where present |

Artisan preserves existing instructions and avoids competing framework skill names. Other frameworks are outside the current maintained focus; deferred support is tracked in [future work](docs/future-work.md).

## Frontend quality and security

`artisan-ui` and `artisan-best-practices` cover typed props/state, React hooks and effects, existing form/query tools, accessibility, UI states, and Laravel response/Inertia prop contracts. `artisan-verify` uses the project's actual typecheck, lint, component, and browser commands. Reuse existing generated types and runtime schemas; installation does not add libraries, enable strict TypeScript, or make unchecked API responses safe.

`artisan-security` reviews server-side permissions, session/CSRF flows, SSR/API proxies, private data and caches, content/uploads, and payment callbacks where relevant. It uses framework guidance and scoped evidence, preserves approved policy, and keeps review-only requests read-only. A hidden UI control or TypeScript type does not replace server authorization. Installing a skill does not certify the application as secure.

For database work, `artisan-best-practices` covers N+1 queries, eager loading,
pagination, aggregates, and query-plan evidence. `artisan-api-endpoint` applies
REST conventions to REST APIs while respecting existing Inertia, GraphQL, or RPC
contracts. It also checks permissions, protected fields, and request limits.

First-run `artisan-setup` explains detected tools, existing framework guidance, missing coverage, and recommended skills. See [usage examples](docs/usage.md#frontend-quality-and-security).

## Skill catalog

| Skill | Purpose |
| --- | --- |
| `artisan-setup` | Orient a project, preserve framework guidance, and recommend a minimal local setup |
| `artisan-workflow` | Select a proportionate workflow and coordinate delivery |
| `artisan-plan` | Scope requirements, design choices, tasks, and checks |
| `artisan-execute` | Implement authorized tasks in dependency order |
| `artisan-tdd` | Demonstrate red, implement green, and refactor where useful |
| `artisan-e2e` | Test user journeys in the existing browser/E2E setup |
| `artisan-resume` | Reconcile local progress with current code |
| `artisan-investigate` | Explain behavior or diagnose a failure |
| `artisan-verify` | Choose and run appropriate checks; report evidence |
| `artisan-review` | Review a scoped change without applying repairs |
| `artisan-ui` | Deliver UI states using the installed framework guidance |
| `artisan-unslop` | Tighten writing without changing facts |
| `artisan-no-comments` | Remove redundant comments while preserving meaningful content |
| `artisan-best-practices` | Assess concrete quality issues using existing guidance |
| `artisan-security` | Review or harden Laravel/React trust boundaries with scoped evidence |
| `artisan-benchmark` | Check comparable, repeatable performance measurements |
| `artisan-deploy` | Prepare, run when authorized, and verify an existing release workflow |
| `artisan-api-endpoint` | Deliver a scoped API contract and endpoint |
| `artisan-auth-debug` | Trace authentication and authorization failures |
| `artisan-git` | Handle requested Git tasks using the project's conventions and operation-specific permissions |
| `artisan-tenant-setup` | Set up tenant-scoped data and check isolation |

## What installation changes

Project skills live in `.agents/skills` and/or the selected tool's discovery paths; the skills CLI manages those paths. Installation does not scaffold your app, configure hosting, deploy anything, or upload your customizations to this repository.

User-wide installation is an optional CLI capability, not the recommended setup here. "Global" means the installing user's account, not a public plugin. Local skill files are still sent as relevant context when you use a hosted AI provider. The skills CLI also has its own [telemetry settings](https://github.com/vercel-labs/skills#telemetry).

## Repository layout

- `skills/`: independently installable `SKILL.md` folders and supporting resources.
- `agents/`: optional role templates for fullstack, product, security, QA, DevOps, UI, and Git work.
- `specs/`: optional shared and role-specific templates, not a second required specification system.
- `docs/`: installation and usage guides.
- `.github/workflows/checks.yml`: skill discovery and project installation checks through the standard skills CLI.

## Make it yours

This is the setup I use for my own work. You may prefer different tools, skills, or workflows. Fork the repo and change it to fit how you build. Your changes can stay in your fork or in your project; you don't need to send them back here.

If you install from your fork, use your GitHub username in the install command so future installs and updates follow your version.

Have a suggestion or found something broken? [Open an issue](https://github.com/erinrugas/artisan-agents/issues) or [send a PR](https://github.com/erinrugas/artisan-agents/pulls). I'll review it and decide whether it fits this setup. See [CONTRIBUTING.md](CONTRIBUTING.md) for the checks.

If you find it useful, a star is appreciated.

## License

MIT. See [LICENSE](LICENSE).
