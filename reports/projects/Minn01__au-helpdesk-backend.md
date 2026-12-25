# Minn01/au-helpdesk-backend

The scan reported no problems. 48 of the 122 checks stayed open.

| | |
|---|---|
| Project | [Minn01/au-helpdesk-backend](https://github.com/Minn01/au-helpdesk-backend), "AU HelpDesk backend API" |
| Commit | [`4fe59ab`](https://github.com/Minn01/au-helpdesk-backend/tree/4fe59ab6c685e68ba388b1401517c91fd3dbeef2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 74 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 122 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 48 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **122** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Minn01__au-helpdesk-backend.csv](Minn01__au-helpdesk-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **48** | |

<details>
<summary>All 48 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/app.ts:46](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L46) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/app.ts:47](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L47) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/app.ts:56](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L56) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/app.ts:61](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L61) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [src/app.ts:66](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L66) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [src/app.ts:75](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/app.ts#L75) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-022` | [src/routes/admin.routes.ts:20](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L20) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/routes/admin.routes.ts:21](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L21) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/routes/admin.routes.ts:22](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L22) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/routes/admin.routes.ts:23](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L23) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/routes/admin.routes.ts:24](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L24) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/routes/admin.routes.ts:25](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L25) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/routes/admin.routes.ts:26](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L26) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/routes/admin.routes.ts:27](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L27) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/routes/admin.routes.ts:28](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L28) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/routes/admin.routes.ts:29](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L29) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/routes/admin.routes.ts:30](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/admin.routes.ts#L30) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/routes/auth.routes.ts:20](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/auth.routes.ts#L20) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-022` | [src/routes/auth.routes.ts:21](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/auth.routes.ts#L21) | A condition decides whether express#Router runs |
| 20 | `EXPRESS-022` | [src/routes/auth.routes.ts:23](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/auth.routes.ts#L23) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [src/routes/auth.routes.ts:24](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/auth.routes.ts#L24) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [src/routes/category.routes.ts:19](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/category.routes.ts#L19) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [src/routes/peer.routes.ts:10](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/peer.routes.ts#L10) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [src/routes/ticket.routes.ts:48](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L48) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [src/routes/ticket.routes.ts:49](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L49) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/routes/ticket.routes.ts:50](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L50) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [src/routes/ticket.routes.ts:51](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L51) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [src/routes/ticket.routes.ts:52](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L52) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/routes/ticket.routes.ts:53](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L53) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/routes/ticket.routes.ts:54](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L54) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/routes/ticket.routes.ts:55](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L55) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/routes/ticket.routes.ts:56](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L56) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/routes/ticket.routes.ts:57](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L57) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/routes/ticket.routes.ts:58](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L58) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/routes/ticket.routes.ts:59](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L59) | A condition decides whether express#Router runs |
| 36 | `EXPRESS-022` | [src/routes/ticket.routes.ts:60](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L60) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/routes/ticket.routes.ts:65](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L65) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/routes/ticket.routes.ts:70](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L70) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [src/routes/ticket.routes.ts:75](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L75) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [src/routes/ticket.routes.ts:76](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L76) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [src/routes/ticket.routes.ts:77](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/routes/ticket.routes.ts#L77) | Unresolved argument of express#Router |
| 42 | `JWT-002` | [src/auth/oauth-state.service.ts:29](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/auth/oauth-state.service.ts#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 43 | `JWT-002` | [src/auth/session.service.ts:18](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/auth/session.service.ts#L18) | Unresolved argument of jsonwebtoken#default.sign |
| 44 | `JWT-003` | [src/auth/oauth-state.service.ts:41](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/auth/oauth-state.service.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 45 | `JWT-003` | [src/auth/session.service.ts:29](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/auth/session.service.ts#L29) | Unresolved argument of jsonwebtoken#default.verify |
| 46 | `MULTER-004` | [src/middleware/attachment-upload.middleware.ts:10](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/middleware/attachment-upload.middleware.ts#L10) | Cannot verify multer#default limits.fileSize |
| 47 | `SUPABASE-002` | [src/storage/storage.service.ts:20](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/storage/storage.service.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 48 | `SUPABASE-003` | [src/storage/storage.service.ts:20](https://github.com/Minn01/au-helpdesk-backend/blob/4fe59ab6c685e68ba388b1401517c91fd3dbeef2/src/storage/storage.service.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 6 | 41 | 2 |
| `jsonwebtoken` | 9.0.3 | 0 | 24 | 4 | 4 |
| `@prisma/client` | 7.10.0 | 0 | 28 | 0 | 0 |
| `multer` | 2.3.0 | 0 | 7 | 1 | 0 |
| `@supabase/supabase-js` | 2.112.4 | 0 | 1 | 2 | 0 |
| `openai` | 7.7.0 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **68** | **48** | **6** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 6 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 35 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 2 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 4 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 4 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 4 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 4 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 4 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 4 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 4 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `cookie-parser`, `cors`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/identity`, `@azure/keyvault-secrets`, `@azure/msal-node`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/pg`, `dotenv`, `prettier`, `prisma`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Minn01/au-helpdesk-backend.git
cd au-helpdesk-backend
git checkout 4fe59ab6c685e68ba388b1401517c91fd3dbeef2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
