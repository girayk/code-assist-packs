# DavideCarvalho/nestjs-agent

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [DavideCarvalho/nestjs-agent](https://github.com/DavideCarvalho/nestjs-agent), "Governed, durable-backed AI agent (chat + tool-calling) for NestJS" |
| Commit | [`16f75de`](https://github.com/DavideCarvalho/nestjs-agent/tree/16f75ded296230b49891f74de16e65db53cc67a1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,373 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,942 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 4,256 | The code follows the rule |
| Open | 273 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 409 | The rule does not concern this place or the installed version |
| **Total** | **4,942** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DavideCarvalho__nestjs-agent.csv.gz](DavideCarvalho__nestjs-agent.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 3 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Confirmed by reading the code |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/mcp-server/src/routes/mcp-route.http.spec.ts:25](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/routes/mcp-route.http.spec.ts#L25)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 211 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 50 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **273** | |

<details>
<summary>All 273 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [packages/ai-sdk/src/ai-sdk-model.ts:275](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/ai-sdk/src/ai-sdk-model.ts#L275) | Cannot verify ai#streamText prompt, messages |
| 2 | `DRIZZLE-005` | [packages/store-drizzle/src/ensure-schema.ts:382](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L382) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-008` | [packages/store-drizzle/src/drizzle-agent-store.ts:462](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/drizzle-agent-store.ts#L462) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:93](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L93) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:115](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L115) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:271](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L271) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:307](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L307) | A condition decides whether drizzle-orm#sql.raw runs |
| 8 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:317](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L317) | A condition decides whether drizzle-orm#sql.raw runs |
| 9 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:335](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L335) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:336](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L336) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:340](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L340) | Unresolved argument of drizzle-orm#sql.raw |
| 12 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:342](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L342) | Unresolved argument of drizzle-orm#sql.raw |
| 13 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:343](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L343) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:432](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L432) | A condition decides whether drizzle-orm#sql.raw runs |
| 15 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:444](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L444) | A condition decides whether drizzle-orm#sql.raw runs |
| 16 | `DRIZZLE-008` | [packages/store-drizzle/src/ensure-schema.ts:460](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/ensure-schema.ts#L460) | A condition decides whether drizzle-orm#sql.raw runs |
| 17 | `DRIZZLE-008` | [packages/store-drizzle/src/testing/real-db.ts:248](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L248) | A condition decides whether drizzle-orm#sql.raw runs |
| 18 | `DRIZZLE-008` | [packages/store-drizzle/src/testing/real-db.ts:257](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L257) | Unresolved argument of drizzle-orm#sql.raw |
| 19 | `DRIZZLE-010` | [packages/store-drizzle/src/testing/real-db.ts:224](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L224) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 20 | `DRIZZLE-011` | [packages/store-drizzle/src/testing/real-db.ts:236](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L236) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 21 | `IOREDIS-009` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default protocol |
| 22 | `IOREDIS-009` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default protocol |
| 23 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default protocol |
| 24 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default protocol |
| 25 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default protocol |
| 26 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default protocol |
| 27 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default protocol |
| 28 | `IOREDIS-009` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default protocol |
| 29 | `IOREDIS-010` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default sentinels |
| 30 | `IOREDIS-010` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default sentinels |
| 31 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default sentinels |
| 32 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default sentinels |
| 33 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default sentinels |
| 34 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default sentinels |
| 35 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default sentinels |
| 36 | `IOREDIS-010` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default sentinels |
| 37 | `IOREDIS-011` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default name |
| 38 | `IOREDIS-011` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default name |
| 39 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default name |
| 40 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default name |
| 41 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default name |
| 42 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default name |
| 43 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default name |
| 44 | `IOREDIS-011` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default name |
| 45 | `IOREDIS-016` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default retryStrategy |
| 46 | `IOREDIS-016` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default retryStrategy |
| 47 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default retryStrategy |
| 48 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default retryStrategy |
| 49 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default retryStrategy |
| 50 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default retryStrategy |
| 51 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default retryStrategy |
| 52 | `IOREDIS-016` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default retryStrategy |
| 53 | `IOREDIS-017` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default maxRetriesPerRequest |
| 54 | `IOREDIS-017` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default maxRetriesPerRequest |
| 55 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default maxRetriesPerRequest |
| 56 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default maxRetriesPerRequest |
| 57 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default maxRetriesPerRequest |
| 58 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default maxRetriesPerRequest |
| 59 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default maxRetriesPerRequest |
| 60 | `IOREDIS-017` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default maxRetriesPerRequest |
| 61 | `IOREDIS-019` | [packages/transport-redis/src/redis-channel-store.db.spec.ts:14](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-channel-store.db.spec.ts#L14) | Cannot verify ioredis#default himportFieldsets |
| 62 | `IOREDIS-019` | [packages/transport-redis/src/redis-poppy-stores.db.spec.ts:18](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-poppy-stores.db.spec.ts#L18) | Cannot verify ioredis#default himportFieldsets |
| 63 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:90](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L90) | Cannot verify ioredis#default himportFieldsets |
| 64 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:134](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L134) | Cannot verify ioredis#default himportFieldsets |
| 65 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:143](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L143) | Cannot verify ioredis#default himportFieldsets |
| 66 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:144](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L144) | Cannot verify ioredis#default himportFieldsets |
| 67 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L145) | Cannot verify ioredis#default himportFieldsets |
| 68 | `IOREDIS-019` | [packages/transport-redis/src/redis-token-stream-sink.db.spec.ts:372](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/transport-redis/src/redis-token-stream-sink.db.spec.ts#L372) | Cannot verify ioredis#default himportFieldsets |
| 69 | `JOSE-002` | [packages/poppy/src/client/keys.ts:29](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/keys.ts#L29) | A condition decides whether jose#importJWK runs |
| 70 | `JOSE-005` | [packages/poppy/src/client/unit.spec.ts:193](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/unit.spec.ts#L193) | Unresolved argument of jose#decodeJwt |
| 71 | `JOSE-005` | [packages/poppy/src/client/unit.spec.ts:216](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/unit.spec.ts#L216) | Unresolved argument of jose#decodeJwt |
| 72 | `JOSE-006` | [packages/poppy/src/client/testing/fake-company.spec-helper.ts:275](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/testing/fake-company.spec-helper.ts#L275) | Cannot verify jose#createLocalJWKSet keys |
| 73 | `JOSE-006` | [packages/poppy/src/client/testing/fake-company.spec-helper.ts:475](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/testing/fake-company.spec-helper.ts#L475) | A condition decides whether jose#createLocalJWKSet runs |
| 74 | `JOSE-006` | [packages/poppy/src/client/testing/fake-company.spec-helper.ts:789](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/testing/fake-company.spec-helper.ts#L789) | Cannot verify jose#createLocalJWKSet keys |
| 75 | `JOSE-008` | [packages/poppy/src/connections/service.ts:802](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/connections/service.ts#L802) | A condition decides whether jose#calculateJwkThumbprint runs |
| 76 | `JOSE-010` | [packages/poppy/src/client/keys.ts:29](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/keys.ts#L29) | A condition decides whether jose#importJWK runs |
| 77 | `JOSE-011` | [packages/poppy/src/client/dpop.ts:38](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/dpop.ts#L38) | Unresolved argument of jose#SignJWT |
| 78 | `JOSE-011` | [packages/poppy/src/client/identity.ts:82](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/client/identity.ts#L82) | Unresolved argument of jose#SignJWT |
| 79 | `MIKRO-008` | [packages/store-mikro-orm/src/agent-schema-sql.ts:74](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/agent-schema-sql.ts#L74) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 80 | `MIKRO-008` | [packages/store-mikro-orm/src/ensure-schema.db.spec.ts:102](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/ensure-schema.db.spec.ts#L102) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 81 | `MIKRO-009` | [packages/store-mikro-orm/src/agent-schema-sql.ts:74](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/agent-schema-sql.ts#L74) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 82 | `MIKRO-012` | [packages/store-mikro-orm/src/rag-delete-sync.spec.ts:84](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/rag-delete-sync.spec.ts#L84) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 83 | `MIKRO-012` | [packages/store-mikro-orm/src/rag-delete-sync.spec.ts:99](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/rag-delete-sync.spec.ts#L99) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 84 | `MIKRO-012` | [packages/store-mikro-orm/src/rag-delete-sync.spec.ts:126](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/rag-delete-sync.spec.ts#L126) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 85 | `MIKRO-012` | [packages/store-mikro-orm/src/rag-delete-sync.spec.ts:178](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/rag-delete-sync.spec.ts#L178) | Cannot verify @mikro-orm/sqlite#MikroORM fields, exclude |
| 86 | `MIKRO-012` | [packages/store-mikro-orm/src/rag-repository.e2e.db.spec.ts:104](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/rag-repository.e2e.db.spec.ts#L104) | Cannot verify @mikro-orm/postgresql#MikroORM fields, exclude |
| 87 | `MYSQL2-002` | [packages/store-drizzle/src/testing/real-db.ts:229](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L229) | A condition decides whether mysql2/promise#default.createPool runs |
| 88 | `MYSQL2-003` | [packages/store-drizzle/src/testing/real-db.ts:106](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L106) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 89 | `MYSQL2-003` | [packages/store-drizzle/src/testing/real-db.ts:229](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L229) | A condition decides whether mysql2/promise#default.createPool runs |
| 90 | `MYSQL2-003` | [packages/store-mikro-orm/src/testing/real-db.ts:82](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L82) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 91 | `MYSQL2-004` | [packages/store-drizzle/src/testing/real-db.ts:111](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L111) | Unresolved argument of mysql2/promise#default.createConnection |
| 92 | `MYSQL2-004` | [packages/store-mikro-orm/src/testing/real-db.ts:87](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L87) | Unresolved argument of mysql2/promise#default.createConnection |
| 93 | `NEST-ASYNC-CONTEXT-001` | [packages/dashboard/src/server/federation.ts:89](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/server/federation.ts#L89) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 94 | `NEST-ASYNC-CONTEXT-001` | [packages/nestjs/src/nest-ai/ai-tool-function.ts:145](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/nestjs/src/nest-ai/ai-tool-function.ts#L145) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 95 | `NEST-FILTER-001` | [packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts:58](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts#L58) | Unproven argument context |
| 96 | `NEST-GLOBAL-001` | [examples/agent-demo/src/app.module.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L31) | Unresolved shared token |
| 97 | `NEST-GLOBAL-002` | [examples/agent-demo/src/app.module.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L31) | Unresolved shared token |
| 98 | `NEST-GLOBAL-003` | [examples/agent-demo/src/app.module.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L31) | Unresolved shared token |
| 99 | `NEST-GUARD-001` | [packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts:57](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts#L57) | Unresolved callable member canActivate |
| 100 | `NEST-INT-001` | [packages/nestjs/src/controller/attachments.controller.ts:101](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/nestjs/src/controller/attachments.controller.ts#L101) | Unresolved callable member intercept |
| 101 | `NEST-MOD-001` | [examples/agent-demo/src/app.module.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L78) | Unresolved import marker |
| 102 | `NEST-MOD-001` | [examples/agent-demo/src/app.module.ts:81](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L81) | Unresolved import marker |
| 103 | `NEST-MOD-001` | [examples/agent-demo/src/app.module.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L83) | Unresolved import marker |
| 104 | `NEST-MOD-001` | [examples/agent-demo/src/app.module.ts:96](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L96) | Unresolved import marker |
| 105 | `NEST-MOD-002` | [examples/agent-demo/src/app.module.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L78) | Unresolved import marker |
| 106 | `NEST-MOD-002` | [examples/agent-demo/src/app.module.ts:81](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L81) | Unresolved import marker |
| 107 | `NEST-MOD-002` | [examples/agent-demo/src/app.module.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L83) | Unresolved import marker |
| 108 | `NEST-MOD-002` | [examples/agent-demo/src/app.module.ts:96](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L96) | Unresolved import marker |
| 109 | `NEST-MOD-003` | [examples/agent-demo/src/app.module.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L78) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [examples/agent-demo/src/app.module.ts:81](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L81) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [examples/agent-demo/src/app.module.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L83) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [examples/agent-demo/src/app.module.ts:96](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L96) | Unresolved import marker |
| 113 | `NEST-MOD-004` | [examples/agent-demo/src/app.module.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L78) | Unresolved collection entry |
| 114 | `NEST-MOD-004` | [examples/agent-demo/src/app.module.ts:81](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L81) | Unresolved collection entry |
| 115 | `NEST-MOD-004` | [examples/agent-demo/src/app.module.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L83) | Unresolved collection entry |
| 116 | `NEST-MOD-004` | [examples/agent-demo/src/app.module.ts:96](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L96) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [examples/agent-demo/src/app.module.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L78) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [examples/agent-demo/src/app.module.ts:81](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L81) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [examples/agent-demo/src/app.module.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L83) | Unresolved collection entry |
| 120 | `NEST-MOD-005` | [examples/agent-demo/src/app.module.ts:96](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L96) | Unresolved collection entry |
| 121 | `NEST-MOD-008` | [examples/agent-demo/src/app.module.ts:32](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L32) | Unresolved collection entry |
| 122 | `NEST-MOD-009` | [examples/agent-demo/src/app.module.ts:32](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L32) | Unresolved local export token |
| 123 | `NEST-PRV-001` | [examples/agent-demo/src/app.module.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/app.module.ts#L31) | Unresolved registration token |
| 124 | `PG-001` | [packages/store-drizzle/src/testing/real-db.ts:100](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L100) | A condition decides whether pg#default.Client runs |
| 125 | `PG-001` | [packages/store-mikro-orm/src/testing/real-db.ts:70](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L70) | A condition decides whether pg#default.Client runs |
| 126 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Unresolved argument of pg#Pool |
| 127 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Unresolved argument of pg#Pool |
| 128 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Unresolved argument of pg#Pool |
| 129 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Unresolved argument of pg#Pool |
| 130 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Unresolved argument of pg#Pool |
| 131 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Unresolved argument of pg#Pool |
| 132 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Unresolved argument of pg#Pool |
| 133 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Unresolved argument of pg#Pool |
| 134 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Unresolved argument of pg#Pool |
| 135 | `PG-002` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Unresolved argument of pg#Pool |
| 136 | `PG-004` | [packages/store-drizzle/src/testing/real-db.ts:100](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L100) | A condition decides whether pg#default.Client runs |
| 137 | `PG-004` | [packages/store-mikro-orm/src/testing/real-db.ts:70](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L70) | A condition decides whether pg#default.Client runs |
| 138 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Unresolved argument of pg#Pool |
| 139 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Unresolved argument of pg#Pool |
| 140 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Unresolved argument of pg#Pool |
| 141 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Unresolved argument of pg#Pool |
| 142 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Unresolved argument of pg#Pool |
| 143 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Unresolved argument of pg#Pool |
| 144 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Unresolved argument of pg#Pool |
| 145 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Unresolved argument of pg#Pool |
| 146 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Unresolved argument of pg#Pool |
| 147 | `PG-005` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Unresolved argument of pg#Pool |
| 148 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Unresolved argument of pg#Pool |
| 149 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Unresolved argument of pg#Pool |
| 150 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Unresolved argument of pg#Pool |
| 151 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Unresolved argument of pg#Pool |
| 152 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Unresolved argument of pg#Pool |
| 153 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Unresolved argument of pg#Pool |
| 154 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Unresolved argument of pg#Pool |
| 155 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Unresolved argument of pg#Pool |
| 156 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Unresolved argument of pg#Pool |
| 157 | `PG-006` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Unresolved argument of pg#Pool |
| 158 | `PG-006` | [packages/store-drizzle/src/testing/real-db.ts:100](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L100) | A condition decides whether pg#default.Client runs |
| 159 | `PG-006` | [packages/store-mikro-orm/src/testing/real-db.ts:70](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L70) | A condition decides whether pg#default.Client runs |
| 160 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Cannot verify pg#Pool text |
| 161 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Cannot verify pg#Pool text |
| 162 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Cannot verify pg#Pool text |
| 163 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Cannot verify pg#Pool text |
| 164 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Cannot verify pg#Pool text |
| 165 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Cannot verify pg#Pool text |
| 166 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Cannot verify pg#Pool text |
| 167 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Cannot verify pg#Pool text |
| 168 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Cannot verify pg#Pool text |
| 169 | `PG-008` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Cannot verify pg#Pool text |
| 170 | `PG-008` | [packages/store-drizzle/src/testing/real-db.ts:100](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L100) | A condition decides whether pg#default.Client runs |
| 171 | `PG-008` | [packages/store-mikro-orm/src/testing/real-db.ts:70](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L70) | A condition decides whether pg#default.Client runs |
| 172 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Unresolved argument of pg#Pool |
| 173 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Unresolved argument of pg#Pool |
| 174 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Unresolved argument of pg#Pool |
| 175 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Unresolved argument of pg#Pool |
| 176 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Unresolved argument of pg#Pool |
| 177 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Unresolved argument of pg#Pool |
| 178 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Unresolved argument of pg#Pool |
| 179 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Unresolved argument of pg#Pool |
| 180 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Unresolved argument of pg#Pool |
| 181 | `PG-010` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Unresolved argument of pg#Pool |
| 182 | `PG-010` | [packages/store-drizzle/src/testing/real-db.ts:100](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L100) | A condition decides whether pg#default.Client runs |
| 183 | `PG-010` | [packages/store-mikro-orm/src/testing/real-db.ts:70](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L70) | A condition decides whether pg#default.Client runs |
| 184 | `PG-011` | [packages/store-drizzle/src/testing/real-db.ts:97](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L97) | A condition decides whether pg#default.Client runs |
| 185 | `PG-011` | [packages/store-mikro-orm/src/testing/real-db.ts:67](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L67) | A condition decides whether pg#default.Client runs |
| 186 | `PG-014` | [packages/store-drizzle/src/testing/real-db.ts:97](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-drizzle/src/testing/real-db.ts#L97) | A condition decides whether pg#default.Client runs |
| 187 | `PG-014` | [packages/store-mikro-orm/src/testing/real-db.ts:67](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/store-mikro-orm/src/testing/real-db.ts#L67) | A condition decides whether pg#default.Client runs |
| 188 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:23](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L23) | Unresolved argument of pg#Pool |
| 189 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:194](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L194) | Unresolved argument of pg#Pool |
| 190 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:211](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L211) | Unresolved argument of pg#Pool |
| 191 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:328](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L328) | Unresolved argument of pg#Pool |
| 192 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:356](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L356) | Unresolved argument of pg#Pool |
| 193 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:428](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L428) | Unresolved argument of pg#Pool |
| 194 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:500](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L500) | Unresolved argument of pg#Pool |
| 195 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:504](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L504) | Unresolved argument of pg#Pool |
| 196 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:515](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L515) | Unresolved argument of pg#Pool |
| 197 | `PG-019` | [packages/rag/src/pg-vector-store.db.spec.ts:516](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/rag/src/pg-vector-store.db.spec.ts#L516) | Unresolved argument of pg#Pool |
| 198 | `REACT-001` | [packages/react/src/composer/use-composer-autocomplete.spec.ts:59](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/composer/use-composer-autocomplete.spec.ts#L59) | A condition decides whether react#createElement runs |
| 199 | `REACT-001` | [packages/react/src/composer/use-composer-autocomplete.spec.ts:63](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/composer/use-composer-autocomplete.spec.ts#L63) | A condition decides whether react#createElement runs |
| 200 | `REACT-001` | [packages/react/src/genui/react-registry.ts:49](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/genui/react-registry.ts#L49) | A condition decides whether react#createElement runs |
| 201 | `REACT-001` | [packages/react/src/genui/react-registry.ts:75](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/genui/react-registry.ts#L75) | A condition decides whether react#createElement runs |
| 202 | `REACT-005` | [packages/react/src/provider.tsx:141](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/provider.tsx#L141) | Unresolved argument of react#useContext |
| 203 | `REACT-014` | [packages/dashboard/src/aviary-kit/shell/console-search.tsx:139](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/aviary-kit/shell/console-search.tsx#L139) | Unresolved argument of react#useSyncExternalStore |
| 204 | `REACT-DOM-001` | [packages/dashboard/src/app/main.tsx:28](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/main.tsx#L28) | A condition decides whether react-dom/client#createRoot runs |
| 205 | `REACT-DOM-001` | [packages/dashboard/src/app/preview.tsx:250](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/preview.tsx#L250) | A condition decides whether react-dom/client#createRoot runs |
| 206 | `TLR-006` | [packages/react/src/use-agent-chat.identity.spec.ts:43](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/use-agent-chat.identity.spec.ts#L43) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 207 | `TLR-008` | [packages/react/src/use-agent-chat.identity.spec.ts:43](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/use-agent-chat.identity.spec.ts#L43) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 208 | `TLR-015` | [packages/react/src/use-agent-chat.identity.spec.ts:43](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/use-agent-chat.identity.spec.ts#L43) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 209 | `TQ-QUERY-002` | [packages/dashboard/src/app/section-boundary.spec.tsx:20](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/section-boundary.spec.tsx#L20) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 210 | `TQ-QUERY-003` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 211 | `TQ-QUERY-006` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 212 | `TQ-QUERY-014` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 213 | `TQ-QUERY-015` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 214 | `TQ-QUERY-016` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 215 | `TQ-QUERY-017` | [packages/dashboard/src/app/use-governance.ts:86](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/app/use-governance.ts#L86) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 216 | `VITEST-002` | [packages/dashboard/src/aviary-kit/charts/charts.spec.tsx:43](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/dashboard/src/aviary-kit/charts/charts.spec.tsx#L43) | Unresolved argument of vitest#afterEach |
| 217 | `VITEST-002` | [packages/react/src/components/message-item.ui.spec.ts:8](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/components/message-item.ui.spec.ts#L8) | Unresolved argument of vitest#afterEach |
| 218 | `VITEST-002` | [packages/react/src/genui/generative-ui.spec.tsx:19](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/genui/generative-ui.spec.tsx#L19) | Unresolved argument of vitest#afterEach |
| 219 | `VITEST-002` | [packages/react/src/genui/progressive.spec.tsx:17](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/genui/progressive.spec.tsx#L17) | Unresolved argument of vitest#afterEach |
| 220 | `VITEST-002` | [packages/react/src/genui/streaming-renders.spec.tsx:13](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/react/src/genui/streaming-renders.spec.tsx#L13) | Unresolved argument of vitest#afterEach |
| 221 | `ZOD-027` | [examples/agent-demo/src/tools/get-weather.tool.ts:11](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/tools/get-weather.tool.ts#L11) | Unresolved argument of zod#z.object |
| 222 | `ZOD-027` | [examples/agent-demo/src/tools/purge-cache.tool.ts:11](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/tools/purge-cache.tool.ts#L11) | Unresolved argument of zod#z.object |
| 223 | `ZOD-027` | [packages/channels/src/channels.e2e.spec.ts:22](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/channels/src/channels.e2e.spec.ts#L22) | Unresolved argument of zod#z.object |
| 224 | `ZOD-027` | [packages/core/src/agent-loop.independent.spec.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/core/src/agent-loop.independent.spec.ts#L31) | Unresolved argument of zod#z.object |
| 225 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.binding.spec.ts:21](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.binding.spec.ts#L21) | Unresolved argument of zod#z.object |
| 226 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.binding.spec.ts:33](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.binding.spec.ts#L33) | Unresolved argument of zod#z.object |
| 227 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:24](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L24) | Unresolved argument of zod#z.object |
| 228 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:38](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L38) | Unresolved argument of zod#z.object |
| 229 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:67](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L67) | Unresolved argument of zod#z.object |
| 230 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:78](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L78) | Unresolved argument of zod#z.object |
| 231 | `ZOD-027` | [packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts:34](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts#L34) | Unresolved argument of zod#z.object |
| 232 | `ZOD-027` | [packages/mcp-server/src/dev-tools/dev-tools.http.spec.ts:161](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/dev-tools/dev-tools.http.spec.ts#L161) | Unresolved argument of zod#z.object |
| 233 | `ZOD-027` | [packages/mcp-server/src/personal-agent.http.spec.ts:26](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/personal-agent.http.spec.ts#L26) | Unresolved argument of zod#z.object |
| 234 | `ZOD-027` | [packages/mcp-server/src/personal-agent.http.spec.ts:41](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/personal-agent.http.spec.ts#L41) | Unresolved argument of zod#z.object |
| 235 | `ZOD-027` | [packages/mcp-server/src/personal-agent.http.spec.ts:57](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/personal-agent.http.spec.ts#L57) | Unresolved argument of zod#z.object |
| 236 | `ZOD-027` | [packages/mcp-server/src/routes/mcp-route-boot.spec.ts:83](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/routes/mcp-route-boot.spec.ts#L83) | Unresolved argument of zod#z.object |
| 237 | `ZOD-027` | [packages/mcp-server/src/routes/mcp-route.http.spec.ts:99](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/routes/mcp-route.http.spec.ts#L99) | Unresolved argument of zod#z.object |
| 238 | `ZOD-027` | [packages/mcp/src/agent-mcp.module.spec.ts:80](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp/src/agent-mcp.module.spec.ts#L80) | Unresolved argument of zod#z.object |
| 239 | `ZOD-027` | [packages/opencode/src/durable/tool-dispatch.spec.ts:29](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L29) | Unresolved argument of zod#z.object |
| 240 | `ZOD-027` | [packages/opencode/src/durable/tool-dispatch.spec.ts:40](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L40) | Unresolved argument of zod#z.object |
| 241 | `ZOD-027` | [packages/opencode/src/durable/tool-dispatch.spec.ts:54](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L54) | Unresolved argument of zod#z.object |
| 242 | `ZOD-027` | [packages/opencode/src/durable/tool-dispatch.spec.ts:64](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L64) | Unresolved argument of zod#z.object |
| 243 | `ZOD-027` | [packages/opencode/src/durable/tool-dispatch.spec.ts:73](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L73) | Unresolved argument of zod#z.object |
| 244 | `ZOD-027` | [packages/opencode/src/live/opencode-mcp.live.spec.ts:38](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/live/opencode-mcp.live.spec.ts#L38) | Unresolved argument of zod#z.object |
| 245 | `ZOD-027` | [packages/opencode/src/live/opencode-mcp.live.spec.ts:53](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/live/opencode-mcp.live.spec.ts#L53) | Unresolved argument of zod#z.object |
| 246 | `ZOD-027` | [packages/opencode/src/opencode-features.spec.ts:24](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-features.spec.ts#L24) | Unresolved argument of zod#z.object |
| 247 | `ZOD-027` | [packages/opencode/src/opencode-features.spec.ts:32](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-features.spec.ts#L32) | Unresolved argument of zod#z.object |
| 248 | `ZOD-027` | [packages/opencode/src/opencode-features.spec.ts:44](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-features.spec.ts#L44) | Unresolved argument of zod#z.object |
| 249 | `ZOD-027` | [packages/opencode/src/opencode-features.spec.ts:63](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-features.spec.ts#L63) | Unresolved argument of zod#z.object |
| 250 | `ZOD-027` | [packages/opencode/src/opencode-mcp.spec.ts:32](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-mcp.spec.ts#L32) | Unresolved argument of zod#z.object |
| 251 | `ZOD-027` | [packages/opencode/src/opencode-mcp.spec.ts:44](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-mcp.spec.ts#L44) | Unresolved argument of zod#z.object |
| 252 | `ZOD-027` | [packages/poppy/src/company/agent-poppy.e2e.spec.ts:54](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/company/agent-poppy.e2e.spec.ts#L54) | Unresolved argument of zod#z.object |
| 253 | `ZOD-027` | [packages/poppy/src/company/agent-poppy.e2e.spec.ts:69](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/company/agent-poppy.e2e.spec.ts#L69) | Unresolved argument of zod#z.object |
| 254 | `ZOD-027` | [packages/poppy/src/company/agent-poppy.e2e.spec.ts:84](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/company/agent-poppy.e2e.spec.ts#L84) | Unresolved argument of zod#z.object |
| 255 | `ZOD-027` | [packages/poppy/src/turn.spec.ts:22](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/turn.spec.ts#L22) | Unresolved argument of zod#z.object |
| 256 | `ZOD-056` | [examples/agent-demo/src/tools/get-weather.tool.ts:11](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/tools/get-weather.tool.ts#L11) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 257 | `ZOD-056` | [examples/agent-demo/src/tools/purge-cache.tool.ts:11](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/examples/agent-demo/src/tools/purge-cache.tool.ts#L11) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 258 | `ZOD-056` | [packages/channels/src/channels.e2e.spec.ts:22](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/channels/src/channels.e2e.spec.ts#L22) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 259 | `ZOD-056` | [packages/core/src/agent-loop.independent.spec.ts:31](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/core/src/agent-loop.independent.spec.ts#L31) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 260 | `ZOD-056` | [packages/mcp-server/src/agent-mcp-server.binding.spec.ts:21](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.binding.spec.ts#L21) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 261 | `ZOD-056` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:24](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L24) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 262 | `ZOD-056` | [packages/mcp-server/src/agent-mcp-server.http.spec.ts:38](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.http.spec.ts#L38) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 263 | `ZOD-056` | [packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts:34](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/agent-mcp-server.self-mounted.spec.ts#L34) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 264 | `ZOD-056` | [packages/mcp-server/src/dev-tools/dev-tools.http.spec.ts:161](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/dev-tools/dev-tools.http.spec.ts#L161) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 265 | `ZOD-056` | [packages/mcp-server/src/routes/mcp-route.http.spec.ts:99](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp-server/src/routes/mcp-route.http.spec.ts#L99) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 266 | `ZOD-056` | [packages/mcp/src/agent-mcp.module.spec.ts:80](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/mcp/src/agent-mcp.module.spec.ts#L80) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 267 | `ZOD-056` | [packages/opencode/src/durable/tool-dispatch.spec.ts:29](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L29) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 268 | `ZOD-056` | [packages/opencode/src/durable/tool-dispatch.spec.ts:54](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/durable/tool-dispatch.spec.ts#L54) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 269 | `ZOD-056` | [packages/opencode/src/live/opencode-mcp.live.spec.ts:53](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/live/opencode-mcp.live.spec.ts#L53) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 270 | `ZOD-056` | [packages/opencode/src/opencode-features.spec.ts:44](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-features.spec.ts#L44) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 271 | `ZOD-056` | [packages/opencode/src/opencode-mcp.spec.ts:44](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/opencode/src/opencode-mcp.spec.ts#L44) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 272 | `ZOD-056` | [packages/poppy/src/company/agent-poppy.e2e.spec.ts:84](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/company/agent-poppy.e2e.spec.ts#L84) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 273 | `ZOD-056` | [packages/poppy/src/turn.spec.ts:22](https://github.com/DavideCarvalho/nestjs-agent/blob/16f75ded296230b49891f74de16e65db53cc67a1/packages/poppy/src/turn.spec.ts#L22) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,427 | 3 | 368 |
| `supertest` | 7.3.2 | 0 | 1,440 | 0 | 0 |
| `react` | 19.3.1 | 0 | 410 | 6 | 0 |
| `vitest` | 5.1.2 | 0 | 317 | 5 | 0 |
| `zod` | 4.6.7 | 0 | 235 | 53 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 150 | 7 | 0 |
| `@nestjs/testing` | 12.7.1 | 0 | 125 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 11 | 74 | 24 |
| `drizzle-orm` | 0.45.4 | 3 | 39 | 19 | 0 |
| `@nestjs/core` | 12.7.1 | 0 | 29 | 31 | 0 |
| `ioredis` | 6.2.0 | 0 | 2 | 48 | 8 |
| `@mikro-orm/core` | 7.2.14 | 0 | 29 | 8 | 0 |
| `jose` | 6.3.1 | 0 | 15 | 10 | 0 |
| `mysql2` | 3.27.0 | 0 | 9 | 6 | 0 |
| `redis` | 6.4.0 | 0 | 3 | 0 | 8 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `ai` | 7.1.5, 7.1.7 | 0 | 5 | 1 | 0 |
| `vite` | 8.4.4 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 2 | 0 |
| `@mikro-orm/postgresql` | 7.2.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **4,256** | **273** | **409** |

<details>
<summary>Results by rule (141 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 3 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 19 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 3 | 6 | 16 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 3 | 1 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 2 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 8 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 8 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 8 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 8 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 8 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 8 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 8 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 2 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 3 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 2 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 11 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 2 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 25 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 2 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 1 | 1 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 5 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 0 | 2 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 5 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 1 | 2 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 5 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 2 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 9 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 125 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 0 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 10 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 10 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 12 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 12 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 10 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 12 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 2 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 10 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 10 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 59 | 4 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 15 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 61 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 51 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 219 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 2 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 286 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 740 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 286 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 122 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 248 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 148 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 248 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 147 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 248 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 27 | 1 | 120 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 172 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 40 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 248 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 147 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 6 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 6 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 43 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 231 | 5 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 14 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 22 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 137 | 35 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 94 | 18 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@mikro-orm/nestjs`, `@nestjs/cqrs`, `@nestjs/event-emitter`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `zod`, so their rules did not run.
- **No rule pack.** 105 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@a2ui/react`, `@a2ui/web_core`, `@ag-ui/client`, `@ag-ui/core`, `@ai-sdk/react`, `@arethetypeswrong/cli`, `@base-ui/react`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@dudousxd/durable-worker`, `@dudousxd/nestjs-codegen`, `@dudousxd/nestjs-context`, `@dudousxd/nestjs-diagnostics`, `@dudousxd/nestjs-durable`, `@dudousxd/nestjs-durable-core`, `@dudousxd/nestjs-durable-transport-event-emitter`, `@dudousxd/nestjs-media`, `@dudousxd/nestjs-media-client`, `@dudousxd/nestjs-media-core`, `@dudousxd/nestjs-media-testing`, `@dudousxd/nestjs-telescope`, `@emotion/react`, `@emotion/styled`, `@fontsource-variable/geist`, `@fontsource/jetbrains-mono`, `@fontsource/sora`, `@json-render/core`, `@json-render/react`, `@mikro-orm/mysql`, `@mikro-orm/sqlite`, `@modelcontextprotocol/client`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@mui/material`, `@nestjs/ai`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/mcp`, `@nestjs/platform-express`, `@nestjs/resilience`, `@nestjs/storage`, `@nestjs/workflows`, `@opencode/client`, `@resvg/resvg-js`, `@standard-schema/spec`, `@streamdown/code`, `@streamdown/math`, `@streamdown/mermaid`, `@swc/core`, `@tailwindcss/browser`, `@tailwindcss/vite`, `@tanstack/charts`, `@testcontainers/mysql`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@testing-library/dom`, `@types/better-sqlite3`, `@types/express`, `@types/multer`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript/typescript6`, `acorn`, `acorn-jsx`, `ajv`, `better-sqlite3`, `bootstrap`, `class-variance-authority`, `clsx`, `cmdk`, `esbuild`, `happy-dom`, `jsdom`, `katex`, `nestjs-agent-before`, `node-sql-parser`, `nuqs`, `playwright-core`, `postgres`, `prism-react-renderer`, `prop-types`, `publint`, `react-markdown`, `react-native`, `react-native-webview`, `reflect-metadata`, `rehype-katex`, `rehype-sanitize`, `remark-gfm`, `remark-math`, `sass`, `streamdown`, `tailwind-merge`, `testcontainers`, `tsup`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `unist-util-visit`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DavideCarvalho/nestjs-agent.git
cd nestjs-agent
git checkout 16f75ded296230b49891f74de16e65db53cc67a1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
