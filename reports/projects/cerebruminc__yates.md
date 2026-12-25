# cerebruminc/yates

The scan reported no problems. 24 of the 30 checks stayed open.

| | |
|---|---|
| Project | [cerebruminc/yates](https://github.com/cerebruminc/yates), "Role based access control for Prisma Apps" |
| Commit | [`80f2a19`](https://github.com/cerebruminc/yates/tree/80f2a19a91020f37bdcdaa78e1136781d425ecff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 30 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **30** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cerebruminc__yates.csv](cerebruminc__yates.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PRISMA-001` | [src/index.ts:636](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L636) | Unresolved argument of @prisma/client#PrismaClient |
| 2 | `PRISMA-001` | [src/index.ts:1117](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L1117) | Unresolved argument of @prisma/client#PrismaClient |
| 3 | `PRISMA-001` | [src/index.ts:1413](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L1413) | Unresolved argument of @prisma/client#PrismaClient |
| 4 | `PRISMA-001` | [test/integration/nested-transactions.spec.ts:15](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/test/integration/nested-transactions.spec.ts#L15) | Unresolved argument of @prisma/client#PrismaClient |
| 5 | `PRISMA-001` | [test/types/index.ts:153](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/test/types/index.ts#L153) | Unresolved argument of @prisma/client#PrismaClient |
| 6 | `PRISMA-004` | [src/index.ts:606](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L606) | Unresolved argument of @prisma/client#PrismaClient |
| 7 | `PRISMA-004` | [src/index.ts:1677](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L1677) | Unresolved argument of @prisma/client#PrismaClient |
| 8 | `PRISMA-005` | [src/index.ts:638](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L638) | Unresolved argument of @prisma/client#PrismaClient |
| 9 | `PRISMA-005` | [src/index.ts:641](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L641) | Unresolved argument of @prisma/client#PrismaClient |
| 10 | `PRISMA-005` | [src/index.ts:654](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L654) | Unresolved argument of @prisma/client#PrismaClient |
| 11 | `PRISMA-005` | [src/index.ts:666](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L666) | Unresolved argument of @prisma/client#PrismaClient |
| 12 | `PRISMA-009` | [src/index.ts:606](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L606) | Unresolved argument of @prisma/client#PrismaClient |
| 13 | `PRISMA-009` | [src/index.ts:1677](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L1677) | Unresolved argument of @prisma/client#PrismaClient |
| 14 | `PRISMA-010` | [src/index.ts:638](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L638) | Unresolved argument of @prisma/client#PrismaClient |
| 15 | `PRISMA-010` | [src/index.ts:641](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L641) | Unresolved argument of @prisma/client#PrismaClient |
| 16 | `PRISMA-010` | [src/index.ts:654](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L654) | Unresolved argument of @prisma/client#PrismaClient |
| 17 | `PRISMA-010` | [src/index.ts:666](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/index.ts#L666) | Unresolved argument of @prisma/client#PrismaClient |
| 18 | `PRISMA-011` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Unresolved argument of @prisma/client#PrismaClient |
| 19 | `PRISMA-012` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient datasourceUrl, datasources |
| 20 | `PRISMA-015` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient errorFormat, adapter, accelerateUrl, log, transactionOptions, omit, comments, queryPlanCacheMaxSize, __internal |
| 21 | `PRISMA-016` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient comments |
| 22 | `PRISMA-017` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient queryPlanCacheMaxSize |
| 23 | `PRISMA-018` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient accelerateUrl |
| 24 | `PRISMA-019` | [src/prisma-client.ts:22](https://github.com/cerebruminc/yates/blob/80f2a19a91020f37bdcdaa78e1136781d425ecff/src/prisma-client.ts#L22) | Cannot verify @prisma/client#PrismaClient omit |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 7.7.0 | 0 | 0 | 24 | 6 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **24** | **6** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 5 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 2 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 4 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 2 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 4 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 1 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 6 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 5 bundled or binary files were left out.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@prisma/adapter-pg`, `@prisma/client-runtime-utils`, `@types/cls-hooked`, `@types/debug`, `@types/jest`, `@types/lodash`, `@types/uuid`, `cls-hooked`, `debug`, `dotenv`, `jest`, `lodash`, `node-sql-parser`, `prisma`, `rimraf`, `ts-jest`, `type-fest`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cerebruminc/yates.git
cd yates
git checkout 80f2a19a91020f37bdcdaa78e1136781d425ecff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
