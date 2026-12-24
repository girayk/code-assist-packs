# connorshea/mergers-and-acquisitions

The scan reported 16 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [connorshea/mergers-and-acquisitions](https://github.com/connorshea/mergers-and-acquisitions) |
| Commit | [`ba325f5`](https://github.com/connorshea/mergers-and-acquisitions/tree/ba325f5608ec63272f94a1c34e815a1c066f49c6) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 168 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 952 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 16 | Code Assist found that the code breaks the rule |
| Passed | 894 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **952** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [connorshea__mergers-and-acquisitions.csv](connorshea__mergers-and-acquisitions.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [server/dump-import.db.test.ts:236](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L236)
- [server/dump-import.db.test.ts:747](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L747)
- [server/dump-import.db.test.ts:748](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L748)
- [server/dump-import.db.test.ts:770](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L770)
- [server/edits.db.test.ts:937](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/edits.db.test.ts#L937)
- [server/hunt.db.test.ts:397](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.db.test.ts#L397)
- [server/hunt.db.test.ts:438](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.db.test.ts#L438)
- [server/hunt.db.test.ts:490](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.db.test.ts#L490)
- [server/hunt.db.test.ts:581](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.db.test.ts#L581)
- [server/item-creations.db.test.ts:144](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/item-creations.db.test.ts#L144)
- [server/llm-review-job.db.test.ts:250](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/llm-review-job.db.test.ts#L250)

</details>

### 2. Warning: `DRIZZLE-008`, 5 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [server/llm-review-job.ts:160](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/llm-review-job.ts#L160) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 2 | `ANTHROPIC-002` | [server/llm-review-job.ts:160](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/llm-review-job.ts#L160) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 3 | `DRIZZLE-005` | [server/dump-import.ts:871](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.ts#L871) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [server/dump-import.ts:1095](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.ts#L1095) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [server/llm-review-job.ts:811](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/llm-review-job.ts#L811) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [server/sitelink-overlay.ts:64](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/sitelink-overlay.ts#L64) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-008` | [server/dump-import.db.test.ts:500](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L500) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [server/dump-import.ts:1447](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.ts#L1447) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-011` | [server/db.ts:16](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/db.ts#L16) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 10 | `DRIZZLE-011` | [server/hunt.ts:842](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.ts#L842) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 11 | `DRIZZLE-011` | [server/hunt.ts:1077](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.ts#L1077) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 12 | `DRIZZLE-016` | [server/auth/session.ts:183](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/auth/session.ts#L183) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 13 | `DRIZZLE-016` | [server/dump-import.db.test.ts:495](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L495) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 14 | `DRIZZLE-016` | [server/dump-import.db.test.ts:505](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L505) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 15 | `DRIZZLE-018` | [server/candidates.db.test.ts:55](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/candidates.db.test.ts#L55) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 16 | `DRIZZLE-018` | [server/dump-import.db.test.ts:481](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/dump-import.db.test.ts#L481) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 17 | `DRIZZLE-018` | [server/edits.db.test.ts:226](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/edits.db.test.ts#L226) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 18 | `DRIZZLE-018` | [server/entity-labels-sync.ts:106](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/entity-labels-sync.ts#L106) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 19 | `DRIZZLE-018` | [server/hunt.db.test.ts:454](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/hunt.db.test.ts#L454) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 20 | `DRIZZLE-018` | [server/item-creations.ts:230](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/item-creations.ts#L230) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 21 | `DRIZZLE-018` | [server/llm-reviews.db.test.ts:42](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/llm-reviews.db.test.ts#L42) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 22 | `DRIZZLE-018` | [server/properties-sync.ts:25](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/properties-sync.ts#L25) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 23 | `DRIZZLE-018` | [server/sitelink-redirects.ts:216](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/sitelink-redirects.ts#L216) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 24 | `DRIZZLE-018` | [test/db-helpers.ts:123](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/test/db-helpers.ts#L123) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 25 | `DRIZZLE-018` | [test/db-helpers.ts:132](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/test/db-helpers.ts#L132) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 26 | `DRIZZLE-018` | [test/db-helpers.ts:139](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/test/db-helpers.ts#L139) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 27 | `DRIZZLE-021` | [server/auth/tokens.ts:93](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/auth/tokens.ts#L93) | Cannot verify drizzle-orm/mysql2#drizzle set |
| 28 | `HONO-016` | [server/auth/session.ts:56](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/auth/session.ts#L56) | Cannot verify hono/cookie#setCookie partitioned |
| 29 | `MYSQL2-002` | [server/item-creations.ts:335](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/item-creations.ts#L335) | Cannot verify mysql2/promise#default.createConnection ssl |
| 30 | `MYSQL2-002` | [server/outside-merges.ts:177](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/outside-merges.ts#L177) | Cannot verify mysql2/promise#default.createConnection ssl |
| 31 | `MYSQL2-002` | [server/sitelink-redirects.ts:257](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/sitelink-redirects.ts#L257) | Cannot verify mysql2/promise#default.createConnection ssl |
| 32 | `MYSQL2-003` | [server/item-creations.ts:335](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/item-creations.ts#L335) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 33 | `MYSQL2-003` | [server/outside-merges.ts:177](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/outside-merges.ts#L177) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 34 | `MYSQL2-003` | [server/sitelink-redirects.ts:257](https://github.com/connorshea/mergers-and-acquisitions/blob/ba325f5608ec63272f94a1c34e815a1c066f49c6/server/sitelink-redirects.ts#L257) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 16 | 782 | 25 | 2 |
| `mysql2` | 3.26.6 | 0 | 51 | 6 | 0 |
| `react` | 19.3.1 | 0 | 47 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.19.0 | 0 | 5 | 2 | 5 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `hono` | 5.0.1 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| **Total** | | **16** | **894** | **34** | **8** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 5 | 1 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 1 | 5 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 20 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 5 | 2 | 2 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 3 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 549 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 47 | 3 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 83 | 12 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 11 | 61 | 0 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 7 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 1 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 9 | 3 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 9 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 2 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 28 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/ibm-plex-sans`, `@hono/node-server`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `concurrently`, `dotenv`, `drizzle-kit`, `knip`, `react-router-dom`, `typescript`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/connorshea/mergers-and-acquisitions.git
cd mergers-and-acquisitions
git checkout ba325f5608ec63272f94a1c34e815a1c066f49c6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
