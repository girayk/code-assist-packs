# Io666777/ai-analyst

The scan reported no problems. 2 of the 19 checks stayed open.

| | |
|---|---|
| Project | [Io666777/ai-analyst](https://github.com/Io666777/ai-analyst) |
| Commit | [`518c7a6`](https://github.com/Io666777/ai-analyst/tree/518c7a6065abc51fafc99a96f53fe4a81be609e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 19 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **19** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Io666777__ai-analyst.csv](Io666777__ai-analyst.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-004` | [frontend/app/entities/session/model/useSessionState.ts:22](https://github.com/Io666777/ai-analyst/blob/518c7a6065abc51fafc99a96f53fe4a81be609e4/frontend/app/entities/session/model/useSessionState.ts#L22) | Unresolved argument of #imports#useState |
| 2 | `VUE-010` | [frontend/app/entities/session/model/useSession.ts:184](https://github.com/Io666777/ai-analyst/blob/518c7a6065abc51fafc99a96f53fe4a81be609e4/frontend/app/entities/session/model/useSession.ts#L184) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.44 | 0 | 15 | 1 | 0 |
| `nuxt` | 4.6.2 | 0 | 2 | 1 | 0 |
| **Total** | | **0** | **17** | **2** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 13 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@feature-sliced/steiger-plugin`, `@nuxt/eslint`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/vue3-vite`, `@vitejs/plugin-vue`, `echarts`, `eslint`, `ofetch`, `openapi-typescript`, `sass-embedded`, `steiger`, `storybook`, `stylelint`, `stylelint-config-recommended-vue`, `stylelint-config-standard-scss`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Io666777/ai-analyst.git
cd ai-analyst
git checkout 518c7a6065abc51fafc99a96f53fe4a81be609e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
