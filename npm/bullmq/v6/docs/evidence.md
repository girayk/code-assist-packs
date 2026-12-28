# bullmq v6 evidence ledger

Pinned release: **bullmq 6.7.16**. Upstream: `taskforcesh/bullmq`, commit
`ee008a781fbed509c7ae3392f196eff5acde1b1a` (matches the npm `gitHead`), repo
root — so blob paths are `src/classes/...`, `tests/...`, `docs/gitbook/changelog.md`,
`package.json`. All `blob/<SHA>` URLs below were checked against a local clone
at that exact commit; line anchors are within the cited file's length. Every
`docs.bullmq.io` URL in `pack.json` is the verbatim `url:` of an archived
official page under the package archive, and every claim was checked against
that archived page text (JavaScript/TypeScript pages only: `docs/guide/...`,
`docs/patterns/...`, plus the pinned repo markdown `docs/gitbook/...`).

Also verified with **6.9.3** (upstream commit `4c918c5ec9df24d1c0f8d2331015b53d40f4bace`, the
`v6.9.3` tag commit and npm `gitHead`): 13 of the 14 blocking rules are pinned in the
[6.9.3 release](../releases/6.9.3.json). BULLMQ-009 and BULLMQ-011 cite the changelog at its
new lines with the v5-to-v6 migration guide as their contract. BULLMQ-015 (`Job#discard`)
has no second proof in this release, so it is not listed and stays advisory for 6.9.3.

## Deterministic rule evidence

