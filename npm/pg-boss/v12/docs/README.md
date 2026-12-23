# pg-boss (`pg-boss` v12)

PostgreSQL-backed job queue for Node.js: the `PgBoss` instance lifecycle (`start`/`stop`), queues and
their policies, `send`/`sendAfter`/`insert`/`flow` producers, `work`/`drain`/`fetch` consumers, cron
scheduling, and the maintenance/monitoring surface (`supervise`, `getQueueStats`, warnings).

The `pg-boss` Pro packages (`pg-boss/pro`, the dashboard, the HTTP proxy) are separate products and
are **not** asserted by any rule or best practice in this pack.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `pg-boss` / `pg-boss` |
| Pinned pack version | `12.41.0` |
| Offline archive release | `12.43.0` |
| Commit of the pinned pack release (baseline rules `PGBOSS-001` … `PGBOSS-006`) | `1867b043fde7cf79c5cadd24a955e3478a391b89` |
| Full commit of the archive checkout (new rules, best practices, all documents here) | `4e8931d6a43221e22f6436853fbd048dd66723a4` |
| Upstream repository | https://github.com/timgit/pg-boss |
| Node.js requirement (manifest) | `engines.node: ">=22.12.0"` |
| Package format | ESM-only (`type: module`) with a `pg-boss` CLI binary |
| Documentation source | `docs/**` in the repository (57 archived pages); the docs are not published as a versioned website URL |

The pack stays at `12.41.0`: the baseline rules keep their `1867b043…` permalinks and the manifest rule
keeps its `engines.node` range. The research archive is the next minor release, `12.43.0`; every new
citation (the two new selectors, every `bestPractices` source and every line range in this directory)
was verified against that checkout. The v12 API surface the rules rely on (`createQueue`, `send`,
`work`, `schedule`, `insert`) exists at both commits; `docs/evidence.md` records the delta.

## What this pack verifies

The pack carries 8 selectors and 9 rule IDs — 7 blocking (`PGBOSS-001` … `PGBOSS-005`, `PGBOSS-007`, `PGBOSS-009`) and 2
advisory (`PGBOSS-006`, `PGBOSS-008`):

| Rule | Layer | Status | What it catches | Source |
| --- | --- | --- | --- | --- |
| `PGBOSS-001` | `new PgBoss(...)` constructor | blocking | constructor called with no connection string / options object | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512 |
| `PGBOSS-002` | `boss.send(...)` argument 0 | blocking, paired test | `send()` with no queue name / request object → `boss requires all jobs to have a queue name` | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18 |
| `PGBOSS-003` | `boss.work(...)` argument 0 | blocking, paired test | `work()` with no queue name → `queue name is required` | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16 |
| `PGBOSS-004` | `boss.schedule(name, cron)` argument 1 | blocking, paired test | a missing, empty or non-string recurrence expression | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160 |
| `PGBOSS-005` | `boss.insert(name, jobs)` argument 1 | blocking, paired test | a non-array job batch → `jobs argument should be an array` | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L338-L344 |
| `PGBOSS-006` | `manifest` `engines.node` | advisory, manifest | declared Node.js range with no overlap with `>=22.12.0` | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13 |
| `PGBOSS-007` | `boss.send(name, payload)` argument 1 | blocking | a function literal as the payload → `send() cannot accept a function as the payload. Did you intend to use work()?` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157 |
| `PGBOSS-008` | `boss.send(name, data, options)` argument 2 | advisory (new) | a provably non-object third argument → `options should be an object` | https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179 |
| `PGBOSS-009` | `new X()` of the default import | blocking | `import PgBoss from 'pg-boss'`: the package has only the named export | https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/index.ts#L73-L101 |

`PGBOSS-001` … `PGBOSS-006` (5 selectors plus the manifest declaration) are preserved byte-identically
from the baseline pack; `PGBOSS-007` and `PGBOSS-008` are appended as new selectors after them.

## Best-practice topics

`bestPractices` holds 24 entries, `PGBOSS-BP-001` … `PGBOSS-BP-024`, split over five topics. The
`core` entries render inline in the release guide; every other topic renders as its own topic guide
file, `pg-boss/<topic>.md`.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | `start()` before anything else, the required `error` listener, connection/pool configuration, graceful `stop()`, one instance per process, the Node 22.12/ESM floor |
| `queues-and-v12-lifecycle` | 5 | `createQueue()` before `send()`/`work()`, queue policies and their irreversibility, queue-level retry/expiration/retention defaults, heartbeat vs expiration, pause/resume/delete |
| `sending-and-deduplication` | 5 | the `send()` overloads, `singletonKey`/throttle helpers, `insert`/`sendAfter`/`flow`, transactional `{ db }` adapters, at-least-once idempotency |
| `workers-and-retries` | 5 | array-shaped handler input, `perJobResults` vs `transactional`, local/group concurrency, dead letters and `retry`/`redrive`, `drain()`/`fetch`/`complete` |
| `schedules-and-operations` | 4 | `schedule()` with `tz`/`missed`/`precision`, monitoring with events/warnings/stats, one migrating instance, testing with spies |

Every entry carries `severity` (`must` / `should` / `avoid` / `info`), a concrete trigger, guidance with
the runtime invariant behind it, `avoid` / `prefer`, a checklist, a short example and a source. Sources
are pinned `docs/api/*.md` pages, pinned `src/*.ts` lines or the package manifest at the commit above.

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence for all 8 rule IDs (status `Paired` / `Hold` / `Document` / `Manifest`, source + test links), the archive delta note, the deliberate zero-false-positive omission list, and the scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent contract inventory: throw/assert sites with messages, constructor options and defaults, queue policies, `send`/`insert`/`flow`/`work`/`fetch`/`schedule` argument contracts, lifecycle and shutdown semantics, events — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.
