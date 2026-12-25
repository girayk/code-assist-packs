# nissumoncode/ecocycle-server

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [nissumoncode/ecocycle-server](https://github.com/nissumoncode/ecocycle-server), "Smart Waste Collection & Recycling Platform Backend" |
| Commit | [`9ae4ed3`](https://github.com/nissumoncode/ecocycle-server/tree/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 473 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 417 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **473** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nissumoncode__ecocycle-server.csv](nissumoncode__ecocycle-server.csv).

## Findings

### 1. Warning: `MONGOOSE-009`, 5 places

| | |
|---|---|
| Rule | `MONGOOSE-009` ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114)) |
| Severity | Warning |
| Library | `mongoose` 9.13.6 |
| Review | Confirmed by reading the code |

**Problem.** The `new` and `returnOriginal` options of findOneAndUpdate(), findByIdAndUpdate() and findOneAndReplace() are deprecated since Mongoose 9.2.0 and print a runtime deprecation warning.

**Fix.** Use returnDocument: 'after' (previously new: true / returnOriginal: false) or returnDocument: 'before'.

<details>
<summary>All 5 places</summary>

- [src/modules/collections/collection.service.ts:343](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/collections/collection.service.ts#L343)
- [src/modules/notifications/notification.service.ts:73](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/notifications/notification.service.ts#L73)
- [src/modules/payments/payment.service.ts:149](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L149)
- [src/modules/payments/payment.service.ts:446](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L446)
- [src/modules/recycling/recycling.service.ts:171](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.service.ts#L171)

</details>

### 2. Warning: `MONGOOSE-011`, 1 place

| | |
|---|---|
| Rule | `MONGOOSE-011` ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612)) |
| Severity | Warning |
| Library | `mongoose` 9.13.6 |
| Review | Confirmed by reading the code |

**Problem.** Update pipelines (an array as the update argument) throw MongooseError 'Cannot pass an array to query updates unless the `updatePipeline` option is set.' unless updatePipeline is enabled per query or globally.

**Fix.** Pass an update document, or enable the pipeline explicitly with { updatePipeline: true } (or mongoose.set('updatePipeline', true)).

<details>
<summary>The place</summary>

- [src/modules/payments/payment.service.ts:149](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L149)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:22](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/lib/auth.ts#L22) | Cannot verify better-auth#betterAuth secret |
| 2 | `CORS-002` | [src/config/cors.ts:11](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/config/cors.ts#L11) | Cannot verify cors#default origin |
| 3 | `EXPRESS-005` | [src/app.ts:21](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L21) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [src/app.ts:43](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L43) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [src/app.ts:51](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L51) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-022` | [src/app.ts:28](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L28) | Unresolved argument of express#default |
| 7 | `EXPRESS-022` | [src/app.ts:29](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L29) | Unresolved argument of express#default |
| 8 | `EXPRESS-022` | [src/app.ts:32](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L32) | Unresolved argument of express#default |
| 9 | `EXPRESS-022` | [src/app.ts:35](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/app.ts#L35) | Unresolved argument of express#default |
| 10 | `EXPRESS-022` | [src/modules/contact/contact.route.ts:8](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/contact/contact.route.ts#L8) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/modules/operators/operator.route.ts:21](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/operators/operator.route.ts#L21) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/modules/operators/operator.route.ts:23](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/operators/operator.route.ts#L23) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/modules/payments/payment.route.ts:18](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.route.ts#L18) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/modules/recycling/recycling.route.ts:18](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.route.ts#L18) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/modules/recycling/recycling.route.ts:24](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.route.ts#L24) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/modules/recycling/recycling.route.ts:30](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.route.ts#L30) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/modules/recycling/recycling.route.ts:37](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.route.ts#L37) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/modules/requests/request.route.ts:18](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/requests/request.route.ts#L18) | Unresolved argument of express#Router |
| 19 | `MONGOOSE-006` | [src/modules/notifications/notification.service.ts:23](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/notifications/notification.service.ts#L23) | A condition decides whether mongoose#model runs |
| 20 | `MONGOOSE-006` | [src/modules/payments/payment.service.ts:240](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L240) | A condition decides whether mongoose#model runs |
| 21 | `MONGOOSE-006` | [src/modules/recycling/recycling.service.ts:28](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.service.ts#L28) | A condition decides whether mongoose#model runs |
| 22 | `MONGOOSE-006` | [src/modules/recycling/recycling.service.ts:124](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling/recycling.service.ts#L124) | A condition decides whether mongoose#model runs |
| 23 | `MONGOOSE-007` | [src/modules/areas/area.service.ts:114](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/areas/area.service.ts#L114) | A condition decides whether mongoose#model runs |
| 24 | `MONGOOSE-007` | [src/modules/categories/category.service.ts:140](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/categories/category.service.ts#L140) | A condition decides whether mongoose#model runs |
| 25 | `MONGOOSE-007` | [src/modules/payments/payment.service.ts:109](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L109) | A condition decides whether mongoose#model runs |
| 26 | `MONGOOSE-007` | [src/modules/payments/payment.service.ts:127](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L127) | A condition decides whether mongoose#model runs |
| 27 | `MONGOOSE-007` | [src/modules/payments/stripe-webhook.controller.ts:88](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L88) | A condition decides whether mongoose#model runs |
| 28 | `MONGOOSE-007` | [src/modules/payments/stripe-webhook.controller.ts:122](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L122) | A condition decides whether mongoose#model runs |
| 29 | `MONGOOSE-007` | [src/modules/payments/stripe-webhook.controller.ts:221](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L221) | A condition decides whether mongoose#model runs |
| 30 | `MONGOOSE-007` | [src/modules/payments/stripe-webhook.controller.ts:244](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L244) | A condition decides whether mongoose#model runs |
| 31 | `MONGOOSE-007` | [src/modules/recycling-centers/recycling-center.service.ts:126](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/recycling-centers/recycling-center.service.ts#L126) | A condition decides whether mongoose#model runs |
| 32 | `MONGOOSE-009` | [src/modules/notifications/notification.service.ts:23](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/notifications/notification.service.ts#L23) | A condition decides whether mongoose#model runs |
| 33 | `MONGOOSE-009` | [src/modules/payments/payment.service.ts:240](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L240) | A condition decides whether mongoose#model runs |
| 34 | `MONGOOSE-011` | [src/modules/notifications/notification.service.ts:23](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/notifications/notification.service.ts#L23) | A condition decides whether mongoose#model runs |
| 35 | `MONGOOSE-011` | [src/modules/payments/payment.service.ts:240](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/payment.service.ts#L240) | A condition decides whether mongoose#model runs |
| 36 | `MULTER-004` | [src/middlewares/upload.middleware.ts:18](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/middlewares/upload.middleware.ts#L18) | Cannot verify multer#default limits.fileSize |
| 37 | `MULTER-009` | [src/middlewares/upload.middleware.ts:18](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/middlewares/upload.middleware.ts#L18) | Cannot verify multer#default fileFilter |
| 38 | `STRIPE-002` | [src/config/stripe.ts:4](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/config/stripe.ts#L4) | Unresolved argument of stripe#default |
| 39 | `STRIPE-011` | [src/modules/payments/stripe-webhook.controller.ts:37](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L37) | Unresolved argument of stripe#default |
| 40 | `STRIPE-012` | [src/modules/payments/stripe-webhook.controller.ts:37](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L37) | Unresolved argument of stripe#default |
| 41 | `STRIPE-013` | [src/modules/payments/stripe-webhook.controller.ts:37](https://github.com/nissumoncode/ecocycle-server/blob/9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f/src/modules/payments/stripe-webhook.controller.ts#L37) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 9.13.6 | 6 | 234 | 17 | 0 |
| `zod` | 4.6.7 | 0 | 108 | 0 | 0 |
| `express` | 5.3.0 | 0 | 52 | 16 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `stripe` | 23.4.0 | 0 | 4 | 4 | 2 |
| `multer` | 2.5.0 | 0 | 6 | 2 | 0 |
| `better-auth` | 1.7.30 | 0 | 1 | 1 | 1 |
| `jose` | 6.3.1 | 0 | 2 | 0 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **417** | **41** | **9** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 41 | 13 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 24 | 4 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 74 | 9 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 113 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 5 | 0 | 2 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 15 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 1 | 6 | 2 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 76 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `cookie-parser`, `jsonwebtoken` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@types/bcryptjs`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/morgan`, `@types/multer`, `@types/node`, `bcryptjs`, `cloudinary`, `dotenv`, `express-rate-limit`, `mongodb`, `morgan`, `nodemon`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nissumoncode/ecocycle-server.git
cd ecocycle-server
git checkout 9ae4ed37aaeb550f7c7697cc3afdf64f9c663b2f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
