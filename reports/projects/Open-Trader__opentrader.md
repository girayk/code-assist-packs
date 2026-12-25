# Open-Trader/opentrader

The scan reported no problems. 22 of the 254 checks stayed open.

| | |
|---|---|
| Project | [Open-Trader/opentrader](https://github.com/Open-Trader/opentrader) |
| Commit | [`8b8e245`](https://github.com/Open-Trader/opentrader/tree/8b8e24599599df214b12b4263553885854015b4b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 482 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 254 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 205 | The rule does not concern this place or the installed version |
| **Total** | **254** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Open-Trader__opentrader.csv](Open-Trader__opentrader.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TRPC-009` | [packages/trpc/src/trpc.ts:5](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/trpc.ts#L5) | Cannot verify @trpc/server#initTRPC.context transformer |
| 2 | `TRPC-010` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:29](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 3 | `TRPC-010` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:47](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 4 | `TRPC-010` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:28](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 5 | `TRPC-010` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:36](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 6 | `TRPC-010` | [packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts:24](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 7 | `TRPC-010` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:27](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |
| 8 | `TRPC-010` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:35](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |
| 9 | `TRPC-011` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:29](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 10 | `TRPC-011` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:47](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 11 | `TRPC-011` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:28](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-011` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:36](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-011` | [packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts:24](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-011` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:27](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-011` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:35](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-012` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:29](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L29) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-012` | [packages/trpc/src/routers/private/bot/create-bot/handler.ts:47](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/bot/create-bot/handler.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-012` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:28](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-012` | [packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts:36](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/create-bot/handler.ts#L36) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-012` | [packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts:24](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/dca-bot/update-bot/handler.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-012` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:27](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L27) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-012` | [packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts:35](https://github.com/Open-Trader/opentrader/blob/8b8e24599599df214b12b4263553885854015b4b/packages/trpc/src/routers/private/grid-bot/create-bot/handler.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.65 | 0 | 0 | 0 | 163 |
| `@trpc/server` | 11.4.1 | 0 | 26 | 22 | 0 |
| `@prisma/client` | 6.9.0 | 0 | 0 | 0 | 14 |
| `pino` | 9.7.0 | 0 | 0 | 0 | 14 |
| `vitest` | 3.2.3 | 0 | 0 | 0 | 14 |
| `fastify` | 5.4.0 | 0 | 1 | 0 | 0 |
| `express` | 4.21.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **27** | **22** | **205** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 7 | 7 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 7 | 7 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 7 | 7 | 0 |
| [`TRPC-013`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576) | 0 | 1 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 10 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 64 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 4 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 88 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.9.0 (rules cover 7.x), `express` 4.21.2 (rules cover 5.x), `pino` 9.7.0 (rules cover 10.x), `vitest` 3.2.3 (rules cover 5.x), `zod` 3.25.65 (rules cover 4.x).
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@fastify/cors`, `@fastify/static`, `@moonrepo/cli`, `@trpc/client`, `@types/async`, `@types/big.js`, `@types/express`, `@types/lodash`, `@types/node`, `async`, `big.js`, `ccxt`, `chalk`, `commander`, `cron`, `dts-bundle-generator`, `emittery`, `esbuild`, `execa`, `husky`, `json5`, `lint-staged`, `lodash`, `oxlint`, `pino-pretty`, `prettier`, `prettier-plugin-prisma`, `prisma`, `random-words`, `react-querybuilder`, `rimraf`, `superjson`, `table`, `technicalindicators`, `ts-loader`, `ts-node`, `tsconfig-moon`, `tslib`, `tsup`, `tsx`, `typescript`, `zod-prisma-types`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Open-Trader/opentrader.git
cd opentrader
git checkout 8b8e24599599df214b12b4263553885854015b4b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
