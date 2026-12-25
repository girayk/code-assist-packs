# EinKRieGeR/VortexLib

The scan reported no problems.

| | |
|---|---|
| Project | [EinKRieGeR/VortexLib](https://github.com/EinKRieGeR/VortexLib) |
| Commit | [`68f8c6c`](https://github.com/EinKRieGeR/VortexLib/tree/68f8c6c6646cbc85f4272d7b5d6555da81eaef0d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EinKRieGeR__VortexLib.csv](EinKRieGeR__VortexLib.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.2 | 0 | 9 | 0 | 0 |
| `nuxt` | 4.4.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.32 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `nuxt`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/adm-zip`, `@types/better-sqlite3`, `@types/iconv-lite`, `@types/yauzl`, `@vueuse/core`, `@vueuse/nuxt`, `adm-zip`, `better-sqlite3`, `cheerio`, `drizzle-kit`, `iconv-lite`, `nuxt-auth-utils`, `vue-router`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EinKRieGeR/VortexLib.git
cd VortexLib
git checkout 68f8c6c6646cbc85f4272d7b5d6555da81eaef0d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
