# develmts/boulangerie

The scan reported no problems. 1 of the 11 checks stayed open.

| | |
|---|---|
| Project | [develmts/boulangerie](https://github.com/develmts/boulangerie) |
| Commit | [`148096a`](https://github.com/develmts/boulangerie/tree/148096ad524ae8e9abb0bc739b7ab8e1559e372c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [develmts__boulangerie.csv](develmts__boulangerie.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-008` | [src/composables/useCart.ts:125](https://github.com/develmts/boulangerie/blob/148096ad524ae8e9abb0bc739b7ab8e1559e372c/src/composables/useCart.ts#L125) | A condition decides whether vue#watch runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.25 | 0 | 7 | 1 | 0 |
| `nuxt` | 4.2.1 | 0 | 2 | 0 | 1 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9** | **1** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 0 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@intlify/vue-i18n-bridge`, `@intlify/vue-router-bridge`, `@nuxt/content`, `@nuxt/devtools`, `@nuxt/test-utils`, `@nuxt/typescript-build`, `@nuxtjs/i18n`, `@sanity/client`, `@types/node`, `@vue/test-utils`, `better-sqlite3`, `echarts`, `happy-dom`, `lucide-vue-next`, `playwright-core`, `rimraf`, `serve`, `typescript`, `vue-echarts`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/develmts/boulangerie.git
cd boulangerie
git checkout 148096ad524ae8e9abb0bc739b7ab8e1559e372c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
