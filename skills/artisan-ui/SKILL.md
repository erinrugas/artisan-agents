---
name: artisan-ui
description: >-
  Build or improve a page, component, form, or interaction in Laravel, React, and TypeScript projects. Use existing frontend tools, typed contracts, accessible states, and relevant checks.
---

# Build a UI Change

Read the project's UI rules, existing components, and the requested behavior.
Reuse its design system. No Artisan spec templates are required.

## Workflow

1. **Check the stack.** Read manifests and nearby components. Use installed
   React/Inertia/TanStack skills and version-matched Boost docs where available.
   Know whether data comes from Inertia props, an API, or an SSR server function.
2. **Match the contract.** Use existing Laravel resources, generated types, and
   runtime schemas. Model state, events, null values, and optional fields clearly.
   Don't hide a server/client mismatch with a cast or unexplained `any`.
3. **Build the interaction.** Cover relevant loading, empty, validation, error,
   and success states. Check labels, keyboard focus, and landmarks. Follow the
   current component and layout patterns.
4. **Check it.** Run relevant project type/lint and component checks. Exercise
   the interaction with existing browser/device tools and follow required project
   tests. Report states and environments you couldn't test.

Link checks to the story's acceptance criteria where present. For user journeys,
cover the main interaction and important refusal or error through the existing
E2E/browser setup. Use `artisan-e2e` if installed or follow the project's own skill.
A component render doesn't prove the complete browser/API flow.

## React and data

Keep state with its owner. Calculate values during render when possible; use
effects to sync with external systems, with the right dependencies and cleanup.
Don't copy query/router-owned server data into local state without a reason.

Use the existing router, query, and form tools for loading, writes, cancellation,
errors, and invalidation. Scope query keys to the right account or tenant and
prevent private cache reuse after logout or account changes.

Keep business rules on the server where they belong. A typed response doesn't
validate untrusted JSON, and hiding a button doesn't enforce permissions. Check
server validation, authorization, and the existing CSRF flow for cookie-based
writes; neither TypeScript nor CORS replaces them.

## Keep private data private

Keep credentials and server-only imports out of browser code, public environment
variables, serialized props, and SSR hydration. Use React's normal escaping for
untrusted content and review deliberate HTML/URL handling.

Keep components small enough to work with and test. Don't add a design system,
state library, type generator, validator, or test harness just for this workflow.
