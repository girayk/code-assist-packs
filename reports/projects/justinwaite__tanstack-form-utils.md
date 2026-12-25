# justinwaite/tanstack-form-utils

The scan reported 7 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [justinwaite/tanstack-form-utils](https://github.com/justinwaite/tanstack-form-utils), "Utilities for workign with TanStack Form in React Router Framework Mode" |
| Commit | [`fa9d308`](https://github.com/justinwaite/tanstack-form-utils/tree/fa9d3088ca75b66aceb165cf9db127ac0c07711b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 43 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 131 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 117 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **131** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [justinwaite__tanstack-form-utils.csv](justinwaite__tanstack-form-utils.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 7 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Confirmed by a script: 6, Confirmed by reading the code: 1 |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 7 places</summary>

- [test/app/components.tsx:19](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L19)
- [test/app/components.tsx:38](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L38)
- [test/app/components.tsx:66](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L66)
- [test/app/components.tsx:91](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L91)
- [test/app/components.tsx:113](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L113)
- [test/app/components.tsx:137](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L137)
- [test/app/components.tsx:151](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/test/app/components.tsx#L151)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-005` | [src/effect/use-app-form.tsx:59](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/effect/use-app-form.tsx#L59) | Unresolved argument of @tanstack/react-form#createFormHook |
| 2 | `TQ-FORM-005` | [src/zod/use-app-form.ts:46](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/zod/use-app-form.ts#L46) | Unresolved argument of @tanstack/react-form#createFormHook |
| 3 | `TQ-FORM-006` | [src/effect/use-app-form.tsx:59](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/effect/use-app-form.tsx#L59) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 4 | `TQ-FORM-006` | [src/zod/use-app-form.ts:46](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/zod/use-app-form.ts#L46) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 5 | `TQ-FORM-013` | [src/effect/use-app-form.tsx:59](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/effect/use-app-form.tsx#L59) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 6 | `TQ-FORM-013` | [src/zod/use-app-form.ts:46](https://github.com/justinwaite/tanstack-form-utils/blob/fa9d3088ca75b66aceb165cf9db127ac0c07711b/src/zod/use-app-form.ts#L46) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 105 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 7 | 2 | 6 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `react` | 19.3.1 | 0 | 5 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-router` | 8.4.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **117** | **6** | **1** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 0 | 2 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 2 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 0 | 2 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 7 | 0 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 38 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 55 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `react-dom`, `react-router` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/changelog-github`, `@changesets/cli`, `@tsconfig/vite-react`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `effect`, `tiny-invariant`, `typescript`, `vite-plus`, `vitest-browser-react`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/justinwaite/tanstack-form-utils.git
cd tanstack-form-utils
git checkout fa9d3088ca75b66aceb165cf9db127ac0c07711b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
