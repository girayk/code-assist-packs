# i18next/next-i18next

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [i18next/next-i18next](https://github.com/i18next/next-i18next), "next-i18next brings i18next to Next.js: language in the address, Server and Client Components, and the translations handed from the server to the browser." |
| Commit | [`687ec45`](https://github.com/i18next/next-i18next/tree/687ec454d8317d41d7af295facc897006620cf68) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 143 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 229 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 103 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 122 | The rule does not concern this place or the installed version |
| **Total** | **229** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [i18next__next-i18next.csv](i18next__next-i18next.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `I18NEXT-015`, 1 place

| | |
|---|---|
| Rule | `I18NEXT-015` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814)) |
| Severity | Warning |
| Library | `i18next` 27.2.9 |
| Review | Not reviewed |

**Problem.** An instance from createInstance() has the same promise-returning init(), changeLanguage(), loadNamespaces(), loadLanguages() and reloadResources(); a bare call discards the promise.

**Fix.** Await the call (or pass its callback) before reading translations from the instance.

<details>
<summary>The place</summary>

- [src/appRouter/client.tsx:143](https://github.com/i18next/next-i18next/blob/687ec454d8317d41d7af295facc897006620cf68/src/appRouter/client.tsx#L143)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-I18NEXT-001` | [src/appRouter/client.tsx:184](https://github.com/i18next/next-i18next/blob/687ec454d8317d41d7af295facc897006620cf68/src/appRouter/client.tsx#L184) | Cannot verify react-i18next#I18nextProvider i18n |
| 2 | `REACT-I18NEXT-001` | [src/pagesRouter/appWithTranslation.tsx:138](https://github.com/i18next/next-i18next/blob/687ec454d8317d41d7af295facc897006620cf68/src/pagesRouter/appWithTranslation.tsx#L138) | Cannot verify react-i18next#I18nextProvider i18n |
| 3 | `REACT-I18NEXT-007` | [src/appRouter/client.tsx:243](https://github.com/i18next/next-i18next/blob/687ec454d8317d41d7af295facc897006620cf68/src/appRouter/client.tsx#L243) | Cannot verify react-i18next#useTranslation nsMode |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 89 | 0 | 28 |
| `next` | 16.4.6 | 0 | 0 | 0 | 94 |
| `react` | 19.3.1 | 0 | 9 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 2 | 3 | 0 |
| `i18next` | 27.2.9 | 1 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **103** | **3** | **122** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 1 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 47 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 47 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 1 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 28 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 28 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 28 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 28 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `i18next`, `next`, `react`, `react-dom`, `react-i18next`, so their rules did not run.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@eslint/js`, `@testing-library/dom`, `@types/hoist-non-react-statics`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/testing-library__cypress`, `babel-plugin-add-module-exports`, `cypress`, `eslint`, `eslint-config-next`, `gh-release`, `globals`, `hoist-non-react-statics`, `http-server`, `husky`, `i18next-chained-backend`, `i18next-http-backend`, `i18next-icu`, `i18next-localstorage-backend`, `i18next-mf2`, `i18next-resources-for-ts`, `i18next-resources-to-backend`, `intl-messageformat`, `jest`, `jest-environment-jsdom`, `locize-cli`, `neostandard`, `next-language-detector`, `picocolors`, `prettier`, `rimraf`, `start-server-and-test`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/i18next/next-i18next.git
cd next-i18next
git checkout 687ec454d8317d41d7af295facc897006620cf68
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
