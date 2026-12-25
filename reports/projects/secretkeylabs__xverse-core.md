# secretkeylabs/xverse-core

The scan reported no problems. 40 of the 284 checks stayed open.

| | |
|---|---|
| Project | [secretkeylabs/xverse-core](https://github.com/secretkeylabs/xverse-core) |
| Commit | [`ec24922`](https://github.com/secretkeylabs/xverse-core/tree/ec24922ea6e9f870f80017da48182832fed29a78) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 279 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 284 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 110 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 134 | The rule does not concern this place or the installed version |
| **Total** | **284** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [secretkeylabs__xverse-core.csv](secretkeylabs__xverse-core.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [api/esplora/esploraAPiProvider.ts:84](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/esplora/esploraAPiProvider.ts#L84) | A condition decides whether axios#default.create runs |
| 2 | `AXIOS-005` | [api/xverse/authenticatedClient.ts:98](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L98) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 3 | `AXIOS-005` | [api/xverse/authenticatedClient.ts:108](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L108) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 4 | `AXIOS-005` | [api/xverseInscribe.ts:27](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverseInscribe.ts#L27) | A condition decides whether axios#default.create runs |
| 5 | `AXIOS-008` | [api/esplora/esploraAPiProvider.ts:84](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/esplora/esploraAPiProvider.ts#L84) | A condition decides whether axios#default.create runs |
| 6 | `AXIOS-008` | [api/xverse/authenticatedClient.ts:98](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L98) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 7 | `AXIOS-008` | [api/xverse/authenticatedClient.ts:108](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L108) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 8 | `AXIOS-008` | [api/xverseInscribe.ts:27](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverseInscribe.ts#L27) | A condition decides whether axios#default.create runs |
| 9 | `AXIOS-011` | [api/esplora/esploraAPiProvider.ts:84](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/esplora/esploraAPiProvider.ts#L84) | A condition decides whether axios#default.create runs |
| 10 | `AXIOS-011` | [api/xverse/authenticatedClient.ts:98](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L98) | Cannot verify axios#default.create validateStatus |
| 11 | `AXIOS-011` | [api/xverse/authenticatedClient.ts:108](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverse/authenticatedClient.ts#L108) | Cannot verify axios#default.create validateStatus |
| 12 | `AXIOS-011` | [api/xverseInscribe.ts:27](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/api/xverseInscribe.ts#L27) | A condition decides whether axios#default.create runs |
| 13 | `VALIBOT-006` | [permissions/resources/account.ts:27](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L27) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [permissions/utils/accountId.ts:25](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/utils/accountId.ts#L25) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [permissions/utils/store/utils.ts:6](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/utils/store/utils.ts#L6) | Cannot verify valibot#safeParse ~run |
| 16 | `VALIBOT-006` | [utils/customNetwork.ts:35](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L35) | Cannot verify valibot#safeParse ~run |
| 17 | `VALIBOT-006` | [utils/customNetwork.ts:40](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L40) | Cannot verify valibot#safeParse ~run |
| 18 | `VALIBOT-007` | [permissions/resources/account.ts:18](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L18) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [permissions/store.ts:7](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L7) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [permissions/utils/accountId.ts:20](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/utils/accountId.ts#L20) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-008` | [permissions/resources/account.ts:18](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L18) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [permissions/store.ts:7](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L7) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [permissions/utils/accountId.ts:20](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/utils/accountId.ts#L20) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-015` | [permissions/resources/account.ts:48](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L48) | Cannot verify valibot#optional ~run |
| 25 | `VALIBOT-015` | [permissions/resources/account.ts:50](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L50) | Cannot verify valibot#record ~run |
| 26 | `VALIBOT-015` | [permissions/resources/common.ts:7](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/common.ts#L7) | Cannot verify valibot#array ~run |
| 27 | `VALIBOT-015` | [permissions/resources/wallet.ts:11](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/wallet.ts#L11) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [permissions/resources/wallet.ts:13](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/wallet.ts#L13) | Cannot verify valibot#record ~run |
| 29 | `VALIBOT-015` | [permissions/store.ts:17](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L17) | Cannot verify valibot#optional ~run |
| 30 | `VALIBOT-015` | [permissions/store.ts:22](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L22) | Cannot verify valibot#array ~run |
| 31 | `VALIBOT-015` | [permissions/store.ts:31](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L31) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [permissions/store.ts:42](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L42) | Cannot verify valibot#array ~run |
| 33 | `VALIBOT-015` | [permissions/store.ts:55](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L55) | Cannot verify valibot#array ~run |
| 34 | `VALIBOT-015` | [permissions/store.ts:64](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/store.ts#L64) | Cannot verify valibot#array ~run |
| 35 | `VALIBOT-015` | [utils/customNetwork.ts:12](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L12) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [utils/customNetwork.ts:17](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L17) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [utils/customNetwork.ts:19](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L19) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [utils/customNetwork.ts:30](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/utils/customNetwork.ts#L30) | Cannot verify valibot#array ~run |
| 39 | `VALIBOT-017` | [permissions/resources/account.ts:50](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/account.ts#L50) | Cannot verify valibot#keyof ~run |
| 40 | `VALIBOT-017` | [permissions/resources/wallet.ts:13](https://github.com/secretkeylabs/xverse-core/blob/ec24922ea6e9f870f80017da48182832fed29a78/permissions/resources/wallet.ts#L13) | Cannot verify valibot#keyof ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.8.4 | 0 | 92 | 12 | 43 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 67 |
| `valibot` | 1.1.0 | 0 | 18 | 28 | 0 |
| `@tanstack/react-query` | 4.32.1 | 0 | 0 | 0 | 16 |
| `react` | 18.2.0 | 0 | 0 | 0 | 6 |
| `date-fns` | 2.30.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **110** | **40** | **134** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 27 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 4 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 25 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 9 | 4 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 18 | 0 | 7 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 4 | 9 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 25 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 2 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 2 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 5 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 15 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 14 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 32 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 32 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-query` 4.32.1 (rules cover 5.x), `date-fns` 2.30.0 (rules cover 4.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bitcoinerlab/secp256k1`, `@eslint/js`, `@keystonehq/hw-app-bitcoin`, `@noble/hashes`, `@noble/secp256k1`, `@scure/base`, `@scure/bip39`, `@scure/btc-signer`, `@scure/starknet`, `@stacks/stacks-blockchain-api-types`, `@types/json-bigint`, `@types/react`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@zondax/ledger-stacks`, `async-mutex`, `axios-mock-adapter`, `axios-retry`, `base64url`, `bip322-js`, `bitcoin-address-validation`, `bitcoinjs-lib`, `bitcoinjs-message`, `bn.js`, `bns-v2-sdk`, `c32check`, `ecdsa-sig-formatter`, `ecpair`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `globals`, `husky`, `json-bigint`, `jsontokens`, `ledger-bitcoin`, `lint-staged`, `micro-packed`, `mockdate`, `nock`, `prettier`, `process`, `rimraf`, `ts-loader`, `typescript`, `typescript-eslint`, `varuint-bitcoin`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/secretkeylabs/xverse-core.git
cd xverse-core
git checkout ec24922ea6e9f870f80017da48182832fed29a78
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
