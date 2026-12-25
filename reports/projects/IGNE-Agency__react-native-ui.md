# IGNE-Agency/react-native-ui

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [IGNE-Agency/react-native-ui](https://github.com/IGNE-Agency/react-native-ui), "IGNE's React Native component kit: primitives and the presets over them, form controls in three tiers, a bottom sheet, and DTCG tokens themed through Unistyles." |
| Commit | [`22bb5ae`](https://github.com/IGNE-Agency/react-native-ui/tree/22bb5ae22786510d2c1b129a89dfae9218ebae8b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 166 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 102 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 84 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **102** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IGNE-Agency__react-native-ui.csv](IGNE-Agency__react-native-ui.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 6 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 6 places</summary>

- [src/components/form/form.tsx:45](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/form/form.tsx#L45)
- [src/components/form/form.tsx:55](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/form/form.tsx#L55)
- [src/components/form/form.tsx:73](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/form/form.tsx#L73)
- [src/lib/forms/failed-submit.ts:118](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/failed-submit.ts#L118)
- [src/lib/forms/failed-submit.ts:122](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/failed-submit.ts#L122)
- [src/lib/forms/keyboard-sequence.ts:101](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/keyboard-sequence.ts#L101)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-005` | [src/components/sheet/sheet.tsx:369](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet.tsx#L369) | Unresolved argument of react#useContext |
| 2 | `REACT-005` | [src/components/sheet/sheet.tsx:372](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet.tsx#L372) | Unresolved argument of react#useContext |
| 3 | `REACT-013` | [src/components/sheet/sheet-host.tsx:115](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L115) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/components/sheet/sheet-host.tsx:169](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L169) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/components/sheet/sheet-host.tsx:173](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L173) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [src/lib/forms/unsaved-changes.ts:70](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/unsaved-changes.ts#L70) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-014` | [src/components/sheet/sheet-host.tsx:115](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L115) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [src/components/sheet/sheet-host.tsx:169](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L169) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-014` | [src/components/sheet/sheet-host.tsx:173](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/components/sheet/sheet-host.tsx#L173) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-014` | [src/lib/forms/unsaved-changes.ts:70](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/unsaved-changes.ts#L70) | Unresolved argument of react#useSyncExternalStore |
| 11 | `TQ-FORM-006` | [src/lib/forms/app-form.tsx:55](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/app-form.tsx#L55) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 12 | `TQ-FORM-008` | [src/lib/forms/field-state.ts:132](https://github.com/IGNE-Agency/react-native-ui/blob/22bb5ae22786510d2c1b129a89dfae9218ebae8b/src/lib/forms/field-state.ts#L132) | Unresolved argument of @tanstack/react-form#makePathArray |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 75 | 10 | 0 |
| `@tanstack/react-form` | 1.33.5 | 6 | 4 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 5 | 0 | 0 |
| **Total** | | **6** | **84** | **12** | **0** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 36 | 2 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 4 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 4 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-008`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/utils.ts#L155-L162) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 6 | 0 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@expo/ui`, `@formatjs/intl-getcanonicallocales`, `@formatjs/intl-locale`, `@gorhom/bottom-sheet`, `@material-design-icons/svg`, `@react-native-community/datetimepicker`, `@react-native-community/slider`, `@react-native/typescript-config`, `@rn-primitives/checkbox`, `@rn-primitives/progress`, `@rn-primitives/radio-group`, `@rn-primitives/slot`, `@rn-primitives/switch`, `@rn-primitives/tabs`, `@storybook/addon-ondevice-controls`, `@storybook/react-native`, `@terrazzo/cli`, `@terrazzo/parser`, `@types/bun`, `@types/culori`, `@types/react`, `@zxcvbn-ts/core`, `@zxcvbn-ts/language-common`, `@zxcvbn-ts/language-en`, `@zxcvbn-ts/language-nl-be`, `babel-plugin-react-compiler`, `culori`, `expo`, `expo-blur`, `expo-constants`, `expo-dev-client`, `expo-document-picker`, `expo-haptics`, `expo-image-picker`, `expo-linking`, `expo-router`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-native`, `react-native-gesture-handler`, `react-native-keyboard-controller`, `react-native-nitro-modules`, `react-native-otp-entry`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-svg-transformer`, `react-native-unistyles`, `react-native-worklets`, `storybook`, `temporal-polyfill`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IGNE-Agency/react-native-ui.git
cd react-native-ui
git checkout 22bb5ae22786510d2c1b129a89dfae9218ebae8b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