| Rule | Status | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- | --- |
| BULLMQ-001 | Hold | `package.json#L22-L24` (`"engines": { "node": ">=14.18.0" }`) | — (manifest requirement) | The declared consumer engine range must overlap `>=14.18.0`. Note the CHANGELOG 6.0.0 bullet (`docs/gitbook/changelog.md#L439-L439`) says 14.17.0 — `package.json` is what npm enforces, so the rule uses `>=14.18.0`. |
| BULLMQ-002 | Reproduced | `src/classes/queue-base.ts#L90-L92` | `tests/queue.test.ts#L299-L309` | `new Queue('')` throws `Queue name must be provided`; the check lives in the shared `QueueBase` constructor. |
| BULLMQ-003 | Reproduced | `src/classes/queue-base.ts#L90-L92` | `tests/queue.test.ts#L299-L309` | `new Worker('')` throws the same `Queue name must be provided` (Worker extends QueueBase). |
| BULLMQ-004 | Reproduced | `src/classes/queue-base.ts#L90-L92` | `tests/queue.test.ts#L299-L309` | `new QueueEvents('')` throws the same `Queue name must be provided`. |
| BULLMQ-005 | Reproduced | `src/classes/job.ts#L1399-L1408` | `tests/job.test.ts#L202-L210` | Presence of the `debounce` key on job options throws `Debounce option has been removed. Use deduplication option instead`; the same guard exists for scheduler templates at `src/classes/job-scheduler.ts#L161-L169`. |
| BULLMQ-006 | Reproduced | `src/classes/job.ts#L1334-L1360` | `tests/job.test.ts#L133-L170` | `removeDependencyOnFailure`, `failParentOnFailure`, `continueParentOnFailure`, `ignoreDependencyOnFailure` are filtered for truthiness; more than one throws `The following options cannot be used together: <list>`. A `false` flag is accepted. One check covers one flag against the others, so BULLMQ-016 and BULLMQ-017 cover the remaining combinations. |
| BULLMQ-007 | Reproduced | `src/classes/job.ts#L1377-L1385` | `tests/job.test.ts#L172-L190` | When `priority` is truthy: non-integer throws `Priority should not be float`, value `> 2097151` (`PRIORITY_LIMIT`) throws `Priority should be between 0 and 2097151`. `priority: 0` is valid and skips both checks. |
| BULLMQ-008 | Hold (advisory) | `docs/gitbook/changelog.md#L438-L438` | — (removal has no unit test) | The `repeat` option on `Queue#add`/`Queue#addBulk`, the `Repeat` class and `getRepeatableJobs`/`removeRepeatable`/`removeRepeatableByKey` are removed in v6 (`docs/gitbook/changelog.md#L438`, migration guide). The `repeat` option itself is ignored: `add()` succeeds and the job runs once, so the rule is advisory. v6 raises an error only for repeatable keys in the old `name:id:endDate:tz:pattern` form; hashed keys written by 5.81.6 are processed without an error. |
| BULLMQ-009 | Reproduced | `docs/gitbook/changelog.md#L437-L438` | — (removal) | `Queue#getRepeatableJobs`, `Queue#removeRepeatable`, `Queue#removeRepeatableByKey` no longer exist; use `getBackend()` for backend access and `upsertJobScheduler`/`getJobSchedulers`/`removeJobScheduler` for recurring jobs. |
| BULLMQ-010 | Hold (advisory) | `docs/gitbook/changelog.md#L440-L440` | — (signature change) | `Worker#resume()` returns `Promise<void>` in v6 (`src/classes/worker.ts#L1298-L1301`); a non-awaited call resumes the worker but does not wait for it, so the rule is advisory. |
| BULLMQ-011 | Reproduced | `docs/gitbook/changelog.md#L438-L438` | — (removal) | The `Repeat` class is no longer exported, so `new Repeat(...)` fails; use Job Schedulers. |
| BULLMQ-012 | Reproduced | `src/classes/job-scheduler.ts#L137-L141` | `tests/job_scheduler.test.ts#L3357-L3366` | Both `pattern` and `every` throws `Both .pattern and .every options are defined for this repeatable job` (the same guard also exists in `getNextMillis`, `src/classes/job-scheduler.ts#L553-L558`). |
| BULLMQ-013 | Reproduced | `src/classes/job-scheduler.ts#L143-L147` | `tests/job_scheduler.test.ts#L3368-L3372` | Neither `pattern` nor `every` throws `Either .pattern or .every options must be defined for this repeatable job`. |
| BULLMQ-014 | Reproduced | `src/classes/job-scheduler.ts#L149-L153` | `tests/job_scheduler.test.ts#L3374-L3385` | `immediately` together with `startDate` throws `Both .immediately and .startDate options are defined for this repeatable job`. (`immediately` + `every` only logs a `console.warn`, `#L155-L159`, and is deliberately not a rule.) |
| BULLMQ-015 | Reproduced | `docs/gitbook/changelog.md#L447-L447` | — (removal) | `Job#discard()` was removed from the Node.js API in v6; throw `UnrecoverableError` from the processor instead. |
| BULLMQ-016 | Reproduced | `src/classes/job.ts#L1334-L1360` | `tests/job.test.ts#L133-L170` | Same contract as BULLMQ-006, next flag. |
| BULLMQ-017 | Reproduced | `src/classes/job.ts#L1334-L1360` | `tests/job.test.ts#L133-L170` | Same contract as BULLMQ-006, last pair. |

### Advisory vs blocking

The BullMQ pack has **3 advisory rules**: the `engines.node` manifest rule
(BULLMQ-001), which only compares declared version ranges, the ignored `repeat`
option (BULLMQ-008) and the bare `worker.resume()` (BULLMQ-010), which both run
without an error. The other 14 deterministic rules are blocking; each failure was
reproduced with 6.7.16.
The reasons they can all block while the Stripe pack's cannot:

- Every validation rule targets a *certain failure on a literal or object
  literal* that the engine resolves reliably: a synchronous throw for the
  constructor's arg 0 literal (rules 002–004), a rejected promise for the `add()`
  options object (005–007, 016, 017) and the `upsertJobScheduler()` repeat-options
  object (012–014).
- The removal rules (009, 011, 015) are removals, not conditionals — if the
  member is called, it cannot work.
- Rules that *cannot* be expressed without false positives were deliberately not
  shipped as rules and are documented here and in
  [sdk-contracts.md](sdk-contracts.md) instead; see Engine Gaps below.

## Synthetic examples (verified by the smoke harness)

