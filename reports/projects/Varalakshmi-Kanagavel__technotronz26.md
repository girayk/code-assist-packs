# Varalakshmi-Kanagavel/technotronz26

The scan reported no problems. 44 of the 583 checks stayed open.

| | |
|---|---|
| Project | [Varalakshmi-Kanagavel/technotronz26](https://github.com/Varalakshmi-Kanagavel/technotronz26) |
| Commit | [`5d1fcc4`](https://github.com/Varalakshmi-Kanagavel/technotronz26/tree/5d1fcc4a1a1a91eecba2fa43e4659dba26527546) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 583 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 208 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 331 | The rule does not concern this place or the installed version |
| **Total** | **583** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Varalakshmi-Kanagavel__technotronz26.csv](Varalakshmi-Kanagavel__technotronz26.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 19 | Another function builds it. |
| The call cannot be followed | 19 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 3 | It comes from other components or from a condition. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [lib/jwt.ts:21](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/lib/jwt.ts#L21) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [lib/jwt.ts:32](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/lib/jwt.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-004` | [lib/jwt.ts:32](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/lib/jwt.ts#L32) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `NEXT-FETCH-001` | [app/events/\[id\]/page.tsx:1](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/events/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 5 | `NEXT-HANDLER-001` | [app/api/auth/forgot-password/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/forgot-password/route.ts#L8) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/login/route.ts#L7) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:49](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/logout/route.ts#L49) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:63](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/logout/route.ts#L63) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [app/api/auth/register/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/register/route.ts#L8) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/auth/reset-password/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/reset-password/route.ts#L7) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/auth/session/route.ts:21](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/session/route.ts#L21) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/payment/check-status/route.ts:11](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/check-status/route.ts#L11) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/payment/create/route.ts:19](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/create/route.ts#L19) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/payment/verify/route.ts:104](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/verify/route.ts#L104) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/payment/verify/route.ts:137](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/verify/route.ts#L137) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/test-crypto/route.ts:6](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/test-crypto/route.ts#L6) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/test-decrypt/route.ts:9](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/test-decrypt/route.ts#L9) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/user/complete-registration/route.ts:17](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/complete-registration/route.ts#L17) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/user/me/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/me/route.ts#L8) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/user/payment-status/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/payment-status/route.ts#L7) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/user/register-event/route.ts:12](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/register-event/route.ts#L12) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/user/register-workshop/route.ts:11](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/register-workshop/route.ts#L11) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/user/update-payment/route.ts:14](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/update-payment/route.ts#L14) | Unresolved result flow for PATCH |
| 24 | `NEXT-ISR-001` | [app/api/auth/forgot-password/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/forgot-password/route.ts#L8) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/login/route.ts#L7) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:49](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/logout/route.ts#L49) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:63](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/logout/route.ts#L63) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [app/api/auth/register/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/register/route.ts#L8) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [app/api/auth/reset-password/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/reset-password/route.ts#L7) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [app/api/auth/session/route.ts:21](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/auth/session/route.ts#L21) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [app/api/payment/check-status/route.ts:11](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/check-status/route.ts#L11) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [app/api/payment/create/route.ts:19](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/create/route.ts#L19) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [app/api/payment/verify/route.ts:104](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/verify/route.ts#L104) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [app/api/payment/verify/route.ts:137](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/payment/verify/route.ts#L137) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [app/api/test-crypto/route.ts:6](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/test-crypto/route.ts#L6) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [app/api/test-decrypt/route.ts:9](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/test-decrypt/route.ts#L9) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [app/api/user/complete-registration/route.ts:17](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/complete-registration/route.ts#L17) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [app/api/user/me/route.ts:8](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/me/route.ts#L8) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [app/api/user/payment-status/route.ts:7](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/payment-status/route.ts#L7) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [app/api/user/register-event/route.ts:12](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/register-event/route.ts#L12) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/user/register-workshop/route.ts:11](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/register-workshop/route.ts#L11) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [app/api/user/update-payment/route.ts:14](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/api/user/update-payment/route.ts#L14) | Unsupported invocation path |
| 43 | `NEXT-RSC-001` | [app/events/\[id\]/page.tsx:1](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/events/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 44 | `NEXT-SCRIPT-001` | [app/events/\[id\]/page.tsx:1](https://github.com/Varalakshmi-Kanagavel/technotronz26/blob/5d1fcc4a1a1a91eecba2fa43e4659dba26527546/app/events/%5Bid%5D/page.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.7 | 0 | 142 | 41 | 301 |
| `react` | 19.2.0 | 0 | 52 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 21 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 3 | 5 |
| `react-hook-form` | 7.69.0 | 0 | 5 | 0 | 0 |
| `mongoose` | 8.21.0 | 0 | 0 | 0 | 4 |
| `jose` | 6.1.3 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `nodemailer` | 7.0.12 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **208** | **44** | **331** |

<details>
<summary>Results by rule (61 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 96 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 96 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 26 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 1 | 13 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 19 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 19 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 16 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 31 | 1 | 13 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 19 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 34 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 14 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 5 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 14 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.21.0 (rules cover 9.x), `nodemailer` 7.0.12 (rules cover 10.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/bcrypt`, `@types/jsonwebtoken`, `@types/mongoose`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `autoprefixer`, `bcrypt`, `class-variance-authority`, `clsx`, `cmdk`, `embla-carousel-react`, `input-otp`, `lucide-react`, `mongodb`, `next-themes`, `postcss`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Varalakshmi-Kanagavel/technotronz26.git
cd technotronz26
git checkout 5d1fcc4a1a1a91eecba2fa43e4659dba26527546
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
