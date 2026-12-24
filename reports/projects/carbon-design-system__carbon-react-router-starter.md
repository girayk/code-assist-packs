# carbon-design-system/carbon-react-router-starter

The scan reported no problems. 26 of the 233 checks stayed open.

| | |
|---|---|
| Project | [carbon-design-system/carbon-react-router-starter](https://github.com/carbon-design-system/carbon-react-router-starter) |
| Commit | [`4d55f37`](https://github.com/carbon-design-system/carbon-react-router-starter/tree/4d55f37132ab8d1f38d114b84b2dc382e9ded02b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 70 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 233 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 189 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **233** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [carbon-design-system__carbon-react-router-starter.csv](carbon-design-system__carbon-react-router-starter.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/server.ts:60](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/server.ts#L60) | Unresolved argument of express#default |
| 2 | `EXPRESS-005` | [src/server.ts:64](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/server.ts#L64) | Unresolved argument of express#default |
| 3 | `EXPRESS-005` | [src/server.ts:65](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/server.ts#L65) | Unresolved argument of express#default |
| 4 | `EXPRESS-007` | [src/server.ts:129](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/server.ts#L129) | Unresolved argument of express#default |
| 5 | `I18NEXT-003` | [src/entry-client.tsx:45](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/entry-client.tsx#L45) | Unresolved argument of i18next#default.addResourceBundle |
| 6 | `REACT-I18NEXT-001` | [src/\_\_tests\_\_/Dashboard.test.tsx:23](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/Dashboard.test.tsx#L23) | Cannot verify react-i18next#I18nextProvider i18n |
| 7 | `REACT-I18NEXT-001` | [src/\_\_tests\_\_/Dashboard.test.tsx:36](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/Dashboard.test.tsx#L36) | Cannot verify react-i18next#I18nextProvider i18n |
| 8 | `REACT-I18NEXT-001` | [src/\_\_tests\_\_/Nav.test.tsx:22](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/Nav.test.tsx#L22) | Cannot verify react-i18next#I18nextProvider i18n |
| 9 | `REACT-I18NEXT-001` | [src/\_\_tests\_\_/NotFound.test.tsx:18](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/NotFound.test.tsx#L18) | Cannot verify react-i18next#I18nextProvider i18n |
| 10 | `REACT-I18NEXT-001` | [src/\_\_tests\_\_/Placeholder.test.tsx:18](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/Placeholder.test.tsx#L18) | Cannot verify react-i18next#I18nextProvider i18n |
| 11 | `REACT-I18NEXT-001` | [src/entry-client.tsx:60](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/entry-client.tsx#L60) | Cannot verify react-i18next#I18nextProvider i18n |
| 12 | `REACT-I18NEXT-001` | [src/entry-server.tsx:52](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/entry-server.tsx#L52) | Cannot verify react-i18next#I18nextProvider i18n |
| 13 | `TLR-005` | [src/test/test-utils.tsx:34](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L34) | Cannot verify @testing-library/react#render onUncaughtError |
| 14 | `TLR-005` | [src/test/test-utils.tsx:46](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L46) | Cannot verify @testing-library/react#render onUncaughtError |
| 15 | `TLR-007` | [src/test/test-utils.tsx:34](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L34) | Cannot verify @testing-library/react#render legacyRoot |
| 16 | `TLR-007` | [src/test/test-utils.tsx:46](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L46) | Cannot verify @testing-library/react#render legacyRoot |
| 17 | `TLR-014` | [src/test/test-utils.tsx:34](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L34) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 18 | `TLR-014` | [src/test/test-utils.tsx:46](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/test/test-utils.tsx#L46) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 19 | `TLUE-011` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:88](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L88) | Unresolved argument of @testing-library/user-event#default.setup |
| 20 | `TLUE-011` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:131](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L131) | Unresolved argument of @testing-library/user-event#default.setup |
| 21 | `TLUE-011` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:141](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L141) | Unresolved argument of @testing-library/user-event#default.setup |
| 22 | `TLUE-030` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:88](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L88) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 23 | `TLUE-030` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:131](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L131) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 24 | `TLUE-030` | [src/\_\_tests\_\_/ProfilePanel.test.tsx:141](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/ProfilePanel.test.tsx#L141) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 25 | `VITEST-001` | [src/\_\_tests\_\_/routes.utils.test.ts:127](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/routes.utils.test.ts#L127) | Unresolved argument of vitest#vi.spyOn |
| 26 | `VITEST-001` | [src/\_\_tests\_\_/routes.utils.test.ts:133](https://github.com/carbon-design-system/carbon-react-router-starter/blob/4d55f37132ab8d1f38d114b84b2dc382e9ded02b/src/__tests__/routes.utils.test.ts#L133) | Unresolved argument of vitest#vi.spyOn |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 69 | 6 | 14 |
| `vitest` | 5.1.2 | 0 | 53 | 2 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 33 | 6 | 0 |
| `react-i18next` | 18.0.4 | 0 | 15 | 7 | 0 |
| `express` | 5.3.0 | 0 | 4 | 4 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `react` | 19.3.1 | 0 | 6 | 0 | 0 |
| `i18next` | 27.1.3 | 0 | 3 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **189** | **26** | **18** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 3 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 1 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 1 | 0 | 2 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 1 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 7 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 15 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 0 | 2 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 2 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 2 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 30 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 2 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 9 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 6 | 3 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 6 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 6 | 3 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 14 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 34 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-router`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@carbon-labs/react-theme-settings`, `@carbon/ibm-products`, `@carbon/react`, `@cspell/dict-de-de`, `@double-great/stylelint-a11y`, `@eslint/js`, `@ibm/plex`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/compression`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native`, `@vitest/coverage-v8`, `baseline-browser-mapping`, `classnames`, `compression`, `conventional-changelog-conventionalcommits`, `cross-env`, `cspell`, `detect-port`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `husky`, `i18next-browser-languagedetector`, `i18next-fs-backend`, `i18next-http-middleware`, `i18next-resources-to-backend`, `jsdom`, `lint-staged`, `msw`, `prettier`, `react-is`, `sass-embedded`, `semantic-release`, `sirv`, `stylelint`, `stylelint-config-standard-scss`, `stylelint-plugin-carbon-tokens`, `stylelint-use-logical`, `typescript`, `typescript-eslint`, `unlighthouse`, `vite-plugin-i18next-loader`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/carbon-design-system/carbon-react-router-starter.git
cd carbon-react-router-starter
git checkout 4d55f37132ab8d1f38d114b84b2dc382e9ded02b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
