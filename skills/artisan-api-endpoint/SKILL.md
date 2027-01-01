---
name: artisan-api-endpoint
description: >-
  Add or extend an API endpoint, including its contract, validation, permissions, response, and tests. Follow the project backend and client conventions.
---

# Build an API Endpoint

Read project instructions and the existing API contract. Use actual code and
installed framework guidance; Artisan spec templates aren't required.

## Workflow

1. **Check the backend and clients.** Use Boost docs for the installed Laravel
   version where available. Follow current route, Form Request, policy,
   Action/service, and API Resource patterns. Reuse client types or generated
   contracts where present.
2. **Define the contract.** Agree on the path/method, authentication, permissions,
   accepted input, validation errors, pagination/filtering, and response shape
   before implementation. Preserve existing clients or agree on a migration.
3. **Implement within scope.** Keep controllers thin and business rules in their
   existing place. Don't add layers just to match a template. Check ownership
   and permissions on the server. Valid input isn't permission to change roles,
   owners, payment status, or other protected fields.
4. **Test the behavior.** Cover relevant success, invalid-input, and denied-access
   cases using current fixtures and test commands. Include another owner/tenant's
   record and protected write fields when relevant. Check affected clients too.

## Match the API style

For a REST API, use resource-oriented routes, appropriate HTTP methods and status
codes, and the project's naming/versioning conventions. Reads through GET/HEAD
must not perform business writes. Distinguish creation, replacement/partial
updates, deletion, and domain actions according to the existing contract. Return
consistent validation errors and pagination metadata; a 204 response has no body.
Preserve safe retry/idempotency behavior where the operation requires it.

Follow the project's Inertia, GraphQL, RPC, or server-function contract when that
is the architecture. Do not add a REST layer or rename established routes just to
satisfy this skill. For a new standalone HTTP API with no chosen style, prefer
REST conventions and settle important contract choices before implementation.

## Keep database work and inputs bounded

Check loops, accessors, and response serialization for N+1 queries. Load only
needed relationships; use database aggregates when only counts/flags are needed.
Validate and cap page sizes, batch sizes, and expensive filter/include options.
Allowlist sortable columns and dynamic query identifiers; bind query values.
Do not load all rows before paginating in memory or expose arbitrary relationships.
Use the project's query tools to check multiple records and verify the response
and access scopes as well as query count.

Check object and action permissions on the server, constrain writable fields,
and expose only intended response fields. Keep the established authentication,
CSRF, and rate-limit policies. For expensive operations, check existing request,
upload, execution, and abuse limits rather than inventing universal thresholds.

Report tests run and any untested integration. Follow project permissions for
data, dependencies, Git, and releases.
