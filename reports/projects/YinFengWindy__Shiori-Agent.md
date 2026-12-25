# YinFengWindy/Shiori-Agent

The scan reported no problems. 104 of the 1,035 checks stayed open.

| | |
|---|---|
| Project | [YinFengWindy/Shiori-Agent](https://github.com/YinFengWindy/Shiori-Agent) |
| Commit | [`7869e1d`](https://github.com/YinFengWindy/Shiori-Agent/tree/7869e1d6168413b41b47b7e1849daabd48168964) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,916 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,035 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 912 | The code follows the rule |
| Open | 104 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **1,035** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [YinFengWindy__Shiori-Agent.csv](YinFengWindy__Shiori-Agent.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 100 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **104** | |

<details>
<summary>All 104 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [apps/site/src/lib/displayImage.ts:25](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/site/src/lib/displayImage.ts#L25) | Cannot verify astro:assets#getImage src |
| 2 | `ASTRO-012` | [apps/site/src/lib/shareImage.ts:52](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/site/src/lib/shareImage.ts#L52) | Cannot verify astro:assets#getImage src |
| 3 | `AWS-S3-004` | [scripts/android-ota/r2.mjs:20](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/scripts/android-ota/r2.mjs#L20) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [scripts/android-ota/r2.mjs:30](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/scripts/android-ota/r2.mjs#L30) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-005` | [scripts/android-ota/r2.mjs:20](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/scripts/android-ota/r2.mjs#L20) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [scripts/android-ota/r2.mjs:30](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/scripts/android-ota/r2.mjs#L30) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `REACT-003` | [apps/desktop/renderer/src/plugins/runtimePluginUiValidation.test.ts:8](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/runtimePluginUiValidation.test.ts#L8) | Unresolved argument of react#memo |
| 8 | `REACT-008` | [apps/desktop/renderer/src/plugins/runtimePluginUiValidation.test.ts:8](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/runtimePluginUiValidation.test.ts#L8) | Unresolved argument of react#forwardRef |
| 9 | `REACT-013` | [apps/client/src/access/useRemoteAccess.ts:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/access/useRemoteAccess.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [apps/client/src/accounts/useAccounts.ts:12](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/accounts/useAccounts.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [apps/client/src/chat/chatAttachmentPreparation.ts:127](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/chatAttachmentPreparation.ts#L127) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [apps/client/src/chat/messageNavigator.test.ts:55](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/messageNavigator.test.ts#L55) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-013` | [apps/client/src/chat/useChatContext.ts:11](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatContext.ts#L11) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [apps/client/src/chat/useChatMedia.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatMedia.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-013` | [apps/client/src/chat/useChatMedia.ts:11](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatMedia.ts#L11) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-013` | [apps/client/src/identities/IdentityPage.tsx:18](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/identities/IdentityPage.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-013` | [apps/client/src/instance/useInstance.ts:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/instance/useInstance.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-013` | [apps/client/src/instance/useInstance.ts:21](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/instance/useInstance.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-013` | [apps/client/src/memory/RoleMemoryPage.tsx:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/memory/RoleMemoryPage.tsx#L14) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-013` | [apps/client/src/navigation/ClientNavigation.tsx:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/navigation/ClientNavigation.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-013` | [apps/client/src/navigation/ClientNavigation.tsx:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/navigation/ClientNavigation.tsx#L16) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-013` | [apps/client/src/onboarding/useOnboardingController.ts:93](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L93) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-013` | [apps/client/src/onboarding/useOnboardingController.ts:94](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L94) | Unresolved argument of react#useSyncExternalStore |
| 24 | `REACT-013` | [apps/client/src/onboarding/useOnboardingController.ts:95](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L95) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-013` | [apps/client/src/phone/PhoneMessages.tsx:20](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L20) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-013` | [apps/client/src/phone/PhoneMessages.tsx:23](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L23) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-013` | [apps/client/src/phone/PhoneMessages.tsx:24](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L24) | Unresolved argument of react#useSyncExternalStore |
| 28 | `REACT-013` | [apps/client/src/phone/PhoneWorkspaceView.tsx:57](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneWorkspaceView.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 29 | `REACT-013` | [apps/client/src/phone/usePhoneWorkspace.ts:13](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/usePhoneWorkspace.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-013` | [apps/client/src/plugins/usePluginCatalog.ts:23](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginCatalog.ts#L23) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-013` | [apps/client/src/plugins/usePluginCatalog.ts:28](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginCatalog.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-013` | [apps/client/src/plugins/usePluginPackage.ts:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginPackage.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 33 | `REACT-013` | [apps/client/src/resources/useClientResources.ts:7](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/resources/useClientResources.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-013` | [apps/client/src/roles/useRoleAssetUrl.ts:6](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleAssetUrl.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-013` | [apps/client/src/roles/useRoleCardExport.ts:147](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleCardExport.ts#L147) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-013` | [apps/client/src/roles/useRoleCreation.ts:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleCreation.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-013` | [apps/client/src/roles/useRoleEditor.ts:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleEditor.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-013` | [apps/client/src/roles/useRoleModelSelection.ts:31](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleModelSelection.ts#L31) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-013` | [apps/client/src/search/useClientSearch.ts:8](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/search/useClientSearch.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 40 | `REACT-013` | [apps/client/src/search/useClientSearch.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/search/useClientSearch.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 41 | `REACT-013` | [apps/client/src/session/useClientSessionSnapshot.ts:6](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/session/useClientSessionSnapshot.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 42 | `REACT-013` | [apps/client/src/settings/settingsComponentTestHarness.tsx:17](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/settings/settingsComponentTestHarness.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-013` | [apps/client/src/settings/useSettingsPageController.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/settings/useSettingsPageController.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 44 | `REACT-013` | [apps/client/src/tasks/useRoleTasks.ts:12](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/tasks/useRoleTasks.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 45 | `REACT-013` | [apps/client/src/web/useWebMessageNavigation.ts:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/web/useWebMessageNavigation.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 46 | `REACT-013` | [apps/desktop/renderer/src/app/DesktopAppFrame.tsx:345](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/app/DesktopAppFrame.tsx#L345) | Unresolved argument of react#useSyncExternalStore |
| 47 | `REACT-013` | [apps/desktop/renderer/src/main.tsx:286](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/main.tsx#L286) | Unresolved argument of react#useSyncExternalStore |
| 48 | `REACT-013` | [apps/desktop/renderer/src/main.tsx:441](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/main.tsx#L441) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-013` | [apps/desktop/renderer/src/plugins/DesktopPluginChatImageActions.tsx:9](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/DesktopPluginChatImageActions.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-013` | [apps/desktop/renderer/src/plugins/PluginTrustHost.tsx:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/PluginTrustHost.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 51 | `REACT-013` | [plugins/herdr/ui/dashboardStore.ts:158](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/dashboardStore.ts#L158) | Unresolved argument of react#useSyncExternalStore |
| 52 | `REACT-013` | [plugins/herdr/ui/useAgentDetail.ts:18](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/useAgentDetail.ts#L18) | Unresolved argument of react#useSyncExternalStore |
| 53 | `REACT-013` | [plugins/herdr/ui/useTaskDetail.ts:28](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/useTaskDetail.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 54 | `REACT-014` | [apps/client/src/access/useRemoteAccess.ts:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/access/useRemoteAccess.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-014` | [apps/client/src/accounts/useAccounts.ts:12](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/accounts/useAccounts.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 56 | `REACT-014` | [apps/client/src/chat/chatAttachmentPreparation.ts:127](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/chatAttachmentPreparation.ts#L127) | Unresolved argument of react#useSyncExternalStore |
| 57 | `REACT-014` | [apps/client/src/chat/messageNavigator.test.ts:55](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/messageNavigator.test.ts#L55) | Unresolved argument of react#useSyncExternalStore |
| 58 | `REACT-014` | [apps/client/src/chat/useChatDraft.ts:7](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatDraft.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 59 | `REACT-014` | [apps/client/src/chat/useChatMedia.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatMedia.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 60 | `REACT-014` | [apps/client/src/chat/useChatMedia.ts:11](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatMedia.ts#L11) | Unresolved argument of react#useSyncExternalStore |
| 61 | `REACT-014` | [apps/client/src/identities/IdentityPage.tsx:18](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/identities/IdentityPage.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-014` | [apps/client/src/instance/useInstance.ts:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/instance/useInstance.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-014` | [apps/client/src/instance/useInstance.ts:21](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/instance/useInstance.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-014` | [apps/client/src/memory/RoleMemoryPage.tsx:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/memory/RoleMemoryPage.tsx#L14) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-014` | [apps/client/src/navigation/ClientNavigation.tsx:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/navigation/ClientNavigation.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-014` | [apps/client/src/navigation/ClientNavigation.tsx:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/navigation/ClientNavigation.tsx#L16) | Unresolved argument of react#useSyncExternalStore |
| 67 | `REACT-014` | [apps/client/src/onboarding/useOnboardingController.ts:93](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L93) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-014` | [apps/client/src/onboarding/useOnboardingController.ts:94](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L94) | Unresolved argument of react#useSyncExternalStore |
| 69 | `REACT-014` | [apps/client/src/onboarding/useOnboardingController.ts:95](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/onboarding/useOnboardingController.ts#L95) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-014` | [apps/client/src/phone/PhoneMessages.tsx:20](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L20) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-014` | [apps/client/src/phone/PhoneMessages.tsx:23](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L23) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-014` | [apps/client/src/phone/PhoneMessages.tsx:24](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneMessages.tsx#L24) | Unresolved argument of react#useSyncExternalStore |
| 73 | `REACT-014` | [apps/client/src/phone/PhoneWorkspaceView.tsx:57](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/PhoneWorkspaceView.tsx#L57) | Unresolved argument of react#useSyncExternalStore |
| 74 | `REACT-014` | [apps/client/src/phone/usePhoneWorkspace.ts:13](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/phone/usePhoneWorkspace.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 75 | `REACT-014` | [apps/client/src/plugins/usePluginCatalog.ts:23](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginCatalog.ts#L23) | Unresolved argument of react#useSyncExternalStore |
| 76 | `REACT-014` | [apps/client/src/plugins/usePluginCatalog.ts:28](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginCatalog.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-014` | [apps/client/src/plugins/usePluginPackage.ts:16](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/plugins/usePluginPackage.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 78 | `REACT-014` | [apps/client/src/resources/useClientResources.ts:7](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/resources/useClientResources.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 79 | `REACT-014` | [apps/client/src/roles/useRoleAssetUrl.ts:6](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleAssetUrl.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 80 | `REACT-014` | [apps/client/src/roles/useRoleCardExport.ts:147](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleCardExport.ts#L147) | Unresolved argument of react#useSyncExternalStore |
| 81 | `REACT-014` | [apps/client/src/roles/useRoleCreation.ts:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleCreation.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 82 | `REACT-014` | [apps/client/src/roles/useRoleEditor.ts:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleEditor.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 83 | `REACT-014` | [apps/client/src/roles/useRoleModelSelection.ts:31](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/roles/useRoleModelSelection.ts#L31) | Unresolved argument of react#useSyncExternalStore |
| 84 | `REACT-014` | [apps/client/src/search/useClientSearch.ts:8](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/search/useClientSearch.ts#L8) | Unresolved argument of react#useSyncExternalStore |
| 85 | `REACT-014` | [apps/client/src/search/useClientSearch.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/search/useClientSearch.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 86 | `REACT-014` | [apps/client/src/session/useClientSessionSnapshot.ts:6](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/session/useClientSessionSnapshot.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 87 | `REACT-014` | [apps/client/src/settings/settingsComponentTestHarness.tsx:17](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/settings/settingsComponentTestHarness.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 88 | `REACT-014` | [apps/client/src/settings/useSettingsPageController.ts:10](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/settings/useSettingsPageController.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 89 | `REACT-014` | [apps/client/src/tasks/useRoleTasks.ts:12](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/tasks/useRoleTasks.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 90 | `REACT-014` | [apps/client/src/web/useWebMessageNavigation.ts:14](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/web/useWebMessageNavigation.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 91 | `REACT-014` | [apps/desktop/renderer/src/app/DesktopAppFrame.tsx:345](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/app/DesktopAppFrame.tsx#L345) | Unresolved argument of react#useSyncExternalStore |
| 92 | `REACT-014` | [apps/desktop/renderer/src/main.tsx:286](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/main.tsx#L286) | Unresolved argument of react#useSyncExternalStore |
| 93 | `REACT-014` | [apps/desktop/renderer/src/main.tsx:441](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/main.tsx#L441) | Unresolved argument of react#useSyncExternalStore |
| 94 | `REACT-014` | [apps/desktop/renderer/src/plugins/DesktopPluginChatImageActions.tsx:9](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/DesktopPluginChatImageActions.tsx#L9) | Unresolved argument of react#useSyncExternalStore |
| 95 | `REACT-014` | [apps/desktop/renderer/src/plugins/PluginTrustHost.tsx:15](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/plugins/PluginTrustHost.tsx#L15) | Unresolved argument of react#useSyncExternalStore |
| 96 | `REACT-014` | [plugins/herdr/ui/dashboardStore.ts:158](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/dashboardStore.ts#L158) | Unresolved argument of react#useSyncExternalStore |
| 97 | `REACT-014` | [plugins/herdr/ui/useAgentDetail.ts:18](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/useAgentDetail.ts#L18) | Unresolved argument of react#useSyncExternalStore |
| 98 | `REACT-014` | [plugins/herdr/ui/useTaskDetail.ts:28](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/plugins/herdr/ui/useTaskDetail.ts#L28) | Unresolved argument of react#useSyncExternalStore |
| 99 | `REACT-022` | [apps/client/src/chat/useChatComposerPopover.ts:42](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/useChatComposerPopover.ts#L42) | Unresolved argument of react#useEffectEvent |
| 100 | `REACT-022` | [apps/desktop/renderer/src/shared/adv/useFrameTicker.ts:11](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/desktop/renderer/src/shared/adv/useFrameTicker.ts#L11) | Unresolved argument of react#useEffectEvent |
| 101 | `REACT-DOM-003` | [apps/client/src/chat/ChatContextRing.tsx:46](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/ChatContextRing.tsx#L46) | A condition decides whether react-dom#createPortal runs |
| 102 | `REACT-DOM-003` | [apps/client/src/chat/ChatEmojiPicker.tsx:87](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/ChatEmojiPicker.tsx#L87) | A condition decides whether react-dom#createPortal runs |
| 103 | `REACT-DOM-003` | [apps/client/src/chat/ChatModelMenu.tsx:88](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/chat/ChatModelMenu.tsx#L88) | A condition decides whether react-dom#createPortal runs |
| 104 | `REACT-DOM-003` | [apps/client/src/settings/SettingsStatusSlot.tsx:18](https://github.com/YinFengWindy/Shiori-Agent/blob/7869e1d6168413b41b47b7e1849daabd48168964/apps/client/src/settings/SettingsStatusSlot.tsx#L18) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 895 | 94 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 18 |
| `react-dom` | 19.2.8 | 0 | 8 | 4 | 0 |
| `@aws-sdk/client-s3` | 3.1187.0 | 0 | 3 | 4 | 1 |
| `astro` | 7.3.8 | 0 | 6 | 2 | 0 |
| `playwright` | 1.63.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **912** | **104** | **19** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 2 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 2 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 19 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 12 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 16 | 45 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 16 | 45 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 281 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 69 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 455 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 9 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 4 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.3 (rules cover 8.x).
- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/mdx`, `@astrojs/react`, `@astrojs/rss`, `@astrojs/sitemap`, `@base-ui/react`, `@eslint/js`, `@mediapipe/tasks-vision`, `@phosphor-icons/react`, `@tailwindcss/cli`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `autoprefixer`, `class-variance-authority`, `clsx`, `electron`, `electron-builder`, `electron-updater`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `happy-dom`, `highlight.js`, `js-yaml`, `motion`, `postcss`, `react-markdown`, `remark-breaks`, `remark-cjk-friendly`, `remark-gfm`, `satteri`, `sharp`, `smol-toml`, `tailwind-merge`, `tailwindcss-v4`, `tsx`, `typescript`, `typescript-eslint`, `uiohook-napi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/YinFengWindy/Shiori-Agent.git
cd Shiori-Agent
git checkout 7869e1d6168413b41b47b7e1849daabd48168964
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
