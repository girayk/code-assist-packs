# next-terminal/next-terminal

The scan reported no problems. 95 of the 2,460 checks stayed open.

| | |
|---|---|
| Project | [next-terminal/next-terminal](https://github.com/next-terminal/next-terminal) |
| Commit | [`2403cc3`](https://github.com/next-terminal/next-terminal/tree/2403cc3d10e59a05657a60f9c41027624d6c211e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 470 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,460 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,364 | The code follows the rule |
| Open | 95 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **2,460** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [next-terminal__next-terminal.csv](next-terminal__next-terminal.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 93 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **95** | |

<details>
<summary>All 95 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-002` | [src/pages/access/components/AccessTabContainer.tsx:116](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/components/AccessTabContainer.tsx#L116) | A condition decides whether react#default.cloneElement runs |
| 2 | `REACT-002` | [src/pages/access/hooks/use-tab-operations.ts:123](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/hooks/use-tab-operations.ts#L123) | A condition decides whether react#cloneElement runs |
| 3 | `TQ-QUERY-006` | [src/api/ai-preferences-api.ts:15](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/api/ai-preferences-api.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 4 | `TQ-QUERY-006` | [src/hook/use-antd-form-query.ts:21](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/use-antd-form-query.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [src/hook/use-current-user.ts:6](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/use-current-user.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/pages/ai/AIAssistant.tsx:165](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/ai/AIAssistant.tsx#L165) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/pages/sysconf/MysqlProxySetting.tsx:39](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/MysqlProxySetting.tsx#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/pages/sysconf/PostgresProxySetting.tsx:40](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/PostgresProxySetting.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-012` | [src/api/ai-preferences-api.ts:15](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/api/ai-preferences-api.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/components/NTable.tsx:241](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/components/NTable.tsx#L241) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/hook/LicenseContext.tsx:7](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/LicenseContext.tsx#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/hook/use-antd-form-query.ts:21](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/use-antd-form-query.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/hook/use-antd-form-query.ts:41](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/use-antd-form-query.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/hook/use-current-user.ts:6](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/hook/use-current-user.ts#L6) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/layout/components/LayoutSidebarLogo.tsx:28](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/layout/components/LayoutSidebarLogo.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [src/layout/hooks/use-global-monitor-status.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/layout/hooks/use-global-monitor-status.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [src/pages/access/AccessSshChooser.tsx:27](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/AccessSshChooser.tsx#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [src/pages/access/AccessStats.tsx:91](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/AccessStats.tsx#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [src/pages/access/AssetAuthorizationPage.tsx:31](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/AssetAuthorizationPage.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [src/pages/access/BrowserPage.tsx:15](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/BrowserPage.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [src/pages/access/FileSystemPage.tsx:378](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/FileSystemPage.tsx#L378) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/pages/access/SessionSharerModal.tsx:32](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/SessionSharerModal.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/pages/access/SnippetSheet.tsx:31](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/SnippetSheet.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/pages/access/TerminalPlayback.tsx:48](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/TerminalPlayback.tsx#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [src/pages/access/TerminalPlayback.tsx:54](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/TerminalPlayback.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [src/pages/access/VideoPlayback.tsx:60](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/VideoPlayback.tsx#L60) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [src/pages/access/terminal/AccessHostTools.tsx:221](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/terminal/AccessHostTools.tsx#L221) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [src/pages/access/terminal/AccessHostTools.tsx:228](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/terminal/AccessHostTools.tsx#L228) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [src/pages/access/terminal/AccessHostTools.tsx:394](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/terminal/AccessHostTools.tsx#L394) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [src/pages/access/upload/UploadManagerProvider.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/access/upload/UploadManagerProvider.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [src/pages/accessrequest/AccessRequestDetailDrawer.tsx:79](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/accessrequest/AccessRequestDetailDrawer.tsx#L79) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [src/pages/accessrequest/AccessRequestPage.tsx:64](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/accessrequest/AccessRequestPage.tsx#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [src/pages/accessrequest/AccessRequestPage.tsx:69](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/accessrequest/AccessRequestPage.tsx#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [src/pages/account/CaptchaChallenge.tsx:28](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/account/CaptchaChallenge.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [src/pages/account/MultiFactorAuthentication.tsx:42](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/account/MultiFactorAuthentication.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [src/pages/account/OAuthConsent.tsx:18](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/account/OAuthConsent.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/pages/account/OidcServerConsent.tsx:29](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/account/OidcServerConsent.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/pages/ai/AIAssistant.tsx:160](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/ai/AIAssistant.tsx#L160) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [src/pages/ai/AIAssistant.tsx:165](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/ai/AIAssistant.tsx#L165) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [src/pages/assets/AssetTreeChoose.tsx:19](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/assets/AssetTreeChoose.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [src/pages/assets/CredentialRotationPage.tsx:329](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/assets/CredentialRotationPage.tsx#L329) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [src/pages/assets/RotationPolicyModal.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/assets/RotationPolicyModal.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [src/pages/assets/WebsiteGroupDrawer.tsx:24](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/assets/WebsiteGroupDrawer.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [src/pages/assets/website-drawer/TempAllowView.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/assets/website-drawer/TempAllowView.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [src/pages/authorised/CommandFilterInfo.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/authorised/CommandFilterInfo.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [src/pages/facade/AccessRequestUserPage.tsx:67](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/facade/AccessRequestUserPage.tsx#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [src/pages/facade/DatabaseWorkOrderModal.tsx:22](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/facade/DatabaseWorkOrderModal.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/pages/gateway/AgentGatewayPage.tsx:45](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/gateway/AgentGatewayPage.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [src/pages/gateway/AgentGatewayRegister.tsx:38](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/gateway/AgentGatewayRegister.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/pages/gateway/AgentGatewayRegister.tsx:44](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/gateway/AgentGatewayRegister.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/pages/gateway/AgentGatewayStat.tsx:36](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/gateway/AgentGatewayStat.tsx#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [src/pages/gateway/AgentGatewayTokenDrawer.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/gateway/AgentGatewayTokenDrawer.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyBindingEditor.tsx:23](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyBindingEditor.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyBindingEditor.tsx:29](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyBindingEditor.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyDepartment.tsx:22](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyDepartment.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyDepartment.tsx:28](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyDepartment.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyInfo.tsx:19](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyInfo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyRulePostPage.tsx:38](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyRulePostPage.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyRules.tsx:21](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyRules.tsx#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyRules.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyRules.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyUser.tsx:22](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyUser.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [src/pages/identity/AccessPolicyUser.tsx:28](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/AccessPolicyUser.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [src/pages/identity/DepartmentInfo.tsx:19](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentInfo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [src/pages/identity/DepartmentInfo.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentInfo.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [src/pages/identity/DepartmentModal.tsx:22](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentModal.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [src/pages/identity/DepartmentModal.tsx:29](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentModal.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [src/pages/identity/DepartmentPage.tsx:35](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentPage.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [src/pages/identity/DepartmentUserModal.tsx:32](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentUserModal.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [src/pages/identity/DepartmentUserModal.tsx:39](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/DepartmentUserModal.tsx#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [src/pages/identity/OidcClientModal.tsx:67](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/OidcClientModal.tsx#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [src/pages/identity/RoleInfo.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/RoleInfo.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [src/pages/identity/RoleModal.tsx:50](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/RoleModal.tsx#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [src/pages/identity/UserAccessPolicy.tsx:19](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserAccessPolicy.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [src/pages/identity/UserAccessToken.tsx:15](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserAccessToken.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [src/pages/identity/UserAuthentication.tsx:26](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserAuthentication.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [src/pages/identity/UserAuthentication.tsx:32](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserAuthentication.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [src/pages/identity/UserAuthentication.tsx:38](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserAuthentication.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [src/pages/identity/UserClientCert.tsx:15](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserClientCert.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 79 | `TQ-QUERY-012` | [src/pages/identity/UserExternalIdentity.tsx:45](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserExternalIdentity.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [src/pages/identity/UserInfo.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserInfo.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 81 | `TQ-QUERY-012` | [src/pages/identity/UserOidcServerAuthorization.tsx:16](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/identity/UserOidcServerAuthorization.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [src/pages/sysconf/About.tsx:20](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/About.tsx#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [src/pages/sysconf/BackupSetting.tsx:141](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/BackupSetting.tsx#L141) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [src/pages/sysconf/DbProxyStats.tsx:14](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/DbProxyStats.tsx#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [src/pages/sysconf/GeoDataSetting.tsx:51](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/GeoDataSetting.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-012` | [src/pages/sysconf/GeoDataSetting.tsx:57](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/GeoDataSetting.tsx#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-012` | [src/pages/sysconf/MysqlProxySetting.tsx:59](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/MysqlProxySetting.tsx#L59) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 88 | `TQ-QUERY-012` | [src/pages/sysconf/MysqlProxySetting.tsx:67](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/MysqlProxySetting.tsx#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [src/pages/sysconf/PostgresProxySetting.tsx:60](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/PostgresProxySetting.tsx#L60) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 90 | `TQ-QUERY-012` | [src/pages/sysconf/PostgresProxySetting.tsx:68](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/PostgresProxySetting.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [src/pages/sysconf/notification-integration/NotificationChannels.tsx:198](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/notification-integration/NotificationChannels.tsx#L198) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [src/pages/sysconf/notification-integration/NotificationRules.tsx:257](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/notification-integration/NotificationRules.tsx#L257) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [src/pages/sysconf/notification-integration/NotificationRules.tsx:262](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysconf/notification-integration/NotificationRules.tsx#L262) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [src/pages/sysops/ScheduledTaskRuntime.tsx:11](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysops/ScheduledTaskRuntime.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [src/pages/sysops/SystemEventPage.tsx:49](https://github.com/next-terminal/next-terminal/blob/2403cc3d10e59a05657a60f9c41027624d6c211e/src/pages/sysops/SystemEventPage.tsx#L49) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.6 | 0 | 1,648 | 93 | 0 |
| `react` | 19.3.1 | 0 | 399 | 2 | 0 |
| `react-i18next` | 18.0.3 | 0 | 310 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `i18next` | 27.2.11 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,364** | **95** | **1** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 79 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 15 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 143 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 143 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 3 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 307 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 358 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 164 | 6 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 83 | 87 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 170 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 358 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 170 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 170 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 170 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/colors`, `@ant-design/cssinjs`, `@ant-design/icons`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@dushixiang/guacamole-common-js`, `@monaco-editor/react`, `@radix-ui/react-scroll-area`, `@radix-ui/react-separator`, `@simplewebauthn/browser`, `@tailwindcss/vite`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/tr46`, `@types/validator`, `@xterm/addon-fit`, `@xterm/addon-search`, `@xterm/xterm`, `antd`, `asciinema-player`, `clsx`, `copy-to-clipboard`, `dayjs`, `i18next-browser-languagedetector`, `js-base64`, `lucide-react`, `monaco-editor`, `plyr`, `plyr-react`, `qs`, `react-countup`, `react-markdown`, `react-resizable-panels`, `react-router-dom`, `react-spinners`, `react-virtuoso`, `recharts`, `remark-gfm`, `rollup-plugin-visualizer`, `tailwind-merge`, `tailwindcss-animate`, `tr46`, `typescript`, `validator`, `vite-plugin-pwa`, `watermark-js-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/next-terminal/next-terminal.git
cd next-terminal
git checkout 2403cc3d10e59a05657a60f9c41027624d6c211e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
