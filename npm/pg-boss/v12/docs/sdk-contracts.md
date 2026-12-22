# `pg-boss` 12.43.0 (pack pin 12.41.0) — engine-independent SDK contracts

Scope: the public surface shipped by `pg-boss` in the pinned archive checkout
(`4e8931d6a43221e22f6436853fbd048dd66723a4`, release `12.43.0`, pack pin `12.41.0`): the `PgBoss`
instance, its argument guards, queues and policies, producers, workers, scheduling and the operational
API. Every row is verified against that checkout; line ranges are 1-based and inclusive. The
`pg-boss` Pro packages (dashboard, HTTP proxy, Pro API) are outside this pack.

## 1. Argument guards and throw sites

| API / trigger | Condition | Error / message | Source |
| --- | --- | --- | --- |
| `send(name, data)` positional | `data` is a function | `AssertionError` — `send() cannot accept a function as the payload.  Did you intend to use work()?` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L152-L157 |
| `send({ name, data, options })` | more than one argument | `send object API only accepts 1 argument` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L159-L160 |
| `send(...)` | no queue name resolved | `boss requires all jobs to have a queue name` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L173 |
| `send(name, data, options)` | `options` is not an object | `options should be an object` (`null` and omitted are normalized to `{}`) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179 |
| `send(...)` | `priority` is present but not an integer | `priority must be an integer` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L178-L179 |
| `update(...)` / `upsert(...)` | not exactly one of `id` or `singletonKey` | `… requires exactly one of id or singletonKey` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L230-L236 |
| `update(...)` / `upsert(...)` | `match` used without `singletonKey` / unknown strategy | `match is only valid when targeting jobs by singletonKey` / `match must be one of: newest, oldest, all` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L235-L240 |
| `work(name, …)` | empty/missing queue name | `queue name is required` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L442-L448 |
| `work(name, …)` | no callable handler | `expected callback to be a function` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L452-L458 |
| `work(name, options, handler)` | options not an object | `expected config to be an object` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L459 |
| `work` options | `batchSize` not an integer >= 1 | `batchSize must be an integer > 0` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L465 |
| `work` options | `localConcurrency` not an integer >= 1 | `localConcurrency must be an integer >= 1` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L468 |
| `work` options | `transactional` + `perJobResults` | `transactional cannot be combined with perJobResults` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L485-L499 |
| `work` options | `transactionTimeoutSeconds` without `transactional`, or out of range | `transactionTimeoutSeconds requires transactional` / `transactionTimeoutSeconds must be an integer from 0 to 2147483` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L485-L492 |
| `flow(jobs)` | not an array / fewer than 2 jobs | `flow requires an array of jobs` / `flow requires at least 2 jobs` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L276-L278 |
| `flow(jobs)` | missing/duplicate `ref`, self-dependency, unknown ref, cycle | `each flow job must have a non-empty ref` / `duplicate ref: "<ref>"` / `job "<ref>" cannot depend on itself` / `dependsOn ref "<dep>" not found in flow` / `flow contains a dependency cycle: a -> b -> a` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L282-L333 |
| `flow(jobs)` | no job declares `dependsOn` | `flow requires at least one job with dependsOn` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L291 |
| `insert(name, jobs)` | `jobs` is not an array | `jobs argument should be an array` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L2378-L2382 |
| `createQueue(name, options)` | empty or non-string name, or a name with characters outside `[\w.\-/]` | `Name is required` / `Name must be a string` / `Name can only contain alphanumeric characters, underscores, hyphens, periods, or forward slashes` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L770-L775 |
| `createQueue(name, options)` | unknown `policy` | `<policy> is not a valid queue policy` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3420-L3426 |
| `createQueue(name, { deadLetter })` | dead-letter queue is the queue itself / does not exist | `deadLetter cannot be itself` / `Queue <name> does not exist` (`Dead letter queue <name> does not exist` is the error for a job sent with a missing `deadLetter`) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3428-L3432 |
| `updateQueue(name, options)` | no properties passed | `no properties found to update` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3493 |
| `deleteQueue(name)` | another queue references it as dead letter | `Queue <name> was not deleted: queue <referrer> uses it as its dead letter queue` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3576-L3577 |
| `send`/`insert`/`upsert` on a missing queue | queue was never created | `Error` with `code: 'PGBOSS_QUEUE_NOT_FOUND'` — `Queue <name> does not exist` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L1318-L1322 |
| any operation before `start()` or after `stop()` closed the pool | database not opened | `Database not opened. Call start() before using pg-boss, or again after stop().` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3962-L3966 |
| `findJobs(name, options)` | bad `where`/state combos, unknown field, missing cursor row | `findJobs: where must be an object` / `findJobs: unknown where key <k> (accepted: …)` / `findJobs: invalid job state (accepted: …)` / `findJobs: after names a row that no longer exists` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3850-L3898 |
| `cancel` / `resume` / `deleteJob` | no id, or ids not strings | `<funcName>() requires an id` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L2878-L2903 |
| `fetch(name, options)` | `limit` not an integer >= 1 | `limit must be an integer >= 1` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/manager.ts#L3266-L3270 |
| `schedule(name, cron, data, options)` | failing the cron guard | rejected (see §6) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/index.ts#L738-L746 |

