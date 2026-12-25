# defaultkavy/danbooru-viewer

The scan reported no problems.

| | |
|---|---|
| Project | [defaultkavy/danbooru-viewer](https://github.com/defaultkavy/danbooru-viewer) |
| Commit | [`ef70b5e`](https://github.com/defaultkavy/danbooru-viewer/tree/ef70b5e7f283f0163d3df9d02dc9e47f7e3cc076) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [defaultkavy__danbooru-viewer.csv](defaultkavy__danbooru-viewer.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.3.1 | 0 | 0 | 0 | 1 |
| `vite` | 6.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **1** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 6.3.5 (rules cover 8.x).
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elexis.js/css`, `@elexis.js/focus`, `@elexis.js/idb`, `@elexis.js/layout`, `@elexis.js/router`, `@elysiajs/cors`, `@elysiajs/html`, `@types/bun`, `cheerio`, `elexis`, `sass`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/defaultkavy/danbooru-viewer.git
cd danbooru-viewer
git checkout ef70b5e7f283f0163d3df9d02dc9e47f7e3cc076
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
