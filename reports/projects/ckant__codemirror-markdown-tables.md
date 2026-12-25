# ckant/codemirror-markdown-tables

The scan reported no problems. 2 of the 10 checks stayed open.

| | |
|---|---|
| Project | [ckant/codemirror-markdown-tables](https://github.com/ckant/codemirror-markdown-tables), "CodeMirror extension that turns Markdown tables into interactive components" |
| Commit | [`1a6558f`](https://github.com/ckant/codemirror-markdown-tables/tree/1a6558fddceb885c53b3b64790cad95c9f5d9eb0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 202 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ckant__codemirror-markdown-tables.csv](ckant__codemirror-markdown-tables.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/demo.ts:7](https://github.com/ckant/codemirror-markdown-tables/blob/1a6558fddceb885c53b3b64790cad95c9f5d9eb0/src/demo.ts#L7) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/lib/codemirror/decoration/tableWidget.svelte.ts:139](https://github.com/ckant/codemirror-markdown-tables/blob/1a6558fddceb885c53b3b64790cad95c9f5d9eb0/src/lib/codemirror/decoration/tableWidget.svelte.ts#L139) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.0.18 | 0 | 0 | 0 | 7 |
| `svelte` | 5.51.3 | 0 | 1 | 2 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **2** | **7** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 2 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.18 (rules cover 5.x).
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/language-data`, `@codemirror/search`, `@codemirror/theme-one-dark`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/compat`, `@eslint/js`, `@floating-ui/dom`, `@microsoft/api-extractor`, `@sveltejs/vite-plugin-svelte`, `@sveltejs/vite-plugin-svelte-inspector`, `@tsconfig/svelte`, `@types/node`, `@vitest/coverage-v8`, `@vitest/ui`, `camelcase`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-simple-import-sort`, `eslint-plugin-svelte`, `eslint-plugin-tsdoc`, `eslint-plugin-unicorn`, `globals`, `prettier`, `prettier-plugin-css-order`, `prettier-plugin-svelte`, `runed`, `strong-mock`, `svelte-check`, `svelte-render-scan`, `type-fest`, `typescript`, `typescript-eslint`, `unplugin-dts`, `vite-bundle-analyzer`, `vite-plugin-devtools-json`, `vite-plugin-externalize-deps`, `vite-plugin-singlefile`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ckant/codemirror-markdown-tables.git
cd codemirror-markdown-tables
git checkout 1a6558fddceb885c53b3b64790cad95c9f5d9eb0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
