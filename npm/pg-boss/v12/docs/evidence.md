# Release evidence for 12.41.0

The [npm release metadata](https://registry.npmjs.org/pg-boss/12.41.0) and the [upstream tag](https://github.com/timgit/pg-boss/tree/12.41.0) identify [commit `1867b043fde7cf79c5cadd24a955e3478a391b89`](https://github.com/timgit/pg-boss/commit/1867b043fde7cf79c5cadd24a955e3478a391b89). The package manifest's npm `gitHead`, the tag target, and the commit in the npm provenance statement match. The package tarball digest also matches the registry and provenance statement.

| Rule | Status | Evidence |
| --- | --- | --- |
| PGBOSS-001 | Hold | The constructor forwards to the configuration guard. The upstream integration test constructs and starts an instance using an options object. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) and [upstream test](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/configTest.ts#L321-L326). |
| PGBOSS-002 | Paired | The positional and object overloads use the same slot. The upstream test asserts that calling send without arguments rejects. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) and [upstream test](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/sendTest.ts#L7-L14). |
| PGBOSS-003 | Document | The API reference requires the name, and validation asserts the name before selecting the handler overload. The upstream test rejects a call without arguments. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) and [upstream test](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/workTest.ts#L12-L18). |
| PGBOSS-004 | Paired | The scheduler test asserts rejection for omitted, null, empty, blank, and non-string expressions. The local check covers absence, empty strings and provable non-string values. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) and [upstream test](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/scheduleTest.ts#L879-L887). |
| PGBOSS-005 | Document | The reference specifies an array and the implementation checks Array.isArray. The upstream test asserts that three jobs were inserted from an array. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L338-L344) and [upstream test](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/insertTest.ts#L38-L48). |
| PGBOSS-006 | Manifest | The release manifest declares Node.js 22.12.0 or later. The check compares declared semver ranges. [Source](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13). |

### Scope and examples

Named aliases and namespace access resolve to the same `PgBoss` origin. The selectors use a single rule ID per contract. Queue lifecycle and overload-dependent callbacks require more context. The [implementation](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L437-L454) accepts a handler in either the second or third position and treats a nullish options placeholder as empty in the three-argument form. [Queue creation](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/manager.ts#L3243-L3246) can fall back to a name on its options object.

The snippets use `import { PgBoss } from 'pg-boss'` and a synthetic `boss` instance made with `new PgBoss(connectionString)`. `readValue()` stands in for an opaque application value. Start the instance and create the queue before running the job operations.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Constructor | `new PgBoss()` | `new PgBoss(readValue())` | `new PgBoss(condition ? readValue() : undefined)` |
| Send | `boss.send()` | `boss.send({ name: 'reports' })` | `boss.send(condition ? 'reports' : undefined)` |
| Work | `boss.work(undefined, async () => {})` | `boss.work('reports', async () => {})` | `boss.work(condition ? 'reports' : undefined, async () => {})` |
| Schedule | `boss.schedule('reports', '')` | `boss.schedule('reports', '0 * * * *')` | `boss.schedule('reports', readValue())` |
| Insert | `boss.insert('reports', false)` | `boss.insert('reports', [{ data: { count: 1 } }])` | `boss.insert('reports', readValue())` |
| Node range | `18.x` | `^22.12.0` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Queue creation and worker handlers | Resolve alternate argument positions and the options form of a queue name. |
| Queue and database lifecycle | Track startup, queue creation, completion, and registration order per instance. [Upstream rejection tests](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/test/databaseTest.ts#L61-L71) exercise operations before startup. |
| Job and schedule validation | Resolve individual job properties, validate recurrence syntax and time zones, and correlate registered queue names with workers and send calls. |
