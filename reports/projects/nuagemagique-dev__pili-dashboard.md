# nuagemagique-dev/pili-dashboard

The scan reported no problems. 9 of the 22 checks stayed open.

| | |
|---|---|
| Project | [nuagemagique-dev/pili-dashboard](https://github.com/nuagemagique-dev/pili-dashboard) |
| Commit | [`9f5a9f4`](https://github.com/nuagemagique-dev/pili-dashboard/tree/9f5a9f4390575c269dd82598431a8d06d8ddf246) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 172 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 22 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **22** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nuagemagique-dev__pili-dashboard.csv](nuagemagique-dev__pili-dashboard.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-019` | [scripts/check-graphql-operations.mjs:298](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/scripts/check-graphql-operations.mjs#L298) | Cannot verify graphql#validate allowEmptySelectionSets |
| 2 | `GRAPHQL-020` | [scripts/check-graphql-operations.mjs:298](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/scripts/check-graphql-operations.mjs#L298) | Unresolved argument of graphql#validate |
| 3 | `NUXT-002` | [composables/useGqlQuery.ts:39](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/composables/useGqlQuery.ts#L39) | Unresolved argument of #imports#useAsyncData |
| 4 | `NUXT-003` | [plugins/api.ts:22](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/api.ts#L22) | Cannot verify #imports#useCookie secure |
| 5 | `NUXT-003` | [plugins/api.ts:56](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/api.ts#L56) | A condition decides whether #imports#useCookie runs |
| 6 | `NUXT-003` | [plugins/gqlFetch.ts:102](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/gqlFetch.ts#L102) | Cannot verify #imports#useCookie secure |
| 7 | `NUXT-012` | [plugins/api.ts:22](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/api.ts#L22) | Unresolved argument of #imports#useCookie |
| 8 | `NUXT-012` | [plugins/api.ts:56](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/api.ts#L56) | A condition decides whether #imports#useCookie runs |
| 9 | `NUXT-012` | [plugins/gqlFetch.ts:102](https://github.com/nuagemagique-dev/pili-dashboard/blob/9f5a9f4390575c269dd82598431a8d06d8ddf246/plugins/gqlFetch.ts#L102) | Unresolved argument of #imports#useCookie |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 17.1.0 | 0 | 9 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 4 | 7 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **9** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 3 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 0 | 1 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 1 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 3 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 4 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/lucide`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/i18n`, `@pinia/nuxt`, `@playwright/test`, `@types/node`, `@types/ws`, `@vitest/coverage-v8`, `@vue/test-utils`, `graphql-ws`, `happy-dom`, `oidc-client-ts`, `pinia-plugin-persistedstate`, `typescript`, `uqr`, `vite-plus`, `vue-tsc`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nuagemagique-dev/pili-dashboard.git
cd pili-dashboard
git checkout 9f5a9f4390575c269dd82598431a8d06d8ddf246
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