## 2. Constructor options and defaults

| Option | Default / contract | Source |
| --- | --- | --- |
| constructor form | `new PgBoss(connectionString)` or `new PgBoss(options)`; resolved by `Attorney.getConfig` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/index.ts#L105-L115 |
| `connectionString` | parsed and used instead of `host`/`port`/`ssl`/`database`/`user`/`password` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L47-L51 |
| `max` | maximum pool connections, default 10, shared by every operation of the instance | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L59-L63 |
| `application_name` | default `pgboss:` + first 8 chars of the instance id (used to join `getInstances()` with `pg_stat_activity`) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L65-L68 |
| `connectionTimeoutMillis` | default 10 000 ms (`0` disables) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L69-L73 |
| `db` | bring-your-own connection with `executeSql(text, values)`; bypasses the connection options | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L75-L95 |
| `schema` | default `pgboss` (quoted names allowed, max 50 bytes) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L96-L113 |
| `backend` | database profile selection (PostgreSQL default; CockroachDB/Citus/PGlite supported; `yugabytedb` deprecated) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L128-L140 |
| `useListenNotify` | enables LISTEN/NOTIFY dispatch for `notify: true` queues | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L141-L148 |
| `supervise` | default `true`; `false` skips flows, maintenance and monitoring on this instance | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L169-L174 |
| `schedule` | default `true`; `false` stops this instance from monitoring or creating scheduled jobs | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L175-L180 |
| `migrate` | default `true`; `start()` installs/migrates the schema; `false` throws on missing/older schema and accepts newer | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L181-L188 |
| `superviseIntervalSeconds` / `monitorIntervalSeconds` | background cadence, both 60 s by default (heartbeat detection = `heartbeatSeconds` + max of these) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L166-L170 |
| `warningQueueSize` | default backlog threshold for `queue_backlog` warnings; overridable per queue | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L314-L319 |
| `persistWarnings` / `persistQueueStats` | opt-in database history of warnings and queue stats | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/constructor.md#L320-L340 |

## 3. Queue API contracts

| API | Contract | Source |
| --- | --- | --- |
| `createQueue(name, options)` | creates the queue; options are `QueueOptions` plus `policy`, `partition`, `deadLetter`, `warningQueueSize`, `notify` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L3-L32 |
| queue policies | `standard` (default), `short`, `singleton`, `stately`, `exclusive`, `key_strict_fifo` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L33-L46 |
| `stately` retries | only one job may be in `retry`; a second failing active job goes straight to `failed` — use a dead letter queue for retries | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L48-L50 |
| `key_strict_fifo` | FIFO per `singletonKey` (required on every job); fetch cost grows with distinct keys holding queued jobs | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L52-L59 |
| `updateQueue(name, options)` | updates only the options passed; `policy` and `partition` cannot be changed; `null` clears `deadLetter`, `retryDelayMax`, `heartbeatSeconds` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L192-L204 |
| `expireInSeconds` | default 900 s, must be 1 … 1 209 600 (14 days) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L173-L180 |
| `retentionSeconds` / `deleteAfterSeconds` | created/retry retention default 14 days; completed-job retention default 7 days, `0` keeps forever | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L182-L191 |
| `heartbeatSeconds` | disabled by default, must be >= 10; detection also needs `monitorIntervalSeconds`/`superviseIntervalSeconds` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L140-L170 |
| `pauseQueue` / `resumeQueue` | stop/restore fetching for one queue without losing jobs | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L224-L252 |
| `deleteQueue(name)` | removes a queue; refused while a dead-letter reference or table lock remains | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L206-L223 |
| `getQueues` / `getQueue` / `getQueueStats` | stored configuration, one queue, and counters | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/index.ts#L646-L658 |
| `getBlockedKeys(name, options)` | keys held back by failed `key_strict_fifo` jobs | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/queues.md#L485-L493 |
| `notify: true` | queue-level option required for LISTEN/NOTIFY dispatch of that queue | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L328-L350 |

## 4. Producer contracts

