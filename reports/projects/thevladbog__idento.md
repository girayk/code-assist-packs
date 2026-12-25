# thevladbog/idento

The scan reported no problems. 136 of the 11,282 checks stayed open.

| | |
|---|---|
| Project | [thevladbog/idento](https://github.com/thevladbog/idento) |
| Commit | [`59e2dd1`](https://github.com/thevladbog/idento/tree/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 591 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11,282 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10,258 | The code follows the rule |
| Open | 136 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 888 | The rule does not concern this place or the installed version |
| **Total** | **11,282** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [thevladbog__idento.csv.gz](thevladbog__idento.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 102 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 17 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 11 | For example, a function builds the configuration. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **136** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1))

<details>
<summary>All 136 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [packages/ui/src/components/date-picker.tsx:91](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/packages/ui/src/components/date-picker.tsx#L91) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [packages/ui/src/components/date-picker.tsx:118](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/packages/ui/src/components/date-picker.tsx#L118) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-011` | [packages/ui/src/components/date-picker.tsx:64](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/packages/ui/src/components/date-picker.tsx#L64) | A condition decides whether date-fns#parse runs |
| 4 | `NEXT-APP-001` | [landing/src/app/\[locale\]/download/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/download/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [landing/src/app/\[locale\]/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [landing/src/app/\[locale\]/pricing/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/pricing/page.tsx#L1) | - |
| 7 | `NEXT-CONFIG-001` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 8 | `NEXT-CONFIG-002` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration field distDir |
| 9 | `NEXT-CONFIG-003` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration field basePath |
| 10 | `NEXT-EXPORT-001` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration combination |
| 11 | `NEXT-FETCH-001` | [landing/src/app/\[locale\]/download/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/download/page.tsx#L1) | - |
| 12 | `NEXT-FETCH-001` | [landing/src/app/\[locale\]/layout.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [landing/src/app/\[locale\]/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 14 | `NEXT-FETCH-001` | [landing/src/app/\[locale\]/pricing/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/pricing/page.tsx#L1) | - |
| 15 | `NEXT-LAYOUT-001` | [landing/src/app/\[locale\]/layout.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/layout.tsx#L1) | - |
| 16 | `NEXT-LOCALE-001` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration combination |
| 17 | `NEXT-META-001` | [landing/src/app/\[locale\]/download/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/download/page.tsx#L1) | - |
| 18 | `NEXT-META-001` | [landing/src/app/\[locale\]/layout.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/layout.tsx#L1) | - |
| 19 | `NEXT-META-001` | [landing/src/app/\[locale\]/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 20 | `NEXT-META-001` | [landing/src/app/\[locale\]/pricing/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/pricing/page.tsx#L1) | - |
| 21 | `NEXT-RSC-001` | [landing/proxy.ts:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/proxy.ts#L1) | - |
| 22 | `NEXT-RSC-001` | [landing/src/app/\[locale\]/download/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/download/page.tsx#L1) | - |
| 23 | `NEXT-RSC-001` | [landing/src/app/\[locale\]/layout.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [landing/src/app/\[locale\]/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/page.tsx#L1) | - |
| 25 | `NEXT-RSC-001` | [landing/src/app/\[locale\]/pricing/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/pricing/page.tsx#L1) | - |
| 26 | `NEXT-RSC-001` | [landing/src/app/not-found.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/not-found.tsx#L1) | - |
| 27 | `NEXT-RSC-001` | [landing/src/i18n/routing.ts:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/i18n/routing.ts#L1) | - |
| 28 | `NEXT-RUNTIME-002` | [landing/src/app/\[locale\]/download/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/download/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 29 | `NEXT-RUNTIME-002` | [landing/src/app/\[locale\]/layout.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 30 | `NEXT-RUNTIME-002` | [landing/src/app/\[locale\]/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 31 | `NEXT-RUNTIME-002` | [landing/src/app/\[locale\]/pricing/page.tsx:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/src/app/%5Blocale%5D/pricing/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 32 | `NEXT-TARGET-001` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration field target |
| 33 | `NEXT-WORKSPACE-001` | [landing/next.config.mjs:1](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/landing/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 34 | `REACT-013` | [panel/src/shared/tenant-status/useTenantSuspended.ts:5](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/tenant-status/useTenantSuspended.ts#L5) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-014` | [panel/src/shared/tenant-status/useTenantSuspended.ts:5](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/tenant-status/useTenantSuspended.ts#L5) | Unresolved argument of react#useSyncExternalStore |
| 36 | `TQ-QUERY-002` | [panel/src/features/attendees/AddAttendeeDialog.test.tsx:60](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AddAttendeeDialog.test.tsx#L60) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 37 | `TQ-QUERY-002` | [panel/src/features/attendees/AttendeeDrawer.test.tsx:228](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeeDrawer.test.tsx#L228) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 38 | `TQ-QUERY-002` | [panel/src/features/attendees/hooks.test.tsx:82](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/hooks.test.tsx#L82) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 39 | `TQ-QUERY-002` | [panel/src/features/badge/TestPrintDialog.test.tsx:342](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/TestPrintDialog.test.tsx#L342) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 40 | `TQ-QUERY-002` | [panel/src/features/badge/TestPrintDialog.test.tsx:350](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/TestPrintDialog.test.tsx#L350) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 41 | `TQ-QUERY-002` | [panel/src/features/badge/ZplPreviewModal.test.tsx:236](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/ZplPreviewModal.test.tsx#L236) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 42 | `TQ-QUERY-002` | [panel/src/features/badge/hooks.test.tsx:42](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/hooks.test.tsx#L42) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 43 | `TQ-QUERY-002` | [panel/src/features/checkin/RecentScansRail.test.tsx:191](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/RecentScansRail.test.tsx#L191) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 44 | `TQ-QUERY-002` | [panel/src/features/checkin/hooks.test.tsx:169](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/hooks.test.tsx#L169) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 45 | `TQ-QUERY-002` | [panel/src/features/checkin/useConnectionState.test.tsx:36](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/useConnectionState.test.tsx#L36) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 46 | `TQ-QUERY-002` | [panel/src/features/equipment/PrinterWizard.test.tsx:401](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/PrinterWizard.test.tsx#L401) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 47 | `TQ-QUERY-002` | [panel/src/features/equipment/PrinterWizard.test.tsx:408](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/PrinterWizard.test.tsx#L408) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 48 | `TQ-QUERY-002` | [panel/src/features/equipment/ScannerWizard.test.tsx:470](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/ScannerWizard.test.tsx#L470) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 49 | `TQ-QUERY-002` | [panel/src/features/equipment/ScannerWizard.test.tsx:502](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/ScannerWizard.test.tsx#L502) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 50 | `TQ-QUERY-002` | [panel/src/features/equipment/ScannerWizard.test.tsx:509](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/ScannerWizard.test.tsx#L509) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 51 | `TQ-QUERY-002` | [panel/src/features/equipment/hooks.test.tsx:92](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/hooks.test.tsx#L92) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 52 | `TQ-QUERY-002` | [panel/src/features/events/hooks.test.tsx:49](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/events/hooks.test.tsx#L49) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 53 | `TQ-QUERY-002` | [panel/src/features/monitor/hooks.test.tsx:35](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/monitor/hooks.test.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 54 | `TQ-QUERY-002` | [panel/src/features/monitor/useMonitorStream.test.tsx:135](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/monitor/useMonitorStream.test.tsx#L135) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 55 | `TQ-QUERY-002` | [panel/src/features/staff/AddStaffDialog.test.tsx:88](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/AddStaffDialog.test.tsx#L88) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 56 | `TQ-QUERY-002` | [panel/src/features/staff/StaffZonesDialog.test.tsx:54](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/StaffZonesDialog.test.tsx#L54) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 57 | `TQ-QUERY-002` | [panel/src/features/staff/hooks.test.tsx:56](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/hooks.test.tsx#L56) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 58 | `TQ-QUERY-002` | [panel/src/features/zones/ZoneFormDialog.test.tsx:102](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/zones/ZoneFormDialog.test.tsx#L102) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 59 | `TQ-QUERY-002` | [panel/src/features/zones/hooks.test.tsx:97](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/zones/hooks.test.tsx#L97) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 60 | `TQ-QUERY-006` | [desktop/src/features/checkin/hooks.ts:36](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/desktop/src/features/checkin/hooks.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [desktop/src/features/checkin/hooks.ts:69](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/desktop/src/features/checkin/hooks.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [panel/src/features/equipment/EquipmentPage.tsx:56](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/EquipmentPage.tsx#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [panel/src/shared/agent/useAgentInfo.ts:64](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/agent/useAgentInfo.ts#L64) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [panel/src/shared/agent/useAgentPrinters.ts:86](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/agent/useAgentPrinters.ts#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-007` | [panel/src/features/badge/zpl/fontCoverage.ts:59](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/zpl/fontCoverage.ts#L59) | Cannot verify @tanstack/react-query#useQueries queries |
| 66 | `TQ-QUERY-012` | [panel/src/features/equipment/EquipmentPage.tsx:56](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/EquipmentPage.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [panel/src/features/equipment/ScannerWizard.tsx:177](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/equipment/ScannerWizard.tsx#L177) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [panel/src/shared/agent/useAgentInfo.ts:64](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/agent/useAgentInfo.ts#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [panel/src/shared/agent/useAgentPrinters.ts:86](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/agent/useAgentPrinters.ts#L86) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-013` | [panel/src/features/attendees/AddAttendeeDialog.test.tsx:59](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AddAttendeeDialog.test.tsx#L59) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 71 | `TQ-QUERY-013` | [panel/src/features/attendees/AttendeeDrawer.test.tsx:224](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeeDrawer.test.tsx#L224) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 72 | `TQ-QUERY-013` | [panel/src/features/home/EventRow.test.tsx:113](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/EventRow.test.tsx#L113) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 73 | `TQ-QUERY-013` | [panel/src/features/staff/AddStaffDialog.test.tsx:87](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/AddStaffDialog.test.tsx#L87) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 74 | `TQ-QUERY-013` | [panel/src/features/staff/StaffZonesDialog.test.tsx:53](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/StaffZonesDialog.test.tsx#L53) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 75 | `TQ-QUERY-013` | [panel/src/features/zones/ZoneFormDialog.test.tsx:101](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/zones/ZoneFormDialog.test.tsx#L101) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 76 | `TQ-ROUTER-004` | [panel/src/app/router.tsx:292](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/router.tsx#L292) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 77 | `TQ-ROUTER-004` | [panel/src/app/shell/AppShell.test.tsx:19](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/AppShell.test.tsx#L19) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 78 | `TQ-ROUTER-004` | [panel/src/app/shell/ProtectedLayout.test.tsx:23](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/ProtectedLayout.test.tsx#L23) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 79 | `TQ-ROUTER-004` | [panel/src/features/attendees/AttendeeDrawer.test.tsx:222](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeeDrawer.test.tsx#L222) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 80 | `TQ-ROUTER-004` | [panel/src/features/attendees/AttendeesPage.test.tsx:36](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeesPage.test.tsx#L36) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 81 | `TQ-ROUTER-004` | [panel/src/features/auth/LoginScreen.test.tsx:15](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/auth/LoginScreen.test.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 82 | `TQ-ROUTER-004` | [panel/src/features/auth/RegisterScreen.test.tsx:13](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/auth/RegisterScreen.test.tsx#L13) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 83 | `TQ-ROUTER-004` | [panel/src/features/badge/BadgeEditorPage.test.tsx:63](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/BadgeEditorPage.test.tsx#L63) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 84 | `TQ-ROUTER-004` | [panel/src/features/billing/BillingPage.test.tsx:224](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/billing/BillingPage.test.tsx#L224) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 85 | `TQ-ROUTER-004` | [panel/src/features/billing/InvoicePrintPage.test.tsx:128](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/billing/InvoicePrintPage.test.tsx#L128) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 86 | `TQ-ROUTER-004` | [panel/src/features/checkin/LaunchCeremony.test.tsx:72](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/LaunchCeremony.test.tsx#L72) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 87 | `TQ-ROUTER-004` | [panel/src/features/checkin/LaunchCeremony.test.tsx:93](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/LaunchCeremony.test.tsx#L93) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 88 | `TQ-ROUTER-004` | [panel/src/features/checkin/RecentScansRail.test.tsx:187](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/RecentScansRail.test.tsx#L187) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 89 | `TQ-ROUTER-004` | [panel/src/features/checkin/StationPage.test.tsx:80](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/StationPage.test.tsx#L80) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 90 | `TQ-ROUTER-004` | [panel/src/features/checkin/StationPage.test.tsx:102](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/StationPage.test.tsx#L102) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 91 | `TQ-ROUTER-004` | [panel/src/features/home/EventRow.test.tsx:19](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/EventRow.test.tsx#L19) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 92 | `TQ-ROUTER-004` | [panel/src/features/home/HomePage.test.tsx:21](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/HomePage.test.tsx#L21) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 93 | `TQ-ROUTER-004` | [panel/src/features/home/LiveStrip.test.tsx:25](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/LiveStrip.test.tsx#L25) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 94 | `TQ-ROUTER-004` | [panel/src/features/monitor/MonitorPage.test.tsx:68](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/monitor/MonitorPage.test.tsx#L68) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 95 | `TQ-ROUTER-004` | [panel/src/features/monitor/MonitorPage.test.tsx:89](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/monitor/MonitorPage.test.tsx#L89) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 96 | `TQ-ROUTER-004` | [panel/src/features/staff/StaffPage.test.tsx:31](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/StaffPage.test.tsx#L31) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 97 | `TQ-ROUTER-004` | [panel/src/features/workspace/EventTabBar.test.tsx:83](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/EventTabBar.test.tsx#L83) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 98 | `TQ-ROUTER-004` | [panel/src/features/workspace/EventWorkspaceLayout.test.tsx:63](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/EventWorkspaceLayout.test.tsx#L63) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 99 | `TQ-ROUTER-004` | [panel/src/features/workspace/WorkspaceOverview.test.tsx:23](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/WorkspaceOverview.test.tsx#L23) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 100 | `TQ-ROUTER-004` | [panel/src/features/workspace/WorkspaceRail.test.tsx:22](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/WorkspaceRail.test.tsx#L22) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 101 | `TQ-ROUTER-004` | [panel/src/features/workspace/settings/EventSettingsPage.test.tsx:48](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/settings/EventSettingsPage.test.tsx#L48) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 102 | `TQ-ROUTER-004` | [panel/src/features/zones/ZonesPage.test.tsx:32](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/zones/ZonesPage.test.tsx#L32) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 103 | `TQ-ROUTER-004` | [panel/src/shared/ui/DesktopOnly.test.tsx:54](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/ui/DesktopOnly.test.tsx#L54) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 104 | `TQ-ROUTER-005` | [panel/src/app/App.tsx:24](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/App.tsx#L24) | Cannot verify @tanstack/react-router#RouterProvider router |
| 105 | `TQ-ROUTER-005` | [panel/src/app/shell/AppShell.test.tsx:69](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/AppShell.test.tsx#L69) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 106 | `TQ-ROUTER-005` | [panel/src/app/shell/AppShell.test.tsx:95](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/AppShell.test.tsx#L95) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 107 | `TQ-ROUTER-005` | [panel/src/app/shell/AppShell.test.tsx:117](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/AppShell.test.tsx#L117) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 108 | `TQ-ROUTER-005` | [panel/src/app/shell/AppShell.test.tsx:136](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/AppShell.test.tsx#L136) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 109 | `TQ-ROUTER-005` | [panel/src/app/shell/ProtectedLayout.test.tsx:55](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/ProtectedLayout.test.tsx#L55) | Cannot verify @tanstack/react-router#RouterProvider router |
| 110 | `TQ-ROUTER-005` | [panel/src/app/shell/ProtectedLayout.test.tsx:74](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/app/shell/ProtectedLayout.test.tsx#L74) | Cannot verify @tanstack/react-router#RouterProvider router |
| 111 | `TQ-ROUTER-005` | [panel/src/features/attendees/AttendeeDrawer.test.tsx:229](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeeDrawer.test.tsx#L229) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 112 | `TQ-ROUTER-005` | [panel/src/features/attendees/AttendeesPage.test.tsx:47](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/attendees/AttendeesPage.test.tsx#L47) | Cannot verify @tanstack/react-router#RouterProvider router |
| 113 | `TQ-ROUTER-005` | [panel/src/features/auth/LoginScreen.test.tsx:29](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/auth/LoginScreen.test.tsx#L29) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 114 | `TQ-ROUTER-005` | [panel/src/features/auth/RegisterScreen.test.tsx:19](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/auth/RegisterScreen.test.tsx#L19) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 115 | `TQ-ROUTER-005` | [panel/src/features/badge/BadgeEditorPage.test.tsx:87](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/badge/BadgeEditorPage.test.tsx#L87) | Cannot verify @tanstack/react-router#RouterProvider router |
| 116 | `TQ-ROUTER-005` | [panel/src/features/billing/BillingPage.test.tsx:237](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/billing/BillingPage.test.tsx#L237) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 117 | `TQ-ROUTER-005` | [panel/src/features/billing/InvoicePrintPage.test.tsx:137](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/billing/InvoicePrintPage.test.tsx#L137) | Cannot verify @tanstack/react-router#RouterProvider router |
| 118 | `TQ-ROUTER-005` | [panel/src/features/checkin/LaunchCeremony.test.tsx:103](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/LaunchCeremony.test.tsx#L103) | Cannot verify @tanstack/react-router#RouterProvider router |
| 119 | `TQ-ROUTER-005` | [panel/src/features/checkin/RecentScansRail.test.tsx:192](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/RecentScansRail.test.tsx#L192) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 120 | `TQ-ROUTER-005` | [panel/src/features/checkin/StationPage.test.tsx:112](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/StationPage.test.tsx#L112) | Cannot verify @tanstack/react-router#RouterProvider router |
| 121 | `TQ-ROUTER-005` | [panel/src/features/home/EventRow.test.tsx:25](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/EventRow.test.tsx#L25) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 122 | `TQ-ROUTER-005` | [panel/src/features/home/EventRow.test.tsx:114](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/EventRow.test.tsx#L114) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 123 | `TQ-ROUTER-005` | [panel/src/features/home/HomePage.test.tsx:27](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/HomePage.test.tsx#L27) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 124 | `TQ-ROUTER-005` | [panel/src/features/home/LiveStrip.test.tsx:31](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/home/LiveStrip.test.tsx#L31) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 125 | `TQ-ROUTER-005` | [panel/src/features/monitor/MonitorPage.test.tsx:99](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/monitor/MonitorPage.test.tsx#L99) | Cannot verify @tanstack/react-router#RouterProvider router |
| 126 | `TQ-ROUTER-005` | [panel/src/features/staff/StaffPage.test.tsx:42](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/staff/StaffPage.test.tsx#L42) | Cannot verify @tanstack/react-router#RouterProvider router |
| 127 | `TQ-ROUTER-005` | [panel/src/features/workspace/EventTabBar.test.tsx:88](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/EventTabBar.test.tsx#L88) | Cannot verify @tanstack/react-router#RouterProvider router |
| 128 | `TQ-ROUTER-005` | [panel/src/features/workspace/EventWorkspaceLayout.test.tsx:74](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/EventWorkspaceLayout.test.tsx#L74) | Cannot verify @tanstack/react-router#RouterProvider router |
| 129 | `TQ-ROUTER-005` | [panel/src/features/workspace/WorkspaceOverview.test.tsx:34](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/WorkspaceOverview.test.tsx#L34) | Cannot verify @tanstack/react-router#RouterProvider router |
| 130 | `TQ-ROUTER-005` | [panel/src/features/workspace/WorkspaceRail.test.tsx:25](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/WorkspaceRail.test.tsx#L25) | Cannot verify @tanstack/react-router#RouterContextProvider router |
| 131 | `TQ-ROUTER-005` | [panel/src/features/workspace/settings/EventSettingsPage.test.tsx:59](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/workspace/settings/EventSettingsPage.test.tsx#L59) | Cannot verify @tanstack/react-router#RouterProvider router |
| 132 | `TQ-ROUTER-005` | [panel/src/features/zones/ZonesPage.test.tsx:53](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/zones/ZonesPage.test.tsx#L53) | Cannot verify @tanstack/react-router#RouterProvider router |
| 133 | `TQ-ROUTER-005` | [panel/src/shared/ui/DesktopOnly.test.tsx:55](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/shared/ui/DesktopOnly.test.tsx#L55) | Cannot verify @tanstack/react-router#RouterProvider router |
| 134 | `TQ-ROUTER-008` | [panel/src/features/checkin/searchParams.ts:63](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/checkin/searchParams.ts#L63) | A condition decides whether @tanstack/react-router#redirect runs |
| 135 | `ZOD-056` | [panel/src/features/organization/OrganizationPage.tsx:26](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/organization/OrganizationPage.tsx#L26) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 136 | `ZOD-056` | [panel/src/features/organization/OrganizationPage.tsx:29](https://github.com/thevladbog/idento/blob/59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1/panel/src/features/organization/OrganizationPage.tsx#L29) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.6 | 0 | 4,671 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 4,045 | 0 | 298 |
| `@tanstack/react-router` | 1.170.32 | 0 | 498 | 59 | 0 |
| `react` | 18.3.1, 19.2.8 | 0 | 360 | 2 | 96 |
| `@tanstack/react-query` | 5.102.3 | 0 | 416 | 40 | 0 |
| `next` | 16.3.2 | 0 | 1 | 30 | 176 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 151 |
| `openapi-react-query` | 0.5.4 | 0 | 148 | 0 | 0 |
| `react-i18next` | 17.0.12 | 0 | 0 | 0 | 141 |
| `zod` | 4.4.3 | 0 | 43 | 2 | 0 |
| `@vitejs/plugin-react` | 6.1.0 | 0 | 30 | 0 | 14 |
| `axios` | 1.19.0 | 0 | 18 | 0 | 3 |
| `openapi-fetch` | 0.17.0 | 0 | 17 | 0 | 2 |
| `i18next` | 26.4.0 | 0 | 0 | 0 | 6 |
| `react-hook-form` | 7.86.0 | 0 | 6 | 0 | 0 |
| `react-dom` | 18.3.1, 19.2.8 | 0 | 3 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 3 | 0 |
| `vite` | 8.2.2 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10,258** | **136** | **888** |

<details>
<summary>Results by rule (135 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 11 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 3 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 2 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 81 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 3 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 81 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 4 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 7 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 4 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 14 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-002`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224) | 0 | 43 | 0 | 0 |
| [`OPENAPI-RQ-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260) | 0 | 50 | 0 | 0 |
| [`OPENAPI-RQ-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276) | 0 | 50 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 74 | 0 | 56 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 122 | 0 | 18 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 147 | 0 | 20 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 139 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 325 | 0 | 11 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 223 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 336 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 223 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 11 | 0 | 272 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 201 | 0 | 15 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,017 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1,097 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 51 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 336 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 223 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 18 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 18 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,143 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 856 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 182 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 35 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 19 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 48 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 182 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 19 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 527 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 527 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 182 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 891 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 3 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 89 | 24 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 9 | 5 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 10 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 90 | 6 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 113 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 88 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 88 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 88 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 28 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 30 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 28 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 88 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 28 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 47 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 28 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 7 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 7 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 77 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 52 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 14 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 33 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.0 (rules cover 27.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 17.0.12 (rules cover 18.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@eslint/eslintrc`, `@eslint/js`, `@fontsource-variable/inter`, `@hookform/resolvers`, `@lhci/cli`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@testing-library/jest-dom`, `@types/node`, `@types/opentype.js`, `@types/papaparse`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `autoprefixer`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-config-next`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `i18next-browser-languagedetector`, `jsdom`, `jsqr`, `konva`, `lucide-react`, `msw`, `next-intl`, `next-sitemap`, `next-themes`, `openapi-typescript`, `opentype.js`, `papaparse`, `postcss`, `puppeteer`, `qrcode`, `react-day-picker`, `react-konva`, `react-markdown`, `react-router-dom`, `rehype-sanitize`, `remark-gfm`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vitest-axe`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/thevladbog/idento.git
cd idento
git checkout 59e2dd1e564df9161a32c1de3a1d3080bbe7f9e1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
