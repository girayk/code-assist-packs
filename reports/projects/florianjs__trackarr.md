# florianjs/trackarr

The scan reported 11 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [florianjs/trackarr](https://github.com/florianjs/trackarr) |
| Commit | [`043dcd6`](https://github.com/florianjs/trackarr/tree/043dcd64c067ec55befccd3fd987846ac22f6903) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 707 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,809 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 11 | Code Assist found that the code breaks the rule |
| Passed | 1,735 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **1,809** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [florianjs__trackarr.csv](florianjs__trackarr.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 11 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 11 places</summary>

- [tests/federation/browser.ts:331](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/browser.ts#L331)
- [tests/federation/browser.ts:551](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/browser.ts#L551)
- [tests/federation/browser.ts:561](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/browser.ts#L561)
- [tests/federation/browser.ts:661](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/browser.ts#L661)
- [tests/federation/browser.ts:664](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/browser.ts#L664)
- [tests/federation/rarity-browser.ts:99](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L99)
- [tests/federation/rarity-browser.ts:110](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L110)
- [tests/federation/rarity.ts:129](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L129)
- [tests/federation/rarity.ts:135](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L135)
- [tests/federation/rarity.ts:137](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L137)
- [tests/federation/rarity.ts:139](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L139)

</details>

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
| 1 | `DRIZZLE-005` | [server/utils/memberRoles.ts:32](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/memberRoles.ts#L32) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [server/utils/memberRoles.ts:33](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/memberRoles.ts#L33) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-008` | [server/api/forum/categories/\[id\].get.ts:87](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/forum/categories/%5Bid%5D.get.ts#L87) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-009` | [server/api/catalog-filters.put.ts:10](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/catalog-filters.put.ts#L10) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 5 | `DRIZZLE-009` | [server/api/notices.post.ts:21](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L21) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 6 | `DRIZZLE-009` | [server/api/notices.post.ts:28](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L28) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 7 | `DRIZZLE-009` | [server/api/users/me/profile.put.ts:25](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/users/me/profile.put.ts#L25) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 8 | `DRIZZLE-009` | [server/api/users/me/scene.put.ts:13](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/users/me/scene.put.ts#L13) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 9 | `DRIZZLE-014` | [server/api/admin/categories/\[id\].put.ts:81](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/admin/categories/%5Bid%5D.put.ts#L81) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 10 | `DRIZZLE-014` | [server/api/auth/login.post.ts:126](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/auth/login.post.ts#L126) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 11 | `DRIZZLE-014` | [server/api/bounties/\[id\]/index.patch.ts:40](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/bounties/%5Bid%5D/index.patch.ts#L40) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 12 | `DRIZZLE-014` | [server/api/messages/\[id\].get.ts:47](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/messages/%5Bid%5D.get.ts#L47) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 13 | `DRIZZLE-014` | [server/utils/twoFactor.ts:53](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/twoFactor.ts#L53) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 14 | `DRIZZLE-014` | [tests/federation/inventory.ts:90](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/inventory.ts#L90) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 15 | `DRIZZLE-014` | [tests/federation/inventory.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/inventory.ts#L92) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 16 | `DRIZZLE-015` | [server/api/torrents/\[hash\]/index.patch.ts:129](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/torrents/%5Bhash%5D/index.patch.ts#L129) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 17 | `DRIZZLE-015` | [server/utils/payments/invoices.ts:111](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/payments/invoices.ts#L111) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 18 | `DRIZZLE-018` | [scripts/seed-categories.ts:7](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/scripts/seed-categories.ts#L7) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 19 | `DRIZZLE-018` | [server/api/messages/block.post.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/messages/block.post.ts#L27) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 20 | `DRIZZLE-018` | [server/api/notices.post.ts:21](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L21) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 21 | `DRIZZLE-018` | [server/api/notices.post.ts:28](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L28) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 22 | `DRIZZLE-018` | [server/api/shoutbox/messages/\[id\]/reactions.post.ts:38](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/shoutbox/messages/%5Bid%5D/reactions.post.ts#L38) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 23 | `DRIZZLE-018` | [server/utils/adminLog.ts:260](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/adminLog.ts#L260) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 24 | `DRIZZLE-018` | [server/utils/payments/invoices.ts:150](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/payments/invoices.ts#L150) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 25 | `DRIZZLE-018` | [server/utils/trophies.ts:20](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/trophies.ts#L20) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 26 | `DRIZZLE-018` | [tests/federation/inventory.ts:43](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/inventory.ts#L43) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 27 | `DRIZZLE-018` | [tests/federation/inventory.ts:89](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/inventory.ts#L89) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 28 | `DRIZZLE-018` | [tests/federation/rarity.ts:37](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L37) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 29 | `DRIZZLE-018` | [tests/federation/rarity.ts:149](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity.ts#L149) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 30 | `DRIZZLE-018` | [tests/federation/release.ts:113](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/release.ts#L113) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 31 | `DRIZZLE-018` | [tests/federation/release.ts:147](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/release.ts#L147) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 32 | `DRIZZLE-020` | [server/api/notices.post.ts:21](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L21) | Cannot verify drizzle-orm/postgres-js#drizzle set |
| 33 | `DRIZZLE-020` | [server/api/notices.post.ts:28](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/api/notices.post.ts#L28) | Cannot verify drizzle-orm/postgres-js#drizzle set |
| 34 | `IOREDIS-009` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default protocol |
| 35 | `IOREDIS-009` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default protocol |
| 36 | `IOREDIS-009` | [tests/federation/partition/services.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/partition/services.ts#L27) | Cannot verify ioredis#default protocol |
| 37 | `IOREDIS-009` | [tests/federation/rarity-browser.ts:54](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L54) | Cannot verify ioredis#default protocol |
| 38 | `IOREDIS-010` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default sentinels |
| 39 | `IOREDIS-010` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default sentinels |
| 40 | `IOREDIS-010` | [tests/federation/partition/services.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/partition/services.ts#L27) | Cannot verify ioredis#default sentinels |
| 41 | `IOREDIS-010` | [tests/federation/rarity-browser.ts:54](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L54) | Cannot verify ioredis#default sentinels |
| 42 | `IOREDIS-011` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default name |
| 43 | `IOREDIS-011` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default name |
| 44 | `IOREDIS-016` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default retryStrategy |
| 45 | `IOREDIS-016` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default retryStrategy |
| 46 | `IOREDIS-016` | [tests/federation/partition/services.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/partition/services.ts#L27) | Cannot verify ioredis#default retryStrategy |
| 47 | `IOREDIS-016` | [tests/federation/rarity-browser.ts:54](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L54) | Cannot verify ioredis#default retryStrategy |
| 48 | `IOREDIS-017` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default maxRetriesPerRequest |
| 49 | `IOREDIS-017` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default maxRetriesPerRequest |
| 50 | `IOREDIS-017` | [tests/federation/partition/services.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/partition/services.ts#L27) | Cannot verify ioredis#default maxRetriesPerRequest |
| 51 | `IOREDIS-017` | [tests/federation/rarity-browser.ts:54](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L54) | Cannot verify ioredis#default maxRetriesPerRequest |
| 52 | `IOREDIS-019` | [server/redis/client.ts:92](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L92) | Cannot verify ioredis#default himportFieldsets |
| 53 | `IOREDIS-019` | [server/redis/client.ts:109](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/redis/client.ts#L109) | Cannot verify ioredis#default himportFieldsets |
| 54 | `IOREDIS-019` | [tests/federation/partition/services.ts:27](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/partition/services.ts#L27) | Cannot verify ioredis#default himportFieldsets |
| 55 | `IOREDIS-019` | [tests/federation/rarity-browser.ts:54](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/federation/rarity-browser.ts#L54) | Cannot verify ioredis#default himportFieldsets |
| 56 | `PINO-007` | [server/utils/logger.ts:5](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/server/utils/logger.ts#L5) | Cannot verify pino#default transport.targets |
| 57 | `VUE-010` | [tests/home-designs.test.ts:89](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/tests/home-designs.test.ts#L89) | Unresolved argument of vue#reactive |
| 58 | `ZOD-027` | [shared/utils/appearance.ts:601](https://github.com/florianjs/trackarr/blob/043dcd64c067ec55befccd3fd987846ac22f6903/shared/utils/appearance.ts#L601) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 11 | 883 | 33 | 0 |
| `zod` | 4.6.7 | 0 | 751 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 96 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 22 | 2 |
| `pino` | 10.4.0 | 0 | 4 | 1 | 3 |
| `vue` | 3.5.45, 3.5.48 | 0 | 0 | 1 | 0 |
| `nuxt` | 4.7.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **11** | **1,735** | **58** | **5** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 59 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 5 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 553 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 49 | 7 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 31 | 2 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 38 | 14 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 11 | 56 | 0 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 3 | 2 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 79 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 4 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 34 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 45 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 10 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 11 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 11 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 204 | 1 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 49 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 49 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 379 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `nuxt`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ffmpeg/core`, `@ffmpeg/ffmpeg`, `@ffmpeg/util`, `@fontsource/ibm-plex-mono`, `@fontsource/ibm-plex-sans`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@fontsource/nunito`, `@fontsource/source-serif-4`, `@fontsource/space-grotesk`, `@iconify-json/ph`, `@noble/hashes`, `@nuxt/icon`, `@nuxtjs/i18n`, `@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@scure/base`, `@scure/bip32`, `@tailwindcss/vite`, `@tiptap/extension-color`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-style`, `@tiptap/starter-kit`, `@tiptap/vue-3`, `@types/bencode`, `@types/create-torrent`, `@types/node`, `@types/parse-torrent`, `@types/sanitize-html`, `@vitest/coverage-v8`, `@vue/devtools-api`, `@vueuse/core`, `bencode`, `chart.js`, `create-torrent`, `dompurify`, `drizzle-kit`, `esbuild`, `fflate`, `marked`, `mediainfo.js`, `nuxt-auth-utils`, `parse-torrent`, `pinia`, `pino-pretty`, `postgres`, `sanitize-html`, `sharp`, `tsx`, `uuid`, `vitepress`, `vue-chartjs`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/florianjs/trackarr.git
cd trackarr
git checkout 043dcd64c067ec55befccd3fd987846ac22f6903
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
