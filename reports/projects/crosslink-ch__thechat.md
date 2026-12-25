# crosslink-ch/thechat

The scan reported no problems. 98 of the 7,477 checks stayed open.

| | |
|---|---|
| Project | [crosslink-ch/thechat](https://github.com/crosslink-ch/thechat) |
| Commit | [`41fc5fa`](https://github.com/crosslink-ch/thechat/tree/41fc5fa0c9f4dec5552ef893b722434b6e7544f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 729 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,477 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,126 | The code follows the rule |
| Open | 98 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,253 | The rule does not concern this place or the installed version |
| **Total** | **7,477** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [crosslink-ch__thechat.csv.gz](crosslink-ch__thechat.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 75 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| **Total** | **98** | |

<details>
<summary>All 98 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:144](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L144) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:189](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L189) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:228](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L228) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:301](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L301) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Bucket |
| 5 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:329](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L329) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-004` | [packages/api/src/attachments/s3-object-store.ts:355](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L355) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:144](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L144) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:189](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L189) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 9 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:228](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L228) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:301](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L301) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 11 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:329](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L329) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 12 | `AWS-S3-005` | [packages/api/src/attachments/s3-object-store.ts:355](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L355) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-007` | [packages/api/src/attachments/s3-object-store.ts:107](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L107) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 14 | `AWS-S3-007` | [packages/api/src/attachments/s3-object-store.ts:123](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L123) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 15 | `AWS-S3-008` | [packages/api/src/attachments/s3-object-store.ts:107](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L107) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 16 | `AWS-S3-008` | [packages/api/src/attachments/s3-object-store.ts:123](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/attachments/s3-object-store.ts#L123) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 17 | `BETTER-AUTH-004` | [packages/api/src/auth/better-auth.ts:167](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/auth/better-auth.ts#L167) | Cannot verify better-auth#betterAuth secret |
| 18 | `DRIZZLE-005` | [packages/api/src/async/cutover.integration.test.ts:35](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/async/cutover.integration.test.ts#L35) | Unresolved argument of drizzle-orm#sql.join |
| 19 | `DRIZZLE-005` | [packages/api/src/async/cutover.integration.test.ts:46](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/async/cutover.integration.test.ts#L46) | Unresolved argument of drizzle-orm#sql.join |
| 20 | `DRIZZLE-005` | [packages/api/src/async/queue.ts:233](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/async/queue.ts#L233) | Unresolved argument of drizzle-orm#sql.join |
| 21 | `DRIZZLE-009` | [packages/api/src/push/preferences.ts:44](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/push/preferences.ts#L44) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 22 | `DRIZZLE-014` | [packages/api/src/auth/index.ts:925](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/auth/index.ts#L925) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 23 | `DRIZZLE-014` | [packages/api/src/bot-requests/delivery.ts:125](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/bot-requests/delivery.ts#L125) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 24 | `DRIZZLE-014` | [packages/api/src/conversations/channel-settings.test.ts:722](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/conversations/channel-settings.test.ts#L722) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 25 | `DRIZZLE-014` | [packages/api/src/services/bot-runtime.ts:1359](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/bot-runtime.ts#L1359) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 26 | `DRIZZLE-014` | [packages/api/src/services/hermes.ts:67](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/hermes.ts#L67) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 27 | `DRIZZLE-014` | [packages/api/src/services/workspace-config.ts:116](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L116) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 28 | `DRIZZLE-014` | [packages/api/src/services/workspace-config.ts:149](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L149) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 29 | `DRIZZLE-014` | [packages/api/src/services/workspace-config.ts:182](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L182) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 30 | `DRIZZLE-014` | [packages/api/src/services/workspace-config.ts:269](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L269) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 31 | `DRIZZLE-015` | [packages/api/src/services/messages.ts:465](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/messages.ts#L465) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 32 | `DRIZZLE-018` | [packages/api/src/auth/bot-api-keys.ts:72](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/auth/bot-api-keys.ts#L72) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 33 | `DRIZZLE-018` | [packages/api/src/bots/bots.test.ts:347](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/bots/bots.test.ts#L347) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 34 | `DRIZZLE-018` | [packages/api/src/bots/bots.test.ts:348](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/bots/bots.test.ts#L348) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 35 | `DRIZZLE-018` | [packages/api/src/messages/edit.test.ts:94](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/messages/edit.test.ts#L94) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 36 | `DRIZZLE-018` | [packages/api/src/services/workspace-config.ts:124](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L124) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 37 | `DRIZZLE-018` | [packages/api/src/services/workspace-config.ts:157](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L157) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 38 | `DRIZZLE-018` | [packages/api/src/services/workspace-config.ts:190](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L190) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 39 | `DRIZZLE-018` | [packages/api/src/services/workspace-config.ts:274](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/services/workspace-config.ts#L274) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 40 | `REACT-005` | [packages/client/src/components/ResponsiveShell.tsx:22](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ResponsiveShell.tsx#L22) | Unresolved argument of react#useContext |
| 41 | `REACT-DOM-003` | [packages/client/src/components/HeaderActions.tsx:24](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/HeaderActions.tsx#L24) | A condition decides whether react-dom#createPortal runs |
| 42 | `TQ-QUERY-002` | [packages/client/src/test-utils/query.tsx:21](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/test-utils/query.tsx#L21) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 43 | `TQ-QUERY-006` | [packages/client/src/components/ForwardMessageDialog.tsx:271](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ForwardMessageDialog.tsx#L271) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [packages/client/src/hooks/useBotRuntime.ts:58](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useBotRuntime.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [packages/client/src/hooks/useChannelChat.ts:536](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useChannelChat.ts#L536) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 46 | `TQ-QUERY-006` | [packages/client/src/hooks/useConversationDetail.ts:36](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationDetail.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [packages/client/src/hooks/useConversationThreads.ts:215](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationThreads.ts#L215) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [packages/client/src/hooks/useConversationThreads.ts:274](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationThreads.ts#L274) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [packages/client/src/hooks/useMessageThread.ts:191](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useMessageThread.ts#L191) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 50 | `TQ-QUERY-006` | [packages/client/src/hooks/useTaskProjects.ts:58](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useTaskProjects.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [packages/client/src/routes/message.tsx:27](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/message.tsx#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [packages/client/src/routes/threads.tsx:63](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/threads.tsx#L63) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 53 | `TQ-QUERY-012` | [packages/client/src/components/ForwardedMessageCard.tsx:112](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ForwardedMessageCard.tsx#L112) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [packages/client/src/hooks/useBotRuntime.ts:58](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useBotRuntime.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [packages/client/src/hooks/useChannelChat.ts:536](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useChannelChat.ts#L536) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 56 | `TQ-QUERY-012` | [packages/client/src/hooks/useConversationDetail.ts:36](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationDetail.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [packages/client/src/hooks/useConversationThreads.ts:215](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationThreads.ts#L215) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [packages/client/src/hooks/useConversationThreads.ts:274](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useConversationThreads.ts#L274) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [packages/client/src/hooks/useMessageThread.ts:191](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useMessageThread.ts#L191) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 60 | `TQ-QUERY-012` | [packages/client/src/hooks/useTaskProjects.ts:58](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/hooks/useTaskProjects.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [packages/client/src/routes/message.tsx:27](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/message.tsx#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [packages/client/src/routes/threads.tsx:63](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/threads.tsx#L63) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 63 | `TQ-QUERY-013` | [packages/web/mobile-tests/fixture.jsx:80](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/web/mobile-tests/fixture.jsx#L80) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 64 | `TQ-ROUTER-001` | [packages/client/src/components/ChannelDetailsModal.test.tsx:62](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChannelDetailsModal.test.tsx#L62) | Unresolved argument of @tanstack/react-router#createRoute |
| 65 | `TQ-ROUTER-001` | [packages/client/src/components/ChatHeader.test.tsx:22](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChatHeader.test.tsx#L22) | Unresolved argument of @tanstack/react-router#createRoute |
| 66 | `TQ-ROUTER-004` | [packages/client/src/components/ChannelDetailsModal.test.tsx:64](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChannelDetailsModal.test.tsx#L64) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 67 | `TQ-ROUTER-004` | [packages/client/src/components/ChannelModal.test.tsx:104](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChannelModal.test.tsx#L104) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 68 | `TQ-ROUTER-004` | [packages/client/src/components/ChatHeader.test.tsx:27](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChatHeader.test.tsx#L27) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 69 | `TQ-ROUTER-004` | [packages/client/src/components/Sidebar.test.tsx:154](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/Sidebar.test.tsx#L154) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 70 | `TQ-ROUTER-004` | [packages/client/src/components/Sidebar.test.tsx:179](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/Sidebar.test.tsx#L179) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 71 | `TQ-ROUTER-004` | [packages/client/src/router.tsx:192](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/router.tsx#L192) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 72 | `TQ-ROUTER-004` | [packages/client/src/routes/channel.test.tsx:56](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/channel.test.tsx#L56) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 73 | `TQ-ROUTER-004` | [packages/client/src/routes/dm.test.tsx:294](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.test.tsx#L294) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 74 | `TQ-ROUTER-004` | [packages/client/src/routes/dm.unread.test.tsx:67](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.unread.test.tsx#L67) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 75 | `TQ-ROUTER-004` | [packages/client/src/routes/dm.voice.test.tsx:94](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.voice.test.tsx#L94) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 76 | `TQ-ROUTER-004` | [packages/client/src/routes/workspace-home.test.tsx:56](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/workspace-home.test.tsx#L56) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 77 | `TQ-ROUTER-004` | [packages/desktop/browser-tests/fixtures/updater.tsx:75](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/desktop/browser-tests/fixtures/updater.tsx#L75) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 78 | `TQ-ROUTER-004` | [packages/desktop/src/routes/agent-chat.test.tsx:110](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/desktop/src/routes/agent-chat.test.tsx#L110) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 79 | `TQ-ROUTER-004` | [packages/web/mobile-tests/fixture.jsx:79](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/web/mobile-tests/fixture.jsx#L79) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 80 | `TQ-ROUTER-005` | [packages/client/src/components/ChannelDetailsModal.test.tsx:69](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChannelDetailsModal.test.tsx#L69) | Cannot verify @tanstack/react-router#RouterProvider router |
| 81 | `TQ-ROUTER-005` | [packages/client/src/components/ChannelModal.test.tsx:110](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChannelModal.test.tsx#L110) | Cannot verify @tanstack/react-router#RouterProvider router |
| 82 | `TQ-ROUTER-005` | [packages/client/src/components/ChatHeader.test.tsx:33](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/ChatHeader.test.tsx#L33) | Cannot verify @tanstack/react-router#RouterProvider router |
| 83 | `TQ-ROUTER-005` | [packages/client/src/components/Sidebar.test.tsx:158](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/Sidebar.test.tsx#L158) | Cannot verify @tanstack/react-router#RouterProvider router |
| 84 | `TQ-ROUTER-005` | [packages/client/src/components/Sidebar.test.tsx:183](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/components/Sidebar.test.tsx#L183) | Cannot verify @tanstack/react-router#RouterProvider router |
| 85 | `TQ-ROUTER-005` | [packages/client/src/index.tsx:34](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/index.tsx#L34) | Cannot verify @tanstack/react-router#RouterProvider router |
| 86 | `TQ-ROUTER-005` | [packages/client/src/routes/channel.test.tsx:59](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/channel.test.tsx#L59) | Cannot verify @tanstack/react-router#RouterProvider router |
| 87 | `TQ-ROUTER-005` | [packages/client/src/routes/dm.test.tsx:300](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.test.tsx#L300) | Cannot verify @tanstack/react-router#RouterProvider router |
| 88 | `TQ-ROUTER-005` | [packages/client/src/routes/dm.unread.test.tsx:68](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.unread.test.tsx#L68) | Cannot verify @tanstack/react-router#RouterProvider router |
| 89 | `TQ-ROUTER-005` | [packages/client/src/routes/dm.voice.test.tsx:95](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/dm.voice.test.tsx#L95) | Cannot verify @tanstack/react-router#RouterProvider router |
| 90 | `TQ-ROUTER-005` | [packages/client/src/routes/workspace-home.test.tsx:63](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/routes/workspace-home.test.tsx#L63) | Cannot verify @tanstack/react-router#RouterProvider router |
| 91 | `TQ-ROUTER-005` | [packages/desktop/browser-tests/fixtures/updater.tsx:76](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/desktop/browser-tests/fixtures/updater.tsx#L76) | Cannot verify @tanstack/react-router#RouterProvider router |
| 92 | `TQ-ROUTER-005` | [packages/desktop/src/routes/agent-chat.test.tsx:114](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/desktop/src/routes/agent-chat.test.tsx#L114) | Cannot verify @tanstack/react-router#RouterProvider router |
| 93 | `TQ-ROUTER-005` | [packages/web/mobile-tests/fixture.jsx:80](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/web/mobile-tests/fixture.jsx#L80) | Cannot verify @tanstack/react-router#RouterProvider router |
| 94 | `TQ-ROUTER-008` | [packages/client/src/router.tsx:153](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/router.tsx#L153) | A condition decides whether @tanstack/react-router#redirect runs |
| 95 | `TQ-ROUTER-008` | [packages/client/src/router.tsx:164](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/client/src/router.tsx#L164) | A condition decides whether @tanstack/react-router#redirect runs |
| 96 | `ZOD-027` | [packages/api/src/messages/index.ts:76](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/messages/index.ts#L76) | Unresolved argument of zod#z.object |
| 97 | `ZOD-056` | [packages/api/src/activity/index.ts:62](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/activity/index.ts#L62) | A condition decides whether zod#z.string runs |
| 98 | `ZOD-056` | [packages/api/src/search/index.ts:118](https://github.com/crosslink-ch/thechat/blob/41fc5fa0c9f4dec5552ef893b722434b6e7544f9/packages/api/src/search/index.ts#L118) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 2,143 | 0 | 454 |
| `drizzle-orm` | 0.45.2 | 0 | 1,563 | 22 | 0 |
| `react` | 19.2.4 | 0 | 814 | 1 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 725 | 0 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 605 |
| `zod` | 4.3.6 | 0 | 447 | 3 | 0 |
| `@tanstack/react-router` | 1.162.1 | 0 | 189 | 32 | 0 |
| `@tanstack/react-query` | 5.100.14 | 0 | 105 | 22 | 0 |
| `zustand` | 5.0.11 | 0 | 99 | 0 | 0 |
| `elysia` | 1.4.25 | 0 | 0 | 0 | 73 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 45 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 30 |
| `@aws-sdk/client-s3` | 3.1093.0 | 0 | 3 | 16 | 5 |
| `pg-boss` | 12.38.0 | 0 | 23 | 0 | 0 |
| `bullmq` | 5.76.6 | 0 | 0 | 0 | 16 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 14 |
| `nodemailer` | 6.10.1 | 0 | 0 | 0 | 9 |
| `react-dom` | 19.2.4 | 0 | 8 | 1 | 0 |
| `playwright` | 1.65.1 | 0 | 6 | 0 | 1 |
| `better-auth` | 1.6.20 | 0 | 1 | 1 | 1 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6,126** | **98** | **1,253** |

<details>
<summary>Results by rule (147 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 2 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 2 | 3 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 3 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 2 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 2 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 32 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1,296 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 43 | 9 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 75 | 1 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 93 | 8 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 5 | 0 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 73 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 0 | 2 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 6 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 6 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 6 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 6 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 6 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 4 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 6 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 8 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 222 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 95 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 453 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 8 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 398 | 0 | 6 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 108 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 404 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 108 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 6 | 0 | 398 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 58 | 0 | 50 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 396 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 148 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-013`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 404 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 108 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 9 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 9 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 179 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 117 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 22 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 26 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 8 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 22 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 3 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 77 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 77 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 22 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 143 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 2 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 19 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 33 | 2 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 35 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 35 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 14 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 14 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 35 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 7 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 2 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 2 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 0 | 0 | 2 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 4 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 60 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 196 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 48 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 283 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 18 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 97 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 22 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 292 | 2 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 49 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 49 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `bullmq` 5.76.6 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x), `nodemailer` 6.10.1 (rules cover 10.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 83 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@better-auth/api-key`, `@bogeychan/elysia-logger`, `@elysiajs/cors`, `@elysiajs/eden`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@modelcontextprotocol/sdk`, `@opentelemetry/api`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/sdk-trace-web`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-http`, `@tauri-apps/plugin-log`, `@tauri-apps/plugin-notification`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@testing-library/jest-dom`, `@tiptap/core`, `@tiptap/extension-code-block`, `@tiptap/extension-mention`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@types/bun`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/turndown`, `@types/web-push`, `@types/ws`, `@wdio/cli`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/spec-reporter`, `ajv`, `bot-avatars`, `dotenv-cli`, `drizzle-kit`, `emoji-datasource`, `file-type`, `fix-webm-duration`, `highlight.js`, `jsdom`, `katex`, `lucide-react`, `marked`, `mdast-util-from-markdown`, `mitt`, `postgres`, `react-devtools`, `react-markdown`, `rehype-highlight`, `rehype-katex`, `remark-gfm`, `remark-math`, `remark-parse`, `sharp`, `sucrase`, `thinking-orbs`, `turndown`, `typescript`, `unified`, `web-push`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/crosslink-ch/thechat.git
cd thechat
git checkout 41fc5fa0c9f4dec5552ef893b722434b6e7544f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
