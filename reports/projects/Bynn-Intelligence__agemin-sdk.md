# Bynn-Intelligence/agemin-sdk

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Bynn-Intelligence/agemin-sdk](https://github.com/Bynn-Intelligence/agemin-sdk), "agemin.com SDK for age verification" |
| Commit | [`818bc19`](https://github.com/Bynn-Intelligence/agemin-sdk/tree/818bc19d9e9bd8aa51b4e20a28ac48f07b79725f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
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

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Bynn-Intelligence/agemin-sdk.git
cd agemin-sdk
git checkout 818bc19d9e9bd8aa51b4e20a28ac48f07b79725f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
