# alextheman231/components

The scan reported no problems. 3 of the 40 checks stayed open.

| | |
|---|---|
| Project | [alextheman231/components](https://github.com/alextheman231/components), "A package containing common React components used across my projects." |
| Commit | [`53b771f`](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 117 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 40 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 37 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **40** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alextheman231__components.csv](alextheman231__components.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [src/form/DateField.tsx:56](https://github.com/alextheman231/components/blob/53b771fa97b9066c098873aba28b031e24643103/src/form/DateField.tsx#L56) | A condition decides whether date-fns#parseISO runs |
| 2 | `TQ-FORM-006` | [src/form/createFormHook.ts:37](https://github.com/alextheman231/components/blob/53b771fa97b9066c098873aba28b031e24643103/src/form/createFormHook.ts#L37) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 3 | `TQ-FORM-013` | [src/form/createFormHook.ts:37](https://github.com/alextheman231/components/blob/53b771fa97b9066c098873aba28b031e24643103/src/form/createFormHook.ts#L37) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 22 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 12 | 0 | 0 |
| `@tanstack/react-form` | 1.33.6 | 0 | 1 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `playwright` | 1.66.1 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **37** | **3** | **0** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 0 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alextheman/configs`, `@alextheman/utility`, `@emotion/react`, `@emotion/styled`, `@mui/material`, `@mui/x-date-pickers`, `@playwright/test`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@types/common-tags`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/types`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `alex-c-line`, `common-tags`, `dotenv-cli`, `esbuild`, `eslint`, `execa`, `globals`, `husky`, `markdownlint-cli2`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-docgen-typescript`, `react-icons`, `storybook`, `styled-components`, `tempy`, `tsdown`, `typescript`, `unrun`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alextheman231/components.git
cd components
git checkout 53b771fa97b9066c098873aba28b031e24643103
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
