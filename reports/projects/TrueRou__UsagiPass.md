# TrueRou/UsagiPass

The scan reported no problems.

| | |
|---|---|
| Project | [TrueRou/UsagiPass](https://github.com/TrueRou/UsagiPass) |
| Commit | [`1d06eac`](https://github.com/TrueRou/UsagiPass/tree/1d06eac58d18f42804e4f2e4ccac5d1850f4d9e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TrueRou__UsagiPass.csv](TrueRou__UsagiPass.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 7 |
| `nuxt` | 4.6.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.44 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **7** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.7 (rules cover 0.x).
- **No matching code.** The rules for `nuxt`, `pg`, `tailwindcss`, `vue`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@iconify-json/arcticons`, `@iconify-json/bxs`, `@iconify-json/fa6-solid`, `@iconify/json`, `@nuxt/eslint`, `@nuxtjs/i18n`, `@pinia/nuxt`, `@tailwindcss/vite`, `@types/pg`, `@types/qrcode`, `daisyui`, `drizzle-kit`, `eslint`, `http-mitm-proxy`, `intro.js`, `nuxt-auth-utils`, `pinia`, `qrcode`, `typescript`, `ufo`, `unplugin-icons`, `unplugin-vue-components`, `vitepress`, `vue-cropper`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TrueRou/UsagiPass.git
cd UsagiPass
git checkout 1d06eac58d18f42804e4f2e4ccac5d1850f4d9e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
