# remorses/tuitube

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [remorses/tuitube](https://github.com/remorses/tuitube), "Download videos from YouTube, 𝕏, Twitch, Instagram, Bilibili and more" |
| Commit | [`c68f615`](https://github.com/remorses/tuitube/tree/c68f6152352b02ee600251648a604e420a025650) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `date-fns`, `react`, so their rules did not run.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@termcast/utils`, `@types/node`, `@types/react`, `@types/validator`, `eslint`, `execa`, `globals`, `prettier`, `pretty-bytes`, `srt-parser-2`, `termcast`, `typescript`, `typescript-eslint`, `validator`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/remorses/tuitube.git
cd tuitube
git checkout c68f6152352b02ee600251648a604e420a025650
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
