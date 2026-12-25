# GhaylStack/ghaylstack

The scan reported no problems. 77 of the 2,360 checks stayed open.

| | |
|---|---|
| Project | [GhaylStack/ghaylstack](https://github.com/GhaylStack/ghaylstack) |
| Commit | [`8ba1565`](https://github.com/GhaylStack/ghaylstack/tree/8ba1565bdec4e6360fae0c0ca2978efc185b7490) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 432 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,360 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,281 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **2,360** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GhaylStack__ghaylstack.csv](GhaylStack__ghaylstack.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-003` | [clients/admin/src/i18n.ts:67](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/i18n.ts#L67) | A condition decides whether i18next#default.addResourceBundle runs |
| 2 | `I18NEXT-003` | [clients/admin/src/i18n.ts:97](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/i18n.ts#L97) | A condition decides whether i18next#default.addResourceBundle runs |
| 3 | `I18NEXT-003` | [clients/dashboard/src/i18n.ts:81](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/i18n.ts#L81) | A condition decides whether i18next#default.addResourceBundle runs |
| 4 | `I18NEXT-003` | [clients/dashboard/src/i18n.ts:111](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/i18n.ts#L111) | A condition decides whether i18next#default.addResourceBundle runs |
| 5 | `I18NEXT-016` | [clients/admin/src/i18n.ts:136](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/i18n.ts#L136) | A condition decides whether i18next#default.on runs |
| 6 | `I18NEXT-016` | [clients/dashboard/src/i18n.ts:145](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/i18n.ts#L145) | A condition decides whether i18next#default.on runs |
| 7 | `REACT-002` | [clients/admin/src/components/list/field.tsx:28](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/list/field.tsx#L28) | A condition decides whether react#cloneElement runs |
| 8 | `TQ-QUERY-002` | [clients/admin/src/App.tsx:20](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/App.tsx#L20) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 9 | `TQ-QUERY-002` | [clients/dashboard/src/App.tsx:25](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/App.tsx#L25) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-006` | [clients/admin/src/components/tenants/tenant-branding-card.tsx:47](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/tenants/tenant-branding-card.tsx#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [clients/dashboard/src/components/theme/use-tenant-branding.ts:12](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/theme/use-tenant-branding.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [clients/dashboard/src/pages/chat/message-list.tsx:75](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/message-list.tsx#L75) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [clients/dashboard/src/pages/files/my-files.tsx:133](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/files/my-files.tsx#L133) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [clients/dashboard/src/pages/files/my-files.tsx:137](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/files/my-files.tsx#L137) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [clients/dashboard/src/pages/settings/profile.tsx:25](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/settings/profile.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [clients/dashboard/src/pages/settings/security.tsx:91](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/settings/security.tsx#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [clients/dashboard/src/pages/wallet.tsx:88](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/wallet.tsx#L88) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [clients/dashboard/src/realtime/use-presence.ts:23](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/realtime/use-presence.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-007` | [clients/dashboard/src/pages/chat/message-list.tsx:340](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/message-list.tsx#L340) | Cannot verify @tanstack/react-query#useQueries queries |
| 20 | `TQ-QUERY-012` | [clients/admin/src/components/impersonation/active-grants-card.tsx:34](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/impersonation/active-grants-card.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [clients/admin/src/components/notifications/notification-bell.tsx:32](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/notifications/notification-bell.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [clients/admin/src/components/notifications/notification-bell.tsx:40](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/notifications/notification-bell.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [clients/admin/src/components/sessions/user-sessions-card.tsx:52](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/sessions/user-sessions-card.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [clients/admin/src/components/tenants/create-tenant-dialog.tsx:214](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/tenants/create-tenant-dialog.tsx#L214) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [clients/admin/src/components/tenants/renew-tenant-dialog.tsx:45](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/components/tenants/renew-tenant-dialog.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [clients/admin/src/pages/audits/detail.tsx:66](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/audits/detail.tsx#L66) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [clients/admin/src/pages/billing/invoice-detail.tsx:71](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/billing/invoice-detail.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [clients/admin/src/pages/roles/detail.tsx:52](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/roles/detail.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [clients/admin/src/pages/tenants/detail.tsx:71](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/tenants/detail.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [clients/admin/src/pages/tenants/detail.tsx:77](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/tenants/detail.tsx#L77) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [clients/admin/src/pages/users/detail.tsx:33](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/users/detail.tsx#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [clients/admin/src/pages/users/detail.tsx:39](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/users/detail.tsx#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [clients/admin/src/pages/webhooks/detail.tsx:51](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/webhooks/detail.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [clients/admin/src/pages/webhooks/detail.tsx:70](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/src/pages/webhooks/detail.tsx#L70) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [clients/dashboard/src/components/file/file-preview-dialog.tsx:100](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/file/file-preview-dialog.tsx#L100) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [clients/dashboard/src/components/file/file-preview-dialog.tsx:142](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/file/file-preview-dialog.tsx#L142) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [clients/dashboard/src/components/identity/user-picker.tsx:81](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/identity/user-picker.tsx#L81) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [clients/dashboard/src/components/layout/expiry-banner.tsx:77](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/layout/expiry-banner.tsx#L77) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [clients/dashboard/src/components/notifications/chat-unread-badge.tsx:31](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/notifications/chat-unread-badge.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [clients/dashboard/src/components/notifications/notification-bell.tsx:44](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/notifications/notification-bell.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [clients/dashboard/src/components/notifications/notification-bell.tsx:51](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/notifications/notification-bell.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [clients/dashboard/src/components/theme/use-tenant-branding.ts:12](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/components/theme/use-tenant-branding.ts#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [clients/dashboard/src/lib/use-user-display.ts:31](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/lib/use-user-display.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [clients/dashboard/src/lib/use-user-display.ts:82](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/lib/use-user-display.ts#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [clients/dashboard/src/pages/audits.tsx:1029](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/audits.tsx#L1029) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [clients/dashboard/src/pages/audits.tsx:1329](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/audits.tsx#L1329) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [clients/dashboard/src/pages/catalog/product-detail.tsx:104](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/catalog/product-detail.tsx#L104) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [clients/dashboard/src/pages/catalog/product-detail.tsx:112](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/catalog/product-detail.tsx#L112) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [clients/dashboard/src/pages/catalog/product-detail.tsx:119](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/catalog/product-detail.tsx#L119) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [clients/dashboard/src/pages/catalog/product-detail.tsx:692](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/catalog/product-detail.tsx#L692) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [clients/dashboard/src/pages/catalog/product-detail.tsx:698](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/catalog/product-detail.tsx#L698) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [clients/dashboard/src/pages/chat/channel-rail.tsx:492](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/channel-rail.tsx#L492) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [clients/dashboard/src/pages/chat/channel-rail.tsx:498](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/channel-rail.tsx#L498) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [clients/dashboard/src/pages/chat/channel-settings.tsx:410](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/channel-settings.tsx#L410) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [clients/dashboard/src/pages/chat/chat-search.tsx:53](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/chat-search.tsx#L53) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [clients/dashboard/src/pages/chat/composer.tsx:138](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/chat/composer.tsx#L138) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [clients/dashboard/src/pages/files/my-files.tsx:137](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/files/my-files.tsx#L137) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/group-detail.tsx:82](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/group-detail.tsx#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/group-detail.tsx:88](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/group-detail.tsx#L88) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/group-detail.tsx:552](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/group-detail.tsx#L552) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/role-detail.tsx:73](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/role-detail.tsx#L73) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/user-detail.tsx:101](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/user-detail.tsx#L101) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/user-detail.tsx:107](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/user-detail.tsx#L107) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [clients/dashboard/src/pages/identity/user-detail.tsx:230](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/identity/user-detail.tsx#L230) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [clients/dashboard/src/pages/invoice-detail.tsx:62](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/invoice-detail.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [clients/dashboard/src/pages/organizations/hooks.ts:10](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/organizations/hooks.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [clients/dashboard/src/pages/overview.tsx:991](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/overview.tsx#L991) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [clients/dashboard/src/pages/reports/reports.tsx:72](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/reports/reports.tsx#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [clients/dashboard/src/pages/tickets/sla.tsx:19](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/tickets/sla.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [clients/dashboard/src/pages/tickets/sla.tsx:36](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/tickets/sla.tsx#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [clients/dashboard/src/pages/tickets/sla.tsx:63](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/tickets/sla.tsx#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [clients/dashboard/src/pages/tickets/ticket-detail.tsx:97](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/tickets/ticket-detail.tsx#L97) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [clients/dashboard/src/pages/tickets/ticket-detail.tsx:103](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/tickets/ticket-detail.tsx#L103) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [clients/dashboard/src/pages/workflows/forms.tsx:30](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/pages/workflows/forms.tsx#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [clients/dashboard/src/realtime/use-presence.ts:23](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/src/realtime/use-presence.ts#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `VITE-007` | [clients/admin/vite.config.ts:8](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/admin/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |
| 77 | `VITE-007` | [clients/dashboard/vite.config.ts:8](https://github.com/GhaylStack/ghaylstack/blob/8ba1565bdec4e6360fae0c0ca2978efc185b7490/clients/dashboard/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.7 | 0 | 1,230 | 68 | 0 |
| `react` | 19.3.1 | 0 | 549 | 1 | 0 |
| `react-i18next` | 18.0.3 | 0 | 405 | 0 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 38 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 33 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 12 | 0 | 2 |
| `i18next` | 27.2.11 | 0 | 8 | 6 | 0 |
| `vite` | 8.4.2 | 0 | 4 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,281** | **77** | **2** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 4 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 2 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 4 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 54 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 99 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 117 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 263 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 403 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 261 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 119 | 9 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 72 | 56 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 128 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 261 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 128 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 128 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 128 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@microsoft/signalr`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-direction`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-config-expo`, `eslint-plugin-i18next`, `eslint-plugin-jsx-a11y-x`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `expo`, `expo-constants`, `expo-crypto`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-image`, `expo-image-picker`, `expo-linking`, `expo-localization`, `expo-notifications`, `expo-router`, `expo-secure-store`, `expo-sharing`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `globals`, `i18next-browser-languagedetector`, `lucide-react`, `prettier`, `qrcode`, `react-native`, `react-native-safe-area-context`, `react-native-screens`, `react-router-dom`, `sonner`, `tailwind-merge`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GhaylStack/ghaylstack.git
cd ghaylstack
git checkout 8ba1565bdec4e6360fae0c0ca2978efc185b7490
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
