# leaderboardsgg/leaderboard-site

The scan reported no problems. 1 of the 10 checks stayed open.

| | |
|---|---|
| Project | [leaderboardsgg/leaderboard-site](https://github.com/leaderboardsgg/leaderboard-site) |
| Commit | [`65c631f`](https://github.com/leaderboardsgg/leaderboard-site/tree/65c631f23d6940b9ba0289ec512f3fb706be7c99) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [leaderboardsgg__leaderboard-site.csv](leaderboardsgg__leaderboard-site.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-004` | [vitest.setup.ts:57](https://github.com/leaderboardsgg/leaderboard-site/blob/65c631f23d6940b9ba0289ec512f3fb706be7c99/vitest.setup.ts#L57) | Unresolved argument of nuxt/app#useState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.6.4 | 0 | 4 | 1 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 4 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.44 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5** | **1** | **4** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 1 | 0 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 1 | 1 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nuxt/kit`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxt/vite-builder`, `@nuxtjs/i18n`, `@nuxtjs/tailwindcss`, `@tailwindcss/vite`, `@types/dotenv-safe`, `@types/node`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `@vue/test-utils`, `@vueuse/core`, `dotenv-safe`, `happy-dom`, `husky`, `msw`, `oxfmt`, `oxlint`, `swagger-typescript-api`, `typescript`, `unplugin-icons`, `unplugin-vue-components`, `vitest-fetch-mock`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/leaderboardsgg/leaderboard-site.git
cd leaderboard-site
git checkout 65c631f23d6940b9ba0289ec512f3fb706be7c99
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
