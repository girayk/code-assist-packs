# Pointauc/pointauc_frontend

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Pointauc/pointauc_frontend](https://github.com/Pointauc/pointauc_frontend) |
| Commit | [`2a724ca`](https://github.com/Pointauc/pointauc_frontend/tree/2a724caa139cac0f2207839822b8ce4d4e7564a7) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 914 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,366 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,746 | The code follows the rule |
| Open | 154 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 465 | The rule does not concern this place or the installed version |
| **Total** | **2,366** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pointauc__pointauc_frontend.csv](Pointauc__pointauc_frontend.csv).

## Findings

### 1. Warning: `TQ-QUERY-008`, 1 place

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.90.10 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>The place</summary>

- [src/api/openapi/@tanstack/react-query.gen.ts:1371](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1371)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 154 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **154** | |

<details>
<summary>All 154 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/api/openapi/client/client.gen.ts:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/client/client.gen.ts#L25) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [src/api/openapi/client/client.gen.ts:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/client/client.gen.ts#L25) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 3 | `AXIOS-011` | [src/api/openapi/client/client.gen.ts:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/client/client.gen.ts#L25) | Cannot verify axios#default.create validateStatus |
| 4 | `RHF-001` | [src/components/Form/FormColorPicker/FormColorPicker.tsx:19](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/components/Form/FormColorPicker/FormColorPicker.tsx#L19) | Cannot verify react-hook-form#Controller render |
| 5 | `RHF-010` | [src/components/Form/FormColorPicker/FormColorPicker.tsx:19](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/components/Form/FormColorPicker/FormColorPicker.tsx#L19) | Cannot verify react-hook-form#Controller name |
| 6 | `RHF-010` | [src/domains/user-settings-v2/ui/FormCheckboxField.tsx:17](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/user-settings-v2/ui/FormCheckboxField.tsx#L17) | Cannot verify react-hook-form#Controller name |
| 7 | `RHF-010` | [src/shared/mantine/ui/Input/FormInput.tsx:16](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/shared/mantine/ui/Input/FormInput.tsx#L16) | Cannot verify react-hook-form#Controller name |
| 8 | `RHF-010` | [src/shared/mantine/ui/Select/FormSelect.tsx:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/shared/mantine/ui/Select/FormSelect.tsx#L25) | Cannot verify react-hook-form#Controller name |
| 9 | `RHF-010` | [src/shared/mantine/ui/Switch/FormSwitch.tsx:10](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/shared/mantine/ui/Switch/FormSwitch.tsx#L10) | Cannot verify react-hook-form#Controller name |
| 10 | `RHF-012` | [src/domains/user-settings-v2/Widgets/channel-points/RewardPresetsTable.tsx:130](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/user-settings-v2/Widgets/channel-points/RewardPresetsTable.tsx#L130) | Cannot verify react-hook-form#useController name |
| 11 | `RHF-012` | [src/domains/user-settings-v2/Widgets/channel-points/RewardPresetsTable.tsx:134](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/user-settings-v2/Widgets/channel-points/RewardPresetsTable.tsx#L134) | Cannot verify react-hook-form#useController name |
| 12 | `TQ-FORM-006` | [src/shared/tanstack-form/lib/form.ts:9](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/shared/tanstack-form/lib/form.ts#L9) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 13 | `TQ-QUERY-001` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Unresolved argument of @tanstack/react-query#useQuery |
| 14 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:47](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L47) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 15 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:64](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L64) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 16 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:81](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L81) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 17 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:98](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L98) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 18 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:129](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L129) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 19 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:160](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L160) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 20 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:191](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L191) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 21 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:222](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L222) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 22 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:253](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L253) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 23 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:284](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L284) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 24 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:315](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L315) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 25 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:402](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L402) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 26 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:437](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L437) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 27 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:476](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L476) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 28 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:515](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L515) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 29 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:554](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L554) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 30 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:593](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L593) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 31 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:632](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L632) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 32 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:671](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L671) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 33 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:710](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L710) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 34 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:745](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L745) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 35 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:776](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L776) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 36 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:807](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L807) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 37 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:838](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L838) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 38 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:869](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L869) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 39 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:942](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L942) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 40 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:973](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L973) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 41 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1008](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1008) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 42 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1047](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1047) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 43 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1086](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1086) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 44 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1125](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1125) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 45 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1164](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1164) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 46 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1199](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1199) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 47 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1220](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1220) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 48 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1241](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1241) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 49 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1280](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1280) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 50 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1319](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1319) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 51 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1371](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1371) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 52 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1401](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1401) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 53 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1418](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1418) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 54 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1449](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1449) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 55 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1480](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1480) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 56 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1511](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1511) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 57 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1562](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1562) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 58 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1582](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1582) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 59 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1636](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1636) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 60 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1673](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1673) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 61 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1710](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1710) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 62 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1730](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1730) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 63 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1750](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1750) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 64 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1804](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1804) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 65 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1858](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1858) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 66 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1895](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1895) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 67 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1915](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1915) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 68 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1952](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1952) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 69 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:1989](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L1989) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 70 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2026](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2026) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 71 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2046](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2046) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 72 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2083](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2083) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 73 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2103](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2103) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 74 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2123](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2123) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 75 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2143](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2143) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 76 | `TQ-QUERY-006` | [src/api/openapi/@tanstack/react-query.gen.ts:2197](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/api/openapi/%40tanstack/react-query.gen.ts#L2197) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 77 | `TQ-QUERY-006` | [src/domains/auction/archive/api/hooks.ts:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/archive/api/hooks.ts#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 78 | `TQ-QUERY-006` | [src/domains/auction/archive/api/hooks.ts:34](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/archive/api/hooks.ts#L34) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 79 | `TQ-QUERY-006` | [src/domains/auction/archive/api/hooks.ts:45](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/archive/api/hooks.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 80 | `TQ-QUERY-006` | [src/domains/auction/history/api/hooks.ts:21](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [src/domains/auction/history/api/hooks.ts:27](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [src/domains/auction/history/api/hooks.ts:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-006` | [src/domains/auction/history/api/hooks.ts:40](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 84 | `TQ-QUERY-006` | [src/domains/auction/history/api/hooks.ts:48](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L48) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-006` | [src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx:66](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx#L66) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-006` | [src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx:73](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx#L73) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 87 | `TQ-QUERY-006` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 88 | `TQ-QUERY-006` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 89 | `TQ-QUERY-006` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 90 | `TQ-QUERY-006` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 91 | `TQ-QUERY-006` | [src/domains/video-requests/model/hooks.ts:30](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 92 | `TQ-QUERY-006` | [src/domains/video-requests/model/hooks.ts:36](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 93 | `TQ-QUERY-006` | [src/domains/video-requests/model/hooks.ts:110](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L110) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 94 | `TQ-QUERY-006` | [src/domains/video-requests/model/hooks.ts:141](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L141) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 95 | `TQ-QUERY-006` | [src/domains/video-requests/model/hooks.ts:170](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L170) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 96 | `TQ-QUERY-006` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 97 | `TQ-QUERY-006` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useWheelSettings.ts:68](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useWheelSettings.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 98 | `TQ-QUERY-006` | [src/pages/auction/Rules/Rules.tsx:43](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/auction/Rules/Rules.tsx#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 99 | `TQ-QUERY-006` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 100 | `TQ-QUERY-012` | [src/domains/auction/archive/api/hooks.ts:34](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/archive/api/hooks.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [src/domains/auction/history/api/hooks.ts:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/auction/history/api/hooks.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [src/domains/bids/external-integrations/shared/auth/redirect/RedirectPage.tsx:52](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/bids/external-integrations/shared/auth/redirect/RedirectPage.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx:66](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx#L66) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx:73](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/Auction/ui/Preview/AuctionOverlayPreview.tsx#L73) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 108 | `TQ-QUERY-012` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 109 | `TQ-QUERY-012` | [src/domains/video-requests/model/hooks.ts:36](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/video-requests/model/hooks.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 110 | `TQ-QUERY-012` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery enabled |
| 111 | `TQ-QUERY-012` | [src/pages/auction/Rules/Rules.tsx:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/auction/Rules/Rules.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 112 | `TQ-QUERY-012` | [src/pages/auction/Rules/Rules.tsx:43](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/auction/Rules/Rules.tsx#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 113 | `TQ-QUERY-012` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 114 | `TQ-QUERY-014` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 115 | `TQ-QUERY-014` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 116 | `TQ-QUERY-014` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 117 | `TQ-QUERY-014` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 118 | `TQ-QUERY-014` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 119 | `TQ-QUERY-014` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 120 | `TQ-QUERY-015` | [src/domains/broadcasting/lib/useLotsBroadcasting.ts:17](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/broadcasting/lib/useLotsBroadcasting.ts#L17) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 121 | `TQ-QUERY-015` | [src/domains/broadcasting/lib/useRulesBroadcasting.ts:24](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/broadcasting/lib/useRulesBroadcasting.ts#L24) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 122 | `TQ-QUERY-015` | [src/domains/broadcasting/lib/useTimerBroadcasting.ts:15](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/broadcasting/lib/useTimerBroadcasting.ts#L15) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 123 | `TQ-QUERY-015` | [src/domains/broadcasting/lib/useWheelBroadcasting.ts:25](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/broadcasting/lib/useWheelBroadcasting.ts#L25) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 124 | `TQ-QUERY-015` | [src/domains/broadcasting/lib/useWheelBroadcasting.ts:52](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/broadcasting/lib/useWheelBroadcasting.ts#L52) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 125 | `TQ-QUERY-015` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 126 | `TQ-QUERY-015` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:55](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L55) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 127 | `TQ-QUERY-015` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:73](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L73) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 128 | `TQ-QUERY-015` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 129 | `TQ-QUERY-015` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:92](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L92) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 130 | `TQ-QUERY-015` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:112](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L112) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 131 | `TQ-QUERY-015` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 132 | `TQ-QUERY-015` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 133 | `TQ-QUERY-015` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 134 | `TQ-QUERY-015` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:164](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L164) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 135 | `TQ-QUERY-015` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:202](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L202) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 136 | `TQ-QUERY-015` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 137 | `TQ-QUERY-016` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 138 | `TQ-QUERY-016` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 139 | `TQ-QUERY-016` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 140 | `TQ-QUERY-016` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 141 | `TQ-QUERY-016` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 142 | `TQ-QUERY-016` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 143 | `TQ-QUERY-017` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 144 | `TQ-QUERY-017` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 145 | `TQ-QUERY-017` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 146 | `TQ-QUERY-017` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 147 | `TQ-QUERY-017` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 148 | `TQ-QUERY-017` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 149 | `TQ-QUERY-019` | [src/domains/overlays/ui/Edit/Page/OverlayPage.tsx:50](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/Edit/Page/OverlayPage.tsx#L50) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 150 | `TQ-QUERY-019` | [src/domains/overlays/ui/List/Page/OverlaysPage.tsx:78](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/List/Page/OverlaysPage.tsx#L78) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 151 | `TQ-QUERY-019` | [src/domains/overlays/ui/UrlControls/index.tsx:22](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/UrlControls/index.tsx#L22) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 152 | `TQ-QUERY-019` | [src/domains/overlays/ui/View/Page/OverlayViewPage.tsx:41](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/overlays/ui/View/Page/OverlayViewPage.tsx#L41) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 153 | `TQ-QUERY-019` | [src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts:106](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/domains/winner-selection/wheel-of-random/lib/hooks/useTicketManagement.ts#L106) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 154 | `TQ-QUERY-019` | [src/pages/tickets/SpinVerificationPage.tsx:33](https://github.com/Pointauc/pointauc_frontend/blob/2a724caa139cac0f2207839822b8ce4d4e7564a7/src/pages/tickets/SpinVerificationPage.tsx#L33) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.0 | 0 | 972 | 0 | 0 |
| `@tanstack/react-query` | 5.90.10 | 1 | 514 | 142 | 0 |
| `react-i18next` | 13.5.0 | 0 | 0 | 0 | 284 |
| `axios` | 1.13.2 | 0 | 99 | 3 | 28 |
| `react-hook-form` | 7.68.0 | 0 | 122 | 8 | 0 |
| `@reduxjs/toolkit` | 1.9.7 | 0 | 0 | 0 | 70 |
| `vitest` | 4.1.4 | 0 | 0 | 0 | 61 |
| `@testing-library/react` | 16.3.2 | 0 | 34 | 0 | 6 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 7 |
| `i18next` | 23.16.8 | 0 | 0 | 0 | 7 |
| `@tanstack/react-form` | 1.25.0 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.2.0 | 0 | 2 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 1 | 0 | 0 |
| `react-router` | 6.30.2 | 0 | 0 | 0 | 1 |
| `vite` | 7.3.0 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,746** | **154** | **465** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 19 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 45 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 12 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 11 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 6 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 12 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 7 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 4 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-010`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L689-L722) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 169 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 168 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 597 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 30 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 253 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 34 | 1 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 11 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 30 | 5 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 9 | 2 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 0 | 6 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 0 | 0 | 6 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 0 | 0 | 6 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 0 | 0 | 10 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 0 | 0 | 10 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 0 | 10 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 0 | 0 | 10 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 0 | 0 | 6 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 0 | 6 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 3 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 15 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 60 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 63 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 86 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 11 | 14 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 6 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 44 | 17 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 6 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 6 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 82 | 6 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 42 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 16 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@reduxjs/toolkit` 1.9.7 (rules cover 2.x), `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `i18next` 23.16.8 (rules cover 27.x), `react-i18next` 13.5.0 (rules cover 18.x), `react-router` 6.30.2 (rules cover 8.x), `vite` 7.3.0 (rules cover 8.x), `vitest` 4.1.4 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 132 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`7tv`, `@emotion/react`, `@emotion/styled`, `@hey-api/openapi-ts`, `@hookform/error-message`, `@kozjar/twitch-emoticons`, `@mantine/charts`, `@mantine/code-highlight`, `@mantine/colors-generator`, `@mantine/core`, `@mantine/dates`, `@mantine/dropzone`, `@mantine/hooks`, `@mantine/modals`, `@mantine/notifications`, `@mantine/tiptap`, `@microsoft/signalr`, `@mui/icons-material`, `@sentry/react`, `@tabler/icons-react`, `@tailwindcss/vite`, `@tanstack/react-hotkeys`, `@tanstack/react-pacer`, `@tanstack/react-store`, `@testing-library/jest-dom`, `@tiptap/extension-color`, `@tiptap/extension-highlight`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tsparticles/engine`, `@tsparticles/react`, `@tsparticles/slim`, `@types/canvas-confetti`, `@types/classnames`, `@types/gsap`, `@types/js-cookie`, `@types/lodash.merge`, `@types/lodash.mergewith`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-color`, `@types/react-dom`, `@types/react-window`, `@types/string-similarity`, `@types/styled-components`, `@types/tinycolor2`, `@types/tmi.js`, `@types/uuid`, `@types/youtube-player`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-color-sketch`, `@vitejs/plugin-react-swc`, `babel-plugin-react-compiler`, `canvas-confetti`, `centrifuge`, `centrifuge2`, `chart.js`, `chroma-js`, `classnames`, `cloudinary-react`, `clsx`, `concurrently`, `cross-env`, `dayjs`, `dexie`, `electron`, `electron-builder`, `electron-updater`, `es-toolkit`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`, `eventemitter3`, `fake-indexeddb`, `framer-motion`, `gsap`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `js-cookie`, `jsdom`, `linkify-react`, `linkifyjs`, `p-queue`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `posthog-js`, `prettier`, `prettier-plugin-tailwindcss`, `qrcode.react`, `qs`, `react-imask`, `react-map-interaction`, `react-player`, `react-redux`, `react-router-dom`, `react-virtualized-auto-sizer`, `react-window`, `read-excel-file`, `redux`, `redux-thunk`, `sass`, `sass-embedded`, `socket.io-client`, `string-similarity`, `styled-components`, `tinycolor2`, `tmi.js`, `typescript`, `typescript-plugin-css-modules`, `uuid`, `vite-bundle-analyzer`, `vite-plugin-svgr`, `vite-tsconfig-paths`, `vitepress`, `vitepress-i18n`, `vitepress-sidebar`, `xlsx`, `youtube-player`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pointauc/pointauc_frontend.git
cd pointauc_frontend
git checkout 2a724caa139cac0f2207839822b8ce4d4e7564a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
