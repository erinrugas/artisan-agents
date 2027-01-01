---
name: artisan-security
description: >-
  Review or improve security in Laravel and React/TypeScript code: login, permissions, SSR/API proxies, uploads, private data, and webhooks. A review alone does not permit fixes.
---

# Review Security

Read project instructions, approved security/product decisions, and the relevant
code. Use installed framework guidance and docs for the right version, including
Boost for Laravel. This skill doesn't require role templates or other Artisan
skills.

## Set the scope

Identify the request, protected data or action, caller, and trusted server. Check
whether this is an Inertia app or a browser talking through a frontend server to
Laravel. Login, input validation, TypeScript checking, and authorization each do
a different job.

Use [the Laravel/React checklist](references/laravel-react.md) for the areas this
change touches. A small review doesn't need a full application audit. Keep existing
security libraries and controls; don't invent protocols or replace authentication.

A review stays read-only unless fixes are approved. For approved fixes, preserve
existing work and add useful regression checks. Don't change session lifetimes,
rate limits, permissions, or public-data policy because a checklist suggests
another default. Report conflicts with approved policy for a decision.

## Follow the controls

Trace relevant middleware, validation, policies or scoped queries, actions,
response data, frontend code, and caches. Check callers and tests before saying
that a control is missing; it may be enforced elsewhere.

A hidden button, page guard, hard-to-guess ID, signed URL, or valid payload alone
doesn't prove permission to read a record or change protected fields.

For each finding, explain the trigger, conditions, affected data/action, missing
control, impact, file location, and evidence. Separate reproduced failures,
code findings, and guesses. A pattern match or scanner severity alone doesn't
prove the issue can be exploited.

## Check the relevant failures

Use existing isolated tests and harmless data. Cover useful allowed and denied
cases: signed out, wrong owner/role/tenant, invalid input, expired/revoked session,
unsafe redirect, or repeated callback. Check returned data, state changes, file
access, and caches as well as status codes.

For browser or CSRF controls, check framework behavior and use existing browser
tests where needed. Normal Laravel tests may disable CSRF middleware.

Dependency audits are one source of evidence. Use the existing package manager
and lockfile, separate runtime/build/development exposure, and report blocked or
unrun checks. Don't automatically fix dependencies, install scanners, scan hosts,
load-test shared services, send real callbacks, reset data, or rotate credentials
as part of a review. Those actions need their own scope and permission.

Never print live secrets or copy private records into reports or reusable skills.
Use redacted evidence and made-up test data.

## Report findings

Put actionable findings first, ordered by impact, with a focused fix for each.
Separate defects from optional hardening. List checks run, remaining gaps, and
needed decisions. No findings doesn't certify the app as secure or replace an
independent review required by the project. Save a report only when allowed.
