# pedot123456/pmx-digital-solutions-games

The scan reported no problems. 12 of the 58 checks stayed open.

| | |
|---|---|
| Project | [pedot123456/pmx-digital-solutions-games](https://github.com/pedot123456/pmx-digital-solutions-games), "PMX Digital Challenge – Word Rush: touchscreen and multiplayer word-race booth game with live leaderboards and admin dashboard." |
| Commit | [`5853d74`](https://github.com/pedot123456/pmx-digital-solutions-games/tree/5853d7478c6a2c9aada6ffc7d60ccb666451313a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 58 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **58** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pedot123456__pmx-digital-solutions-games.csv](pedot123456__pmx-digital-solutions-games.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [app.ts:84](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/app.ts#L84) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-014` | [app.ts:84](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/app.ts#L84) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-015` | [app.ts:84](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/app.ts#L84) | A condition decides whether fastify#default runs |
| 4 | `FASTIFY-016` | [app.ts:84](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/app.ts#L84) | A condition decides whether fastify#default runs |
| 5 | `FASTIFY-021` | [app.ts:84](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/app.ts#L84) | A condition decides whether fastify#default runs |
| 6 | `PG-002` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 7 | `PG-005` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 8 | `PG-006` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 9 | `PG-008` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 10 | `PG-010` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 11 | `PG-019` | [db.ts:103](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/db.ts#L103) | A condition decides whether pg#default.Pool runs |
| 12 | `SOCKETIO-004` | [realtime.ts:74](https://github.com/pedot123456/pmx-digital-solutions-games/blob/5853d7478c6a2c9aada6ffc7d60ccb666451313a/realtime.ts#L74) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 26 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 8 | 5 | 0 |
| `pg` | 8.23.1 | 0 | 3 | 6 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `vite` | 8.3.2 | 0 | 1 | 0 | 0 |
| `react` | 19.3.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **44** | **12** | **2** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@fastify/static`, `@fontsource-variable/inter`, `@fontsource-variable/nunito`, `@fontsource-variable/space-grotesk`, `@tailwindcss/vite`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `concurrently`, `framer-motion`, `lucide-react`, `puppeteer-core`, `qrcode`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pedot123456/pmx-digital-solutions-games.git
cd pmx-digital-solutions-games
git checkout 5853d7478c6a2c9aada6ffc7d60ccb666451313a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
