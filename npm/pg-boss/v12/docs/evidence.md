# Evidence — `pg-boss` 12.41.0 (pack line `pg-boss`)

Pinned pack version: `12.41.0`. Offline archive release: `12.43.0`.

- Baseline commit of the pinned pack release (`PGBOSS-001` … `PGBOSS-006`): `1867b043fde7cf79c5cadd24a955e3478a391b89`
- Full commit of the archive checkout (new rules, best practices, all documents here): `4e8931d6a43221e22f6436853fbd048dd66723a4`

## Archive delta (12.41.0 → 12.43.0)

The pack stays at `12.41.0`. The six baseline rule IDs keep the `1867b043…` permalinks they were
published with, and the manifest compatibility range (`>=22.12.0`) is unchanged in 12.43.0
(`package.json#L11-L13`). The offline archive is the next minor release, `12.43.0`; the two new
selectors, the 24 `bestPractices` entries and every line range in this directory were verified line by
line against that checkout. The contracts the baseline rules assert are the same code at both commits:

| Baseline rule | Contract at 12.41.0 (`1867b043…`) | Same contract at 12.43.0 (`4e8931d6…`) |
| --- | --- | --- |
| `PGBOSS-001` | constructor requires a connection string or options object (`src/attorney.ts#L506-L512`) | `Attorney.getConfig(value)` is still the constructor's first call (`src/index.ts#L112-L115`); options are documented in `docs/api/constructor.md#L1-L22` |
| `PGBOSS-002` | `send()` needs a queue name (`docs/api/jobs.md#L12-L18`) | `checkSendArgs` asserts `boss requires all jobs to have a queue name` (`src/attorney.ts#L164-L173`); paired test `test/sendTest.ts#L7-L14` |
| `PGBOSS-003` | `work()` needs a queue name (`docs/api/workers.md#L11-L16`) | `checkWorkArgs` asserts `queue name is required` (`src/attorney.ts#L442-L448`); paired test `test/workTest.ts#L12-L18` |
| `PGBOSS-004` | `schedule()` needs a non-empty expression (`docs/api/scheduling.md#L151-L160`) | `schedule(name, cron, …)` documents `cron` as *required* (`docs/api/scheduling.md#L151-L160`); paired test `test/scheduleTest.ts#L879-L887` |
| `PGBOSS-005` | `insert()` needs an array (`docs/api/jobs.md#L338-L344`) | `assert(Array.isArray(jobs), 'jobs argument should be an array')` (`src/manager.ts#L2378-L2382`) |
| `PGBOSS-006` | `engines.node: ">=22.12.0"` (`package.json#L1-L13`) | identical `engines` block (`package.json#L11-L13`) |

## Status legend

- **Paired** — a paired upstream test rejects the same argument condition as the rule.
- **Blocking** — no upstream test pins the rejection; it was run with the published release and fails
  every time.
- **Document** — the API guard rejects the input; the source of the contract is the documented API
  reference and/or the guard code rather than a dedicated rejection test.
- **Manifest** — decided from package metadata.
- **Advisory (paired test)** — the rule reports only an explicit literal misuse; a paired upstream test
  exercises the same guard.

## Per-rule evidence (8 rules)

| Rule | Layer | Status | Evidence | Source | Test |
| --- | --- | --- | --- | --- | --- |
| `PGBOSS-001` | `new PgBoss(...)` argument 0 | Blocking | The constructor forwards to the configuration guard; an upstream integration test constructs and starts an instance from an options object. The assertion for a missing argument was run with the published release. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512 | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/configTest.ts#L321-L326|
| `PGBOSS-002` | `boss.send(...)` argument 0 | **Paired** (blocking) | The positional and object overloads use the same slot; the upstream test asserts that calling `send` without arguments rejects. Guard: `boss requires all jobs to have a queue name`. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18 | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/sendTest.ts#L7-L14 |
| `PGBOSS-003` | `boss.work(...)` argument 0 | **Paired / Document** (blocking) | The API reference requires the name, and validation asserts the name before selecting the handler overload (`queue name is required`); the upstream test rejects a call without arguments. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16 | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/workTest.ts#L12-L18 |
| `PGBOSS-004` | `boss.schedule(name, cron, …)` argument 1 | **Paired** (blocking) | The scheduler test asserts rejection for omitted, null, empty, blank and non-string expressions; the local check covers absence, empty strings and provable non-string values. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160 | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/scheduleTest.ts#L879-L887 |
| `PGBOSS-005` | `boss.insert(name, jobs)` argument 1 | **Document** (blocking) | The reference specifies an array and the implementation checks `Array.isArray(jobs)` with `jobs argument should be an array`; the upstream test asserts three jobs were inserted from an array. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L338-L344 | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/insertTest.ts#L38-L48 |
| `PGBOSS-006` | `manifest` `engines.node` | **Manifest** (advisory) | The release manifest declares Node.js 22.12.0 or later; the check compares declared semver ranges. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13 | — |
| `PGBOSS-007` | `boss.send(name, data, …)` argument 1 | Blocking (paired test) | `checkSendArgs` asserts `typeof data !== 'function'` with the message `send() cannot accept a function as the payload. Did you intend to use work()?`. The rule uses the `notFunction` argument test with `allowMissing: true`, so the object overload `send({ name, data, options })` (no second argument) is never reported. | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157 | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/test/sendTest.ts#L16-L23 |
| `PGBOSS-008` | `boss.send(name, data, options)` argument 2 | Advisory (paired test) — **new** | `checkSendArgs` asserts `typeof options === 'object'` with `options should be an object`; `null` and an omitted third argument are valid (normalized with `options = options || {}`), so the rule passes `allowMissing: true` and `allowNull: true`. A function literal in this position is a `Closure` value that the `plainObject` check treats as inactive, so the rule reports provable non-object literals (numbers, strings, booleans, arrays). | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179 | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/test/sendTest.ts#L25-L32 |
| `PGBOSS-009` | `new` of the default import | Blocking | The entry point has only named exports. As an ES module the import fails with a `SyntaxError`, compiled to CommonJS the value "is not a constructor". Reproduced with the published release in both forms. | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/index.ts#L73-L101 | — |

