# Zhe-nU/zhe-nu-tools-frontend

The scan reported no problems. 135 of the 2,032 checks stayed open.

| | |
|---|---|
| Project | [Zhe-nU/zhe-nu-tools-frontend](https://github.com/Zhe-nU/zhe-nu-tools-frontend) |
| Commit | [`cddf34f`](https://github.com/Zhe-nU/zhe-nu-tools-frontend/tree/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 282 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,032 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 421 | The code follows the rule |
| Open | 135 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,476 | The rule does not concern this place or the installed version |
| **Total** | **2,032** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Zhe-nU__zhe-nu-tools-frontend.csv](Zhe-nU__zhe-nu-tools-frontend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 101 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 32 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **135** | |

<details>
<summary>All 135 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/dashboard/admin/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/layout.tsx#L1) | Unresolved view entry |
| 2 | `NEXT-FETCH-001` | [app/dashboard/admin/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/page.tsx#L1) | Unresolved view entry |
| 3 | `NEXT-FETCH-001` | [app/dashboard/bots/\[botId\]/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/%5BbotId%5D/page.tsx#L1) | Unresolved view entry |
| 4 | `NEXT-FETCH-001` | [app/dashboard/bots/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/page.tsx#L1) | Unresolved view entry |
| 5 | `NEXT-FETCH-001` | [app/dashboard/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/layout.tsx#L1) | Unresolved view entry |
| 6 | `NEXT-FETCH-001` | [app/dashboard/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/page.tsx#L1) | Unresolved view entry |
| 7 | `NEXT-FETCH-001` | [app/dashboard/profile/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/profile/page.tsx#L1) | Unresolved view entry |
| 8 | `NEXT-FETCH-001` | [app/dashboard/schedules/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/schedules/page.tsx#L1) | Unresolved view entry |
| 9 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/layout.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/login/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/login/page.tsx#L1) | Unresolved view entry |
| 11 | `NEXT-FETCH-001` | [app/signup/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/signup/page.tsx#L1) | Unresolved view entry |
| 12 | `NEXT-HANDLER-001` | [app/api/docs/route.ts:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/api/docs/route.ts#L1) | Unresolved entry GET |
| 13 | `NEXT-ISR-001` | [app/api/docs/route.ts:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/api/docs/route.ts#L1) | Unresolved entry GET |
| 14 | `NEXT-LINK-001` | [src/widgets/layouts/dashboard-layout/ui/nav-projects.tsx:40](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/widgets/layouts/dashboard-layout/ui/nav-projects.tsx#L40) | Cannot verify next/link#default href, as |
| 15 | `NEXT-RSC-001` | [app/dashboard/admin/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/layout.tsx#L1) | Unresolved view entry |
| 16 | `NEXT-RSC-001` | [app/dashboard/admin/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/page.tsx#L1) | Unresolved view entry |
| 17 | `NEXT-RSC-001` | [app/dashboard/bots/\[botId\]/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/%5BbotId%5D/page.tsx#L1) | Unresolved view entry |
| 18 | `NEXT-RSC-001` | [app/dashboard/bots/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/page.tsx#L1) | Unresolved view entry |
| 19 | `NEXT-RSC-001` | [app/dashboard/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/layout.tsx#L1) | Unresolved view entry |
| 20 | `NEXT-RSC-001` | [app/dashboard/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/page.tsx#L1) | Unresolved view entry |
| 21 | `NEXT-RSC-001` | [app/dashboard/profile/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/profile/page.tsx#L1) | Unresolved view entry |
| 22 | `NEXT-RSC-001` | [app/dashboard/schedules/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/schedules/page.tsx#L1) | Unresolved view entry |
| 23 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/layout.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [app/login/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/login/page.tsx#L1) | Unresolved view entry |
| 25 | `NEXT-RSC-001` | [app/signup/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/signup/page.tsx#L1) | Unresolved view entry |
| 26 | `NEXT-SCRIPT-001` | [app/dashboard/admin/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/layout.tsx#L1) | Unresolved view entry |
| 27 | `NEXT-SCRIPT-001` | [app/dashboard/admin/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/admin/page.tsx#L1) | Unresolved view entry |
| 28 | `NEXT-SCRIPT-001` | [app/dashboard/bots/\[botId\]/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/%5BbotId%5D/page.tsx#L1) | Unresolved view entry |
| 29 | `NEXT-SCRIPT-001` | [app/dashboard/bots/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/bots/page.tsx#L1) | Unresolved view entry |
| 30 | `NEXT-SCRIPT-001` | [app/dashboard/layout.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/layout.tsx#L1) | Unresolved view entry |
| 31 | `NEXT-SCRIPT-001` | [app/dashboard/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/page.tsx#L1) | Unresolved view entry |
| 32 | `NEXT-SCRIPT-001` | [app/dashboard/profile/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/profile/page.tsx#L1) | Unresolved view entry |
| 33 | `NEXT-SCRIPT-001` | [app/dashboard/schedules/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/dashboard/schedules/page.tsx#L1) | Unresolved view entry |
| 34 | `NEXT-SCRIPT-001` | [app/login/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/login/page.tsx#L1) | Unresolved view entry |
| 35 | `NEXT-SCRIPT-001` | [app/signup/page.tsx:1](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/app/signup/page.tsx#L1) | Unresolved view entry |
| 36 | `TQ-FORM-015` | [src/features/schedule/edit/model/use-schedule-items-form.ts:101](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/features/schedule/edit/model/use-schedule-items-form.ts#L101) | Unresolved argument of @tanstack/react-form#useForm |
| 37 | `TQ-QUERY-001` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Unresolved argument of @tanstack/react-query#useQuery |
| 38 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Unresolved argument of @tanstack/react-query#useQuery |
| 39 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Unresolved argument of @tanstack/react-query#useQuery |
| 40 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:318](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L318) | Unresolved argument of @tanstack/react-query#useMutation |
| 41 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:378](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L378) | Unresolved argument of @tanstack/react-query#useMutation |
| 42 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:438](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L438) | Unresolved argument of @tanstack/react-query#useMutation |
| 43 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Unresolved argument of @tanstack/react-query#useQuery |
| 44 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Unresolved argument of @tanstack/react-query#useQuery |
| 45 | `TQ-QUERY-001` | [src/shared/api/endpoints/bot/bot.ts:710](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L710) | Unresolved argument of @tanstack/react-query#useMutation |
| 46 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:118](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L118) | Unresolved argument of @tanstack/react-query#useMutation |
| 47 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:178](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L178) | Unresolved argument of @tanstack/react-query#useMutation |
| 48 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:238](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L238) | Unresolved argument of @tanstack/react-query#useMutation |
| 49 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Unresolved argument of @tanstack/react-query#useQuery |
| 50 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Unresolved argument of @tanstack/react-query#useQuery |
| 51 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:520](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L520) | Unresolved argument of @tanstack/react-query#useMutation |
| 52 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:578](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L578) | Unresolved argument of @tanstack/react-query#useMutation |
| 53 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule/schedule.ts:115](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L115) | Unresolved argument of @tanstack/react-query#useMutation |
| 54 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Unresolved argument of @tanstack/react-query#useQuery |
| 55 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Unresolved argument of @tanstack/react-query#useQuery |
| 56 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule/schedule.ts:378](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L378) | Unresolved argument of @tanstack/react-query#useMutation |
| 57 | `TQ-QUERY-001` | [src/shared/api/endpoints/schedule/schedule.ts:435](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L435) | Unresolved argument of @tanstack/react-query#useMutation |
| 58 | `TQ-QUERY-001` | [src/shared/api/endpoints/webhook/webhook.ts:86](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/webhook/webhook.ts#L86) | Unresolved argument of @tanstack/react-query#useMutation |
| 59 | `TQ-QUERY-002` | [src/shared/ui/providers/query-provider.tsx:41](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/ui/providers/query-provider.tsx#L41) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 60 | `TQ-QUERY-006` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 61 | `TQ-QUERY-006` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 62 | `TQ-QUERY-006` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 63 | `TQ-QUERY-006` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 64 | `TQ-QUERY-006` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 65 | `TQ-QUERY-006` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 66 | `TQ-QUERY-006` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 67 | `TQ-QUERY-006` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 68 | `TQ-QUERY-006` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-012` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-014` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 79 | `TQ-QUERY-014` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 80 | `TQ-QUERY-014` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 81 | `TQ-QUERY-014` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 82 | `TQ-QUERY-014` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 83 | `TQ-QUERY-014` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-014` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 85 | `TQ-QUERY-014` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 86 | `TQ-QUERY-014` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 87 | `TQ-QUERY-015` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 88 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 89 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 90 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:318](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L318) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 91 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:378](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L378) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 92 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:438](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L438) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 93 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 94 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 95 | `TQ-QUERY-015` | [src/shared/api/endpoints/bot/bot.ts:710](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L710) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 96 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:118](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L118) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 97 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:178](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L178) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 98 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:238](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L238) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 99 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 100 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 101 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:520](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L520) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 102 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:578](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L578) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 103 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule/schedule.ts:115](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L115) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 104 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 105 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 106 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule/schedule.ts:378](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L378) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 107 | `TQ-QUERY-015` | [src/shared/api/endpoints/schedule/schedule.ts:435](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L435) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 108 | `TQ-QUERY-015` | [src/shared/api/endpoints/webhook/webhook.ts:86](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/webhook/webhook.ts#L86) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 109 | `TQ-QUERY-016` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 110 | `TQ-QUERY-016` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 111 | `TQ-QUERY-016` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 112 | `TQ-QUERY-016` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 113 | `TQ-QUERY-016` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-016` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 115 | `TQ-QUERY-016` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 116 | `TQ-QUERY-016` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 117 | `TQ-QUERY-016` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 118 | `TQ-QUERY-017` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 119 | `TQ-QUERY-017` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 120 | `TQ-QUERY-017` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 121 | `TQ-QUERY-017` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 122 | `TQ-QUERY-017` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 123 | `TQ-QUERY-017` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 124 | `TQ-QUERY-017` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 125 | `TQ-QUERY-017` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 126 | `TQ-QUERY-017` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 127 | `TQ-QUERY-019` | [src/shared/api/endpoints/avito-callback/avito-callback.ts:128](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/avito-callback/avito-callback.ts#L128) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 128 | `TQ-QUERY-019` | [src/shared/api/endpoints/bot/bot.ts:136](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L136) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 129 | `TQ-QUERY-019` | [src/shared/api/endpoints/bot/bot.ts:240](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L240) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 130 | `TQ-QUERY-019` | [src/shared/api/endpoints/bot/bot.ts:523](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L523) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 131 | `TQ-QUERY-019` | [src/shared/api/endpoints/bot/bot.ts:629](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/bot/bot.ts#L629) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 132 | `TQ-QUERY-019` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:323](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L323) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 133 | `TQ-QUERY-019` | [src/shared/api/endpoints/schedule-item/schedule-item.ts:436](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule-item/schedule-item.ts#L436) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 134 | `TQ-QUERY-019` | [src/shared/api/endpoints/schedule/schedule.ts:193](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L193) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 135 | `TQ-QUERY-019` | [src/shared/api/endpoints/schedule/schedule.ts:297](https://github.com/Zhe-nU/zhe-nu-tools-frontend/blob/cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9/src/shared/api/endpoints/schedule/schedule.ts#L297) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.10 | 0 | 97 | 35 | 1,471 |
| `zod` | 4.4.3 | 0 | 254 | 0 | 0 |
| `@tanstack/react-query` | 5.101.2 | 0 | 22 | 99 | 0 |
| `@tanstack/react-form` | 1.33.0 | 0 | 29 | 1 | 0 |
| `react` | 19.2.7 | 0 | 15 | 0 | 0 |
| `axios` | 1.18.1 | 0 | 4 | 0 | 2 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 3 |
| `better-auth` | 1.6.23 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **421** | **135** | **1,476** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 690 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 690 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 28 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 18 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 11 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 14 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 18 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 35 | 11 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 10 | 20 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 13 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 13 | 0 | 0 |
| [`TQ-FORM-015`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L2799-L2834) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 7 | 22 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 22 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 114 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 17 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 102 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `better-auth`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@faker-js/faker`, `@scalar/nextjs-api-reference`, `@tailwindcss/postcss`, `@tanstack/react-devtools`, `@tanstack/react-form-devtools`, `@tanstack/react-form-nextjs`, `@tanstack/react-query-devtools`, `@types/node`, `@types/react`, `@types/react-dom`, `@zhe-nu/zhenu-tools`, `class-variance-authority`, `clsx`, `dayjs`, `eslint`, `eslint-config-next`, `lucide-react`, `msw`, `next-themes`, `orval`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Zhe-nU/zhe-nu-tools-frontend.git
cd zhe-nu-tools-frontend
git checkout cddf34ffcc465e470aa16f4cbcacbb663cf1f5d9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
