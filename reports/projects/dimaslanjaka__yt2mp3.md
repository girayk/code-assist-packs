# dimaslanjaka/yt2mp3

The scan reported no problems.

| | |
|---|---|
| Project | [dimaslanjaka/yt2mp3](https://github.com/dimaslanjaka/yt2mp3), "Youtube mp3 converter" |
| Commit | [`4b3fb43`](https://github.com/dimaslanjaka/yt2mp3/tree/4b3fb430dd5a4394e994fa67ce1fb69d5ac328b8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 58 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dimaslanjaka__yt2mp3.csv](dimaslanjaka__yt2mp3.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.10.0 | 0 | 3 | 0 | 1 |
| **Total** | | **0** | **3** | **0** | **1** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Compiled files.** 11 bundled or binary files were left out.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@types/eslint`, `@types/fluent-ffmpeg`, `@types/fs-extra`, `@types/node`, `@types/node-localstorage`, `@types/prettier`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bootstrap`, `browser-sync`, `chart.js`, `datatables.net-bs4`, `del`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `ffmpeg`, `ffmpeg-on-progress`, `fluent-ffmpeg`, `fs-extra`, `globals`, `gulp`, `gulp-autoprefixer`, `gulp-clean-css`, `gulp-header`, `gulp-plumber`, `gulp-rename`, `gulp-sass`, `gulp-uglify`, `jquery`, `jquery.easing`, `merge-stream`, `moment`, `node-localstorage`, `npm-check-updates`, `prettier`, `sanitize-filename`, `sbg-utility`, `ts-node`, `typescript`, `upath`, `ytdl-core`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dimaslanjaka/yt2mp3.git
cd yt2mp3
git checkout 4b3fb430dd5a4394e994fa67ce1fb69d5ac328b8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
