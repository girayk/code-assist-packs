# obiwan007/TrackMyDay

The scan reported no problems.

| | |
|---|---|
| Project | [obiwan007/TrackMyDay](https://github.com/obiwan007/TrackMyDay) |
| Commit | [`6e0bada`](https://github.com/obiwan007/TrackMyDay/tree/6e0bada439ccc9a54745cebabfd65ea7a2aea86b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 29 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 30 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **30** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [obiwan007__TrackMyDay.csv](obiwan007__TrackMyDay.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 26 |
| `drizzle-orm` | 0.44.5 | 0 | 0 | 0 | 4 |
| `nuxt` | 4.1.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **30** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 4 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 10 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 15 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.5 (rules cover 0.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `nuxt`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@libsql/client`, `@nuxt/eslint`, `@picocss/pico`, `bcryptjs`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `eslint`, `typescript`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/obiwan007/TrackMyDay.git
cd TrackMyDay
git checkout 6e0bada439ccc9a54745cebabfd65ea7a2aea86b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
