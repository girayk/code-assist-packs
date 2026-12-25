# 911218sky/Local_Responses_API_Router

The scan reported no problems. 16 of the 28 checks stayed open.

| | |
|---|---|
| Project | [911218sky/Local_Responses_API_Router](https://github.com/911218sky/Local_Responses_API_Router), "A Docker-deployed Responses API router and dashboard." |
| Commit | [`5a00781`](https://github.com/911218sky/Local_Responses_API_Router/tree/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 28 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **28** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [911218sky__Local_Responses_API_Router.csv](911218sky__Local_Responses_API_Router.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-008` | [app/utils/traffic-view-state.ts:19](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/utils/traffic-view-state.ts#L19) | Unresolved argument of vue#watch |
| 2 | `VUE-010` | [app/composables/useDashboard.ts:135](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L135) | Unresolved argument of vue#readonly |
| 3 | `VUE-010` | [app/composables/useDashboard.ts:136](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L136) | Unresolved argument of vue#readonly |
| 4 | `VUE-010` | [app/composables/useDashboard.ts:141](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L141) | Unresolved argument of vue#readonly |
| 5 | `VUE-010` | [app/composables/useDashboard.ts:142](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L142) | Unresolved argument of vue#readonly |
| 6 | `VUE-010` | [app/composables/useDashboard.ts:143](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L143) | Unresolved argument of vue#readonly |
| 7 | `VUE-010` | [app/composables/useDashboard.ts:144](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L144) | Unresolved argument of vue#readonly |
| 8 | `VUE-010` | [app/composables/useDashboard.ts:145](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useDashboard.ts#L145) | Unresolved argument of vue#readonly |
| 9 | `VUE-010` | [app/composables/useProviderTest.ts:71](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L71) | Unresolved argument of vue#readonly |
| 10 | `VUE-010` | [app/composables/useProviderTest.ts:72](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L72) | Unresolved argument of vue#readonly |
| 11 | `VUE-010` | [app/composables/useProviderTest.ts:73](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L73) | Unresolved argument of vue#readonly |
| 12 | `VUE-010` | [app/composables/useProviderTest.ts:74](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L74) | Unresolved argument of vue#readonly |
| 13 | `VUE-010` | [app/composables/useProviderTest.ts:75](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L75) | Unresolved argument of vue#readonly |
| 14 | `VUE-010` | [app/composables/useProviderTest.ts:76](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L76) | Unresolved argument of vue#readonly |
| 15 | `VUE-010` | [app/composables/useProviderTest.ts:77](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L77) | Unresolved argument of vue#readonly |
| 16 | `VUE-010` | [app/composables/useProviderTest.ts:78](https://github.com/911218sky/Local_Responses_API_Router/blob/5a00781c541b9bb4e6cf3153d32afa84e3cb8b98/app/composables/useProviderTest.ts#L78) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.18 | 0 | 6 | 16 | 0 |
| `nuxt` | 4.5.2 | 0 | 5 | 0 | 1 |
| **Total** | | **0** | **11** | **16** | **1** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 4 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 0 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 6 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 15 | 0 |

</details>

## Not covered

- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@types/bun`, `lucide-vue-next`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/911218sky/Local_Responses_API_Router.git
cd Local_Responses_API_Router
git checkout 5a00781c541b9bb4e6cf3153d32afa84e3cb8b98
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
