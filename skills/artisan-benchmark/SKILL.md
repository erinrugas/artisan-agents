---
name: artisan-benchmark
description: >-
  Compare performance using the same work, correct results, comparable settings, and repeatable measurements. Use before claiming a speedup or choosing an optimization.
---

# Measure a Performance Change

State the question and useful metric: response time, throughput, memory, cost,
or another result the user cares about. Check where timing starts and ends and
whether the work finishes inside that measurement. Use existing tools; don't
install another stack just to get a number.

## Make the comparison fair

Record versions, build mode, hardware/resources, workload, concurrency, cache
state, and relevant settings. Compare suitable production builds with similar
limits. Keep environment and data differences visible; a dev server and an
optimized build don't establish which architecture is better.

Check outputs and side effects as well as speed. Count failures, timeouts,
retries, and rejected requests. A fast empty response or permission failure isn't
a faster working feature. Check the load generator and competing work too.

For Laravel query changes, compare query count/time, result size, payload, and
memory on representative isolated data. Exercise serialization and several
records with different relationships so N+1 queries are visible. Separate warm
cache results from the underlying database path and keep permission checks in
the measured operation. Query count alone is not a latency measurement.

## Run and interpret

Collect enough comparable runs to see warmup and variation. Alternate versions
where useful. Report units, sample count, a useful summary such as median/range,
and what was excluded. Label a requested single-run estimate as one run, not a
reliable win.

Profile separately if instrumentation changes the timings. Connect a measured
slow part to the full operation users wait for. If noise, configuration, data,
or errors could explain the result, call it inconclusive and name the next check.

## Keep the scope

Don't load-test shared staging/production, create real transactions, or change
user data without permission. Follow the benchmark environment and cleanup rules.
Save raw results only where allowed.

Report measurements, correctness checks, likely bottlenecks, and limits. Don't
claim a whole-app speedup from one component or add infrastructure because a
small benchmark improved.
