# Jahia/javascript-modules

The scan reported no problems. 2 of the 33 checks stayed open.

| | |
|---|---|
| Project | [Jahia/javascript-modules](https://github.com/Jahia/javascript-modules) |
| Commit | [`6ef4d38`](https://github.com/Jahia/javascript-modules/tree/6ef4d38034125e07f7d07a68a150152e88d3cc8a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 200 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Jahia__javascript-modules.csv](Jahia__javascript-modules.csv).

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
| 1 | `REACT-DOM-001` | [javascript-modules-engine/src/client/hydrate.tsx:111](https://github.com/Jahia/javascript-modules/blob/6ef4d38034125e07f7d07a68a150152e88d3cc8a/javascript-modules-engine/src/client/hydrate.tsx#L111) | Unresolved argument of react-dom/client#createRoot |
| 2 | `REACT-DOM-002` | [javascript-modules-engine/src/client/hydrate.tsx:109](https://github.com/Jahia/javascript-modules/blob/6ef4d38034125e07f7d07a68a150152e88d3cc8a/javascript-modules-engine/src/client/hydrate.tsx#L109) | Unresolved argument of react-dom/client#hydrateRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-i18next` | 17.1.13 | 0 | 0 | 0 | 12 |
| `i18next` | 26.7.2 | 0 | 0 | 0 | 8 |
| `react` | 19.3.1 | 0 | 5 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 2 | 0 |
| `vite` | 8.3.8 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **11** | **2** | **20** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 2 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 2 |
| [`I18NEXT-009`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L666-L687) | 0 | 0 | 0 | 1 |
| [`I18NEXT-010`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L689-L722) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 3 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 3 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 4 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.7.2 (rules cover 27.x), `react-i18next` 17.1.13 (rules cover 18.x).
- **Version not found.** The lock file does not show a usable version of `i18next`, `react`, `react-dom`, `react-i18next`, `vite`, so their rules did not run.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0no-co/graphql.web`, `@4tw/cypress-drag-drop`, `@chachalog/types`, `@clack/prompts`, `@eslint-react/eslint-plugin`, `@eslint/compat`, `@eslint/js`, `@fontsource-variable/fira-code`, `@graphql-typed-document-node/core`, `@jahia/cypress`, `@jahia/jahia-reporter`, `@jahia/jcontent-cypress`, `@rollup/pluginutils`, `@types/canvas-confetti`, `@types/decompress`, `@types/mocha`, `@types/node`, `@types/react`, `@types/react-dom`, `canvas-confetti`, `clsx`, `cypress`, `cypress-iframe`, `cypress-multi-reporters`, `cypress-real-events`, `cypress-slow-down`, `cypress-terminal-report`, `cypress-wait-until`, `decompress`, `devalue`, `dotenv`, `eslint`, `eslint-plugin-cypress`, `fast-text-encoding`, `glob`, `globals`, `magic-string`, `mocha-junit-reporter`, `mochawesome`, `mochawesome-merge`, `mochawesome-report-generator`, `modern-normalize`, `pkg-pr-new`, `prettier`, `prettier-plugin-jsdoc`, `prettier-plugin-packagejson`, `publint`, `rolldown`, `rollup-plugin-sbom`, `tinyglobby`, `tsdown`, `typescript`, `typescript-eslint`, `typescript-plugin-css-modules`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jahia/javascript-modules.git
cd javascript-modules
git checkout 6ef4d38034125e07f7d07a68a150152e88d3cc8a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
