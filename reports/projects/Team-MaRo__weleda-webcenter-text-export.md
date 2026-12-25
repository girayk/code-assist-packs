# Team-MaRo/weleda-webcenter-text-export

The scan reported no problems. 3 of the 41 checks stayed open.

| | |
|---|---|
| Project | [Team-MaRo/weleda-webcenter-text-export](https://github.com/Team-MaRo/weleda-webcenter-text-export) |
| Commit | [`9330506`](https://github.com/Team-MaRo/weleda-webcenter-text-export/tree/93305068aa6201003d85387967282b726acf8435) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Team-MaRo__weleda-webcenter-text-export.csv](Team-MaRo__weleda-webcenter-text-export.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-001` | [app/i18n.ts:7](https://github.com/Team-MaRo/weleda-webcenter-text-export/blob/93305068aa6201003d85387967282b726acf8435/app/i18n.ts#L7) | A condition decides whether i18next#default.use runs |
| 2 | `I18NEXT-003` | [app/i18n.ts:31](https://github.com/Team-MaRo/weleda-webcenter-text-export/blob/93305068aa6201003d85387967282b726acf8435/app/i18n.ts#L31) | A condition decides whether i18next#default.addResourceBundle runs |
| 3 | `REACT-I18NEXT-001` | [app/root.tsx:78](https://github.com/Team-MaRo/weleda-webcenter-text-export/blob/93305068aa6201003d85387967282b726acf8435/app/root.tsx#L78) | Cannot verify react-i18next#I18nextProvider i18n |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 22 | 0 | 0 |
| `react-i18next` | 18.0.4 | 0 | 11 | 1 | 0 |
| `i18next` | 27.2.15 | 0 | 1 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **38** | **3** | **0** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 1 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 1 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 10 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/ni`, `@cloudflare/vite-plugin`, `@iwf-web/eslint-coding-standard`, `@iwf-web/tsconfig`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/culori`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native`, `cf`, `class-variance-authority`, `clsx`, `culori`, `eslint`, `fast-xml-parser`, `i18next-browser-languagedetector`, `isbot`, `jiti`, `js-yaml`, `jsdom`, `lodash`, `png-to-ico`, `radix-ui`, `robotstxt-util`, `sass`, `sharp`, `sitemap`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vite-plugin-svgr`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Team-MaRo/weleda-webcenter-text-export.git
cd weleda-webcenter-text-export
git checkout 93305068aa6201003d85387967282b726acf8435
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