All 23 harness cases pass (`23 cases, 0 failed`). Cases were run against
`.build/engine.js` through the pack; the "Result" column is the exact rule-ID
list the harness observed.

| Case | Snippet (essence) | Expected | Result |
| --- | --- | --- | --- |
| empty queue name | `new Queue('', { connection: { host: 'localhost' } })` | `["BULLMQ-002"]` | PASS `["BULLMQ-002"]` |
| valid queue | `new Queue('emails', { connection: ... })` | `[]` | PASS `[]` |
| empty worker name | `new Worker('', async () => {}, { connection: ... })` | `["BULLMQ-003"]` | PASS `["BULLMQ-003"]` |
| empty queue events name | `new QueueEvents('', { connection: ... })` | `["BULLMQ-004"]` | PASS `["BULLMQ-004"]` |
| debounce option | `queue.add('send', {...}, { debounce: { id: 'legacy' } } as any)` | `["BULLMQ-005"]` | PASS `["BULLMQ-005"]` |
| exclusive failure flags | `queue.add('send', {}, { removeDependencyOnFailure: true, failParentOnFailure: true })` | `["BULLMQ-006"]` | PASS `["BULLMQ-006"]` |
| priority float | `queue.add('send', {}, { priority: 1.5 })` | `["BULLMQ-007"]` | PASS `["BULLMQ-007"]` |
| priority too large | `queue.add('send', {}, { priority: 2097152 })` | `["BULLMQ-007"]` | PASS `["BULLMQ-007"]` |
| priority zero valid | `queue.add('send', {}, { priority: 0, removeOnComplete: 100 })` | `[]` | PASS `[]` |
| repeat option removed | `queue.add('send', {}, { repeat: { every: 1000 } } as any)` | `["BULLMQ-008"]` | PASS `["BULLMQ-008"]` (advisory) |
| legacy repeatable api | `queue.getRepeatableJobs()` | `["BULLMQ-009"]` | PASS `["BULLMQ-009"]` |
| bare resume | `worker.resume()` (not awaited) | `["BULLMQ-010"]` | PASS `["BULLMQ-010"]` (advisory) |
| awaited resume | `await worker.resume()` | `[]` | PASS `[]` |
| new Repeat | `new Repeat('every', 1000)` | `["BULLMQ-011"]` | PASS `["BULLMQ-011"]` |
| scheduler pattern and every | `queue.upsertJobScheduler('daily', { every: 1000, pattern: '0 0 * * *' })` | `["BULLMQ-012"]` | PASS `["BULLMQ-012"]` |
| scheduler valid pattern | `await queue.upsertJobScheduler('daily', { pattern: '0 0 * * *' }, { name: 'send' })` | `[]` | PASS `[]` |
| scheduler missing schedule | `queue.upsertJobScheduler('daily', {})` | `["BULLMQ-013"]` | PASS `["BULLMQ-013"]` |
| scheduler immediately and startDate | `queue.upsertJobScheduler('daily', { every: 1000, immediately: true, startDate: new Date() })` | `["BULLMQ-014"]` | PASS `["BULLMQ-014"]` |
| job discard | `job.discard()` on a `new Job(queue, 'send', {})` | `["BULLMQ-015"]` | PASS `["BULLMQ-015"]` |
| engines `^14.17.0` overlaps `>=14.18.0` | manifest `engines.node: "^14.17.0"` | `[]` (valid) | PASS `[]` |
| engines `>=16` | manifest `engines.node: ">=16"` | `[]` | PASS `[]` |
| job discard via annotated param (inapplicable by design) | `function done(job: Job) { job.discard(); }` | `[]` | PASS `[]` — see Gap #2 |
| removed `Queue.client` property read (no instance site) | `export const c = queue.client;` | `[]` | PASS `[]` — see Gap #1 |

## Best-practice source verification

Every `bestPractices` entry cites either a pinned blob permalink or the verbatim
URL of an archived official page. Claims and the page/blob that carries them:

