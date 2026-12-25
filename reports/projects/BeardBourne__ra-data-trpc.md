# BeardBourne/ra-data-trpc

The scan reported no problems. 22 of the 382 checks stayed open.

| | |
|---|---|
| Project | [BeardBourne/ra-data-trpc](https://github.com/BeardBourne/ra-data-trpc), "react-admin dataProvider for tRPC routers, and the server helpers that build routers in its shape. Not affiliated with Marmelab." |
| Commit | [`7112273`](https://github.com/BeardBourne/ra-data-trpc/tree/7112273ea2c3ffc5cf817fe3d46891e35d4ab305) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 382 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 350 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **382** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BeardBourne__ra-data-trpc.csv](BeardBourne__ra-data-trpc.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/raCoreForm.test.ts:100](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/raCoreForm.test.ts#L100) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [src/raCoreForm.test.ts:103](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/raCoreForm.test.ts#L103) | A condition decides whether react#createElement runs |
| 3 | `TRPC-003` | [src/raCoreList.test.ts:44](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/raCoreList.test.ts#L44) | Unresolved argument of @trpc/server#initTRPC.create |
| 4 | `TRPC-003` | [src/server/contract.test.ts:60](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/contract.test.ts#L60) | Unresolved argument of @trpc/server#initTRPC.context |
| 5 | `TRPC-003` | [src/server/contract.test.ts:85](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/contract.test.ts#L85) | Unresolved argument of @trpc/server#initTRPC.context |
| 6 | `TRPC-003` | [src/server/raProcedures.test.ts:51](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raProcedures.test.ts#L51) | Unresolved argument of @trpc/server#initTRPC.context |
| 7 | `TRPC-003` | [src/server/raProcedures.test.ts:73](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raProcedures.test.ts#L73) | Unresolved argument of @trpc/server#initTRPC.context |
| 8 | `TRPC-003` | [src/server/raResource.test.ts:85](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raResource.test.ts#L85) | Unresolved argument of @trpc/server#initTRPC.context |
| 9 | `TRPC-003` | [src/server/raResource.test.ts:94](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raResource.test.ts#L94) | Unresolved argument of @trpc/server#initTRPC.context |
| 10 | `TRPC-003` | [src/server/raResource.test.ts:95](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raResource.test.ts#L95) | Unresolved argument of @trpc/server#initTRPC.context |
| 11 | `TRPC-003` | [src/server/raResourcePage.test.ts:41](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raResourcePage.test.ts#L41) | Unresolved argument of @trpc/server#initTRPC.create |
| 12 | `TRPC-003` | [src/server/raResourcePage.test.ts:109](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raResourcePage.test.ts#L109) | Unresolved argument of @trpc/server#initTRPC.create |
| 13 | `TRPC-003` | [src/server/raSyncLinks.test.ts:127](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/server/raSyncLinks.test.ts#L127) | Unresolved argument of @trpc/server#initTRPC.context |
| 14 | `TRPC-003` | [src/typed.test.ts:41](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/typed.test.ts#L41) | Unresolved argument of @trpc/server#initTRPC.create |
| 15 | `TRPC-003` | [src/typed.test.ts:68](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/typed.test.ts#L68) | Unresolved argument of @trpc/server#initTRPC.create |
| 16 | `TRPC-003` | [src/typed.test.ts:75](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/typed.test.ts#L75) | Unresolved argument of @trpc/server#initTRPC.create |
| 17 | `TRPC-003` | [src/typedHooks.test.ts:25](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/typedHooks.test.ts#L25) | Unresolved argument of @trpc/server#initTRPC.create |
| 18 | `TRPC-010` | [src/errorKind.test.ts:23](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/errorKind.test.ts#L23) | Cannot verify @trpc/server#TRPCError code |
| 19 | `TRPC-011` | [src/errorKind.test.ts:23](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/errorKind.test.ts#L23) | Cannot verify @trpc/server#TRPCError code |
| 20 | `VITEST-002` | [src/raCoreForm.test.ts:153](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/raCoreForm.test.ts#L153) | Unresolved argument of vitest#afterEach |
| 21 | `VITEST-002` | [src/raCoreList.test.ts:74](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/raCoreList.test.ts#L74) | Unresolved argument of vitest#afterEach |
| 22 | `VITEST-002` | [src/typedHooks.test.ts:44](https://github.com/BeardBourne/ra-data-trpc/blob/7112273ea2c3ffc5cf817fe3d46891e35d4ab305/src/typedHooks.test.ts#L44) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 192 | 0 | 0 |
| `@trpc/server` | 11.36.8 | 0 | 116 | 17 | 9 |
| `@testing-library/react` | 16.3.3 | 0 | 28 | 0 | 1 |
| `react` | 19.3.1 | 0 | 13 | 2 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 3 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **350** | **22** | **10** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 2 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 10 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 19 | 15 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 9 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 4 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 9 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 4 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 3 | 0 | 6 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 1 | 0 | 3 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 9 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 9 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 10 | 0 | 0 |
| [`TRPC-013`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576) | 0 | 5 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 34 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 3 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 14 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 57 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 90 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@trpc/client`, `@types/node`, `@types/react`, `es-toolkit`, `eslint`, `jsdom`, `ra-core`, `ra-data-fakerest`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BeardBourne/ra-data-trpc.git
cd ra-data-trpc
git checkout 7112273ea2c3ffc5cf817fe3d46891e35d4ab305
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
