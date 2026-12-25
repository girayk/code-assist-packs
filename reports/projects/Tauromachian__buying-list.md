# Tauromachian/buying-list

The scan reported no problems. 59 of the 591 checks stayed open.

| | |
|---|---|
| Project | [Tauromachian/buying-list](https://github.com/Tauromachian/buying-list) |
| Commit | [`be6f22f`](https://github.com/Tauromachian/buying-list/tree/be6f22f776504b592934670632288361a672919d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 591 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 173 | The code follows the rule |
| Open | 59 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 359 | The rule does not concern this place or the installed version |
| **Total** | **591** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Tauromachian__buying-list.csv](Tauromachian__buying-list.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 20 | Another function builds it. |
| The call cannot be followed | 20 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **59** | |

<details>
<summary>All 59 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [utils/jwt.ts:26](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/utils/jwt.ts#L26) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [app/api/auth/logout/route.ts:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/logout/route.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-003` | [app/api/auth/refresh/route.tsx:29](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/refresh/route.tsx#L29) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 5 | `JWT-003` | [utils/jwt.ts:49](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/utils/jwt.ts#L49) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [app/api/auth/logout/route.ts:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/logout/route.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [app/api/auth/refresh/route.tsx:29](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/refresh/route.tsx#L29) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 9 | `JWT-004` | [utils/jwt.ts:49](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/utils/jwt.ts#L49) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-009` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 11 | `JWT-010` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 12 | `JWT-013` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 13 | `JWT-014` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 14 | `JWT-016` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 15 | `JWT-017` | [proxy.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/proxy.ts#L30) | A condition decides whether jsonwebtoken#verify runs |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/login/route.ts#L21) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:14](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/logout/route.ts#L14) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/auth/refresh/route.tsx:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/refresh/route.tsx#L21) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/groups/\[id\]/route.ts:9](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 20 | `NEXT-HANDLER-001` | [app/api/groups/\[id\]/route.ts:61](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/route.ts#L61) | Unresolved result flow for DELETE |
| 21 | `NEXT-HANDLER-001` | [app/api/groups/\[id\]/users/\[userId\]/route.ts:7](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/%5BuserId%5D/route.ts#L7) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [app/api/groups/\[id\]/users/route.ts:6](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/route.ts#L6) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/groups/\[id\]/users/route.ts:22](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/route.ts#L22) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/groups/route.ts:8](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/route.ts#L8) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/groups/route.ts:23](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/route.ts#L23) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/items/\[id\]/route.ts:22](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/%5Bid%5D/route.ts#L22) | Unresolved result flow for DELETE |
| 27 | `NEXT-HANDLER-001` | [app/api/items/\[id\]/route.ts:46](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/%5Bid%5D/route.ts#L46) | Unresolved result flow for PATCH |
| 28 | `NEXT-HANDLER-001` | [app/api/items/route.ts:10](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/route.ts#L10) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [app/api/items/route.ts:74](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/route.ts#L74) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/lists/\[id\]/clone/route.ts:7](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/clone/route.ts#L7) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [app/api/lists/\[id\]/route.ts:9](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [app/api/lists/\[id\]/route.ts:32](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L32) | Unresolved result flow for PATCH |
| 33 | `NEXT-HANDLER-001` | [app/api/lists/\[id\]/route.ts:95](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L95) | Unresolved result flow for DELETE |
| 34 | `NEXT-HANDLER-001` | [app/api/lists/route.ts:10](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/route.ts#L10) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [app/api/lists/route.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/route.ts#L30) | Unresolved result flow for POST |
| 36 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/login/route.ts#L21) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:14](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/logout/route.ts#L14) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [app/api/auth/refresh/route.tsx:21](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/auth/refresh/route.tsx#L21) | Unresolved invocation target |
| 39 | `NEXT-ISR-001` | [app/api/groups/\[id\]/route.ts:9](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [app/api/groups/\[id\]/route.ts:61](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/route.ts#L61) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [app/api/groups/\[id\]/users/\[userId\]/route.ts:7](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/%5BuserId%5D/route.ts#L7) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [app/api/groups/\[id\]/users/route.ts:6](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/route.ts#L6) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [app/api/groups/\[id\]/users/route.ts:22](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/%5Bid%5D/users/route.ts#L22) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [app/api/groups/route.ts:8](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/route.ts#L8) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [app/api/groups/route.ts:23](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/groups/route.ts#L23) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [app/api/items/\[id\]/route.ts:22](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/%5Bid%5D/route.ts#L22) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [app/api/items/\[id\]/route.ts:46](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/%5Bid%5D/route.ts#L46) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [app/api/items/route.ts:10](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/route.ts#L10) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [app/api/items/route.ts:74](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/items/route.ts#L74) | Unsupported invocation expression |
| 50 | `NEXT-ISR-001` | [app/api/lists/\[id\]/clone/route.ts:7](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/clone/route.ts#L7) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [app/api/lists/\[id\]/route.ts:9](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [app/api/lists/\[id\]/route.ts:32](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L32) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [app/api/lists/\[id\]/route.ts:95](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/%5Bid%5D/route.ts#L95) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [app/api/lists/route.ts:10](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/route.ts#L10) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [app/api/lists/route.ts:30](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/api/lists/route.ts#L30) | Unresolved invocation target |
| 56 | `NEXT-LINK-001` | [app/(app)/layout.tsx:75](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/%28app%29/layout.tsx#L75) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [components/Breadcrumbs.tsx:16](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/components/Breadcrumbs.tsx#L16) | Cannot verify next/link#default href, as |
| 58 | `REACT-002` | [components/Menu.tsx:46](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/components/Menu.tsx#L46) | Unresolved argument of react#cloneElement |
| 59 | `TQ-QUERY-012` | [app/(app)/list/\[id\]/page.tsx:118](https://github.com/Tauromachian/buying-list/blob/be6f22f776504b592934670632288361a672919d/app/%28app%29/list/%5Bid%5D/page.tsx#L118) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 74 | 42 | 271 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 73 |
| `@tanstack/react-query` | 5.107.1 | 0 | 40 | 1 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 10 | 15 | 15 |
| `zod` | 4.6.7 | 0 | 25 | 0 | 0 |
| `react` | 19.2.8 | 0 | 20 | 1 | 0 |
| `zustand` | 5.0.16 | 0 | 4 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **173** | **59** | **359** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 57 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 5 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 3 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 102 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 17 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 102 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 20 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 20 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 27 | 0 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 20 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 20 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@iconify-json/mdi`, `@node-rs/argon2`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `iconify-icon`, `react-toastify`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Tauromachian/buying-list.git
cd buying-list
git checkout be6f22f776504b592934670632288361a672919d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
