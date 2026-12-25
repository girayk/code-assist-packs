# beyond-all-reason/bar-lobby

The scan reported no problems. 7 of the 1,198 checks stayed open.

| | |
|---|---|
| Project | [beyond-all-reason/bar-lobby](https://github.com/beyond-all-reason/bar-lobby), "Lobby client for the RTS game Beyond All Reason" |
| Commit | [`12a83a8`](https://github.com/beyond-all-reason/bar-lobby/tree/12a83a8524aac5517076067058898c2af0fb7745) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 653 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,198 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,179 | The rule does not concern this place or the installed version |
| **Total** | **1,198** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [beyond-all-reason__bar-lobby.csv](beyond-all-reason__bar-lobby.csv).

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
| 1 | `DATEFNS-013` | [src/renderer/utils/misc.ts:8](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/src/renderer/utils/misc.ts#L8) | Cannot verify date-fns#intervalToDuration start, end |
| 2 | `JOSE-002` | [auxiliary/config-serving/test/index.spec.ts:61](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L61) | Unresolved argument of jose#importJWK |
| 3 | `JOSE-002` | [auxiliary/config-serving/test/index.spec.ts:97](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L97) | Unresolved argument of jose#importJWK |
| 4 | `JOSE-002` | [auxiliary/config-serving/test/index.spec.ts:119](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L119) | Unresolved argument of jose#importJWK |
| 5 | `JOSE-010` | [auxiliary/config-serving/test/index.spec.ts:61](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L61) | Cannot verify jose#importJWK alg |
| 6 | `JOSE-010` | [auxiliary/config-serving/test/index.spec.ts:97](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L97) | Cannot verify jose#importJWK alg |
| 7 | `JOSE-010` | [auxiliary/config-serving/test/index.spec.ts:119](https://github.com/beyond-all-reason/bar-lobby/blob/12a83a8524aac5517076067058898c2af0fb7745/auxiliary/config-serving/test/index.spec.ts#L119) | Cannot verify jose#importJWK alg |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.2.4, 3.2.7 | 0 | 0 | 0 | 1,161 |
| `jose` | 6.0.12 | 0 | 11 | 6 | 1 |
| `pino` | 9.7.0 | 0 | 0 | 0 | 16 |
| `date-fns` | 4.1.0 | 0 | 0 | 1 | 0 |
| `playwright` | 1.65.2 | 0 | 1 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **12** | **7** | **1,179** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 3 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 51 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 357 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 126 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 603 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 23 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `pino` 9.7.0 (rules cover 10.x), `vite` 7.3.8 (rules cover 8.x), `vitest` 3.2.4, 3.2.7 (rules cover 5.x).
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`7zip-bin`, `@cloudflare/vitest-pool-workers`, `@cloudflare/workers-types`, `@electron-forge/cli`, `@electron-forge/plugin-vite`, `@eslint/json`, `@extractus/feed-extractor`, `@iconify-icons/mdi`, `@iconify/json`, `@iconify/vue`, `@playwright/test`, `@sinclair/typebox`, `@types/howler`, `@types/luaparse`, `@types/node`, `@types/three`, `@types/wait-on`, `@types/ws`, `@vitejs/plugin-vue`, `@vue/test-utils`, `@vueuse/core`, `ajv`, `ajv-formats`, `chokidar`, `concurrently`, `cross-env`, `dexie`, `dompurify`, `electron`, `electron-builder`, `electron-updater`, `eslint`, `eslint-config-prettier`, `eslint-plugin-unused-imports`, `eslint-plugin-vue`, `flag-icons`, `globals`, `howler`, `jsdom`, `json8-merge-patch`, `luaparse`, `marked`, `minimatch`, `node-downloader-helper`, `pino-pretty`, `prettier`, `primeicons`, `primevue`, `sass`, `sdfz-demo-parser`, `steamworks-ffi-node`, `tachyon-protocol`, `three`, `tsx`, `typescript`, `typescript-eslint`, `unplugin-vue-router`, `vite-plugin-static-copy`, `vite-plugin-vue-devtools`, `vue-i18n`, `vue-router`, `vue-tsc`, `wait-on`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/beyond-all-reason/bar-lobby.git
cd bar-lobby
git checkout 12a83a8524aac5517076067058898c2af0fb7745
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
