# bullmq pack (v6)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for [`bullmq`](https://www.npmjs.com/package/bullmq),
pinned to **bullmq 6.7.16** (upstream `taskforcesh/bullmq` commit
`ee008a781fbed509c7ae3392f196eff5acde1b1a`, repo root — blob paths are
`src/classes/...`, `tests/...`, `docs/gitbook/changelog.md`, `package.json`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository; every best practice cites an archived official
BullMQ page (JavaScript/TypeScript pages only — BullMQ Pro pages and the
Python/.NET/Elixir/Go/PHP/Rust docs are not used for assertions) or a pinned
source blob. See [evidence.md](evidence.md) for the rule ledger, the synthetic
smoke cases and Engine Gaps, and [sdk-contracts.md](sdk-contracts.md) for the
full contract inventory.

## Deterministic rules (17: 14 blocking, 3 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| BULLMQ-001 | manifest `engines.node` | no | Consumer Node engine range must overlap `>=14.18.0` (`package.json#L22-L24`). |
| BULLMQ-002 | `new Queue(name)` arg 0 | yes | Queue name must be given; an empty or missing name throws `Queue name must be provided` (`queue-base.ts#L90-L92`). |
| BULLMQ-003 | `new Worker(name, ...)` arg 0 | yes | Worker name must be given (same `QueueBase` throw) — and must match the producer's queue name. |
| BULLMQ-004 | `new QueueEvents(name)` arg 0 | yes | QueueEvents name must be given (same `QueueBase` throw). |
| BULLMQ-005 | instance `Queue#add` arg 2 | yes | `debounce` job option removed in v6; passing it throws `Debounce option has been removed. Use deduplication option instead`. |
| BULLMQ-006 | instance `Queue#add` arg 2 | yes | Not more than one truthy value of `removeDependencyOnFailure`, `failParentOnFailure`, `continueParentOnFailure`, `ignoreDependencyOnFailure`; `false` is accepted. |
| BULLMQ-007 | instance `Queue#add` arg 2 | yes | `priority`, when truthy, must be an integer `<= 2097151` (no floats, no overflow). |
| BULLMQ-008 | instance `Queue#add` arg 2 | no | `repeat` job option removed in v6 (it is ignored: the job runs once) together with the `Repeat` class and the repeatable-job APIs. |
| BULLMQ-009 | instance `Queue` member calls | yes | `getRepeatableJobs()`, `removeRepeatable()`, `removeRepeatableByKey()` removed in v6 (`prohibit`). |
| BULLMQ-010 | instance `Worker#resume` | no | `Worker#resume()` is async in v6; a bare call resumes the worker but does not wait for it (`requireAwait`). |
| BULLMQ-011 | `new Repeat(...)` | yes | `Repeat` class removed in v6 (`prohibit`). |
| BULLMQ-012 | instance `Queue#upsertJobScheduler` arg 1 | yes | `pattern` and `every` cannot both be truthy. |
| BULLMQ-013 | instance `Queue#upsertJobScheduler` arg 1 | yes | At least one of `pattern` / `every` is required (`atLeastOnePresent`). |
| BULLMQ-014 | instance `Queue#upsertJobScheduler` arg 1 | yes | `immediately` and `startDate` cannot both be truthy. |
| BULLMQ-015 | instance `Job#discard` | yes | `Job#discard()` removed from the Node.js API in v6 (`prohibit`); throw `UnrecoverableError` instead. |
| BULLMQ-016 | instance `Queue#add` arg 2 | yes | The remaining combinations of the four flags of BULLMQ-006. |
| BULLMQ-017 | instance `Queue#add` arg 2 | yes | The remaining combinations of the four flags of BULLMQ-006. |

## Best practices (47 across 8 topics)

`core` renders inline in `guides/bullmq.md`; the other seven topics render as
`guides/bullmq/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives exact option names, exact error messages, event names,
a `checklist`, and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 6 | Explicit `connection` everywhere, `maxRetriesPerRequest: null`, no ioredis `keyPrefix`, `maxmemory-policy=noeviction` + AOF, queue naming, v5→v6 repeatable-job migration. |
| redis-configuration | 6 | Fail-fast producers vs reconnecting workers, `error` listeners, Redis Cluster hash tags, ioredis/peer adapters + `RedisConnection.clientFactory`, `getBackend()` escape hatches, PostgreSQL backend + migrations. |
| queues-and-jobs | 6 | `removeOnComplete`/`removeOnFail` retention, no secrets in job data + `sizeLimit`, custom `jobId` idempotency rules, `defaultJobOptions`, idempotent/atomic processors, priority range semantics. |
| workers-and-concurrency | 7 | Processor vs manual fetching, `concurrency` + sandboxed processors, lock renewal / stalled jobs, `waitUntilReady()` → void, Worker events vs `QueueEvents`, manual lock/token handling, metrics. |
| retries-and-backoff | 5 | `attempts` + fixed/exponential backoff, `jitter` 0..1, custom `backoffStrategy`, `UnrecoverableError`, throwing `Error` objects and control-flow errors. |
| deduplication-and-rate-limits | 6 | `debounce` → `deduplication`, simple/throttle/debounce modes, `keepLastIfActive`, `removeDeduplicationKey` + `deduplicated` event, worker `limiter` + `RateLimitError`, global concurrency/rate limit. |
| flows-and-schedulers | 6 | `FlowProducer` trees + `getChildrenValues()`, exclusive dependency-failure flags, `upsertJobScheduler` option rules, `tz: 'UTC'` and `endDate` rules, no deduplication on flow nodes, `getFlow()` bounds + `queuesOptions`. |
| graceful-shutdown | 5 | SIGINT/SIGTERM `worker.close()`, close ordering (worker → queue/QueueEvents → shared client), pause/drain/obliterate behaviour, awaited async lifecycle methods, process-level error handlers. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists **64 real runtime/API contracts**:
41 runtime validation contracts verified in `src/` (rows 1–41), 18 v6 breaking
changes and removals from `docs/gitbook/changelog.md#L437-L452` plus the v5→v6 migration
guide (rows 42–59), and 5 behavioral/lifecycle contracts (rows 60–64) — each
with a real code pattern, failure severity, and a pinned permalink. The
inventory is engine-independent: nothing was dropped because of current engine
limits.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/bullmq.md` before editing source files. Read the relevant
`guides/bullmq/<topic>.md` before working in that area.
