# ManuelAngel99/reverse_engineering_v0

The scan reported no problems. 9 of the 94 checks stayed open.

| | |
|---|---|
| Project | [ManuelAngel99/reverse_engineering_v0](https://github.com/ManuelAngel99/reverse_engineering_v0) |
| Commit | [`c156e38`](https://github.com/ManuelAngel99/reverse_engineering_v0/tree/c156e388a56742c478380ff9f8510aecc0f8e842) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 218 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 94 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 85 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **94** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ManuelAngel99__reverse_engineering_v0.csv](ManuelAngel99__reverse_engineering_v0.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/runtime/components/component-loaders.tsx:176](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/components/component-loaders.tsx#L176) | A condition decides whether react#default.createElement runs |
| 2 | `REACT-001` | [src/runtime/components/component-loaders.tsx:179](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/components/component-loaders.tsx#L179) | A condition decides whether react#default.createElement runs |
| 3 | `REACT-001` | [src/runtime/router/app-router-renderer.tsx:320](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/router/app-router-renderer.tsx#L320) | A condition decides whether react#default.createElement runs |
| 4 | `REACT-001` | [src/runtime/router/app-router-renderer.tsx:381](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/router/app-router-renderer.tsx#L381) | A condition decides whether react#default.createElement runs |
| 5 | `REACT-002` | [src/devtools/components/Slottable.tsx:28](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/devtools/components/Slottable.tsx#L28) | A condition decides whether react#default.cloneElement runs |
| 6 | `REACT-016` | [src/runtime/assets/utilities.ts:299](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/assets/utilities.ts#L299) | A condition decides whether react#useEffect runs |
| 7 | `REACT-018` | [src/runtime/assets/utilities.ts:299](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/runtime/assets/utilities.ts#L299) | A condition decides whether react#useEffect runs |
| 8 | `RHF-001` | [src/ui/components/ui/form.tsx:38](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/ui/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 9 | `RHF-010` | [src/ui/components/ui/form.tsx:38](https://github.com/ManuelAngel99/reverse_engineering_v0/blob/c156e388a56742c478380ff9f8510aecc0f8e842/src/ui/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.1 | 0 | 85 | 7 | 0 |
| `react-hook-form` | 7.68.0 | 0 | 0 | 2 | 0 |
| `ai` | 4.3.19 | 0 | 0 | 0 | 0 |
| `axios` | 1.13.2 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| `zod` | 4.1.13 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **85** | **9** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 4 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 46 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 4.3.19 (rules cover 7.x), `tailwindcss` 3.4.18 (rules cover 4.x).
- **No matching code.** The rules for `axios`, `date-fns`, `react-dom`, `zod`, `zustand` found no place to check. This does not mean that their use is correct.
- **Not checked:** `v0_website_assets/service_worker/__next/static/b114f950a0cd6ced_unpacked/module_100541.js`, `v0_website_assets/service_worker/__next/static/b114f950a0cd6ced_unpacked/module_185161.js` (too deeply nested).
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/generator`, `@babel/parser`, `@babel/traverse`, `@babel/types`, `@jridgewell/sourcemap-codec`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@ts-morph/common`, `@types/babel__generator`, `@types/babel__traverse`, `@types/bun`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `bidc`, `class-variance-authority`, `clsx`, `cmdk`, `crypto-browserify`, `devalue`, `embla-carousel-react`, `geist`, `lightningcss`, `lru-cache`, `magic-string`, `memfs`, `next-themes`, `react-day-picker`, `react-refresh-typescript`, `react-resizable-panels`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `terser`, `ts-morph`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ManuelAngel99/reverse_engineering_v0.git
cd reverse_engineering_v0
git checkout c156e388a56742c478380ff9f8510aecc0f8e842
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
