# MaciejGarncarski/twitch-chat-bot

The scan reported no problems. 55 of the 357 checks stayed open.

| | |
|---|---|
| Project | [MaciejGarncarski/twitch-chat-bot](https://github.com/MaciejGarncarski/twitch-chat-bot) |
| Commit | [`d6ac73e`](https://github.com/MaciejGarncarski/twitch-chat-bot/tree/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 185 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 357 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 292 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **357** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MaciejGarncarski__twitch-chat-bot.csv](MaciejGarncarski__twitch-chat-bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-001` | [frontend/src/main.tsx:32](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/main.tsx#L32) | A condition decides whether react-dom/client#default.createRoot runs |
| 2 | `TQ-QUERY-001` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Unresolved argument of @tanstack/react-query#useQuery |
| 3 | `TQ-QUERY-001` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-001` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Unresolved argument of @tanstack/react-query#useQuery |
| 5 | `TQ-QUERY-001` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-002` | [frontend/src/integrations/tanstack-query/root-provider.tsx:17](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/integrations/tanstack-query/root-provider.tsx#L17) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-006` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-012` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-014` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 18 | `TQ-QUERY-014` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 19 | `TQ-QUERY-014` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 20 | `TQ-QUERY-014` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 21 | `TQ-QUERY-014` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 22 | `TQ-QUERY-015` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 23 | `TQ-QUERY-015` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 24 | `TQ-QUERY-015` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 25 | `TQ-QUERY-015` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 26 | `TQ-QUERY-015` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-016` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-016` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 29 | `TQ-QUERY-016` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 30 | `TQ-QUERY-016` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 31 | `TQ-QUERY-016` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 32 | `TQ-QUERY-017` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 33 | `TQ-QUERY-017` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 34 | `TQ-QUERY-017` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 35 | `TQ-QUERY-017` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 36 | `TQ-QUERY-017` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 37 | `TQ-QUERY-019` | [frontend/src/features/auth/hooks/use-auth.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/auth/hooks/use-auth.ts#L21) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 38 | `TQ-QUERY-019` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:40](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 39 | `TQ-QUERY-019` | [frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts:44](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/backup-playlist/hooks/use-backup-playlist.ts#L44) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 40 | `TQ-QUERY-019` | [frontend/src/features/player/hooks/use-chat-connection.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/player/hooks/use-chat-connection.ts#L14) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 41 | `TQ-QUERY-019` | [frontend/src/features/queue/hooks/use-queue.ts:14](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/features/queue/hooks/use-queue.ts#L14) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 42 | `TQ-ROUTER-004` | [frontend/src/main.tsx:13](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/main.tsx#L13) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 43 | `TQ-ROUTER-005` | [frontend/src/main.tsx:36](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/frontend/src/main.tsx#L36) | Cannot verify @tanstack/react-router#RouterProvider router |
| 44 | `ZOD-031` | [backend/src/config/env.ts:16](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L16) | A condition decides whether zod#z.array runs |
| 45 | `ZOD-031` | [backend/src/config/env.ts:20](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L20) | A condition decides whether zod#z.array runs |
| 46 | `ZOD-056` | [backend/src/config/env.ts:9](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L9) | A condition decides whether zod#z.string runs |
| 47 | `ZOD-056` | [backend/src/config/env.ts:9](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L9) | A condition decides whether zod#z.string runs |
| 48 | `ZOD-056` | [backend/src/config/env.ts:12](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L12) | A condition decides whether zod#z.string runs |
| 49 | `ZOD-056` | [backend/src/config/env.ts:17](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L17) | A condition decides whether zod#z.string runs |
| 50 | `ZOD-056` | [backend/src/config/env.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L21) | A condition decides whether zod#z.string runs |
| 51 | `ZOD-056` | [backend/src/config/env.ts:21](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L21) | A condition decides whether zod#z.string runs |
| 52 | `ZOD-056` | [backend/src/config/env.ts:22](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L22) | A condition decides whether zod#z.string runs |
| 53 | `ZOD-056` | [backend/src/config/env.ts:22](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L22) | A condition decides whether zod#z.string runs |
| 54 | `ZOD-056` | [backend/src/config/env.ts:31](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L31) | A condition decides whether zod#z.string runs |
| 55 | `ZOD-056` | [backend/src/config/env.ts:31](https://github.com/MaciejGarncarski/twitch-chat-bot/blob/d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c/backend/src/config/env.ts#L31) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 167 | 12 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 61 | 40 | 0 |
| `react` | 19.3.1 | 0 | 48 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 7 | 0 | 7 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `@tanstack/react-router` | 1.170.46 | 0 | 3 | 2 | 0 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 1 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **292** | **55** | **10** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 2 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 1 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 27 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 15 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 5 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 5 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 5 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 5 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 5 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 5 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 36 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 2 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 113 | 10 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `playwright`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@chromatic-com/storybook`, `@elysiajs/cors`, `@elysiajs/eden`, `@elysiajs/jwt`, `@fontsource/geist-mono`, `@fontsource/geist-sans`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-slot`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/eslint-config`, `@tanstack/pacer`, `@tanstack/react-devtools`, `@tanstack/react-pacer`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/dom`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `bun-types`, `class-variance-authority`, `clsx`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-simple-import-sort`, `eslint-plugin-storybook`, `eslint-plugin-unused-imports`, `jsdom`, `lefthook`, `lru-cache`, `lucide-react`, `motion`, `oxfmt`, `oxlint`, `p-retry`, `pino-pretty`, `react-hotkeys-hook`, `react-player`, `react-use-websocket`, `shadcn`, `storybook`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`, `web-vitals`, `youtubei.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MaciejGarncarski/twitch-chat-bot.git
cd twitch-chat-bot
git checkout d6ac73e56a2133a84b35ea37f64a4b2ab1ad5d3c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
