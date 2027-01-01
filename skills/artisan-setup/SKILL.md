---
name: artisan-setup
description: >-
  Look through a project before using Artisan. Identify the stack, existing instructions and skills, available checks, and a small useful skill selection. Use for first-run setup or onboarding.
---

# Get to Know a Project

Start by reading. This setup is about using coding-agent skills in the project;
it doesn't mean building an app or configuring external services.

## Read what is already there

Check project instructions, manifests, lockfiles, scripts, and installed skills.
Find the relevant requirements, plans, and approved decisions. Use the existing
source for product terms and policy instead of starting a second spec system.
Look for the current issue/story format, acceptance criteria, ready/done rules,
and where tasks and QA evidence are kept. Report these without creating tickets
or a sprint board.

Identify Laravel, React, and TypeScript from files. Keep Boost guidance and package
skills. Tell an Inertia app apart from separate Laravel and React apps, including
TanStack Start where present. Don't assume SSR or invent a service split. If the
stack is outside Artisan's documented focus, explain that limit rather than claim
support or apply Laravel commands to it.

Find the current UI, router, query, form, validation, and test tools. Check
TypeScript settings and existing generated types/schemas. Say what guidance is
installed and what is missing. Don't replace working tools, install libraries,
or change compiler settings automatically.

Find actual test, lint, and build commands and where to run them. Check runtime
and dependency needs. List missing setup or isolated test services as blockers.
Include installed Pest/PHPUnit, Pint, Rector, PHPStan/Larastan, frontend lint/types,
and E2E/browser tools. Check their configuration and wrappers rather than assuming
every project has them or uses their default commands.
Only run checks within scope and a confirmed isolated environment. Installation
alone doesn't prove tests pass. Don't read or copy credentials for this report.

## Recommend a small starting set

Use the user's chosen coding tool and workflow. A general starting set is
`artisan-workflow`, `artisan-verify`, and `artisan-review`. Suggest planning, TDD,
or domain skills only where useful. Explain what framework skills already cover;
the whole Artisan catalog isn't required.

For frontend work, consider `artisan-ui` and `artisan-best-practices`. For a
security review or sensitive login, permission, proxy, upload, or payment change,
consider `artisan-security`. Explain that types don't replace runtime validation
or server permissions, and installing a skill doesn't certify security.
For user journeys and browser regression work, consider `artisan-e2e` while
keeping any existing project-specific E2E skill authoritative.

Ask only about important choices the project and existing instructions cannot
settle. Don't impose a tracker, branching model, glossary, ADR folders, or extra
routine approvals.

## Change only what was requested

An orientation-only request gets a report with no edits. If local configuration
is requested, use the coding tool's supported project paths. Preserve existing
files, symlinks, settings, and generated Boost blocks.

Add a short routing note only when requested or allowed. Prefer an existing
user-owned section and link to current requirements. Don't replace root
instructions or duplicate framework skills.

Don't create Git remotes, issues, labels, or hosted resources; install application
dependencies; reset data; or deploy as part of setup. Those are separate tasks.
Local skill files can still be sent as context to a hosted model; installing them
locally doesn't make inference offline or publish the files to other users.

Finish with the stack and source files, useful skills, any changes made, and one
concrete first task. Separate commands you found from checks you actually ran.
