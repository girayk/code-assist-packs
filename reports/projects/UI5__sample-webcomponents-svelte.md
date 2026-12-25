# UI5/sample-webcomponents-svelte

The scan reported no problems. 1 of the 1 checks stayed open.

| | |
|---|---|
| Project | [UI5/sample-webcomponents-svelte](https://github.com/UI5/sample-webcomponents-svelte) |
| Commit | [`aaa10ac`](https://github.com/UI5/sample-webcomponents-svelte/tree/aaa10aca338d4cabc94d910aff867257fcac7048) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [UI5__sample-webcomponents-svelte.csv](UI5__sample-webcomponents-svelte.csv).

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
| 1 | `SVELTE-006` | [src/main.ts:4](https://github.com/UI5/sample-webcomponents-svelte/blob/aaa10aca338d4cabc94d910aff867257fcac7048/src/main.ts#L4) | Cannot verify svelte#mount target, anchor, renderer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `svelte` | 5.43.5 | 0 | 0 | 1 | 0 |
| `vite` | 7.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **1** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.2.2 (rules cover 8.x).
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@prettier/plugin-xml`, `@sveltejs/vite-plugin-svelte`, `@tsconfig/svelte`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@ui5/webcomponents`, `@ui5/webcomponents-base`, `@ui5/webcomponents-fiori`, `@ui5/webcomponents-icons`, `commitizen`, `cz-conventional-changelog`, `eslint`, `eslint-plugin-svelte`, `globals`, `husky`, `lint-staged`, `npm-run-all`, `prettier`, `prettier-plugin-properties`, `prettier-plugin-svelte`, `pretty-quick`, `svelte-check`, `svelte-preprocess`, `tslib`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/UI5/sample-webcomponents-svelte.git
cd sample-webcomponents-svelte
git checkout aaa10aca338d4cabc94d910aff867257fcac7048
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
