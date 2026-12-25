# IlyaSemenov/nuxt-vitest-shared-app

The scan reported no problems. 2 of the 32 checks stayed open.

| | |
|---|---|
| Project | [IlyaSemenov/nuxt-vitest-shared-app](https://github.com/IlyaSemenov/nuxt-vitest-shared-app), "Run Nuxt component tests in Vitest on one shared app per worker, with per-test cleanup." |
| Commit | [`31ea5cf`](https://github.com/IlyaSemenov/nuxt-vitest-shared-app/tree/31ea5cf651927b6e8df500b48774d88a0d7e83e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 32 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **32** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IlyaSemenov__nuxt-vitest-shared-app.csv](IlyaSemenov__nuxt-vitest-shared-app.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VITEST-002` | [tests/fixtures/app/testing/setup.ts:38](https://github.com/IlyaSemenov/nuxt-vitest-shared-app/blob/31ea5cf651927b6e8df500b48774d88a0d7e83e4/tests/fixtures/app/testing/setup.ts#L38) | A condition decides whether vitest#beforeEach runs |
| 2 | `VUE-010` | [src/helpers/route-middleware.ts:103](https://github.com/IlyaSemenov/nuxt-vitest-shared-app/blob/31ea5cf651927b6e8df500b48774d88a0d7e83e4/src/helpers/route-middleware.ts#L103) | Unresolved argument of vue#reactive |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.5 | 0 | 26 | 1 | 0 |
| `vue` | 3.5.44 | 0 | 4 | 1 | 0 |
| `nuxt` | 4.6.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **2** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 18 | 1 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 8 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 1 | 0 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `nuxt` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@changesets/cli`, `@ilyasemenov/oxc-config`, `@nuxt/test-utils`, `@types/node`, `@vue/test-utils`, `@vueuse/core`, `changesets-release`, `happy-dom`, `npm-consumer`, `oxfmt`, `oxlint`, `publint`, `tsdown`, `typescript`, `typescript-6`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IlyaSemenov/nuxt-vitest-shared-app.git
cd nuxt-vitest-shared-app
git checkout 31ea5cf651927b6e8df500b48774d88a0d7e83e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
