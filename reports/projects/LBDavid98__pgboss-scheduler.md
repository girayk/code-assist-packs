# LBDavid98/pgboss-scheduler

The scan reported no problems. 58 of the 112 checks stayed open.

| | |
|---|---|
| Project | [LBDavid98/pgboss-scheduler](https://github.com/LBDavid98/pgboss-scheduler), "Scheduled and queued work behind an HTTP API: pg-boss on Postgres, with push or pull delivery, signed deliveries, cron schedules and a dead-letter queue per queue." |
| Commit | [`37f399b`](https://github.com/LBDavid98/pgboss-scheduler/tree/37f399b4c48387ce337472fac209265a9b05cfa6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 112 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 38 | The rule does not concern this place or the installed version |
| **Total** | **112** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LBDavid98__pgboss-scheduler.csv](LBDavid98__pgboss-scheduler.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [src/server.ts:227](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L227) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/server.ts:86](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L86) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/server.ts:93](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L93) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/server.ts:95](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L95) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/server.ts:107](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L107) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/server.ts:129](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L129) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/server.ts:139](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L139) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/server.ts:146](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L146) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/server.ts:153](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L153) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/server.ts:162](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L162) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/server.ts:178](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L178) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [src/server.ts:188](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L188) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [src/server.ts:218](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L218) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [src/server.ts:227](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L227) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [src/server.ts:236](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L236) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/server.ts:258](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L258) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [src/server.ts:265](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L265) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/server.ts:274](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L274) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [src/server.ts:324](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L324) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [src/server.ts:339](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L339) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-015` | [src/server.ts:227](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L227) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [src/server.ts:86](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L86) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [src/server.ts:93](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L93) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [src/server.ts:95](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L95) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [src/server.ts:107](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L107) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [src/server.ts:129](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L129) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [src/server.ts:139](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L139) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [src/server.ts:146](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L146) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [src/server.ts:153](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L153) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-016` | [src/server.ts:162](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L162) | Cannot verify fastify#default bodyLimit |
| 31 | `FASTIFY-016` | [src/server.ts:178](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L178) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [src/server.ts:188](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L188) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-016` | [src/server.ts:218](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L218) | Cannot verify fastify#default bodyLimit |
| 34 | `FASTIFY-016` | [src/server.ts:227](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L227) | Cannot verify fastify#default bodyLimit |
| 35 | `FASTIFY-016` | [src/server.ts:236](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L236) | Cannot verify fastify#default bodyLimit |
| 36 | `FASTIFY-016` | [src/server.ts:258](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L258) | Cannot verify fastify#default bodyLimit |
| 37 | `FASTIFY-016` | [src/server.ts:265](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L265) | Cannot verify fastify#default bodyLimit |
| 38 | `FASTIFY-016` | [src/server.ts:274](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L274) | Cannot verify fastify#default bodyLimit |
| 39 | `FASTIFY-016` | [src/server.ts:324](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L324) | Cannot verify fastify#default bodyLimit |
| 40 | `FASTIFY-016` | [src/server.ts:339](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L339) | Cannot verify fastify#default bodyLimit |
| 41 | `FASTIFY-021` | [src/server.ts:86](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L86) | Cannot verify fastify#default schema.body |
| 42 | `FASTIFY-021` | [src/server.ts:93](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L93) | Cannot verify fastify#default schema.body |
| 43 | `FASTIFY-021` | [src/server.ts:95](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L95) | Cannot verify fastify#default schema.body |
| 44 | `FASTIFY-021` | [src/server.ts:107](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L107) | Cannot verify fastify#default schema.body |
| 45 | `FASTIFY-021` | [src/server.ts:139](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L139) | Cannot verify fastify#default schema.body |
| 46 | `FASTIFY-021` | [src/server.ts:146](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L146) | Cannot verify fastify#default schema.body |
| 47 | `FASTIFY-021` | [src/server.ts:162](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L162) | Cannot verify fastify#default schema.body |
| 48 | `FASTIFY-021` | [src/server.ts:218](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L218) | Cannot verify fastify#default schema.body |
| 49 | `FASTIFY-021` | [src/server.ts:324](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L324) | Cannot verify fastify#default schema.body |
| 50 | `PG-011` | [test/integration/harness.ts:55](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/test/integration/harness.ts#L55) | Cannot verify pg#default.Client sslnegotiation |
| 51 | `PGBOSS-002` | [src/boss.ts:231](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/boss.ts#L231) | Unresolved argument of pg-boss#PgBoss |
| 52 | `PGBOSS-002` | [src/server.ts:198](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L198) | Unresolved argument of pg-boss#PgBoss |
| 53 | `PGBOSS-003` | [src/boss.ts:157](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/boss.ts#L157) | Unresolved argument of pg-boss#PgBoss |
| 54 | `PGBOSS-004` | [src/server.ts:313](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L313) | Unresolved argument of pg-boss#PgBoss |
| 55 | `PGBOSS-007` | [src/boss.ts:231](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/boss.ts#L231) | Unresolved argument of pg-boss#PgBoss |
| 56 | `PGBOSS-007` | [src/server.ts:198](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L198) | Unresolved argument of pg-boss#PgBoss |
| 57 | `PGBOSS-008` | [src/boss.ts:231](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/boss.ts#L231) | Unresolved argument of pg-boss#PgBoss |
| 58 | `PGBOSS-008` | [src/server.ts:198](https://github.com/LBDavid98/pgboss-scheduler/blob/37f399b4c48387ce337472fac209265a9b05cfa6/src/server.ts#L198) | Unresolved argument of pg-boss#PgBoss |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.6.1 | 0 | 4 | 49 | 36 |
| `pg` | 8.16.3 | 0 | 10 | 1 | 2 |
| `pg-boss` | 12.28.1 | 0 | 2 | 8 | 0 |
| **Total** | | **0** | **16** | **58** | **38** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 18 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 19 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 18 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 19 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 9 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 0 | 2 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 0 | 1 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 0 | 1 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 0 | 2 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/pg`, `prom-client`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LBDavid98/pgboss-scheduler.git
cd pgboss-scheduler
git checkout 37f399b4c48387ce337472fac209265a9b05cfa6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
