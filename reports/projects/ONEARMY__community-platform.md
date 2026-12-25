# ONEARMY/community-platform

The scan reported no problems. 34 of the 2,759 checks stayed open.

| | |
|---|---|
| Project | [ONEARMY/community-platform](https://github.com/ONEARMY/community-platform) |
| Commit | [`2979cc4`](https://github.com/ONEARMY/community-platform/tree/2979cc455514a4356e313080c3d6828e4cb3a439) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,396 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,759 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,391 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 334 | The rule does not concern this place or the installed version |
| **Total** | **2,759** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ONEARMY__community-platform.csv](ONEARMY__community-platform.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/ui/display-date.tsx:66](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/components/ui/display-date.tsx#L66) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/pages/User/content/ProfileHeader.tsx:112](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/pages/User/content/ProfileHeader.tsx#L112) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/pages/common/Comments/CommentItem.tsx:304](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/pages/common/Comments/CommentItem.tsx#L304) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-015` | [src/components/ui/display-date.tsx:84](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/components/ui/display-date.tsx#L84) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [src/components/ui/display-date.tsx:86](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/components/ui/display-date.tsx#L86) | A condition decides whether date-fns#formatDistanceToNow runs |
| 6 | `DATEFNS-015` | [src/pages/Research/Content/ResearchListItem.tsx:44](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/pages/Research/Content/ResearchListItem.tsx#L44) | A condition decides whether date-fns#formatDistanceToNow runs |
| 7 | `DATEFNS-015` | [src/pages/User/content/ProfileHeader.tsx:99](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/pages/User/content/ProfileHeader.tsx#L99) | A condition decides whether date-fns#formatDistanceToNow runs |
| 8 | `JWT-002` | [packages/cypress/cypress.config.ts:65](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/packages/cypress/cypress.config.ts#L65) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [src/utils/rolesCookie.server.ts:18](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/rolesCookie.server.ts#L18) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [src/utils/tokens.server.ts:7](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/tokens.server.ts#L7) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-002` | [src/utils/tokens.server.ts:42](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/tokens.server.ts#L42) | Unresolved argument of jsonwebtoken#default.sign |
| 12 | `JWT-003` | [src/utils/rolesCookie.server.ts:41](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/rolesCookie.server.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-003` | [src/utils/tokens.server.ts:17](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/tokens.server.ts#L17) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [src/utils/rolesCookie.server.ts:41](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/rolesCookie.server.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-004` | [src/utils/tokens.server.ts:17](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/utils/tokens.server.ts#L17) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `PG-011` | [seed.config.ts:7](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/seed.config.ts#L7) | Cannot verify pg#Client sslnegotiation |
| 17 | `PG-011` | [seed.ts:583](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/seed.ts#L583) | Cannot verify pg#Client sslnegotiation |
| 18 | `REACT-002` | [packages/components/src/ContentStatistics/ContentStatistics.tsx:39](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/packages/components/src/ContentStatistics/ContentStatistics.tsx#L39) | A condition decides whether react#cloneElement runs |
| 19 | `RESEND-004` | [src/.server/resend.ts:21](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/.server/resend.ts#L21) | Unresolved argument of resend#Resend |
| 20 | `RESEND-004` | [src/.server/resend.ts:45](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/.server/resend.ts#L45) | Unresolved argument of resend#Resend |
| 21 | `RESEND-004` | [supabase/functions/send-email/index.ts:22](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/supabase/functions/send-email/index.ts#L22) | Unresolved argument of resend#Resend |
| 22 | `STRIPE-002` | [scripts/backfill-stripe-subscriptions.ts:12](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/scripts/backfill-stripe-subscriptions.ts#L12) | Unresolved argument of stripe#default |
| 23 | `STRIPE-002` | [src/services/stripeService.server.ts:127](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/services/stripeService.server.ts#L127) | Unresolved argument of stripe#default |
| 24 | `SUPABASE-002` | [src/repository/supabaseAdmin.server.ts:8](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/repository/supabaseAdmin.server.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 25 | `SUPABASE-003` | [src/repository/supabaseAdmin.server.ts:8](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/src/repository/supabaseAdmin.server.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 26 | `TLR-005` | [packages/components/src/test/utils.tsx:9](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/packages/components/src/test/utils.tsx#L9) | Cannot verify @testing-library/react#render onUncaughtError |
| 27 | `TLR-007` | [packages/components/src/test/utils.tsx:9](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/packages/components/src/test/utils.tsx#L9) | Cannot verify @testing-library/react#render legacyRoot |
| 28 | `TLR-014` | [packages/components/src/test/utils.tsx:9](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/packages/components/src/test/utils.tsx#L9) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 29 | `VITE-001` | [.storybook/main.ts:45](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/.storybook/main.ts#L45) | Unresolved argument of vite#mergeConfig |
| 30 | `VITE-REACT-002` | [vite.config.ts:63](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/vite.config.ts#L63) | A condition decides whether @vitejs/plugin-react#default runs |
| 31 | `VITE-REACT-003` | [vite.config.ts:63](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/vite.config.ts#L63) | A condition decides whether @vitejs/plugin-react#default runs |
| 32 | `VITE-REACT-004` | [vite.config.ts:63](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/vite.config.ts#L63) | A condition decides whether @vitejs/plugin-react#default runs |
| 33 | `VITE-REACT-006` | [vite.config.ts:63](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/vite.config.ts#L63) | A condition decides whether @vitejs/plugin-react#default runs |
| 34 | `VITE-REACT-007` | [vite.config.ts:63](https://github.com/ONEARMY/community-platform/blob/2979cc455514a4356e313080c3d6828e4cb3a439/vite.config.ts#L63) | A condition decides whether @vitejs/plugin-react#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.0 | 0 | 1,147 | 3 | 3 |
| `@testing-library/user-event` | 14.6.1 | 0 | 624 | 0 | 1 |
| `vitest` | 5.0.1 | 0 | 539 | 0 | 1 |
| `react-router` | 7.18.2 | 0 | 0 | 0 | 277 |
| `jsonwebtoken` | 9.0.3 | 0 | 30 | 8 | 35 |
| `react` | 19.2.1 | 0 | 18 | 1 | 0 |
| `pg` | 8.21.0 | 0 | 9 | 2 | 4 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 5 | 4 |
| `stripe` | 23.0.0 | 0 | 4 | 2 | 5 |
| `@supabase/supabase-js` | 2.108.2 | 0 | 7 | 2 | 1 |
| `resend` | 6.14.0 | 0 | 5 | 3 | 1 |
| `date-fns` | 4.4.0 | 0 | 1 | 7 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 1 | 1 |
| `yup` | 1.7.1 | 0 | 2 | 0 | 0 |
| `hono` | 4.13.5 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,391** | **34** | **334** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 3 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 4 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 7 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 3 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 6 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 6 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 6 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 6 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 0 | 0 | 1 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 10 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 0 | 23 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 0 | 56 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 0 | 0 | 127 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 0 | 23 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 0 | 0 | 23 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 0 | 0 | 23 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 0 | 0 | 1 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 0 | 0 | 1 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-003`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 3 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 2 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 2 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 2 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 2 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 301 | 0 | 2 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 302 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 164 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 78 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 302 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 91 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 11 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 0 | 0 | 1 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 83 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 22 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 102 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 73 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 9 | 0 | 0 |
| [`TLUE-014`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | 0 | 5 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 55 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 55 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 83 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 7 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 46 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 149 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 51 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 287 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.5 (rules cover 5.x), `react-router` 7.18.2 (rules cover 8.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 117 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@emotion/cache`, `@emotion/react`, `@emotion/server`, `@emotion/styled`, `@faker-js/faker`, `@fontsource-variable/geist`, `@hono/node-server`, `@react-router/dev`, `@react-router/fs-routes`, `@react-spring/web`, `@semantic-release/changelog`, `@semantic-release/git`, `@sentry/react`, `@sentry/react-router`, `@shadcn/lint`, `@snaplet/copycat`, `@snaplet/seed`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-links`, `@storybook/react`, `@storybook/react-vite`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@supabase/ssr`, `@supabase/storage-js`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@theme-ui/components`, `@theme-ui/core`, `@tiptap/core`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-align`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/bun`, `@types/jsonwebtoken`, `@types/leaflet`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-leaflet`, `@types/react-leaflet-markercluster`, `@types/styled-system`, `@types/wait-on`, `all-contributors-cli`, `canvas-confetti`, `class-variance-authority`, `clsx`, `countries-list`, `country-to-iso`, `cross-env`, `cypress`, `cypress-circleci-reporter`, `dateformat`, `dotenv`, `final-form`, `final-form-arrays`, `husky`, `isbot`, `jsdom`, `keyv`, `leaflet`, `leaflet.markercluster`, `linkify-react`, `linkifyjs`, `lint-staged`, `lucide-react`, `maxmind`, `mobx`, `mobx-react`, `mocha`, `oxlint`, `photoswipe`, `react-country-flag`, `react-email`, `react-final-form`, `react-final-form-arrays`, `react-ga4`, `react-highlight-words`, `react-horizontal-scrolling-menu`, `react-icons`, `react-leaflet`, `react-leaflet-markercluster`, `react-player`, `react-select`, `react-tooltip`, `recharts`, `remix-utils`, `shadcn`, `sharp`, `sonner`, `storybook`, `styled-system`, `supabase`, `tailwind-merge`, `theme-ui`, `tslog`, `tsx`, `tw-animate-css`, `typescript`, `use-debounce`, `vite-plugin-env-compatible`, `vite-plugin-pwa`, `vite-plugin-svgr`, `vite-tsconfig-paths`, `wait-on`, `workbox-window`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ONEARMY/community-platform.git
cd community-platform
git checkout 2979cc455514a4356e313080c3d6828e4cb3a439
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
