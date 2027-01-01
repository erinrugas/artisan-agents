# Laravel query checks

Use the installed Laravel version's docs and the project's query tools. Apply
these checks to the affected path; a query change doesn't require a database audit.

## Find repeated queries

Trace the query through actions, loops, accessors, API Resources, Inertia props,
and serialization. Relationship access and per-record count/existence calls can
issue queries after the controller has finished building the result.

Load the relationships the response needs with existing eager-loading patterns.
Use aggregate queries such as `withCount` or `withExists` when only a count or flag
is needed. A relationship method inside a loop can still query even if the relation
was eager-loaded. Keep tenant and authorization scopes on related data.

Use conditional resource fields such as `whenLoaded` when they fit the response
contract. Do not make required response fields disappear just to lower a query
count, or eager-load every relation and create a memory or data-exposure problem.

## Bound the work

- Use the project's pagination contract and validate/cap client-selected page
  sizes. Apply filtering and sorting in the database when appropriate; fetching
  everything and slicing a collection still performs the full read.
- Select needed columns while keeping keys required for relationship hydration,
  serialization, and the client contract. Check whether totals or repeated counts
  are needed before calculating them.
- For large background jobs or exports, consider the existing `chunkById` or
  `lazyById` approach. Account for concurrent changes, ordering, retries, and
  transaction requirements; do not replace a paginated HTTP response with a job
  unless the task calls for it.
- Read the query plan for a demonstrated slow filter, join, or sort. Consider
  existing indexes, data distribution, and write cost before proposing an index.
  Use safe local data; `EXPLAIN ANALYZE` executes the statement and is not a
  read-only inspection for arbitrary SQL.

## Verify the result

Use the existing test harness and query logging/profiler on isolated data. Compare
one record with several records that exercise different related records; check
whether database work grows once per item. Account for normal pagination/count
queries rather than imposing one global query budget.

Verify the serialized response and access boundaries as well as query count.
Measure timing, rows, memory, and payload size where relevant; fewer queries alone
is not proof of a faster endpoint. Reuse existing lazy-loading detection in tests
or development if available. Adding a global production setting is a separate
behavior change, not a routine query fix.

Keep cache keys scoped to the actual user/tenant and filters, and verify
invalidation after writes. A cache hit can hide an N+1 problem; measure the
underlying query path too. Preserve approved cache and freshness policies.
