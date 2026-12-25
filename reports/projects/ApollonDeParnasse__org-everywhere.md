# ApollonDeParnasse/org-everywhere

The scan reported no problems. 27 of the 129 checks stayed open.

| | |
|---|---|
| Project | [ApollonDeParnasse/org-everywhere](https://github.com/ApollonDeParnasse/org-everywhere) |
| Commit | [`c5480d6`](https://github.com/ApollonDeParnasse/org-everywhere/tree/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 129 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 20 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 82 | The rule does not concern this place or the installed version |
| **Total** | **129** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ApollonDeParnasse__org-everywhere.csv](ApollonDeParnasse__org-everywhere.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx:64](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx#L64) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx:67](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx#L67) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx:104](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx#L104) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx:110](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/components/AgendaDay/index.tsx#L110) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/index.tsx:103](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L103) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/index.tsx:103](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L103) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/index.tsx:103](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L103) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/components/OrgFile/components/AgendaModal/index.tsx:162](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L162) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [src/components/OrgFile/components/SyncConfirmationModal/index.tsx:25](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/SyncConfirmationModal/index.tsx#L25) | Unresolved argument of date-fns/format#format |
| 10 | `DATEFNS-008` | [src/components/OrgFile/components/SyncConfirmationModal/index.tsx:36](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/SyncConfirmationModal/index.tsx#L36) | Unresolved argument of date-fns/format#format |
| 11 | `DATEFNS-008` | [src/components/OrgFile/components/TaskListModal/components/TaskListView/index.tsx:71](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/TaskListModal/components/TaskListView/index.tsx#L71) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [src/components/OrgFile/components/TaskListModal/components/TaskListView/index.tsx:77](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/TaskListModal/components/TaskListView/index.tsx#L77) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [src/components/OrgFile/components/TimestampEditorModal/TimestampEditor.tsx:169](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/TimestampEditorModal/TimestampEditor.tsx#L169) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [src/lib/\_\_tests\_\_/org\_utils.unit.test.ts:91](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/__tests__/org_utils.unit.test.ts#L91) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [src/lib/\_\_tests\_\_/org\_utils.unit.test.ts:131](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/__tests__/org_utils.unit.test.ts#L131) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:11](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L11) | Unresolved argument of date-fns/format#format |
| 17 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:12](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L12) | Unresolved argument of date-fns/format#format |
| 18 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:13](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L13) | Unresolved argument of date-fns/format#format |
| 19 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:14](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L14) | Unresolved argument of date-fns/format#format |
| 20 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:15](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L15) | Unresolved argument of date-fns/format#format |
| 21 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:16](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L16) | Unresolved argument of date-fns/format#format |
| 22 | `DATEFNS-008` | [src/lib/capture\_template\_substitution.ts:17](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/lib/capture_template_substitution.ts#L17) | Unresolved argument of date-fns/format#format |
| 23 | `DATEFNS-009` | [src/actions/org.ts:211](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/actions/org.ts#L211) | Unresolved argument of date-fns#parseISO |
| 24 | `DATEFNS-009` | [src/components/OrgFile/components/TimestampEditorModal/TimestampEditor.tsx:170](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/TimestampEditorModal/TimestampEditor.tsx#L170) | A condition decides whether date-fns#parseISO runs |
| 25 | `DATEFNS-009` | [src/util/file\_persister.ts:82](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/util/file_persister.ts#L82) | A condition decides whether date-fns#parseISO runs |
| 26 | `DATEFNS-010` | [src/components/OrgFile/components/AgendaModal/index.tsx:121](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L121) | Unresolved argument of date-fns#addDays |
| 27 | `DATEFNS-010` | [src/components/OrgFile/components/AgendaModal/index.tsx:126](https://github.com/ApollonDeParnasse/org-everywhere/blob/c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7/src/components/OrgFile/components/AgendaModal/index.tsx#L126) | Unresolved argument of date-fns#addDays |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 20 | 27 | 0 |
| `react` | 18.0.0 | 0 | 0 | 0 | 36 |
| `vitest` | 4.1.0 | 0 | 0 | 0 | 27 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `@testing-library/react` | 12.0.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 18.0.0 | 0 | 0 | 0 | 1 |
| `@reduxjs/toolkit` | 2.11.2 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **20** | **27** | **82** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 14 | 22 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 3 | 3 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 14 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 4 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 18 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 2 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 2 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 27 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 12.0.0 (rules cover 16.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `react` 18.0.0 (rules cover 19.x), `react-dom` 18.0.0 (rules cover 19.x), `vite` 7.3.2 (rules cover 8.x), `vitest` 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `@reduxjs/toolkit`, `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/plugin-syntax-jsx`, `@babel/preset-typescript`, `@bity/oauth2-auth-code-pkce`, `@fast-check/vitest`, `@sctg/vite-plugin-github-pages-spa`, `@testing-library/jest-dom`, `@types/css-modules`, `@types/lodash`, `@types/react`, `@types/react-motion`, `@types/react-redux`, `@types/react-router-dom`, `@types/web`, `@vitest/browser-playwright`, `@vitest/expect`, `aos`, `bowser`, `buffer`, `classnames`, `code-block-writer`, `color`, `dotenv`, `dropbox`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `events`, `fp-ts`, `futil-js`, `globals`, `identity-obj-proxy`, `immutable`, `install`, `jsdom`, `lodash`, `path-browserify`, `path-parse`, `pegjs`, `prettier`, `prettier-eslint`, `prettier-eslint-cli`, `process`, `react-beautiful-dnd`, `react-bootstrap`, `react-collapse`, `react-declassify`, `react-feather`, `react-hotkeys`, `react-icons`, `react-motion`, `react-redux`, `react-router-dom`, `redux`, `redux-thunk`, `redux-undo`, `sass-embedded`, `stream-browserify`, `svgo`, `ts-morph`, `ts-pattern`, `typescript`, `typescript-eslint`, `unplugin-auto-import`, `util`, `vite-node`, `vite-plugin-mkcert`, `vite-plugin-node-polyfills`, `vitest-browser-react`, `vm-browserify`, `webdav`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ApollonDeParnasse/org-everywhere.git
cd org-everywhere
git checkout c5480d6d82c0d1d76a3e2efa44cab32bd3fd58f7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
