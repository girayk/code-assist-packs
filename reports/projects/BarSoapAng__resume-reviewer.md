# BarSoapAng/resume-reviewer

The scan reported no problems. 47 of the 214 checks stayed open.

| | |
|---|---|
| Project | [BarSoapAng/resume-reviewer](https://github.com/BarSoapAng/resume-reviewer) |
| Commit | [`5a28c04`](https://github.com/BarSoapAng/resume-reviewer/tree/5a28c04fcca514754ba0a70cbad3ae17d8f78246) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 103 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 214 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 110 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 57 | The rule does not concern this place or the installed version |
| **Total** | **214** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BarSoapAng__resume-reviewer.csv](BarSoapAng__resume-reviewer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [services/api/src/app.ts:58](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L58) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [services/api/src/app.ts:95](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L95) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [services/api/src/app.ts:101](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L101) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [services/api/src/app.ts:107](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L107) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [services/api/src/app.ts:115](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L115) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [services/api/src/app.ts:123](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L123) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [services/api/src/app.ts:131](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L131) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [services/api/src/app.ts:138](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L138) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [services/api/src/app.ts:147](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L147) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [services/api/src/app.ts:166](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L166) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [services/api/src/app.ts:174](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L174) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [services/api/src/app.ts:192](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L192) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [services/api/src/app.ts:202](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L202) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [services/api/src/app.ts:209](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L209) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [services/api/src/app.ts:217](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L217) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [services/api/src/app.ts:222](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L222) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-016` | [services/api/src/app.ts:58](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L58) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [services/api/src/app.ts:95](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L95) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [services/api/src/app.ts:101](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L101) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [services/api/src/app.ts:107](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L107) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [services/api/src/app.ts:115](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L115) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [services/api/src/app.ts:123](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L123) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [services/api/src/app.ts:131](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L131) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [services/api/src/app.ts:138](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L138) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [services/api/src/app.ts:147](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L147) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [services/api/src/app.ts:166](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L166) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [services/api/src/app.ts:174](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L174) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [services/api/src/app.ts:192](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L192) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [services/api/src/app.ts:202](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L202) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-016` | [services/api/src/app.ts:209](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L209) | Cannot verify fastify#default bodyLimit |
| 31 | `FASTIFY-016` | [services/api/src/app.ts:217](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L217) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [services/api/src/app.ts:222](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L222) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-021` | [services/api/src/app.ts:58](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L58) | Cannot verify fastify#default schema.body |
| 34 | `FASTIFY-021` | [services/api/src/app.ts:107](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L107) | Cannot verify fastify#default schema.body |
| 35 | `FASTIFY-021` | [services/api/src/app.ts:123](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L123) | Cannot verify fastify#default schema.body |
| 36 | `FASTIFY-021` | [services/api/src/app.ts:166](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L166) | Cannot verify fastify#default schema.body |
| 37 | `FASTIFY-021` | [services/api/src/app.ts:217](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/app.ts#L217) | Cannot verify fastify#default schema.body |
| 38 | `REACT-DOM-003` | [src/components/workspace/WorkspaceHeader.tsx:63](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/src/components/workspace/WorkspaceHeader.tsx#L63) | A condition decides whether react-dom#createPortal runs |
| 39 | `STRIPE-002` | [services/api/src/stripe.ts:6](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/stripe.ts#L6) | Unresolved argument of stripe#default |
| 40 | `STRIPE-011` | [services/api/src/stripe.ts:26](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/stripe.ts#L26) | Unresolved argument of stripe#default |
| 41 | `STRIPE-012` | [services/api/src/stripe.ts:26](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/stripe.ts#L26) | Unresolved argument of stripe#default |
| 42 | `STRIPE-013` | [services/api/src/stripe.ts:26](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/stripe.ts#L26) | Unresolved argument of stripe#default |
| 43 | `SUPABASE-002` | [services/api/src/auth.ts:5](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/auth.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |
| 44 | `SUPABASE-002` | [src/lib/supabase.ts:7](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/src/lib/supabase.ts#L7) | A condition decides whether @supabase/supabase-js#createClient runs |
| 45 | `SUPABASE-003` | [services/api/src/auth.ts:5](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/services/api/src/auth.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |
| 46 | `SUPABASE-003` | [src/lib/supabase.ts:7](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/src/lib/supabase.ts#L7) | A condition decides whether @supabase/supabase-js#createClient runs |
| 47 | `SUPABASE-006` | [src/lib/supabase.ts:7](https://github.com/BarSoapAng/resume-reviewer/blob/5a28c04fcca514754ba0a70cbad3ae17d8f78246/src/lib/supabase.ts#L7) | A condition decides whether @supabase/supabase-js#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.4 | 0 | 2 | 37 | 32 |
| `zod` | 4.6.4 | 0 | 50 | 0 | 0 |
| `react` | 19.3.0 | 0 | 37 | 0 | 0 |
| `stripe` | 23.1.0 | 0 | 7 | 4 | 4 |
| `vitest` | 3.2.7, 4.1.11 | 0 | 0 | 0 | 15 |
| `drizzle-orm` | 0.45.2 | 0 | 12 | 0 | 0 |
| `@supabase/supabase-js` | 2.109.0, 2.57.4 | 0 | 1 | 5 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.3.0 | 0 | 1 | 1 | 0 |
| `openai` | 6.49.0 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **110** | **47** | **57** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 16 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 16 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 16 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 16 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 5 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 1 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 2 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 2 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 28 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `openai` 6.49.0 (rules cover 7.x), `vite` 7.3.6 (rules cover 8.x), `vitest` 3.2.7, 4.1.11 (rules cover 5.x).
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/legacy-modes`, `@codemirror/lint`, `@codemirror/search`, `@eslint/js`, `@fastify/cors`, `@playwright/test`, `@types/node`, `@types/react`, `@types/react-dom`, `@uiw/react-codemirror`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `postgres`, `react-icons`, `react-resizable-panels`, `styled-components`, `tsx`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BarSoapAng/resume-reviewer.git
cd resume-reviewer
git checkout 5a28c04fcca514754ba0a70cbad3ae17d8f78246
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
