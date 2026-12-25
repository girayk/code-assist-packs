# epenflow/tanstack-form-example

The scan reported no problems. 1 of the 25 checks stayed open.

| | |
|---|---|
| Project | [epenflow/tanstack-form-example](https://github.com/epenflow/tanstack-form-example) |
| Commit | [`7ac7292`](https://github.com/epenflow/tanstack-form-example/tree/7ac7292ecd1e645990f19183b67a4240d7d4c0b7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [epenflow__tanstack-form-example.csv](epenflow__tanstack-form-example.csv).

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
| 1 | `TQ-FORM-006` | [src/hooks/form.ts:31](https://github.com/epenflow/tanstack-form-example/blob/7ac7292ecd1e645990f19183b67a4240d7d4c0b7/src/hooks/form.ts#L31) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.0.0 | 0 | 12 | 0 | 0 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `@tanstack/react-form` | 1.0.5 | 0 | 2 | 1 | 0 |
| `zod` | 3.24.2 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.0.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.0.14 | 0 | 0 | 0 | 0 |
| `vite` | 6.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **15** | **1** | **9** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `vite` 6.2.1 (rules cover 8.x), `zod` 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `lucide-react`, `react-scan`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/epenflow/tanstack-form-example.git
cd tanstack-form-example
git checkout 7ac7292ecd1e645990f19183b67a4240d7d4c0b7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