| API | Contract | Source |
| --- | --- | --- |
| `send(name, data, options)` | name required; `data` optional object; resolves the job id or `null` when throttled/policy-rejected | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L12-L30 |
| send options — retry | `retryLimit` default 2, `retryDelay` default 0 s, `retryBackoff` default false, `retryDelayMax` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L36-L45 |
| send options — throttle | `singletonSeconds`, `singletonNextSlot`, `singletonKey`; throttled sends resolve `null` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L155-L170 |
| `send({ name, data, options })` | single-argument request object overload | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L192-L204 |
| `sendAfter(name, data, options, value)` | shorthand for `startAfter`; `value` is seconds, an ISO date-time, a relative interval or a `Date` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L205-L224 |
| `sendThrottled` / `sendDebounced` | shorthands for `singletonSeconds` + `singletonKey` (debounced sets `singletonNextSlot`) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L226-L252 |
| `insert(name, jobs, options)` | batch insert; array required; duplicate ids rejected | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L342-L386 |
| `flow(jobs, options)` | dependency graph: >= 2 jobs, unique non-empty `ref`, >= 1 `dependsOn`, no cycles | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L386-L429 |
| per-call `db` option | run the statement on an adapter/transaction (`{ db: tx }`) so the job commits with the caller's write | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/adapters.md#L1-L40 |

## 5. Worker contracts

| API / option | Contract | Source |
| --- | --- | --- |
| `work(name, handler)` | handler receives an array of jobs; throwing fails the batch | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L365-L379 |
| `work(name, options, handler)` | options: `batchSize` (1), `includeMetadata`, `perJobResults`, `transactional`, `localConcurrency`, `localGroupConcurrency`, polling/notify intervals | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L11-L29 |
| `perJobResults: true` | handler resolves one `JobResult` per job (`completed`/`failed`/`deadletter`); missing job → `no disposition returned by handler`; non-array → whole batch fails | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L30-L56 |
| `transactional: true` | handler runs in one transaction with its completion and receives `(jobs, tx)`; writes through `tx` commit with the job | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L57-L75 |
| `job.signal` | aborted when the worker's claim is lost (stale heartbeat, expiration, cancel/complete/delete); a handler overrun fails the batch | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L380-L398 |
| `localConcurrency` / `localGroupConcurrency` | per-worker batch concurrency and per-group limits (`{ default, tiers }`), validated at registration | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L222-L258 |
| `pollingIntervalSeconds` / `notifyPollingIntervalSeconds` | fetch cadence; the notify interval must be >= the polling interval (upstream test asserts the rejection) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/test/workTest.ts#L36-L48 |
| `fetch(name, options)` | claims jobs; `includeMetadata`, `batchSize`, `limit`, `minPriority`/`maxPriority` filters | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L444-L470 |
| `complete` / `fail` / `touch` | settle or refresh a claimed job (`complete(name, id, data, options)` stores `output`) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/jobs.md#L793-L890 |
| `drain(name?, options)` | runs registered workers until nothing is ready, resolves `{ processed, failed, timedOut }`; `timeoutSeconds` bounds it | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L440-L470 |
| `offWork(name, options)` | unregisters a worker | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/workers.md#L478-L504 |

## 6. Scheduling, operations and events

| API / contract | Detail | Source |
| --- | --- | --- |
| `schedule(name, cron, data, options)` | creates or updates a schedule; `cron` is required (cron expression or RRULE) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/scheduling.md#L151-L162 |
| schedule options | `tz` (UTC default; unrecognized zone rejected), `key`, `missed` (`skip` default / `once`), `precision` (`minute` default / `second`), `db` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/scheduling.md#L170-L200 |
| `unschedule(name, key?)` | removes the unkeyed schedule, or the schedule with that key | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/scheduling.md#L207-L228 |
| `getSchedules` / `getSchedule` / `previewSchedule` | read schedules and preview occurrences without sending | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/scheduling.md#L229-L298 |
| `start(options)` | prepares/migrates the database, starts monitoring; `attempts` retries with 1 s doubling to 30 s; `AssertionError` is not retried | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/ops.md#L3-L36 |
| `stop(options)` | stops workers and background processing; `graceful` default true, `timeout` default 30 000 ms, `close` default true | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/ops.md#L37-L87 |
| `supervise(name?, options)` | one maintenance pass now (monitoring, retention deletion, warning pruning, index bloat check) | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/ops.md#L106-L125 |
| instance events | `error`, `warning`, `wip`, `stopped`, `bam`, `flow`, `listening` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/index.ts#L30-L38 |
| `error` event | must have a listener: an unhandled `error` event terminates the Node.js process | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/events.md#L5-L16 |
| `getInstances(options)` | registered live instances with their `application_name` and config | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/ops.md#L202-L230 |
| testing spies | `__test__enableSpies: true` + `getSpy(name)`; `waitForJob(selector, state)` / `waitForJobWithId(id, state)` with `created`/`active`/`completed`/`failed`; `getSpy()` throws when spies are off | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/docs/api/testing.md#L1-L45 |
| runtime floor | `engines.node: ">=22.12.0"`, ESM (`type: module`), `pg-boss` CLI binary | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/package.json#L1-L13 |