### Why `PGBOSS-008` stays advisory

Both `send()` guards have an upstream rejection test (`test/sendTest.ts#L16-L23` and `#L25-L32`).
`PGBOSS-007` blocks because a function payload rejects every time. `PGBOSS-008` stays advisory
because its object check also reports `false`, `0`, an empty string and an array, and `send()` accepts them.

## Deliberate zero-false-positive omissions

| Candidate | Why it stayed out |
| --- | --- |
| `boss.createQueue({ name: 'q' })` / `createQueue()` with no name | `manager.createQueue` accepts `name \|\| options.name` (`src/manager.ts#L3416-L3420`), so a single-argument options object is a legal runtime call although the types only document `createQueue(name, options?)`. A `nonEmptyString` test on argument 0 would flag that object literal, so no rule was added; `PGBOSS-BP-006` documents the requirement instead. |
| `boss.work(name)` with no handler / non-function handler | `work(name, options, handler)` and `work(name, handler)` shift the handler between argument 1 and argument 2 (`src/attorney.ts#L442-L460`). A per-argument function test cannot tell an options object at position 1 from a missing handler, so any rule would false-positive on the three-argument form. Documented in `PGBOSS-BP-016`. |
| Constructor connection details (`connectionString` vs `host`/`port`/`database`/`user`/`password`, `PG*` env vars, `db` adapter) | All forms are valid and the environment can supply them; requiring an inline string would false-positive on `new PgBoss({ db })` or on `new PgBoss(process.env.DATABASE_URL)`. Documented in `PGBOSS-BP-002`. |
| `boss.on('error')` listener missing | Not structurally provable: the listener can be attached in another module or a wrapper. `PGBOSS-BP-001` documents it. |
| `send()` to a queue that was never created (`Queue <name> does not exist`) | The rejection depends on database state, not on source shape; a static rule would false-positive whenever `createQueue()` runs in a migration or another service. Documented in `PGBOSS-BP-006`. |
| `schedule()` with an unknown time zone, invalid `missed`/`precision` | Rejected at runtime (`docs/api/scheduling.md#L151-L206`) but the values are often threaded from configuration; only provable literals could be flagged and the time-zone table is not part of the pack's static data. Documented in `PGBOSS-BP-021`. |
| `transactional` combined with `perJobResults`, `transactionTimeoutSeconds` without `transactional` | Rejected by `validateTransactionalConfig` (`src/attorney.ts#L485-L499`), but the options object is usually built from variables; a field combination rule would need `exclusiveKeys`-style checks on an options object that may be spread. Documented in `PGBOSS-BP-017`. |
| Queue lifecycle and background jobs (`start`/`stop` ordering, worker registration order, `drain` semantics) | Requires per-instance state and call-order tracking, which the selector engine does not model; the baseline "Deferred" list already records queue creation and worker handlers as needing engine support. |
| `priority`/`orderByCreatedOn` fetch options deprecated since 12.30.0 | Deprecated, not removed, and still accepted with a `DeprecationWarning`; a `prohibit` rule would be a false positive on code that works. Documented in `PGBOSS-BP-019`. |

## Scope and examples

The snippets use `import { PgBoss } from 'pg-boss'` and a synthetic `boss` instance made with
`new PgBoss(connectionString)`. `readValue()` and `payload` stand in for opaque application values.
Start the instance and create the queue before running the job operations.

| Rule | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| `PGBOSS-001` constructor | `new PgBoss()` | `new PgBoss(readValue())` | `new PgBoss(condition ? readValue() : undefined)` |
| `PGBOSS-002` send | `boss.send()` | `boss.send({ name: 'reports' })` | `boss.send(condition ? 'reports' : undefined)` |
| `PGBOSS-003` work | `boss.work(undefined, async () => {})` | `boss.work('reports', async () => {})` | `boss.work(condition ? 'reports' : undefined, async () => {})` |
| `PGBOSS-004` schedule | `boss.schedule('reports', '')` | `boss.schedule('reports', '0 * * * *')` | `boss.schedule('reports', readValue())` |
| `PGBOSS-005` insert | `boss.insert('reports', false)` | `boss.insert('reports', [{ data: { count: 1 } }])` | `boss.insert('reports', readValue())` |
| `PGBOSS-006` node range | `18.x` | `^22.12.0` | `team-runtime` |
| `PGBOSS-007` send payload | `boss.send('reports', () => true)` | `boss.send('reports', { count: 1 })` | `boss.send('reports', payload)` |
| `PGBOSS-008` send options | `boss.send('reports', { count: 1 }, 42)` | `boss.send('reports', { count: 1 }, { retryLimit: 2 })` | `boss.send('reports', { count: 1 }, options)` |

Best-practice documents split by topic: `pg-boss/<topic>.md` for `core` (inline),
`queues-and-v12-lifecycle`, `sending-and-deduplication`, `workers-and-retries`,
`schedules-and-operations`.
