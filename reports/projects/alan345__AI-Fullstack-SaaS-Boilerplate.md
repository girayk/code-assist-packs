# alan345/AI-Fullstack-SaaS-Boilerplate

The scan reported 5 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [alan345/AI-Fullstack-SaaS-Boilerplate](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate) |
| Commit | [`1cd3b3a`](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/tree/1cd3b3ac226592595ac0e626a676ac81efcb8919) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 76 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 202 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 5 | Code Assist found that the code breaks the rule |
| Passed | 92 | The code follows the rule |
| Open | 79 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **202** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alan345__AI-Fullstack-SaaS-Boilerplate.csv](alan345__AI-Fullstack-SaaS-Boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 5 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.2 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 5 places</summary>

- [packages/drizzle/src/seed/seed.ts:31](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L31)
- [packages/drizzle/src/seed/seed.ts:32](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L32)
- [packages/drizzle/src/seed/seed.ts:33](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L33)
- [packages/drizzle/src/seed/seed.ts:34](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L34)
- [packages/drizzle/src/seed/seed.ts:35](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L35)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 79 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **79** | |

<details>
<summary>All 79 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [packages/drizzle/src/seed/seed.ts:38](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/packages/drizzle/src/seed/seed.ts#L38) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 2 | `FASTIFY-014` | [server/src/index.ts:33](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/server/src/index.ts#L33) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [server/src/index.ts:33](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/server/src/index.ts#L33) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-021` | [server/src/index.ts:33](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/server/src/index.ts#L33) | Cannot verify fastify#default schema.body |
| 5 | `TQ-QUERY-001` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Unresolved argument of @tanstack/react-query#useQuery |
| 7 | `TQ-QUERY-001` | [client/src/components/message/MessageInput.tsx:13](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/MessageInput.tsx#L13) | Unresolved argument of @tanstack/react-query#useMutation |
| 8 | `TQ-QUERY-001` | [client/src/components/session/DeleteSession.tsx:15](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/DeleteSession.tsx#L15) | Unresolved argument of @tanstack/react-query#useMutation |
| 9 | `TQ-QUERY-001` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Unresolved argument of @tanstack/react-query#useQuery |
| 10 | `TQ-QUERY-001` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Unresolved argument of @tanstack/react-query#useQuery |
| 11 | `TQ-QUERY-001` | [client/src/components/user/UpdateUserAge.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserAge.tsx#L18) | Unresolved argument of @tanstack/react-query#useMutation |
| 12 | `TQ-QUERY-001` | [client/src/components/user/UpdateUserEmail.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserEmail.tsx#L18) | Unresolved argument of @tanstack/react-query#useMutation |
| 13 | `TQ-QUERY-001` | [client/src/components/user/UpdateUserName.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserName.tsx#L18) | Unresolved argument of @tanstack/react-query#useMutation |
| 14 | `TQ-QUERY-001` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Unresolved argument of @tanstack/react-query#useQuery |
| 15 | `TQ-QUERY-001` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Unresolved argument of @tanstack/react-query#useQuery |
| 16 | `TQ-QUERY-001` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-002` | [client/src/App.tsx:107](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/App.tsx#L107) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 18 | `TQ-QUERY-002` | [client/src/App.tsx:110](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/App.tsx#L110) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 19 | `TQ-QUERY-006` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-012` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-014` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 36 | `TQ-QUERY-014` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-014` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 38 | `TQ-QUERY-014` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-014` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 40 | `TQ-QUERY-014` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 41 | `TQ-QUERY-014` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 42 | `TQ-QUERY-014` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-015` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-015` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 45 | `TQ-QUERY-015` | [client/src/components/message/MessageInput.tsx:13](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/MessageInput.tsx#L13) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 46 | `TQ-QUERY-015` | [client/src/components/session/DeleteSession.tsx:15](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/DeleteSession.tsx#L15) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 47 | `TQ-QUERY-015` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-015` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 49 | `TQ-QUERY-015` | [client/src/components/user/UpdateUserAge.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserAge.tsx#L18) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 50 | `TQ-QUERY-015` | [client/src/components/user/UpdateUserEmail.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserEmail.tsx#L18) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 51 | `TQ-QUERY-015` | [client/src/components/user/UpdateUserName.tsx:18](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UpdateUserName.tsx#L18) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 52 | `TQ-QUERY-015` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 53 | `TQ-QUERY-015` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 55 | `TQ-QUERY-015` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 56 | `TQ-QUERY-016` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-016` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 58 | `TQ-QUERY-016` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 59 | `TQ-QUERY-016` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 61 | `TQ-QUERY-016` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 62 | `TQ-QUERY-016` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 63 | `TQ-QUERY-016` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 64 | `TQ-QUERY-017` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 65 | `TQ-QUERY-017` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 66 | `TQ-QUERY-017` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 67 | `TQ-QUERY-017` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 68 | `TQ-QUERY-017` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 70 | `TQ-QUERY-017` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 71 | `TQ-QUERY-017` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 72 | `TQ-QUERY-019` | [client/src/components/auth/ProfileQuery.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/auth/ProfileQuery.tsx#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 73 | `TQ-QUERY-019` | [client/src/components/message/InfiniteScroll.tsx:16](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/message/InfiniteScroll.tsx#L16) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 74 | `TQ-QUERY-019` | [client/src/components/session/SessionsPage.tsx:20](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/session/SessionsPage.tsx#L20) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 75 | `TQ-QUERY-019` | [client/src/components/user/ChipUserId.tsx:19](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/ChipUserId.tsx#L19) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 76 | `TQ-QUERY-019` | [client/src/components/user/UsersPage.tsx:23](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/components/user/UsersPage.tsx#L23) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 77 | `TQ-QUERY-019` | [client/src/layout/ImpersonationBanner.tsx:9](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/layout/ImpersonationBanner.tsx#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 78 | `TQ-QUERY-019` | [client/src/pages/ChatPage.tsx:11](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/ChatPage.tsx#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 79 | `TQ-QUERY-019` | [client/src/pages/GamesPage.tsx:17](https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate/blob/1cd3b3ac226592595ac0e626a676ac81efcb8919/client/src/pages/GamesPage.tsx#L17) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.21 | 0 | 4 | 75 | 0 |
| `zod` | 3.25.76, 4.6.6 | 0 | 25 | 0 | 9 |
| `drizzle-orm` | 0.45.2 | 5 | 21 | 1 | 0 |
| `@trpc/server` | 11.13.4 | 0 | 14 | 0 | 1 |
| `fastify` | 5.12.6 | 0 | 6 | 3 | 5 |
| `react` | 19.2.4 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `axios` | 1.21.0 | 0 | 3 | 0 | 1 |
| `better-auth` | 1.7.16 | 0 | 2 | 0 | 1 |
| `openai` | 6.32.0 | 0 | 0 | 0 | 3 |
| `zustand` | 5.0.12 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.0 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **5** | **92** | **79** | **26** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 1 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 5 | 0 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 1 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 1 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 12 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 13 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 8 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 4 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 16 | 0 | 6 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `openai` 6.32.0 (rules cover 7.x), `vite` 7.3.8 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-router`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cookie`, `@fastify/cors`, `@phosphor-icons/react`, `@playwright/test`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-react`, `npm-run-all`, `tsx`, `typescript`, `typescript-eslint`, `wait-port`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alan345/AI-Fullstack-SaaS-Boilerplate.git
cd AI-Fullstack-SaaS-Boilerplate
git checkout 1cd3b3ac226592595ac0e626a676ac81efcb8919
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
