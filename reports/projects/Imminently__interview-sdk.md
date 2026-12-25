# Imminently/interview-sdk

The scan reported no problems. 19 of the 175 checks stayed open.

| | |
|---|---|
| Project | [Imminently/interview-sdk](https://github.com/Imminently/interview-sdk), "A TypeScript monorepo SDK for building interactive interview and questionnaire applications." |
| Commit | [`537662d`](https://github.com/Imminently/interview-sdk/tree/537662d6b5e50a669a3ef66a9dcf2458251c233b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 175 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 136 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **175** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Imminently__interview-sdk.csv](Imminently__interview-sdk.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [packages/core/src/util.ts:35](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/util.ts#L35) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [packages/core/src/util.ts:35](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/util.ts#L35) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 3 | `AXIOS-011` | [packages/core/src/util.ts:35](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/util.ts#L35) | Cannot verify axios#default.create validateStatus |
| 4 | `DATEFNS-008` | [packages/core/src/util.ts:253](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/util.ts#L253) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [packages/ui/src/components/ui/date-picker.tsx:90](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/components/ui/date-picker.tsx#L90) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-011` | [packages/core/src/formatting.ts:35](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/formatting.ts#L35) | A condition decides whether date-fns#parse runs |
| 7 | `DATEFNS-015` | [packages/ui/src/interview/slots/InterviewProgress.tsx:34](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/slots/InterviewProgress.tsx#L34) | A condition decides whether date-fns#formatDistanceToNow runs |
| 8 | `DATEFNS-016` | [packages/core/src/formatting.ts:34](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/core/src/formatting.ts#L34) | Unresolved argument of date-fns#isMatch |
| 9 | `REACT-013` | [packages/ui/src/interview/InterviewContext.tsx:63](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-014` | [packages/ui/src/interview/InterviewContext.tsx:63](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 11 | `RHF-005` | [packages/ui/src/interview/InterviewContext.tsx:62](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L62) | Cannot verify react-hook-form#useForm mode |
| 12 | `RHF-006` | [packages/ui/src/interview/InterviewContext.tsx:62](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L62) | Cannot verify react-hook-form#useForm reValidateMode |
| 13 | `RHF-007` | [packages/ui/src/interview/InterviewContext.tsx:62](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L62) | Cannot verify react-hook-form#useForm criteriaMode |
| 14 | `RHF-008` | [packages/ui/src/interview/InterviewContext.tsx:62](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L62) | Cannot verify react-hook-form#useForm mode, disabled, reValidateMode, defaultValues, values, errors, resetOptions, resolver, context, shouldFocusError, shouldUn |
| 15 | `RHF-009` | [packages/ui/src/interview/InterviewContext.tsx:62](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/interview/InterviewContext.tsx#L62) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 16 | `RHF-010` | [packages/ui/src/components/controls/EntityFormControl.tsx:202](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/components/controls/EntityFormControl.tsx#L202) | Cannot verify react-hook-form#Controller name |
| 17 | `RHF-010` | [packages/ui/src/components/ui/form.tsx:45](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/components/ui/form.tsx#L45) | Cannot verify react-hook-form#Controller name |
| 18 | `RHF-011` | [packages/ui/src/components/controls/EntityFormControl.tsx:98](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/components/controls/EntityFormControl.tsx#L98) | Cannot verify react-hook-form#useFieldArray name |
| 19 | `RHF-012` | [packages/ui/src/components/controls/ComboboxControl.tsx:152](https://github.com/Imminently/interview-sdk/blob/537662d6b5e50a669a3ef66a9dcf2458251c233b/packages/ui/src/components/controls/ComboboxControl.tsx#L152) | Cannot verify react-hook-form#useController name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.0 | 0 | 131 | 2 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 14 |
| `react-hook-form` | 7.59.0 | 0 | 4 | 9 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `date-fns` | 4.1.0 | 0 | 0 | 5 | 0 |
| `axios` | 1.13.1 | 0 | 0 | 3 | 0 |
| `react-dom` | 19.2.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **136** | **19** | **20** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 15 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 21 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 62 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 2 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 0 | 1 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 0 | 1 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 0 | 1 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 0 | 1 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 2 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 0 | 1 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 7 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 6.4.1 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `tailwindcss`, so their rules did not run.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui-components/react`, `@biomejs/biome`, `@dagrejs/graphlib`, `@date-fns/utc`, `@imminently/standard`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@swc/core`, `@swc/jest`, `@tailwindcss/cli`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@types/jest`, `@types/lodash-es`, `@types/node`, `@types/pako`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `immer`, `jest`, `lodash-es`, `lucide-react`, `motion`, `pako`, `postcss`, `prismjs`, `react-day-picker`, `react-error-boundary`, `react-markdown`, `react-simple-code-editor`, `streamdown`, `tailwind-merge`, `tsup`, `turbo`, `tw-animate-css`, `typescript`, `uuid`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Imminently/interview-sdk.git
cd interview-sdk
git checkout 537662d6b5e50a669a3ef66a9dcf2458251c233b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
