---
name: artisan-best-practices
description: >-
  Review or improve Laravel, React, and TypeScript code using project conventions and installed framework guidance. Focus on real correctness, security, performance, and maintenance issues.
---

# Follow the Project's Practices

Read the task, actual code, project rules, and installed framework guidance.
Use Boost for Laravel and the project's React/Inertia/TanStack/TypeScript guidance.
Keep existing tools and architecture unless the task calls for a change.

A review gets findings without edits. For approved improvements, make focused
changes with a reason. A style pass isn't permission to redesign the application.

## Check what the change touches

- **Types and contracts:** model real states, narrow unknown values, and validate
  external input where needed. Reuse schemas/generated types. Check nullability,
  enums, pagination, and validation errors against Laravel responses or Inertia
  props. A cast or `fetch<T>` doesn't validate JSON. Don't add a schema library,
  enable strict mode everywhere, or introduce code generation for a minor cleanup.
- **React data flow:** keep state with its owner, derive values instead of syncing
  copies with effects, and follow hook dependencies. Reuse router/query/form
  tools. Keep caches scoped to the account/tenant and clear sensitive state on
  account changes. Add memoization or virtualization for a measured rendering or
  data-volume problem.
- **Security and data:** check server permissions, ownership/tenant isolation,
  sensitive fields, transactions, and repeated writes where relevant. UI guards
  aren't server authorization. Keep secrets out of props and hydration.
- **Runtime behavior:** follow the framework's request and concurrency model.
  Don't block async work, leak request data through long-lived services, or add
  shared state without a real need.
- **Queries and speed:** check relationship access in loops, resources, and
  accessors for N+1 queries. Bound result sizes, avoid unnecessary columns and
  counts, and measure repeated work. For Laravel database changes, read the
  [query checks](references/laravel-queries.md). Check the actual bottleneck before
  adding indexes, caches, queues, concurrency, or services.
- **Maintainability:** use current domain structure and clear names. Remove real
  duplication within scope; avoid wrappers and extra layers without a problem
  they solve.
- **Checks:** test useful behavior with existing tools. Types, lint, and a build
  each prove different things; they don't establish a complete user journey.

Separate defects from optional style preferences. Show the relevant code or rule
and explain its effect. If the current approach works and has no material issue,
say so instead of inventing a refactor.

For changes, rerun the affected checks. For a review, state the evidence and gaps.
Keep approved product decisions and existing permissions for dependencies and
releases. A preference isn't automatically a release requirement.
