# AsenaJs/hono-adapter

The scan reported no problems. 25 of the 108 checks stayed open.

| | |
|---|---|
| Project | [AsenaJs/hono-adapter](https://github.com/AsenaJs/hono-adapter), "Hono server and websocket adapter for Asenajs" |
| Commit | [`bf1d0cf`](https://github.com/AsenaJs/hono-adapter/tree/bf1d0cf694fd182399d69d3cbb9d092bddf973f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 87 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 108 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 82 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **108** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AsenaJs__hono-adapter.csv](AsenaJs__hono-adapter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-012` | [lib/utils/serveStatic.ts:27](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/lib/utils/serveStatic.ts#L27) | Cannot verify hono/serve-static#serveStatic pathResolve |
| 2 | `HONO-016` | [lib/HonoContextWrapper.ts:480](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/lib/HonoContextWrapper.ts#L480) | A condition decides whether hono/cookie#setCookie runs |
| 3 | `ZOD-015` | [test/RouteContextContract.test.ts:24](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L24) | Unresolved argument of zod#z.union |
| 4 | `ZOD-027` | [test/ComposedRouteParity.test.ts:14](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/ComposedRouteParity.test.ts#L14) | Unresolved argument of zod#z.object |
| 5 | `ZOD-027` | [test/RouteContextContract.test.ts:21](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L21) | Unresolved argument of zod#z.object |
| 6 | `ZOD-027` | [test/RouteContextContract.test.ts:24](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L24) | Unresolved argument of zod#z.object |
| 7 | `ZOD-027` | [test/RouteContextContract.test.ts:25](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L25) | Unresolved argument of zod#z.object |
| 8 | `ZOD-027` | [test/RouteContextContract.test.ts:26](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L26) | Unresolved argument of zod#z.object |
| 9 | `ZOD-027` | [test/RouteContextContract.test.ts:182](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L182) | Unresolved argument of zod#z.object |
| 10 | `ZOD-027` | [test/RouteContextTypes.test.ts:6](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextTypes.test.ts#L6) | Unresolved argument of zod#z.object |
| 11 | `ZOD-027` | [test/RouteContextTypes.test.ts:7](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextTypes.test.ts#L7) | Unresolved argument of zod#z.object |
| 12 | `ZOD-027` | [test/contractSharedInput.test.ts:30](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/contractSharedInput.test.ts#L30) | Unresolved argument of zod#z.object |
| 13 | `ZOD-027` | [test/contractSharedInput.test.ts:60](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/contractSharedInput.test.ts#L60) | Unresolved argument of zod#z.object |
| 14 | `ZOD-027` | [test/contractSharedInput.test.ts:94](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/contractSharedInput.test.ts#L94) | Unresolved argument of zod#z.object |
| 15 | `ZOD-031` | [test/RouteContextContract.test.ts:24](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L24) | Unresolved argument of zod#z.array |
| 16 | `ZOD-031` | [test/RouteContextContract.test.ts:182](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L182) | Unresolved argument of zod#z.array |
| 17 | `ZOD-056` | [test/RouteContextContract.test.ts:21](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L21) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 18 | `ZOD-056` | [test/RouteContextContract.test.ts:24](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L24) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 19 | `ZOD-056` | [test/RouteContextContract.test.ts:24](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L24) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 20 | `ZOD-056` | [test/RouteContextContract.test.ts:26](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L26) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 21 | `ZOD-056` | [test/RouteContextContract.test.ts:182](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextContract.test.ts#L182) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 22 | `ZOD-056` | [test/RouteContextTypes.test.ts:6](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextTypes.test.ts#L6) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 23 | `ZOD-056` | [test/RouteContextTypes.test.ts:27](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/RouteContextTypes.test.ts#L27) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 24 | `ZOD-056` | [test/contractSharedInput.test.ts:60](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/contractSharedInput.test.ts#L60) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 25 | `ZOD-056` | [test/contractSharedInput.test.ts:94](https://github.com/AsenaJs/hono-adapter/blob/bf1d0cf694fd182399d69d3cbb9d092bddf973f9/test/contractSharedInput.test.ts#L94) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 78 | 23 | 0 |
| `hono` | 5.0.4 | 0 | 4 | 2 | 1 |
| **Total** | | **0** | **82** | **25** | **1** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 2 | 0 | 0 |
| [`HONO-012`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L154-L154) | 0 | 0 | 1 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 1 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 40 | 11 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 2 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 36 | 9 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asenajs/asena`, `@changesets/cli`, `@hono/zod-validator`, `@types/bun`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AsenaJs/hono-adapter.git
cd hono-adapter
git checkout bf1d0cf694fd182399d69d3cbb9d092bddf973f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
