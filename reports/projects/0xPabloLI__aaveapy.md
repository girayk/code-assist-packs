# 0xPabloLI/aaveapy

The scan reported no problems. 89 of the 3,503 checks stayed open.

| | |
|---|---|
| Project | [0xPabloLI/aaveapy](https://github.com/0xPabloLI/aaveapy), "Aave yield dashboard & simulator — compare supply/borrow APY, capped incentives, and spread across every V3 + V4 pool on 21 chains. Simulate portfolio positions with Merit, Merkl, and Brevis incentive" |
| Commit | [`f87c3ba`](https://github.com/0xPabloLI/aaveapy/tree/f87c3baaa48419b515376f471100c58d34ddca6e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 612 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,503 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,020 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 394 | The rule does not concern this place or the installed version |
| **Total** | **3,503** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [0xPabloLI__aaveapy.csv.gz](0xPabloLI__aaveapy.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 86 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **89** | |

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-003` | [src/components/dashboard/AssetActionMenu.tsx:266](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/AssetActionMenu.tsx#L266) | A condition decides whether react-dom#createPortal runs |
| 2 | `REACT-DOM-003` | [src/components/dashboard/IncentiveTooltip.tsx:1169](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/IncentiveTooltip.tsx#L1169) | A condition decides whether react-dom#createPortal runs |
| 3 | `REACT-DOM-003` | [src/components/dashboard/IncentiveTooltip.tsx:1259](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/IncentiveTooltip.tsx#L1259) | A condition decides whether react-dom#createPortal runs |
| 4 | `TQ-QUERY-006` | [src/hooks/useSeoData.ts:20](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useSeoData.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [src/hooks/useSeoData.ts:29](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useSeoData.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/hooks/useSideDataMeta.ts:124](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useSideDataMeta.ts#L124) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-007` | [src/hooks/useRateSimulation.ts:185](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useRateSimulation.ts#L185) | Cannot verify @tanstack/react-query#useQueries queries |
| 8 | `TQ-QUERY-012` | [src/hooks/useCoingeckoTokenImage.ts:45](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useCoingeckoTokenImage.ts#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [src/hooks/useEModeOverrides.ts:95](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useEModeOverrides.ts#L95) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/hooks/useOnchainHealthFactor.ts:306](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useOnchainHealthFactor.ts#L306) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/hooks/useSeoData.ts:20](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useSeoData.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/hooks/useUserPositionsSdk.ts:395](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/hooks/useUserPositionsSdk.ts#L395) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/lib/fxRates.ts:34](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/lib/fxRates.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/lib/userData/gapFallbackQuery.ts:55](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/lib/userData/gapFallbackQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-013` | [src/components/dashboard/DesktopReserveRow.test.tsx:347](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/DesktopReserveRow.test.tsx#L347) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 16 | `TQ-QUERY-013` | [src/components/dashboard/DesktopReserveRow.test.tsx:519](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/DesktopReserveRow.test.tsx#L519) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 17 | `TQ-QUERY-013` | [src/components/dashboard/DesktopReserveRow.test.tsx:555](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/DesktopReserveRow.test.tsx#L555) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 18 | `TQ-QUERY-013` | [src/components/dashboard/DesktopReserveRow.test.tsx:592](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/DesktopReserveRow.test.tsx#L592) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 19 | `TQ-QUERY-013` | [src/components/dashboard/MobilePortfolioCard.test.tsx:98](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobilePortfolioCard.test.tsx#L98) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 20 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:180](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L180) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 21 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:208](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L208) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 22 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:244](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L244) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 23 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:272](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L272) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 24 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:302](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L302) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 25 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:359](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L359) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 26 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:402](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L402) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 27 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:460](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L460) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 28 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:492](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L492) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 29 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:519](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L519) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 30 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:551](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L551) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 31 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:583](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L583) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 32 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:623](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L623) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 33 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:667](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L667) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 34 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:703](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L703) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 35 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:735](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L735) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 36 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:767](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L767) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 37 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:798](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L798) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 38 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:827](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L827) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 39 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:857](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L857) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 40 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:885](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L885) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 41 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:911](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L911) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 42 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:939](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L939) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 43 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:970](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L970) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 44 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:999](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L999) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 45 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1026](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1026) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 46 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1055](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1055) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 47 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1081](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1081) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 48 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1108](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1108) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 49 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1151](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1151) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 50 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1175](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1175) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 51 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1199](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1199) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 52 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1253](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1253) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 53 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1285](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1285) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 54 | `TQ-QUERY-013` | [src/components/dashboard/MobileReserveCard.test.tsx:1314](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/MobileReserveCard.test.tsx#L1314) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 55 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.snapshot-flag.test.tsx:115](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.snapshot-flag.test.tsx#L115) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 56 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:115](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L115) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 57 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:132](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L132) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 58 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:157](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L157) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 59 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:191](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L191) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 60 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:207](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L207) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 61 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:232](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L232) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 62 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:268](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L268) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 63 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:286](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L286) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 64 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:311](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L311) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 65 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:338](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L338) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 66 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:362](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L362) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 67 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:381](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L381) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 68 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:398](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L398) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 69 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:419](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L419) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 70 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:441](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L441) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 71 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:464](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L464) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 72 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.test.tsx:643](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.test.tsx#L643) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 73 | `TQ-QUERY-013` | [src/components/dashboard/PortfolioPanel.walletSync.test.tsx:99](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioPanel.walletSync.test.tsx#L99) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 74 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTable.test.tsx:175](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTable.test.tsx#L175) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 75 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTable.test.tsx:331](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTable.test.tsx#L331) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 76 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableMobileGrid.test.tsx:137](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableMobileGrid.test.tsx#L137) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 77 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableMobileGrid.test.tsx:179](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableMobileGrid.test.tsx#L179) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 78 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableMobileGrid.test.tsx:231](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableMobileGrid.test.tsx#L231) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 79 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableTooltipOverlay.test.tsx:45](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableTooltipOverlay.test.tsx#L45) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 80 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableTooltipOverlay.test.tsx:71](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableTooltipOverlay.test.tsx#L71) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 81 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableTooltipOverlay.test.tsx:97](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableTooltipOverlay.test.tsx#L97) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 82 | `TQ-QUERY-013` | [src/components/dashboard/ReservesTableTooltipOverlay.test.tsx:124](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/ReservesTableTooltipOverlay.test.tsx#L124) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 83 | `TQ-QUERY-013` | [src/components/dashboard/SimulationSubRow.render.test.tsx:319](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/SimulationSubRow.render.test.tsx#L319) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 84 | `TQ-QUERY-013` | [src/components/dashboard/SimulationSubRow.render.test.tsx:345](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/SimulationSubRow.render.test.tsx#L345) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 85 | `VITE-007` | [vite.config.ts:148](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/vite.config.ts#L148) | Unresolved argument of vite#loadEnv |
| 86 | `VITEST-002` | [src/components/dashboard/Header.test.tsx:8](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/Header.test.tsx#L8) | Unresolved argument of vitest#afterEach |
| 87 | `VITEST-002` | [src/components/dashboard/PortfolioSummaryBar.test.tsx:37](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/PortfolioSummaryBar.test.tsx#L37) | Unresolved argument of vitest#afterEach |
| 88 | `VITEST-002` | [src/components/dashboard/WalletButton.test.tsx:8](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/WalletButton.test.tsx#L8) | Unresolved argument of vitest#afterEach |
| 89 | `VITEST-002` | [src/components/dashboard/WatchAddressInput.test.tsx:7](https://github.com/0xPabloLI/aaveapy/blob/f87c3baaa48419b515376f471100c58d34ddca6e/src/components/dashboard/WatchAddressInput.test.tsx#L7) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,401 | 0 | 393 |
| `react` | 19.2.4 | 0 | 539 | 0 | 0 |
| `@tanstack/react-query` | 5.105.3 | 0 | 294 | 81 | 0 |
| `zod` | 4.6.7 | 0 | 336 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 311 | 4 | 0 |
| `@testing-library/user-event` | 14.6.11 | 0 | 104 | 0 | 0 |
| `playwright` | 1.62.1 | 0 | 30 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 4 | 3 | 0 |
| `vite` | 8.2.4 | 0 | 1 | 1 | 0 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 1 |
| `react-i18next` | 17.1.12 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,020** | **89** | **394** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 12 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 26 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 23 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 36 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 85 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 94 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 271 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 3 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 187 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 253 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 187 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 253 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 187 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 47 | 0 | 206 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 11 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 23 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 187 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 253 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 22 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 21 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 17 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 17 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 93 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 8 | 3 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 24 | 70 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 93 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 56 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 115 | 4 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 18 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 110 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 48 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 40 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 217 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.1.12 (rules cover 18.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aave-dao/aave-address-book`, `@aave/react`, `@aave/react-v3`, `@eslint/js`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-collapsible`, `@radix-ui/react-popover`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@rainbow-me/rainbowkit`, `@sentry/react`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/speed-insights`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@walletconnect/ethereum-provider`, `autoprefixer`, `class-variance-authority`, `clsx`, `embla-carousel-react`, `esbuild`, `eslint`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `happy-dom`, `husky`, `jscpd`, `knip`, `lint-staged`, `lucide-react`, `motion`, `next-themes`, `openapi-zod-client`, `postcss`, `prettier`, `react-helmet-async`, `react-router-dom`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`, `viem`, `wagmi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xPabloLI/aaveapy.git
cd aaveapy
git checkout f87c3baaa48419b515376f471100c58d34ddca6e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
