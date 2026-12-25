# Danutu89/sedux

The scan reported no problems.

| | |
|---|---|
| Project | [Danutu89/sedux](https://github.com/Danutu89/sedux) |
| Commit | [`e54a75b`](https://github.com/Danutu89/sedux/tree/e54a75b82bf69ab7fdf44ec23f0124c1c4255efe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Danutu89__sedux.csv](Danutu89__sedux.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 1.6.0 | 0 | 0 | 0 | 3 |
| **Total** | | **0** | **0** | **0** | **3** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 1.6.0 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `vite`, so their rules did not run.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/adapter-auto`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@vitest/coverage-istanbul`, `svelte-check`, `svelte-preprocess`, `ts-add-js-extension`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Danutu89/sedux.git
cd sedux
git checkout e54a75b82bf69ab7fdf44ec23f0124c1c4255efe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
