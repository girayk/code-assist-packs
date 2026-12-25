# Bynn-Intelligence/agemin-sdk

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Bynn-Intelligence/agemin-sdk](https://github.com/Bynn-Intelligence/agemin-sdk), "agemin.com SDK for age verification" |
| Commit | [`818bc19`](https://github.com/Bynn-Intelligence/agemin-sdk/tree/818bc19d9e9bd8aa51b4e20a28ac48f07b79725f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 14 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `jose`, so their rules did not run.
- **Not checked:** `root package` (package-lock.json cannot be read).
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fingerprintjs/fingerprintjs`, `@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@types/node`, `rollup`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Bynn-Intelligence/agemin-sdk.git
cd agemin-sdk
git checkout 818bc19d9e9bd8aa51b4e20a28ac48f07b79725f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
