# fatihaljabar/splitbill

The scan reported no problems. 3 of the 32 checks stayed open.

| | |
|---|---|
| Project | [fatihaljabar/splitbill](https://github.com/fatihaljabar/splitbill) |
| Commit | [`86a0803`](https://github.com/fatihaljabar/splitbill/tree/86a0803558f04c22319d8c9a284b7eb5f38e89c9) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 32 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **32** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fatihaljabar__splitbill.csv](fatihaljabar__splitbill.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-011` | [server/db.ts:10](https://github.com/fatihaljabar/splitbill/blob/86a0803558f04c22319d8c9a284b7eb5f38e89c9/server/db.ts#L10) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 2 | `VUE-005` | [src/main.ts:6](https://github.com/fatihaljabar/splitbill/blob/86a0803558f04c22319d8c9a284b7eb5f38e89c9/src/main.ts#L6) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [src/main.ts:6](https://github.com/fatihaljabar/splitbill/blob/86a0803558f04c22319d8c9a284b7eb5f38e89c9/src/main.ts#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.2 | 0 | 22 | 1 | 0 |
| `vue` | 3.5.44 | 0 | 5 | 2 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 2 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.23.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **27** | **3** | **2** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.14 (rules cover 5.x), `vite` 7.3.7 (rules cover 8.x).
- **No matching code.** The rules for `mysql2`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@hono/node-server`, `@playwright/test`, `@tailwindcss/vite`, `@types/canvas-confetti`, `@types/lz-string`, `@types/node`, `@vitejs/plugin-vue`, `canvas-confetti`, `drizzle-kit`, `html-to-image`, `lucide-vue-next`, `lz-string`, `qrcode.vue`, `tesseract.js`, `typescript`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fatihaljabar/splitbill.git
cd splitbill
git checkout 86a0803558f04c22319d8c9a284b7eb5f38e89c9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
