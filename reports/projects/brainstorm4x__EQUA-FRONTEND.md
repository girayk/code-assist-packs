# brainstorm4x/EQUA-FRONTEND

The scan reported no problems. 171 of the 1,560 checks stayed open.

| | |
|---|---|
| Project | [brainstorm4x/EQUA-FRONTEND](https://github.com/brainstorm4x/EQUA-FRONTEND) |
| Commit | [`0e66f15`](https://github.com/brainstorm4x/EQUA-FRONTEND/tree/0e66f1565d3a0c40895e964bc327cb895bcb8338) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 170 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,560 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 747 | The code follows the rule |
| Open | 171 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 642 | The rule does not concern this place or the installed version |
| **Total** | **1,560** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [brainstorm4x__EQUA-FRONTEND.csv](brainstorm4x__EQUA-FRONTEND.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 98 | It depends on a condition that the source does not settle. |
| No separate reason recorded | 52 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 10 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **171** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L2))

<details>
<summary>All 171 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-013` | [src/utils/locked-tokens.ts:70](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/locked-tokens.ts#L70) | Cannot verify date-fns#intervalToDuration start, end |
| 2 | `NEXT-ACTION-001` | [src/components/DiagnosticsOverlay.tsx:22](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/DiagnosticsOverlay.tsx#L22) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/components/GetStartedButton.tsx:30](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/GetStartedButton.tsx#L30) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/components/NetworkDiagnosticsBanner.tsx:10](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/NetworkDiagnosticsBanner.tsx#L10) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/PriceDisplay.tsx:30](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/PriceDisplay.tsx#L30) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/ProgramIdMigration.tsx:15](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ProgramIdMigration.tsx#L15) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/components/WalletDashboard.tsx:40](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/WalletDashboard.tsx#L40) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/WalletDebugLogger.tsx:10](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/WalletDebugLogger.tsx#L10) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/ui/DesktopWalletConnect.tsx:32](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/DesktopWalletConnect.tsx#L32) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/ui/MobileWalletConnect.tsx:32](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/MobileWalletConnect.tsx#L32) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/components/ui/WalletButton.tsx:26](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/WalletButton.tsx#L26) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/hooks/useNetworkDiagnostics.ts:77](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useNetworkDiagnostics.ts#L77) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/hooks/useUniyaaBalance.ts:55](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useUniyaaBalance.ts#L55) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/providers/DesktopWalletProvider.tsx:25](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/DesktopWalletProvider.tsx#L25) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/providers/MobileExternalWalletProvider.tsx:39](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/MobileExternalWalletProvider.tsx#L39) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/providers/MobileInAppWalletProvider.tsx:23](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/MobileInAppWalletProvider.tsx#L23) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/providers/WalletProvider.tsx:53](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/WalletProvider.tsx#L53) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/providers/walletEndpoint.ts:14](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L14) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/providers/walletEndpoint.ts:26](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L26) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/providers/walletEndpoint.ts:41](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L41) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [src/utils/fxRateClient.ts:131](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L131) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [src/utils/fxRateClient.ts:140](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L140) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [src/utils/fxRateClient.ts:144](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L144) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [src/utils/fxRateClient.ts:224](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L224) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [src/utils/fxRateClient.ts:282](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L282) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:19](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L19) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:74](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L74) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:100](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L100) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:114](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L114) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:139](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L139) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:182](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L182) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:206](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L206) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:249](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L249) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:261](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L261) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:271](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L271) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:282](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L282) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:302](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L302) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [src/utils/localeCurrency.ts:317](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L317) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [src/utils/multiFormatPrice.ts:42](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/multiFormatPrice.ts#L42) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [src/utils/networkDiagnostics.ts:36](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L36) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [src/utils/networkDiagnostics.ts:70](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L70) | Conditional module reachability |
| 42 | `NEXT-ACTION-001` | [src/utils/networkDiagnostics.ts:94](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L94) | Conditional module reachability |
| 43 | `NEXT-ACTION-001` | [src/utils/networkDiagnostics.ts:124](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L124) | Conditional module reachability |
| 44 | `NEXT-ACTION-001` | [src/utils/programIdMigration.ts:95](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L95) | Conditional module reachability |
| 45 | `NEXT-ACTION-001` | [src/utils/programIdMigration.ts:131](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L131) | Conditional module reachability |
| 46 | `NEXT-ACTION-001` | [src/utils/programIdMigration.ts:156](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L156) | Conditional module reachability |
| 47 | `NEXT-ACTION-001` | [src/utils/walletEnvironment.ts:89](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L89) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [src/utils/walletEnvironment.ts:121](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L121) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [src/utils/walletEnvironment.ts:137](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L137) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [src/utils/walletEnvironment.ts:144](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L144) | Conditional module reachability |
| 51 | `NEXT-APP-001` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | - |
| 52 | `NEXT-APP-001` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | - |
| 53 | `NEXT-APP-001` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | - |
| 54 | `NEXT-APP-001` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | - |
| 55 | `NEXT-APP-001` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | - |
| 56 | `NEXT-APP-001` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | - |
| 57 | `NEXT-APP-001` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | - |
| 58 | `NEXT-APP-001` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | - |
| 59 | `NEXT-APP-001` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | - |
| 60 | `NEXT-CACHE-001` | [src/components/DiagnosticsOverlay.tsx:22](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/DiagnosticsOverlay.tsx#L22) | Conditional module reachability |
| 61 | `NEXT-CACHE-001` | [src/components/GetStartedButton.tsx:30](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/GetStartedButton.tsx#L30) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [src/components/NetworkDiagnosticsBanner.tsx:10](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/NetworkDiagnosticsBanner.tsx#L10) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [src/components/PriceDisplay.tsx:30](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/PriceDisplay.tsx#L30) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [src/components/ProgramIdMigration.tsx:15](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ProgramIdMigration.tsx#L15) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [src/components/WalletDashboard.tsx:40](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/WalletDashboard.tsx#L40) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [src/components/WalletDebugLogger.tsx:10](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/WalletDebugLogger.tsx#L10) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [src/components/ui/DesktopWalletConnect.tsx:32](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/DesktopWalletConnect.tsx#L32) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [src/components/ui/MobileWalletConnect.tsx:32](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/MobileWalletConnect.tsx#L32) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [src/components/ui/WalletButton.tsx:26](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/components/ui/WalletButton.tsx#L26) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [src/hooks/useNetworkDiagnostics.ts:77](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useNetworkDiagnostics.ts#L77) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [src/hooks/useUniyaaBalance.ts:55](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useUniyaaBalance.ts#L55) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [src/providers/DesktopWalletProvider.tsx:25](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/DesktopWalletProvider.tsx#L25) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [src/providers/MobileExternalWalletProvider.tsx:39](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/MobileExternalWalletProvider.tsx#L39) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [src/providers/MobileInAppWalletProvider.tsx:23](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/MobileInAppWalletProvider.tsx#L23) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [src/providers/WalletProvider.tsx:53](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/WalletProvider.tsx#L53) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [src/providers/walletEndpoint.ts:14](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L14) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [src/providers/walletEndpoint.ts:26](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L26) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [src/providers/walletEndpoint.ts:41](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/providers/walletEndpoint.ts#L41) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [src/utils/fxRateClient.ts:131](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L131) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [src/utils/fxRateClient.ts:140](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L140) | Conditional module reachability |
| 81 | `NEXT-CACHE-001` | [src/utils/fxRateClient.ts:144](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L144) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [src/utils/fxRateClient.ts:224](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L224) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [src/utils/fxRateClient.ts:282](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/fxRateClient.ts#L282) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:19](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L19) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:74](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L74) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:100](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L100) | Conditional module reachability |
| 87 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:114](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L114) | Conditional module reachability |
| 88 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:139](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L139) | Conditional module reachability |
| 89 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:182](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L182) | Conditional module reachability |
| 90 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:206](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L206) | Conditional module reachability |
| 91 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:249](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L249) | Conditional module reachability |
| 92 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:261](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L261) | Conditional module reachability |
| 93 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:271](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L271) | Conditional module reachability |
| 94 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:282](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L282) | Conditional module reachability |
| 95 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:302](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L302) | Conditional module reachability |
| 96 | `NEXT-CACHE-001` | [src/utils/localeCurrency.ts:317](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/localeCurrency.ts#L317) | Conditional module reachability |
| 97 | `NEXT-CACHE-001` | [src/utils/multiFormatPrice.ts:42](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/multiFormatPrice.ts#L42) | Conditional module reachability |
| 98 | `NEXT-CACHE-001` | [src/utils/networkDiagnostics.ts:36](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L36) | Conditional module reachability |
| 99 | `NEXT-CACHE-001` | [src/utils/networkDiagnostics.ts:70](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L70) | Conditional module reachability |
| 100 | `NEXT-CACHE-001` | [src/utils/networkDiagnostics.ts:94](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L94) | Conditional module reachability |
| 101 | `NEXT-CACHE-001` | [src/utils/networkDiagnostics.ts:124](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/networkDiagnostics.ts#L124) | Conditional module reachability |
| 102 | `NEXT-CACHE-001` | [src/utils/programIdMigration.ts:95](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L95) | Conditional module reachability |
| 103 | `NEXT-CACHE-001` | [src/utils/programIdMigration.ts:131](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L131) | Conditional module reachability |
| 104 | `NEXT-CACHE-001` | [src/utils/programIdMigration.ts:156](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/programIdMigration.ts#L156) | Conditional module reachability |
| 105 | `NEXT-CACHE-001` | [src/utils/walletEnvironment.ts:89](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L89) | Conditional module reachability |
| 106 | `NEXT-CACHE-001` | [src/utils/walletEnvironment.ts:121](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L121) | Conditional module reachability |
| 107 | `NEXT-CACHE-001` | [src/utils/walletEnvironment.ts:137](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L137) | Conditional module reachability |
| 108 | `NEXT-CACHE-001` | [src/utils/walletEnvironment.ts:144](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/utils/walletEnvironment.ts#L144) | Conditional module reachability |
| 109 | `NEXT-CLIENT-001` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | - |
| 110 | `NEXT-CLIENT-001` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | - |
| 111 | `NEXT-CLIENT-001` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | - |
| 112 | `NEXT-CLIENT-001` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | - |
| 113 | `NEXT-CLIENT-001` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | - |
| 114 | `NEXT-CLIENT-001` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | - |
| 115 | `NEXT-CLIENT-001` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | - |
| 116 | `NEXT-CLIENT-001` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | - |
| 117 | `NEXT-CLIENT-001` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | - |
| 118 | `NEXT-CLIENT-001` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | - |
| 119 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | - |
| 120 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | - |
| 121 | `NEXT-CLIENT-001` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | - |
| 122 | `NEXT-CLIENT-001` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | - |
| 123 | `NEXT-CLIENT-001` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | - |
| 124 | `NEXT-CLIENT-001` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | - |
| 125 | `NEXT-CLIENT-001` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | - |
| 126 | `NEXT-CLIENT-001` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | - |
| 127 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 128 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration field distDir |
| 129 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration field basePath |
| 130 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration combination |
| 131 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/layout.tsx#L1) | - |
| 132 | `NEXT-FILE-002` | [app/global-error.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/global-error.tsx#L1) | - |
| 133 | `NEXT-GROUP-001` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | - |
| 134 | `NEXT-GROUP-001` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | - |
| 135 | `NEXT-GROUP-001` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | - |
| 136 | `NEXT-GROUP-001` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | - |
| 137 | `NEXT-GROUP-001` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | - |
| 138 | `NEXT-GROUP-001` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | - |
| 139 | `NEXT-GROUP-001` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | - |
| 140 | `NEXT-GROUP-001` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | - |
| 141 | `NEXT-GROUP-001` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | - |
| 142 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/layout.tsx#L1) | - |
| 143 | `NEXT-LOADING-001` | [app/loading.tsx:9](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/loading.tsx#L9) | - |
| 144 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration combination |
| 145 | `NEXT-META-001` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | - |
| 146 | `NEXT-META-001` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | - |
| 147 | `NEXT-META-001` | [app/layout.tsx:7](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/layout.tsx#L7) | - |
| 148 | `NEXT-META-001` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | - |
| 149 | `NEXT-META-001` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | - |
| 150 | `NEXT-META-001` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | - |
| 151 | `NEXT-META-001` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | - |
| 152 | `NEXT-META-001` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | - |
| 153 | `NEXT-META-001` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | - |
| 154 | `NEXT-META-001` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | - |
| 155 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/layout.tsx#L1) | - |
| 156 | `NEXT-RSC-001` | [app/loading.tsx:9](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/loading.tsx#L9) | - |
| 157 | `NEXT-RUNTIME-002` | [app/about/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/about/page.tsx#L1) | Unresolved file contract |
| 158 | `NEXT-RUNTIME-002` | [app/debug/account/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/debug/account/page.tsx#L1) | Unresolved file contract |
| 159 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/layout.tsx#L1) | Unresolved file contract |
| 160 | `NEXT-RUNTIME-002` | [app/merchants/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/merchants/page.tsx#L1) | Unresolved file contract |
| 161 | `NEXT-RUNTIME-002` | [app/mint/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mint/page.tsx#L1) | Unresolved file contract |
| 162 | `NEXT-RUNTIME-002` | [app/mobile/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/mobile/page.tsx#L1) | Unresolved file contract |
| 163 | `NEXT-RUNTIME-002` | [app/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/page.tsx#L1) | Unresolved file contract |
| 164 | `NEXT-RUNTIME-002` | [app/privacy/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/privacy/page.tsx#L1) | Unresolved file contract |
| 165 | `NEXT-RUNTIME-002` | [app/test-reg/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/test-reg/page.tsx#L1) | Unresolved file contract |
| 166 | `NEXT-RUNTIME-002` | [app/whitepaper/page.tsx:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/whitepaper/page.tsx#L1) | Unresolved file contract |
| 167 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration field target |
| 168 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 169 | `TQ-QUERY-002` | [app/providers.tsx:69](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/app/providers.tsx#L69) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 170 | `TQ-QUERY-012` | [src/hooks/useUserAccount.ts:55](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useUserAccount.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 171 | `TQ-QUERY-012` | [src/hooks/useUserAccount.ts:98](https://github.com/brainstorm4x/EQUA-FRONTEND/blob/0e66f1565d3a0c40895e964bc327cb895bcb8338/src/hooks/useUserAccount.ts#L98) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 50 | 167 | 505 |
| `@testing-library/react` | 16.3.2 | 0 | 531 | 0 | 137 |
| `react` | 19.2.6 | 0 | 131 | 0 | 0 |
| `@tanstack/react-query` | 5.56.2 | 0 | 35 | 3 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.14 | 0 | 0 | 0 | 0 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 0 |
| `zustand` | 4.5.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **747** | **171** | **642** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 49 | 237 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 9 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 49 | 237 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 18 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 9 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 9 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 49 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 10 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 2 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 10 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 52 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 71 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 116 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 36 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 116 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 36 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 116 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 15 | 0 | 21 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 53 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 7 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 116 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.14 (rules cover 4.x), `zod` 3.23.8 (rules cover 4.x), `zustand` 4.5.2 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@coral-xyz/anchor`, `@libsql/client`, `@netlify/blobs`, `@netlify/functions`, `@playwright/test`, `@solana-mobile/wallet-adapter-mobile`, `@solana/wallet-adapter-base`, `@solana/wallet-adapter-react`, `@solana/wallet-adapter-react-ui`, `@solana/web3.js`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bn.js`, `@types/jest`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bs58`, `clsx`, `eslint`, `eslint-config-next`, `jest`, `jest-environment-jsdom`, `jsqr`, `pino-pretty`, `postcss`, `qrcode`, `ts-jest`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/brainstorm4x/EQUA-FRONTEND.git
cd EQUA-FRONTEND
git checkout 0e66f1565d3a0c40895e964bc327cb895bcb8338
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
