# remorses/tuitube

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [remorses/tuitube](https://github.com/remorses/tuitube), "Download videos from YouTube, 𝕏, Twitch, Instagram, Bilibili and more" |
| Commit | [`c68f615`](https://github.com/remorses/tuitube/tree/c68f6152352b02ee600251648a604e420a025650) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `date-fns`, `react`, so their rules did not run.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@termcast/utils`, `@types/node`, `@types/react`, `@types/validator`, `eslint`, `execa`, `globals`, `prettier`, `pretty-bytes`, `srt-parser-2`, `termcast`, `typescript`, `typescript-eslint`, `validator`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/remorses/tuitube.git
cd tuitube
git checkout c68f6152352b02ee600251648a604e420a025650
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
