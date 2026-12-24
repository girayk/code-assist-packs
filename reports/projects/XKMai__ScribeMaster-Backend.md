# XKMai/ScribeMaster-Backend

The scan reported no problems. 7 of the 245 checks stayed open.

| | |
|---|---|
| Project | [XKMai/ScribeMaster-Backend](https://github.com/XKMai/ScribeMaster-Backend) |
| Commit | [`71adf6f`](https://github.com/XKMai/ScribeMaster-Backend/tree/71adf6f979992bc3bc8fa4a9417e9f716df8ea06) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 245 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 233 | The rule does not concern this place or the installed version |
| **Total** | **245** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [XKMai__ScribeMaster-Backend.csv](XKMai__ScribeMaster-Backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [main.ts:66](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L66) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [main.ts:71](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L71) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [main.ts:66](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L66) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [main.ts:71](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L71) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [main.ts:66](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L66) | Cannot verify fastify#default schema.body |
| 6 | `FASTIFY-021` | [main.ts:71](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L71) | Cannot verify fastify#default schema.body |
| 7 | `SOCKETIO-004` | [main.ts:82](https://github.com/XKMai/ScribeMaster-Backend/blob/71adf6f979992bc3bc8fa4a9417e9f716df8ea06/main.ts#L82) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.43.1 | 0 | 0 | 0 | 194 |
| `zod` | 3.25.67 | 0 | 0 | 0 | 35 |
| `fastify` | 5.3.2 | 0 | 3 | 6 | 4 |
| `pg` | 8.16.0 | 0 | 2 | 0 | 0 |
| `socket.io` | 4.8.1 | 0 | 0 | 1 | 0 |
| `express` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5** | **7** | **233** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 12 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 111 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 15 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 14 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 27 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 2 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 11 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 24 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.43.1 (rules cover 0.x), `zod` 3.25.67 (rules cover 4.x).
- **No matching code.** The rules for `express` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/cors`, `@fastify/jwt`, `@fastify/postgres`, `@types/node`, `@types/pg`, `bcrypt`, `dotenv`, `drizzle-kit`, `fastify-swagger`, `fs`, `nodemon`, `pg-connection-string`, `tsx`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/XKMai/ScribeMaster-Backend.git
cd ScribeMaster-Backend
git checkout 71adf6f979992bc3bc8fa4a9417e9f716df8ea06
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