| Claim | Verified page / blob |
| --- | --- |
| `connection` option on every class; Worker requires one; `{ connection: {} }` for defaults | https://docs.bullmq.io/guide/connections.md |
| BullMQ duplicates blocking connections internally; client must support `duplicate()` | https://docs.bullmq.io/guide/connections.md |
| `maxRetriesPerRequest: null` must be `null` for workers; default `retryStrategy` `Math.max(Math.min(Math.exp(times), 20000), 1000)` | https://docs.bullmq.io/guide/going-to-production.md · https://docs.bullmq.io/guide/connections.md |
| ioredis `keyPrefix` incompatible → use BullMQ `prefix` | https://docs.bullmq.io/guide/connections.md · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/redis-connection.ts#L249-L253 |
| `maxmemory-policy=noeviction`; AOF persistence; SIGINT/SIGTERM shutdown; auto job removal; clear-text job data; unhandled exceptions | https://docs.bullmq.io/guide/going-to-production.md |
| v6 removals (`repeat`, `Repeat`, `getRepeatableJobs`/`removeRepeatable`/`removeRepeatableByKey`), `repeat.utc` → `tz: 'UTC'`, `debounce` → deduplication, telemetry changes, async `resume`, min Node | https://docs.bullmq.io/guide/migrations/migrate-from-v5-to-v6.md |
| `enableOfflineQueue: false` to fail fast when Redis is down | https://docs.bullmq.io/patterns/failing-fast-when-redis-is-down.md |
| Redis Cluster needs a `{hash-tag}` prefix or braced queue name | https://docs.bullmq.io/patterns/redis-cluster.md |
| ioredis/node-redis/Bun/Valkey Glide adapters, `RedisConnection.clientFactory`, `getBackend()`, removed `client` getter | https://docs.bullmq.io/guide/connections.md |
| PostgreSQL backend: `createPostgresBackend`, `withBackend`, `setDefaultBackendFactory`, `runMigrations`, `bullmq` schema, pool ownership | https://docs.bullmq.io/guide/postgresql.md |
| `removeOnComplete`/`removeOnFail` (boolean, count, `{ age, count }`), lazy removal, removed jobs stop blocking a `jobId` | https://docs.bullmq.io/guide/queues/auto-removal-of-jobs.md |
| `sizeLimit` throw message; job data stored in clear text | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1341-L1349 · https://docs.bullmq.io/guide/going-to-production.md |
| `jobId` uniqueness + `duplicated` event; failed jobs keep their id when `removeOnFail: false` | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/guide/jobs/job-ids.md · https://docs.bullmq.io/patterns/throttle-jobs.md |
| Job id value constraints (`0`, `0:`, integers, `:`) | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue.ts#L375-L379 · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1362-L1375 |
| `defaultJobOptions` inheritance | https://docs.bullmq.io/guide/retrying-failing-jobs.md · https://docs.bullmq.io/guide/job-schedulers.md |
| Idempotent, atomic job design | https://docs.bullmq.io/patterns/idempotent-jobs.md |
| Priority range 1..2097151, lower = higher, `0` = no explicit priority | https://docs.bullmq.io/guide/architecture.md · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385 |
| `autorun: false` + `run()`; progress via `job.updateProgress`; `completed`/`failed`/`progress` events | https://docs.bullmq.io/guide/workers.md |
| `concurrency` for async work, sandboxed processors, `useWorkerThreads` | https://docs.bullmq.io/guide/workers/concurrency.md · https://docs.bullmq.io/guide/workers/sandboxed-processors.md |
| Worker option defaults (`lockDuration` 30000, `stalledInterval` 30000, `maxStalledCount` 1, `drainDelay` 5, `concurrency` 1, `autorun` true, `lockRenewTime = lockDuration/2`) | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/worker.ts#L303-L345 |
| Stalled jobs, lock renewal, CPU-bound processors | https://docs.bullmq.io/guide/workers/stalled-jobs.md |
| `waitUntilReady()` mainly for tests and now `void` | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/worker.ts#L557-L566 · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L437-L437 |
| Local Worker events vs `QueueEvents` streams, ~10000 event auto-trim, `streams.events.maxLen`, `queue.trimEvents` | https://docs.bullmq.io/guide/events.md |
| Manual processing: `getNextJob(token)`, `moveToCompleted`/`moveToFailed`, `extendLock`, `startStalledCheckTimer`, `lockDuration` 30 s | https://docs.bullmq.io/patterns/manually-fetching-jobs.md |
| Metrics `maxDataPoints`, `MetricsTime`, `queue.getMetrics`, ~120 KB per queue for 2 weeks | https://docs.bullmq.io/guide/metrics.md |
| `attempts`, fixed/exponential formulas, `jitter` 0..1, custom `backoffStrategy` (0 = requeue, -1 = stop), unknown-type throw | https://docs.bullmq.io/guide/retrying-failing-jobs.md · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/backoffs.ts#L69-L80 |
| `UnrecoverableError`, `attemptsMade` vs `attemptsStarted`, `RateLimitError` does not consume attempts | https://docs.bullmq.io/patterns/stop-retrying-jobs.md |
| `Job#discard()` removed → `UnrecoverableError` | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L447-L447 |
| Deduplication simple/throttle/debounce modes, `keepLastIfActive`, `removeDeduplicationKey`, `getDeduplicationJobId`, `deduplicated` event | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/guide/jobs/deduplication.md · https://docs.bullmq.io/patterns/deduplication.md |
| Deduplication option surface (`id`, `ttl`, `extend`, `replace`, `reschedule`, `keepLastIfActive`) | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/types/deduplication-options.ts#L4-L49 |
| Deduplication not allowed in scheduler templates; trigger-job pattern | https://docs.bullmq.io/patterns/deduplication.md |
| Worker `limiter` is global, `worker.rateLimit()` + `RateLimitError`, `getRateLimitTtl`, `removeRateLimitKey`, group keys removed in v3 | https://docs.bullmq.io/guide/rate-limiting.md |
| Global concurrency / global rate limit APIs | https://docs.bullmq.io/guide/queues/global-concurrency.md · https://docs.bullmq.io/guide/queues/global-rate-limit.md |
| `FlowProducer.add`, `getChildrenValues`, `getDependencies`, `getDependenciesCount`, `waiting-children` | https://docs.bullmq.io/guide/flows.md |
| `failParentOnFailure` lazy `UnrecoverableError: child {childKey} failed` | https://docs.bullmq.io/guide/flows/fail-parent.md |
| `continueParentOnFailure`, `removeUnprocessedChildren`, `getIgnoredChildrenFailures` | https://docs.bullmq.io/guide/flows/continue-parent.md |
| `ignoreDependencyOnFailure` / `removeDependencyOnFailure` semantics | https://docs.bullmq.io/guide/flows/ignore-dependency.md · https://docs.bullmq.io/guide/flows/remove-dependency.md |
| `addBulk` not all-or-nothing; Node.js does not report rejections (#5191) | https://docs.bullmq.io/guide/flows/adding-bulks.md |
| `getFlow({ depth, maxChildren })`, `queuesOptions`, flow removal rules, locked job exception | https://docs.bullmq.io/guide/flows/get-flow-tree.md · https://docs.bullmq.io/guide/flows.md |
| `upsertJobScheduler`, `getJobScheduler(s)`, `removeJobScheduler`, scheduler `key`, reserved job ids | https://docs.bullmq.io/guide/job-schedulers.md · https://docs.bullmq.io/guide/job-schedulers/manage-job-schedulers.md |
| Scheduler `startDate`, `endDate`, `tz`, `limit`, `immediately` deprecation, `offset`, #5190 | https://docs.bullmq.io/guide/job-schedulers/repeat-options.md |
| `RepeatOptions` shape after v6 removals | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/interfaces/repeat-options.ts#L6-L67 |
| `endDate` must be in the future | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue.ts#L482-L486 |
| Graceful shutdown waits for active jobs (Node.js has no built-in timeout); `QueueScheduler` not needed since v2 | https://docs.bullmq.io/guide/workers/graceful-shutdown.md |
| Bun adapter wrapper must be closed through the wrapper, not the raw client (`ConnectionClosedError`) | https://docs.bullmq.io/guide/connections.md |
| `pause()` global vs `worker.pause(true)` local; active jobs finish | https://docs.bullmq.io/guide/workers/pausing-queues.md |
| `drain`, `clean`, `obliterate` (+ `{ force: true }`) and the PostgreSQL waiting-children note (#5189) | https://docs.bullmq.io/guide/queues/removing-jobs.md |
| Obliterate guard throws | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/redis-queue-backend.ts#L2246-L2251 |
| `Worker#pause` / `Worker#resume` are async; `QueueEvents#run()` twice throws | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/worker.ts#L1298-L1301 · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-events.ts#L353-L368 |
| Peer dependency surface for ioredis/node-redis/pg/bullmq-otel (all optional) | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L96-L101 |
| ioredis optional-load error and Redis minimum version 5.0.0 | https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/redis-connection.ts#L95-L102 · https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/redis-connection.ts#L438-L448 |

### Version-drift guard

The archive contains BullMQ Pro pages (`docs/bullmq-pro/...`) and the
Python/.NET/Elixir/Go/PHP/Rust SDK docs. **No best practice, rule or contract in
this pack asserts behaviour from those pages.** Every assertion comes from the
JavaScript/TypeScript guide and patterns pages (`docs/guide/...`,
`docs/patterns/...`), the pinned repo markdown (`docs/gitbook/...`), or
`src/`. Pro-only features (groups, batches, observables, concurrency pools,
Pro telemetry) are never described as core BullMQ features; where a JS page
mentions Pro (for example per-job events under BullMQ Pro batches) the note was
ignored. Cross-SDK notes on the JS pages (Go `worker.Run`, Rust `close()`
timeout, Elixir `timeout:`/`force:`, Go Postgres bulk rollback, Go `depth`
counting) were likewise not carried into JS guidance.

## Engine Gaps / Deferred

Real BullMQ v6 contracts the current engine cannot express cleanly. They are
delivered as best practices and documented in [sdk-contracts.md](sdk-contracts.md)
instead of as blocking rules, to keep zero false positives.

| # | Contract | Why the engine cannot express it cleanly | Evidence |
| --- | --- | --- | --- |
| 1 | Property-read removals: `queue.client`, `queue.redisVersion`, `queue.databaseType`, `worker.blockingClient`, `flowProducer.client`, `job.debounceId`, `job.nextSchedulerJobId` | These are removals of *property reads*, not calls. A rule needs an instance site; a bare `queue.client` read resolves to no selector member call, so nothing is reported (smoke case "removed Queue.client property read" expects `[]`). They are documented in sdk-contracts rows 42/50/54 and in `BULLMQ-BP-011`. | `docs/gitbook/changelog.md#L437-L437`, `docs/gitbook/changelog.md#L444-L444`, `docs/gitbook/changelog.md#L448-L448` |
| 2 | `Job#discard()` on a receiver that comes from a type annotation (`function done(job: Job) { job.discard(); }`) | `prohibit` rules only apply where the receiver is a tracked instance of the class. A parameter typed `Job` is inapplicable by design, so the rule is silent (smoke case "job discard via annotated param" expects `[]`). | `src/classes/job.ts` has no `discard` method in v6; `docs/gitbook/changelog.md#L447-L447` |
| 3 | `backoff.jitter` range (`jitter: -0.5`) | BULLMQ-007 guards the upper bound (2097151) and non-integers of `priority`, also for negative values (`-1.5` is reported, `-1` is accepted by the release and passes). `Jitter should be between 0 and 1` is not checked, see gap #7. | `src/classes/job.ts#L1377-L1385`, `src/classes/job.ts#L1410-L1417` |
| 4 | `jobId` numeric-string and `:` validation (`Custom Id cannot be integers`, `Custom Id cannot contain :`, `JobId cannot be '0' or start with '0:'`) | Requires predicates the engine lacks: a regex/startsWith test on a string literal and a "parses as an integer" check. | `src/classes/queue.ts#L375-L379`, `src/classes/job.ts#L1362-L1375` |
| 5 | `deduplication.id` presence (`Deduplication id must be provided`) | Needs a nested-object required-key check inside the options argument (`deduplication` present ⇒ `deduplication.id` non-empty); the `checks` contract only inspects top-level fields of the argument object. | `src/classes/job.ts#L1387-L1391` |
| 6 | `deduplication` + `parent` conflict (`Deduplication and parent options cannot be used together`), and the flow variants (`keepLastIfActive` on nodes with a parent, deduplication on nodes with children) | The conflict is between a job option and the *structural* position of the job (whether it is a flow child / has children), which is not visible on the options object; the flow variants need to inspect `FlowProducer#add`'s nested tree at arbitrary depth. | `src/classes/job.ts#L1392-L1396`, `src/classes/flow-producer.ts#L437-L443`, `src/classes/flow-producer.ts#L599-L604` |
| 7 | `backoff.jitter` range and unknown backoff strategy type | `jitter` requires a nested numeric range check on `backoff`; `Unknown backoff strategy` depends on the *Worker's* `settings.backoffStrategy`, i.e. a cross-file, cross-instance fact. | `src/classes/job.ts#L1410-L1417`, `src/classes/backoffs.ts#L69-L80` |
| 8 | `sizeLimit` violation (`The size of job <name> exceeds the limit <n> bytes`) | Depends on the runtime UTF-8 byte length of the serialized data, not on the AST. | `src/classes/job.ts#L1341-L1349` |
| 9 | `obliterate()` state guard (`Cannot obliterate queue with active jobs`; `Cannot obliterate non-paused queue` is not reachable, because `Queue#obliterate()` pauses the queue first) | Depends on queue runtime state (active jobs?) and on the `{ force: true }` flag; a static check cannot know either. | `src/classes/redis-queue-backend.ts#L2246-L2251`, `src/postgres/postgres-queue-backend.ts#L1154-L1158` |
| 10 | `Queue name cannot contain :` | Needs a "contains `:`" string predicate on arg 0, which the `argumentContract` tests (`nonEmptyString`, …) do not offer. | `src/classes/queue-base.ts#L94-L96` |
| 11 | `Worker requires a connection` / option validation (`maxStalledCount`, `stalledInterval`, `drainDelay`, `concurrency`, `maxStartedAttempts`) | Requires options-object key presence/range checks on the *second/third* constructor argument together with the fact that `connection` may be `{}` (valid) vs `undefined` (throws). | `src/classes/worker.ts#L296-L340`, `src/classes/worker.ts#L590-L598` |
| 12 | `Worker#pause()` / `Queue#resume()` / `QueueEvents#run()` async or single-start rules, `Job#remove()` on a locked job | The first group needs `requireAwait` semantics for additional members (currently only `Worker#resume` is covered by BULLMQ-010); the locked-job throw depends on runtime lock state. | `docs/gitbook/changelog.md#L440-L440`, `src/classes/worker.ts#L1259-L1260`, `src/classes/queue-events.ts#L353-L368`, `src/classes/job.ts#L610-L617` |

### Verified contracts delivered as best practices only (no deterministic rule)

- **Redis/backend configuration** (`BULLMQ-BP-004`, `-009`, `-010`, `-011`,
  `-012`): `maxmemory-policy=noeviction`, AOF, cluster hash tags, optional peer
  installs, `getBackend()` access, PostgreSQL migrations — environment and
  architecture facts, not code patterns the engine can judge.
- **Retention and payload hygiene** (`BULLMQ-BP-013`, `-014`): `removeOnComplete`
  / `removeOnFail` / `sizeLimit` are policy decisions; the `sizeLimit` throw
  itself is gap #8.
- **Shutdown ordering and process handlers** (`BULLMQ-BP-043` to `-047`):
  documented lifecycle ordering with no synchronous validation to hook onto.
- **Scheduler and flow semantics** (`BULLMQ-BP-037` to `-042`): production rate,
  `endDate` slip (#5190), `addBulk` partial success (#5191), `getFlow` limits —
  documented behaviors rather than throws.
