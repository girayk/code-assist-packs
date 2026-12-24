# ChatbotXIO/chatbotx-mobile-app

The scan reported no problems. 53 of the 597 checks stayed open.

| | |
|---|---|
| Project | [ChatbotXIO/chatbotx-mobile-app](https://github.com/ChatbotXIO/chatbotx-mobile-app) |
| Commit | [`950c220`](https://github.com/ChatbotXIO/chatbotx-mobile-app/tree/950c220ff0d0c7206683890e28830af94907ced1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 373 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 597 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 461 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 83 | The rule does not concern this place or the installed version |
| **Total** | **597** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ChatbotXIO__chatbotx-mobile-app.csv](ChatbotXIO__chatbotx-mobile-app.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [src/features/conversations/api/use-inbox-unread-count.ts:88](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-inbox-unread-count.ts#L88) | Unresolved argument of react#useSyncExternalStore |
| 2 | `TQ-QUERY-002` | [src/features/chat/api/use-message-actions.test.tsx:77](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-message-actions.test.tsx#L77) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-QUERY-002` | [src/features/chat/api/use-saved-replies.test.tsx:38](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-saved-replies.test.tsx#L38) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 4 | `TQ-QUERY-002` | [src/features/chat/api/use-send-message.test.tsx:121](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-send-message.test.tsx#L121) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-002` | [src/features/chat/components/conversation-actions-sheet.test.tsx:118](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/components/conversation-actions-sheet.test.tsx#L118) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TQ-QUERY-002` | [src/features/contacts/api/use-contact-block-concurrent.test.tsx:22](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-block-concurrent.test.tsx#L22) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-002` | [src/features/contacts/api/use-contact-block.test.tsx:54](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-block.test.tsx#L54) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-002` | [src/features/contacts/api/use-contact-notes.test.tsx:41](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-notes.test.tsx#L41) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 9 | `TQ-QUERY-002` | [src/features/contacts/api/use-contact-tags.test.tsx:72](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-tags.test.tsx#L72) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-002` | [src/features/contacts/api/use-delete-contact.test.tsx:62](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-delete-contact.test.tsx#L62) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 11 | `TQ-QUERY-002` | [src/features/contacts/components/contact-actions-sheet.test.tsx:125](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/components/contact-actions-sheet.test.tsx#L125) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 12 | `TQ-QUERY-002` | [src/features/conversations/api/use-conversation-actions.test.tsx:74](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversation-actions.test.tsx#L74) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 13 | `TQ-QUERY-002` | [src/features/conversations/api/use-conversations-infinite.test.tsx:32](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversations-infinite.test.tsx#L32) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 14 | `TQ-QUERY-002` | [src/features/conversations/api/use-inbox-unread-count.test.tsx:57](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-inbox-unread-count.test.tsx#L57) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 15 | `TQ-QUERY-002` | [src/features/flows/api/use-flows.test.tsx:14](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/flows/api/use-flows.test.tsx#L14) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 16 | `TQ-QUERY-002` | [src/features/permissions/use-permissions.test.tsx:27](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/permissions/use-permissions.test.tsx#L27) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-002` | [src/features/sequences/api/use-enroll-contact-in-sequences.test.tsx:22](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/sequences/api/use-enroll-contact-in-sequences.test.tsx#L22) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-002` | [src/features/sequences/api/use-unenroll-contact-from-sequences.test.tsx:22](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/sequences/api/use-unenroll-contact-from-sequences.test.tsx#L22) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 19 | `TQ-QUERY-002` | [src/features/settings/api/use-device-token.test.tsx:36](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/settings/api/use-device-token.test.tsx#L36) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 20 | `TQ-QUERY-002` | [src/features/whatsapp-templates/api/use-whatsapp-templates.test.tsx:23](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/whatsapp-templates/api/use-whatsapp-templates.test.tsx#L23) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 21 | `TQ-QUERY-002` | [src/features/workspaces/api/use-ensure-default-workspace.test.tsx:23](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/workspaces/api/use-ensure-default-workspace.test.tsx#L23) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 22 | `TQ-QUERY-002` | [src/features/workspaces/api/use-switch-workspace.test.tsx:26](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/workspaces/api/use-switch-workspace.test.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 23 | `TQ-QUERY-002` | [src/features/workspaces/api/use-workspaces.test.tsx:18](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/workspaces/api/use-workspaces.test.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 24 | `TQ-QUERY-002` | [src/realtime/realtime-provider.test.tsx:33](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/realtime/realtime-provider.test.tsx#L33) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 25 | `TQ-QUERY-006` | [src/features/chat/api/use-messages-infinite.ts:79](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-messages-infinite.ts#L79) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 26 | `TQ-QUERY-006` | [src/features/chat/api/use-saved-replies.ts:10](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-saved-replies.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [src/features/contacts/api/use-contact-detail.ts:45](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-detail.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/features/contacts/api/use-contact-fields.ts:16](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-fields.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/features/contacts/api/use-contact-tags.ts:30](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-tags.ts#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/features/contacts/api/use-contacts-infinite.ts:44](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contacts-infinite.ts#L44) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/features/conversations/api/use-conversation-detail.ts:27](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversation-detail.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/features/conversations/api/use-conversations-infinite.ts:64](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversations-infinite.ts#L64) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 33 | `TQ-QUERY-006` | [src/features/flows/api/use-flows.ts:19](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/flows/api/use-flows.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [src/features/permissions/use-permissions.ts:68](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/permissions/use-permissions.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [src/features/sequences/api/use-sequences.ts:20](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/sequences/api/use-sequences.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [src/features/settings/api/use-teams.ts:16](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/settings/api/use-teams.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [src/features/whatsapp-templates/api/use-whatsapp-templates.ts:18](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/whatsapp-templates/api/use-whatsapp-templates.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [src/features/whatsapp-templates/api/use-whatsapp-templates.ts:32](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/whatsapp-templates/api/use-whatsapp-templates.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-008` | [src/features/chat/api/use-messages-infinite.ts:79](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-messages-infinite.ts#L79) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 40 | `TQ-QUERY-008` | [src/features/conversations/api/use-conversations-infinite.ts:64](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversations-infinite.ts#L64) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 41 | `TQ-QUERY-012` | [src/features/chat/api/use-messages-infinite.ts:79](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-messages-infinite.ts#L79) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 42 | `TQ-QUERY-012` | [src/features/chat/api/use-saved-replies.ts:10](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/chat/api/use-saved-replies.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [src/features/contacts/api/use-contact-detail.ts:45](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-detail.ts#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [src/features/contacts/api/use-contact-fields.ts:16](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-fields.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [src/features/contacts/api/use-contact-tags.ts:30](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contact-tags.ts#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [src/features/contacts/api/use-contacts-infinite.ts:44](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/contacts/api/use-contacts-infinite.ts#L44) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 47 | `TQ-QUERY-012` | [src/features/conversations/api/use-conversation-detail.ts:27](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversation-detail.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/features/conversations/api/use-conversations-infinite.ts:64](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/conversations/api/use-conversations-infinite.ts#L64) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 49 | `TQ-QUERY-012` | [src/features/flows/api/use-flows.ts:19](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/flows/api/use-flows.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/features/permissions/use-permissions.ts:68](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/permissions/use-permissions.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/features/sequences/api/use-sequences.ts:20](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/sequences/api/use-sequences.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [src/features/settings/api/use-teams.ts:16](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/settings/api/use-teams.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [src/features/whatsapp-templates/api/use-whatsapp-templates.ts:18](https://github.com/ChatbotXIO/chatbotx-mobile-app/blob/950c220ff0d0c7206683890e28830af94907ced1/src/features/whatsapp-templates/api/use-whatsapp-templates.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.107.1 | 0 | 234 | 52 | 0 |
| `react` | 19.3.0 | 0 | 150 | 1 | 0 |
| `react-i18next` | 17.1.11 | 0 | 0 | 0 | 79 |
| `openapi-fetch` | 0.17.0 | 0 | 60 | 0 | 1 |
| `zustand` | 5.1.0 | 0 | 17 | 0 | 0 |
| `i18next` | 26.7.1 | 0 | 0 | 0 | 3 |
| **Total** | | **0** | **461** | **53** | **83** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 56 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 17 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 73 | 0 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 78 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 42 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 23 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 14 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 13 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 59 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 42 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 25 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.7.1 (rules cover 27.x), `react-i18next` 17.1.11 (rules cover 18.x).
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@expo-google-fonts/plus-jakarta-sans`, `@gorhom/bottom-sheet`, `@react-native-async-storage/async-storage`, `@react-native/metro-config`, `@shopify/flash-list`, `@testing-library/react-native`, `@types/jest`, `@types/react`, `babel-preset-expo`, `dayjs`, `dotenv`, `eslint`, `eslint-config-expo`, `expo`, `expo-apple-authentication`, `expo-camera`, `expo-constants`, `expo-crypto`, `expo-dev-client`, `expo-device`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-image`, `expo-image-picker`, `expo-linking`, `expo-localization`, `expo-network`, `expo-notifications`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-updates`, `expo-web-browser`, `jest`, `jest-expo`, `lefthook`, `lucide-react-native`, `openapi-typescript`, `prettier`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-worklets`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ChatbotXIO/chatbotx-mobile-app.git
cd chatbotx-mobile-app
git checkout 950c220ff0d0c7206683890e28830af94907ced1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
