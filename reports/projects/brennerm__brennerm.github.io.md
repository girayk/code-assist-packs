# brennerm/brennerm.github.io

The scan reported no problems. 1 of the 3 checks stayed open.

| | |
|---|---|
| Project | [brennerm/brennerm.github.io](https://github.com/brennerm/brennerm.github.io) |
| Commit | [`8d2ae39`](https://github.com/brennerm/brennerm.github.io/tree/8d2ae39f2c0f05bc4b0cc2b7810356eee2d3ffd8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [brennerm__brennerm.github.io.csv](brennerm__brennerm.github.io.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/routes/posts/\[slug\].html/+page.server.js:12](https://github.com/brennerm/brennerm.github.io/blob/8d2ae39f2c0f05bc4b0cc2b7810356eee2d3ffd8/src/routes/posts/%5Bslug%5D.html/%2Bpage.server.js#L12) | A condition decides whether @sveltejs/kit#error runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.58.0 | 0 | 2 | 0 | 0 |
| `@sveltejs/kit` | 3.4.0 | 0 | 0 | 1 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **1** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 2 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/nunito-sans`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `mdsvex`, `node-html-parser`, `playwright-core`, `shiki`, `svelte-check`, `typescript`, `zooming`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/brennerm/brennerm.github.io.git
cd brennerm.github.io
git checkout 8d2ae39f2c0f05bc4b0cc2b7810356eee2d3ffd8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
