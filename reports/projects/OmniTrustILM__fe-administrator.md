# OmniTrustILM/fe-administrator

The scan reported 120 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [OmniTrustILM/fe-administrator](https://github.com/OmniTrustILM/fe-administrator) |
| Commit | [`65228b1`](https://github.com/OmniTrustILM/fe-administrator/tree/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,593 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8,249 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 120 | Code Assist found that the code breaks the rule |
| Passed | 7,321 | The code follows the rule |
| Open | 183 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 625 | The rule does not concern this place or the installed version |
| **Total** | **8,249** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OmniTrustILM__fe-administrator.csv.gz](OmniTrustILM__fe-administrator.csv.gz).

## Findings

### 1. Warning: `RXJS-011`, 120 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 119, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 120 places</summary>

- [src/ducks/acme-accounts-epics.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/acme-accounts-epics.ts#L2)
- [src/ducks/acme-profiles-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/acme-profiles-epics.spec.ts#L4)
- [src/ducks/acme-profiles-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/acme-profiles-epics.ts#L3)
- [src/ducks/app-redirect-epics.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/app-redirect-epics.ts#L2)
- [src/ducks/approval-profiles-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approval-profiles-epics.spec.ts#L4)
- [src/ducks/approval-profiles-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approval-profiles-epics.ts#L3)
- [src/ducks/approvals-epic.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approvals-epic.spec.ts#L4)
- [src/ducks/approvals-epic.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approvals-epic.ts#L3)
- [src/ducks/auditLogs-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auditLogs-epics.ts#L3)
- [src/ducks/auth-epics.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auth-epics.ts#L2)
- [src/ducks/auth-settings-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auth-settings-epics.spec.ts#L4)
- [src/ducks/auth-settings-epics.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auth-settings-epics.ts#L4)
- [src/ducks/authorities-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/authorities-epics.spec.ts#L4)
- [src/ducks/authorities-epics.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/authorities-epics.ts#L4)
- [src/ducks/branding-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/branding-epics.spec.ts#L4)
- [src/ducks/branding-epics.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/branding-epics.ts#L4)
- [src/ducks/cbom-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom-epics.spec.ts#L4)
- [src/ducks/cbom-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom-epics.ts#L3)
- [src/ducks/cbom-sync-skips-epics.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom-sync-skips-epics.spec.ts#L3)
- [src/ducks/cbom-sync-skips-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom-sync-skips-epics.ts#L3)
- [src/ducks/cbomActuator-epics.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbomActuator-epics.spec.ts#L3)
- [src/ducks/cbomActuator-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbomActuator-epics.ts#L3)
- [src/ducks/certificateGroups-epics.spec.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificateGroups-epics.spec.ts#L5)
- [src/ducks/certificateGroups-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificateGroups-epics.ts#L3)
- [src/ducks/certificates-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificates-epics.spec.ts#L4)
- [src/ducks/certificates-epics.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificates-epics.ts#L4)
- [src/ducks/cmp-profiles-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cmp-profiles-epics.ts#L3)
- [src/ducks/comments-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/comments-epics.spec.ts#L4)
- [src/ducks/comments-epics.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/comments-epics.ts#L5)
- [src/ducks/compliance-profiles-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/compliance-profiles-epics.ts#L3)
- [src/ducks/connectors-epic.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/connectors-epic.spec.ts#L3)
- [src/ducks/connectors-epic.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/connectors-epic.ts#L4)
- [src/ducks/credentials-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/credentials-epics.ts#L3)
- [src/ducks/crypto-assets-dashboard-epics.spec.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets-dashboard-epics.spec.ts#L2)
- [src/ducks/crypto-assets-dashboard-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets-dashboard-epics.ts#L3)
- [src/ducks/crypto-assets-epics.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets-epics.spec.ts#L3)
- [src/ducks/crypto-assets-epics.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets-epics.ts#L5)
- [src/ducks/cryptographic-keys-epics.spec.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-keys-epics.spec.ts#L5)
- [src/ducks/cryptographic-keys-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-keys-epics.ts#L3)
- [src/ducks/cryptographic-operations-epics.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-operations-epics.ts#L2)
- [src/ducks/cryptographic-operations.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-operations.spec.ts#L3)
- [src/ducks/customAttributes-epics.spec.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.spec.ts#L5)
- [src/ducks/customAttributes-epics.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.ts#L5)
- [src/ducks/discoveries-epics.spec.ts:4](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/discoveries-epics.spec.ts#L4)
- [src/ducks/discoveries-epics.ts:5](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/discoveries-epics.ts#L5)
- [src/ducks/entities-epics.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/entities-epics.spec.ts#L3)
- [src/ducks/entities-epics.ts:2](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/entities-epics.ts#L2)
- [src/ducks/enums-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/enums-epics.ts#L3)
- [src/ducks/est-profiles-epics.spec.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/est-profiles-epics.spec.ts#L3)
- [src/ducks/est-profiles-epics.ts:3](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/est-profiles-epics.ts#L3)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 169 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| **Total** | **183** | |

<details>
<summary>All 183 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/ducks/paged-list.spec.ts:24](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/paged-list.spec.ts#L24) | A condition decides whether react#default.createElement runs |
| 2 | `REACT-001` | [src/ducks/paged-list.spec.ts:27](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/paged-list.spec.ts#L27) | A condition decides whether react#default.createElement runs |
| 3 | `REACT-001` | [src/ducks/paged-list.spec.ts:51](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/paged-list.spec.ts#L51) | A condition decides whether react#default.createElement runs |
| 4 | `REACT-001` | [src/utils/dashboard.spec.ts:188](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/utils/dashboard.spec.ts#L188) | Unresolved argument of react#createElement |
| 5 | `REACT-001` | [src/utils/dashboard.spec.ts:232](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/utils/dashboard.spec.ts#L232) | Unresolved argument of react#createElement |
| 6 | `REACT-001` | [src/utils/secret.spec.ts:35](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/utils/secret.spec.ts#L35) | Unresolved argument of react#createElement |
| 7 | `REACT-002` | [src/components/Tooltip/index.tsx:69](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Tooltip/index.tsx#L69) | A condition decides whether react#cloneElement runs |
| 8 | `REACT-017` | [src/components/\_pages/approval-profiles/form/index.tsx:205](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/approval-profiles/form/index.tsx#L205) | Unresolved argument of react#useMemo |
| 9 | `REACT-017` | [src/components/\_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx:109](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx#L109) | Unresolved argument of react#useMemo |
| 10 | `REACT-017` | [src/components/\_pages/tsp-profiles/list/TspProfilesList.tsx:154](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/tsp-profiles/list/TspProfilesList.tsx#L154) | Unresolved argument of react#useMemo |
| 11 | `REACT-018` | [src/components/\_pages/approval-profiles/form/index.tsx:205](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/approval-profiles/form/index.tsx#L205) | Unresolved argument of react#useMemo |
| 12 | `REACT-018` | [src/components/\_pages/auditLogs/index.tsx:134](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/auditLogs/index.tsx#L134) | Unresolved argument of react#useCallback |
| 13 | `REACT-018` | [src/components/\_pages/cboms/list/index.tsx:216](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cboms/list/index.tsx#L216) | Unresolved argument of react#useCallback |
| 14 | `REACT-018` | [src/components/\_pages/cboms/sync-skips/index.tsx:67](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cboms/sync-skips/index.tsx#L67) | Unresolved argument of react#useCallback |
| 15 | `REACT-018` | [src/components/\_pages/certificates/list/index.tsx:317](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/list/index.tsx#L317) | Unresolved argument of react#useCallback |
| 16 | `REACT-018` | [src/components/\_pages/connectors/list/index.tsx:207](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/connectors/list/index.tsx#L207) | Unresolved argument of react#useCallback |
| 17 | `REACT-018` | [src/components/\_pages/cryptographic-keys/list/index.tsx:285](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cryptographic-keys/list/index.tsx#L285) | Unresolved argument of react#useCallback |
| 18 | `REACT-018` | [src/components/\_pages/custom-oid/list/index.tsx:146](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/custom-oid/list/index.tsx#L146) | Unresolved argument of react#useCallback |
| 19 | `REACT-018` | [src/components/\_pages/discoveries/list/index.tsx:106](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/discoveries/list/index.tsx#L106) | Unresolved argument of react#useCallback |
| 20 | `REACT-018` | [src/components/\_pages/entities/list/index.tsx:123](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/entities/list/index.tsx#L123) | Unresolved argument of react#useCallback |
| 21 | `REACT-018` | [src/components/\_pages/locations/list/index.tsx:217](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/locations/list/index.tsx#L217) | Unresolved argument of react#useCallback |
| 22 | `REACT-018` | [src/components/\_pages/secrets/list/index.tsx:251](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/secrets/list/index.tsx#L251) | Unresolved argument of react#useCallback |
| 23 | `REACT-018` | [src/components/\_pages/signing-profiles/list/SigningProfilesList.tsx:170](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/list/SigningProfilesList.tsx#L170) | Unresolved argument of react#useCallback |
| 24 | `REACT-018` | [src/components/\_pages/signing-records/list/index.tsx:91](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-records/list/index.tsx#L91) | Unresolved argument of react#useCallback |
| 25 | `REACT-018` | [src/components/\_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx:105](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx#L105) | Unresolved argument of react#useCallback |
| 26 | `REACT-018` | [src/components/\_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx:109](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/time-quality-configurations/list/TimeQualityConfigurationsList.tsx#L109) | Unresolved argument of react#useMemo |
| 27 | `REACT-018` | [src/components/\_pages/tsp-profiles/list/TspProfilesList.tsx:150](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/tsp-profiles/list/TspProfilesList.tsx#L150) | Unresolved argument of react#useCallback |
| 28 | `REACT-018` | [src/components/\_pages/tsp-profiles/list/TspProfilesList.tsx:154](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/tsp-profiles/list/TspProfilesList.tsx#L154) | Unresolved argument of react#useMemo |
| 29 | `REACT-018` | [src/components/\_pages/vault-profiles/list/index.tsx:141](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/vault-profiles/list/index.tsx#L141) | Unresolved argument of react#useCallback |
| 30 | `REACT-018` | [src/components/\_pages/vaults/list/index.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/vaults/list/index.tsx#L110) | Unresolved argument of react#useCallback |
| 31 | `REACT-DOM-003` | [src/components/ColumnDragHandle/index.tsx:174](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/ColumnDragHandle/index.tsx#L174) | A condition decides whether react-dom#createPortal runs |
| 32 | `REACT-DOM-003` | [src/components/DatePicker/index.tsx:350](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/DatePicker/index.tsx#L350) | A condition decides whether react-dom#createPortal runs |
| 33 | `REACT-DOM-003` | [src/components/Layout/ChristmasMode/index.tsx:129](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Layout/ChristmasMode/index.tsx#L129) | Unresolved argument of react-dom#createPortal |
| 34 | `RHF-005` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFileTestWrapper.tsx:35](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFileTestWrapper.tsx#L35) | Cannot verify react-hook-form#useForm mode |
| 35 | `RHF-005` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldSelectTestWrapper.tsx:33](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldSelectTestWrapper.tsx#L33) | Cannot verify react-hook-form#useForm mode |
| 36 | `RHF-005` | [src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx#L110) | Cannot verify react-hook-form#useForm mode |
| 37 | `RHF-005` | [src/components/Attributes/AttributeEditor/AttributeEditorTestWrapper.tsx:119](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/AttributeEditorTestWrapper.tsx#L119) | Cannot verify react-hook-form#useForm mode |
| 38 | `RHF-006` | [src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx#L110) | Cannot verify react-hook-form#useForm reValidateMode |
| 39 | `RHF-007` | [src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx#L110) | Cannot verify react-hook-form#useForm criteriaMode |
| 40 | `RHF-008` | [src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx#L110) | Cannot verify react-hook-form#useForm mode, disabled, reValidateMode, defaultValues, values, errors, resetOptions, resolver, context, shouldFocusError, shouldUn |
| 41 | `RHF-009` | [src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx:110](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/CreateSecretDialogHarness.tsx#L110) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 42 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx:56](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx#L56) | Cannot verify react-hook-form#Controller name |
| 43 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx:94](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx#L94) | Cannot verify react-hook-form#Controller name |
| 44 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx:113](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldFile.tsx#L113) | Cannot verify react-hook-form#Controller name |
| 45 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldInput.tsx:197](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldInput.tsx#L197) | Cannot verify react-hook-form#Controller name |
| 46 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldInput.tsx:240](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldInput.tsx#L240) | Cannot verify react-hook-form#Controller name |
| 47 | `RHF-010` | [src/components/Attributes/AttributeEditor/Attribute/AttributeFieldSelect.tsx:47](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Attributes/AttributeEditor/Attribute/AttributeFieldSelect.tsx#L47) | Cannot verify react-hook-form#Controller name |
| 48 | `RHF-010` | [src/components/DropDownForm/index.tsx:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/DropDownForm/index.tsx#L45) | Cannot verify react-hook-form#Controller name |
| 49 | `RHF-010` | [src/components/Input/DynamicContent/ContentDescriptorField/index.tsx:134](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Input/DynamicContent/ContentDescriptorField/index.tsx#L134) | Cannot verify react-hook-form#Controller name |
| 50 | `RHF-010` | [src/components/Input/DynamicContent/ContentValueField/index.tsx:322](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/Input/DynamicContent/ContentValueField/index.tsx#L322) | Cannot verify react-hook-form#Controller name |
| 51 | `RHF-010` | [src/components/\_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx:118](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx#L118) | Cannot verify react-hook-form#Controller name |
| 52 | `RHF-010` | [src/components/\_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx:152](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx#L152) | Cannot verify react-hook-form#Controller name |
| 53 | `RHF-010` | [src/components/\_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx:183](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx#L183) | Cannot verify react-hook-form#Controller name |
| 54 | `RHF-010` | [src/components/\_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx:207](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/acme-profiles/identifiers/PreauthorizedIdentifiersFields.tsx#L207) | Cannot verify react-hook-form#Controller name |
| 55 | `RHF-010` | [src/components/\_pages/approval-profiles/form/approval-step-field.tsx:215](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/approval-profiles/form/approval-step-field.tsx#L215) | Cannot verify react-hook-form#Controller name |
| 56 | `RHF-010` | [src/components/\_pages/approval-profiles/form/approval-step-field.tsx:248](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/approval-profiles/form/approval-step-field.tsx#L248) | Cannot verify react-hook-form#Controller name |
| 57 | `RHF-010` | [src/components/\_pages/approval-profiles/form/approval-step-field.tsx:269](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/approval-profiles/form/approval-step-field.tsx#L269) | Cannot verify react-hook-form#Controller name |
| 58 | `RHF-010` | [src/components/\_pages/auth-settings/form/FormTextField.tsx:36](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/auth-settings/form/FormTextField.tsx#L36) | Cannot verify react-hook-form#Controller name |
| 59 | `RHF-010` | [src/components/\_pages/auth-settings/form/FormValuesField.tsx:24](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/auth-settings/form/FormValuesField.tsx#L24) | Cannot verify react-hook-form#Controller name |
| 60 | `RHF-010` | [src/components/\_pages/certificates/ImportWizard/KeyDestination.tsx:127](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/ImportWizard/KeyDestination.tsx#L127) | Cannot verify react-hook-form#Controller name |
| 61 | `RHF-010` | [src/components/\_pages/certificates/form/RenderRequestKey.tsx:118](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/form/RenderRequestKey.tsx#L118) | Cannot verify react-hook-form#Controller name |
| 62 | `RHF-010` | [src/components/\_pages/certificates/form/RenderTokenProfile.tsx:63](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/form/RenderTokenProfile.tsx#L63) | Cannot verify react-hook-form#Controller name |
| 63 | `RHF-010` | [src/components/\_pages/compliance-profiles/detail/ProfileAssociations/ProfileAssociationsDialog.tsx:167](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/compliance-profiles/detail/ProfileAssociations/ProfileAssociationsDialog.tsx#L167) | Cannot verify react-hook-form#Controller name |
| 64 | `RHF-010` | [src/components/\_pages/est-profiles/form/AdvancedOptions.tsx:33](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/est-profiles/form/AdvancedOptions.tsx#L33) | Cannot verify react-hook-form#Controller name |
| 65 | `RHF-010` | [src/components/\_pages/platform-settings/TunableField.tsx:30](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/platform-settings/TunableField.tsx#L30) | Cannot verify react-hook-form#Controller name |
| 66 | `RHF-010` | [src/components/\_pages/platform-settings/certificates/CertificateSettingsForm.tsx:324](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/platform-settings/certificates/CertificateSettingsForm.tsx#L324) | Cannot verify react-hook-form#Controller name |
| 67 | `RHF-010` | [src/components/\_pages/signing-profiles/form/RecordPolicyFields.tsx:50](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/form/RecordPolicyFields.tsx#L50) | Cannot verify react-hook-form#Controller name |
| 68 | `RTK-001` | [src/components/BrandTokens/BrandTokensWithStore.tsx:30](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/BrandTokens/BrandTokensWithStore.tsx#L30) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 69 | `RTK-001` | [src/components/PagedList/PagedList.spec.tsx:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/PagedList/PagedList.spec.tsx#L45) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 70 | `RTK-001` | [src/components/\_pages/cboms/detail/index.unit.spec.tsx:174](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cboms/detail/index.unit.spec.tsx#L174) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 71 | `RTK-001` | [src/components/\_pages/cboms/list/index.unit.spec.tsx:42](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cboms/list/index.unit.spec.tsx#L42) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 72 | `RTK-001` | [src/components/\_pages/cboms/sync-skips/CbomSyncSkipsListTestWrapper.tsx:53](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cboms/sync-skips/CbomSyncSkipsListTestWrapper.tsx#L53) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 73 | `RTK-001` | [src/components/\_pages/certificates/CertificateRevokeDialog/CertificateRevokeDialogTestWrapper.tsx:44](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/CertificateRevokeDialog/CertificateRevokeDialogTestWrapper.tsx#L44) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 74 | `RTK-001` | [src/components/\_pages/certificates/EarlyRenewalDialog/EarlyRenewalDialogTestWrapper.tsx:29](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/EarlyRenewalDialog/EarlyRenewalDialogTestWrapper.tsx#L29) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 75 | `RTK-001` | [src/components/\_pages/certificates/form/CertificateFormTestWrapper.tsx:87](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/certificates/form/CertificateFormTestWrapper.tsx#L87) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 76 | `RTK-001` | [src/components/\_pages/cmp-profiles/form/index.unit.spec.tsx:37](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/cmp-profiles/form/index.unit.spec.tsx#L37) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 77 | `RTK-001` | [src/components/\_pages/crypto-assets/detail/index.unit.spec.tsx:238](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/crypto-assets/detail/index.unit.spec.tsx#L238) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 78 | `RTK-001` | [src/components/\_pages/executions/details/ExecutionDetailsTestWrapper.tsx:19](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/executions/details/ExecutionDetailsTestWrapper.tsx#L19) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 79 | `RTK-001` | [src/components/\_pages/executions/form/ExecutionFormTestWrapper.tsx:31](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/executions/form/ExecutionFormTestWrapper.tsx#L31) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 80 | `RTK-001` | [src/components/\_pages/formSpecHarness.ts:10](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/formSpecHarness.ts#L10) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 81 | `RTK-001` | [src/components/\_pages/notifications/notification-profiles/form/NotificationProfileFormTestWrapper.tsx:62](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/notifications/notification-profiles/form/NotificationProfileFormTestWrapper.tsx#L62) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 82 | `RTK-001` | [src/components/\_pages/platform-settings/appearance/AppearanceSettingsTestWrapper.tsx:21](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/platform-settings/appearance/AppearanceSettingsTestWrapper.tsx#L21) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 83 | `RTK-001` | [src/components/\_pages/platform-settings/utils/UtilsSettingsFormTestWrapper.tsx:32](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/platform-settings/utils/UtilsSettingsFormTestWrapper.tsx#L32) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 84 | `RTK-001` | [src/components/\_pages/ra-profiles/RaProfileRequestAttributesWidgetTestWrapper.tsx:39](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/ra-profiles/RaProfileRequestAttributesWidgetTestWrapper.tsx#L39) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 85 | `RTK-001` | [src/components/\_pages/ra-profiles/RenewalSettingsDialogBodyTestWrapper.tsx:34](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/ra-profiles/RenewalSettingsDialogBodyTestWrapper.tsx#L34) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 86 | `RTK-001` | [src/components/\_pages/ra-profiles/RequestValidationDialogBodyTestWrapper.tsx:37](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/ra-profiles/RequestValidationDialogBodyTestWrapper.tsx#L37) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 87 | `RTK-001` | [src/components/\_pages/ra-profiles/form/RaProfileFormCreateWithStore.tsx:49](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/ra-profiles/form/RaProfileFormCreateWithStore.tsx#L49) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 88 | `RTK-001` | [src/components/\_pages/scep-profiles/form/index.unit.spec.tsx:56](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/scep-profiles/form/index.unit.spec.tsx#L56) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 89 | `RTK-001` | [src/components/\_pages/secrets/SyncVaultProfileDialog/SyncVaultProfileDialogTestWrapper.tsx:44](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/secrets/SyncVaultProfileDialog/SyncVaultProfileDialogTestWrapper.tsx#L44) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 90 | `RTK-001` | [src/components/\_pages/sign-document/SignDocumentPageTestWrapper.tsx:83](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/sign-document/SignDocumentPageTestWrapper.tsx#L83) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 91 | `RTK-001` | [src/components/\_pages/signing-profiles/form/ContentSigningFormattingFieldsTestWrapper.tsx:62](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/form/ContentSigningFormattingFieldsTestWrapper.tsx#L62) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 92 | `RTK-001` | [src/components/\_pages/signing-profiles/form/ContentSigningProfileFormTestWrapper.tsx:178](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/form/ContentSigningProfileFormTestWrapper.tsx#L178) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 93 | `RTK-001` | [src/components/\_pages/signing-profiles/form/SigningProfileFormTestWrapper.tsx:79](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/form/SigningProfileFormTestWrapper.tsx#L79) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 94 | `RTK-001` | [src/components/\_pages/signing-profiles/list/SigningProfilesListWithStore.tsx:37](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/signing-profiles/list/SigningProfilesListWithStore.tsx#L37) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 95 | `RTK-001` | [src/components/\_pages/test-utils/objectPermissionStore.ts:49](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/components/_pages/test-utils/objectPermissionStore.ts#L49) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 96 | `RTK-001` | [src/ducks/paged-list.spec.ts:111](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/paged-list.spec.ts#L111) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 97 | `RTK-001` | [src/store.ts:18](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/store.ts#L18) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 98 | `RTK-001` | [src/utils/test-helpers.tsx:38](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/utils/test-helpers.tsx#L38) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 99 | `RTK-001` | [src/utils/test-helpers.tsx:89](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/utils/test-helpers.tsx#L89) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 100 | `RTK-009` | [src/ducks/acme-accounts.ts:38](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/acme-accounts.ts#L38) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 101 | `RTK-009` | [src/ducks/acme-profiles.ts:61](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/acme-profiles.ts#L61) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 102 | `RTK-009` | [src/ducks/alert-slice.ts:32](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/alert-slice.ts#L32) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 103 | `RTK-009` | [src/ducks/app-redirect.ts:17](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/app-redirect.ts#L17) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 104 | `RTK-009` | [src/ducks/approval-profiles.ts:61](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approval-profiles.ts#L61) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 105 | `RTK-009` | [src/ducks/approvals.ts:33](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/approvals.ts#L33) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 106 | `RTK-009` | [src/ducks/auditLogs.ts:21](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auditLogs.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 107 | `RTK-009` | [src/ducks/auth-settings.ts:39](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auth-settings.ts#L39) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 108 | `RTK-009` | [src/ducks/auth.ts:25](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/auth.ts#L25) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 109 | `RTK-009` | [src/ducks/authorities.ts:63](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/authorities.ts#L63) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 110 | `RTK-009` | [src/ducks/branding.ts:76](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/branding.ts#L76) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 111 | `RTK-009` | [src/ducks/cbom-sync-skips.ts:21](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom-sync-skips.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 112 | `RTK-009` | [src/ducks/cbom.ts:63](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbom.ts#L63) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 113 | `RTK-009` | [src/ducks/cbomActuator.ts:13](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cbomActuator.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 114 | `RTK-009` | [src/ducks/certificateGroups.ts:42](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificateGroups.ts#L42) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 115 | `RTK-009` | [src/ducks/certificates.ts:274](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/certificates.ts#L274) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 116 | `RTK-009` | [src/ducks/cmp-profiles.ts:70](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cmp-profiles.ts#L70) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 117 | `RTK-009` | [src/ducks/comments.ts:163](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/comments.ts#L163) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 118 | `RTK-009` | [src/ducks/compliance-profiles.ts:105](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/compliance-profiles.ts#L105) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 119 | `RTK-009` | [src/ducks/connectors.ts:113](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/connectors.ts#L113) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 120 | `RTK-009` | [src/ducks/credentials.ts:54](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/credentials.ts#L54) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 121 | `RTK-009` | [src/ducks/crypto-assets-dashboard.ts:14](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets-dashboard.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 122 | `RTK-009` | [src/ducks/crypto-assets.ts:39](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/crypto-assets.ts#L39) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 123 | `RTK-009` | [src/ducks/cryptographic-keys.ts:142](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-keys.ts#L142) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 124 | `RTK-009` | [src/ducks/cryptographic-operations.ts:48](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/cryptographic-operations.ts#L48) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 125 | `RTK-009` | [src/ducks/customAttributes.ts:81](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes.ts#L81) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 126 | `RTK-009` | [src/ducks/discoveries.ts:95](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/discoveries.ts#L95) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 127 | `RTK-009` | [src/ducks/entities.ts:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/entities.ts#L45) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 128 | `RTK-009` | [src/ducks/enums.ts:14](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/enums.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 129 | `RTK-009` | [src/ducks/est-profiles.ts:59](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/est-profiles.ts#L59) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 130 | `RTK-009` | [src/ducks/event-history.ts:27](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/event-history.ts#L27) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 131 | `RTK-009` | [src/ducks/filters.ts:139](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/filters.ts#L139) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 132 | `RTK-009` | [src/ducks/globalMetadata.ts:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/globalMetadata.ts#L45) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 133 | `RTK-009` | [src/ducks/info.ts:14](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/info.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 134 | `RTK-009` | [src/ducks/inspections.ts:17](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/inspections.ts#L17) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 135 | `RTK-009` | [src/ducks/list-filters.ts:21](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/list-filters.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 136 | `RTK-009` | [src/ducks/list-scopes.ts:13](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/list-scopes.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 137 | `RTK-009` | [src/ducks/listViews.ts:126](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/listViews.ts#L126) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 138 | `RTK-009` | [src/ducks/locations.ts:70](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/locations.ts#L70) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 139 | `RTK-009` | [src/ducks/login.ts:20](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/login.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 140 | `RTK-009` | [src/ducks/native-signing.ts:50](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/native-signing.ts#L50) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 141 | `RTK-009` | [src/ducks/notification-profiles.ts:36](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/notification-profiles.ts#L36) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 142 | `RTK-009` | [src/ducks/notifications.ts:61](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/notifications.ts#L61) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 143 | `RTK-009` | [src/ducks/oids.ts:65](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/oids.ts#L65) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 144 | `RTK-009` | [src/ducks/paging.ts:54](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/paging.ts#L54) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 145 | `RTK-009` | [src/ducks/proxies.ts:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/proxies.ts#L45) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 146 | `RTK-009` | [src/ducks/ra-profiles.ts:146](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/ra-profiles.ts#L146) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 147 | `RTK-009` | [src/ducks/raProfileRequestAttributes.ts:33](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/raProfileRequestAttributes.ts#L33) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 148 | `RTK-009` | [src/ducks/resource.ts:35](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/resource.ts#L35) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 149 | `RTK-009` | [src/ducks/roles.ts:57](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/roles.ts#L57) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 150 | `RTK-009` | [src/ducks/rules.ts:139](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/rules.ts#L139) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 151 | `RTK-009` | [src/ducks/scep-profiles.ts:65](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/scep-profiles.ts#L65) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 152 | `RTK-009` | [src/ducks/scheduler.ts:44](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/scheduler.ts#L44) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 153 | `RTK-009` | [src/ducks/secrets.ts:73](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/secrets.ts#L73) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 154 | `RTK-009` | [src/ducks/settings.ts:41](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/settings.ts#L41) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 155 | `RTK-009` | [src/ducks/signing-profiles.ts:180](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/signing-profiles.ts#L180) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 156 | `RTK-009` | [src/ducks/signing-records-dashboard.ts:22](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/signing-records-dashboard.ts#L22) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 157 | `RTK-009` | [src/ducks/signing-records.ts:45](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/signing-records.ts#L45) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 158 | `RTK-009` | [src/ducks/statisticsDashboard.ts:15](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/statisticsDashboard.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 159 | `RTK-009` | [src/ducks/table-pagination.ts:34](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/table-pagination.ts#L34) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 160 | `RTK-009` | [src/ducks/time-quality-configurations.ts:57](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/time-quality-configurations.ts#L57) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 161 | `RTK-009` | [src/ducks/token-keys.ts:32](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/token-keys.ts#L32) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 162 | `RTK-009` | [src/ducks/token-profiles.ts:86](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/token-profiles.ts#L86) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 163 | `RTK-009` | [src/ducks/tokens.ts:99](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/tokens.ts#L99) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 164 | `RTK-009` | [src/ducks/trusted-certificates.ts:67](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/trusted-certificates.ts#L67) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 165 | `RTK-009` | [src/ducks/tsp-profile-basic-credentials.ts:32](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/tsp-profile-basic-credentials.ts#L32) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 166 | `RTK-009` | [src/ducks/tsp-profiles.ts:53](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/tsp-profiles.ts#L53) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 167 | `RTK-009` | [src/ducks/user-interface.ts:37](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/user-interface.ts#L37) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 168 | `RTK-009` | [src/ducks/users.ts:56](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/users.ts#L56) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 169 | `RTK-009` | [src/ducks/utilsActuator.ts:13](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/utilsActuator.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 170 | `RTK-009` | [src/ducks/utilsCertificate.ts:14](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/utilsCertificate.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 171 | `RTK-009` | [src/ducks/utilsCertificateRequest.ts:15](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/utilsCertificateRequest.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 172 | `RTK-009` | [src/ducks/utilsOid.ts:14](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/utilsOid.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 173 | `RTK-009` | [src/ducks/vault-profiles.ts:46](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/vault-profiles.ts#L46) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 174 | `RTK-009` | [src/ducks/vaults.ts:43](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/vaults.ts#L43) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 175 | `RTK-015` | [src/store.ts:18](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/store.ts#L18) | Cannot verify @reduxjs/toolkit#configureStore devTools |
| 176 | `RXJS-008` | [src/ducks/authorities-epics.ts:82](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/authorities-epics.ts#L82) | A condition decides whether rxjs#throwError runs |
| 177 | `RXJS-008` | [src/ducks/authorities-epics.ts:100](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/authorities-epics.ts#L100) | A condition decides whether rxjs#throwError runs |
| 178 | `RXJS-008` | [src/ducks/customAttributes-epics.spec.ts:579](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.spec.ts#L579) | A condition decides whether rxjs#throwError runs |
| 179 | `RXJS-008` | [src/ducks/customAttributes-epics.spec.ts:580](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.spec.ts#L580) | A condition decides whether rxjs#throwError runs |
| 180 | `RXJS-008` | [src/ducks/customAttributes-epics.spec.ts:711](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.spec.ts#L711) | A condition decides whether rxjs#throwError runs |
| 181 | `RXJS-008` | [src/ducks/customAttributes-epics.spec.ts:712](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/customAttributes-epics.spec.ts#L712) | A condition decides whether rxjs#throwError runs |
| 182 | `RXJS-008` | [src/ducks/discoveries-epics.ts:122](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/discoveries-epics.ts#L122) | A condition decides whether rxjs#throwError runs |
| 183 | `RXJS-008` | [src/ducks/tokens-epics.ts:106](https://github.com/OmniTrustILM/fe-administrator/blob/65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287/src/ducks/tokens-epics.ts#L106) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 5,055 | 30 | 0 |
| `react-hook-form` | 7.94.0 | 0 | 1,225 | 34 | 0 |
| `rxjs` | 7.8.2 | 120 | 534 | 8 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 625 |
| `@reduxjs/toolkit` | 2.17.0 | 0 | 427 | 108 | 0 |
| `react-dom` | 19.3.1 | 0 | 78 | 3 | 0 |
| `react-router` | 8.5.5 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **120** | **7,321** | **183** | **625** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 6 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 716 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1,250 | 3 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3,071 | 20 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 78 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 3 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 370 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 8 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 96 | 4 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 99 | 1 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 99 | 1 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 99 | 1 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 99 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 344 | 26 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 8 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 15 | 32 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 47 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 47 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 75 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 75 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 75 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 75 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 47 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 46 | 1 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 11 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 155 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 3 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 364 | 8 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 120 | 0 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 27 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 175 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 403 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@cantoo/pdf-lib`, `@openapitools/openapi-generator-cli`, `@playwright/experimental-ct-react`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@tailwindcss/forms`, `@tailwindcss/vite`, `@types/dagre`, `@types/js-yaml`, `@types/lodash.debounce`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@vitest/ui`, `buffer`, `classnames`, `cron-expression-validator`, `cron-parser`, `cronstrue`, `dagre`, `dompurify`, `happy-dom`, `highlight.js`, `html-react-parser`, `husky`, `js-yaml`, `jszip`, `lint-staged`, `lodash.debounce`, `lucide-react`, `marked`, `monocart-coverage-reports`, `monocart-reporter`, `pdfjs-dist`, `react-redux`, `reactflow`, `recharts`, `redux-observable`, `regexp-tree`, `sass`, `simplebar-react`, `typescript`, `usehooks-ts`, `vite-plugin-istanbul`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OmniTrustILM/fe-administrator.git
cd fe-administrator
git checkout 65228b12ed0fa7677c53d4f73c8a3cd5f0ed4287
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
