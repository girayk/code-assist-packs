# Villy-P/vscode-webview-extension-svelte

The scan reported no problems. 1 of the 2 checks stayed open.

| | |
|---|---|
| Project | [Villy-P/vscode-webview-extension-svelte](https://github.com/Villy-P/vscode-webview-extension-svelte), "A template repository to quickly make a Visual Studio Code Webview Extension using Svelte 5 and Rollup" |
| Commit | [`c8190df`](https://github.com/Villy-P/vscode-webview-extension-svelte/tree/c8190dffe96a0d2577a85c8de1ae3dbb20e617bc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Villy-P__vscode-webview-extension-svelte.csv](Villy-P__vscode-webview-extension-svelte.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/main.ts:4](https://github.com/Villy-P/vscode-webview-extension-svelte/blob/c8190dffe96a0d2577a85c8de1ae3dbb20e617bc/src/main.ts#L4) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.19.6 | 0 | 0 | 1 | 1 |
| **Total** | | **0** | **0** | **1** | **1** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@tsconfig/svelte`, `@types/mocha`, `@types/node`, `@types/vscode`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vscode/test-cli`, `@vscode/test-electron`, `autoprefixer`, `chalk`, `concurrently`, `eslint`, `inquirer`, `rollup-plugin-postcss`, `rollup-plugin-svelte`, `svelte-preprocess`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Villy-P/vscode-webview-extension-svelte.git
cd vscode-webview-extension-svelte
git checkout c8190dffe96a0d2577a85c8de1ae3dbb20e617bc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
