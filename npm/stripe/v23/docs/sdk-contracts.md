# stripe v23 — SDK & API contract inventory (engine-independent)

Pinned: **stripe 23.4.0**, upstream `stripe/stripe-node` @
`56bd3cdbdfb4ea89d9f178735d931888844fcc90` (tag `v23.4.0`).

This is a complete, engine-independent inventory of real static/runtime/API
contracts and breaking changes (v18–v23 CHANGELOG + source throw sites + removed
parameters/methods). It is written for the engine team to implement checks in
parallel and for AI agents to avoid real bugs. **No rule here was dropped or
censored because of what the current AST engine supports.** Every permalink was
verified against the clone at the pinned SHA (line anchors in range) and every
docs URL fetched live (HTTP 200).

Severity legend: **throw** = synchronous runtime exception; **API** = server-side
4xx rejection; **type** = TypeScript compile-time error after upgrade;
**behavior** = silent behavior change; **removed** = symbol no longer exists.

| # | Contract / Bug | Real code pattern | Why it fails / Severity | Pinned upstream source / test / docs |
| --- | --- | --- | --- | --- |
| 1 | Constructor requires key or authenticator | `new Stripe()` / `new Stripe(null)` | throw: `Neither apiKey nor config.authenticator provided` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1359-L1369 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/stripe.spec.ts#L146-L150 |
| 2 | Can't pass both apiKey and authenticator | `new Stripe('sk_...', { authenticator })` | throw: `Can't specify both apiKey and authenticator` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/stripe.spec.ts#L154-L160 |
| 3 | Authenticator-only construction is valid | `new Stripe(null, { authenticator })` | valid (NOT a bug) — guard missing-key checks against this | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/stripe.spec.ts#L162-L169 |
| 4 | Config must be object or apiVersion string | `new Stripe(key, 123)` / `new Stripe(key, ['2019-12-12'])` | throw: `Config must either be an object or a string` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1602-L1604 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/stripe.spec.ts#L34-L52 |
| 5 | Unknown config keys rejected | `new Stripe(key, { foo: 'bar' })` | throw: `Config object may only contain the following: ...` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1613-L1624 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/stripe.spec.ts#L54-L72 |
| 6 | appInfo must be an object | `new Stripe(key, { appInfo: 'x' })` | throw: `AppInfo must be an object.` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1381 |
| 7 | Can't pass both stripeAccount and stripeContext | `stripe.customers.create(params, { stripeAccount, stripeContext })` | throw: `Can't specify both stripeAccount and stripeContext.` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L222-L223 |
| 8 | autoPagingToArray requires limit | `stripe.customers.list().autoPagingToArray()` | throw: `You must pass a \`limit\` option to autoPagingToArray` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/autoPagination.ts#L490-L495 |
| 9 | autoPagingToArray limit cap 10000 | `.autoPagingToArray({ limit: 50000 })` | throw: `You cannot specify a limit of more than 10,000 items` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/autoPagination.ts#L496-L500 |
| 10 | constructEvent falsy payload | `stripe.webhooks.constructEvent('', sig, secret)` | throw: `No webhook payload was provided.` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/Webhook.spec.ts#L190-L203 |
| 11 | constructEvent array header | `constructEvent(payload, [sig], secret)` | throw: `An array was passed as a header...` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L385 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/Webhook.spec.ts#L205-L216 |
| 12 | constructEvent null/empty header | `constructEvent(payload, '', secret)` | throw: `No stripe-signature header value was provided.` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L404-L412 |
| 13 | constructEvent blank/nullish secret | `constructEvent(payload, sig, '')` | throw: `No webhook secret value was provided. It should start with \`whsec_\`` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L568-L570 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/test/Webhook.spec.ts#L738-L768 |
| 14 | constructEvent pre-parsed JSON object payload | `constructEvent(req.body /*object*/, sig, secret)` | throw: `Webhook payload must be provided as a string or a Buffer` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L624-L632 |
| 15 | Thin event passed to constructEvent | `constructEvent(thinEventBody, sig, secret)` | throw: `You passed a thin event notification to a function that expects a webhook` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L143-L148 |
| 16 | v1 snapshot event passed to EventNotification handler | `handler(v1EventBody, sig, secret)` | throw: `You passed a v1 Event to a method that expects a thin event notification` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1654-L1658 |
| 17 | EventNotificationHandler blank webhookSecret | `new StripeEventNotificationHandler(client, '', cb)` | throw: `webhookSecret must be a non-empty string` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/StripeEventNotificationHandler.ts#L625-L627 |
| 18 | Removed static Stripe.constructEventWithoutVerification (v23) | `Stripe.constructEventWithoutVerification(payload)` | removed → TypeError; use `stripe.webhooks.constructEventWithoutVerification` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L305-L307 |
| 19 | payment_method_types removed from create/update/confirm (v23) | `const s = new Stripe(k); s.paymentIntents.create({ payment_method_types: ['card'] })` | type: param removed from PI/SI/Checkout SessionCreate/Update/Confirm params. Create intents with automatic_payment_methods and leave the parameter out for Checkout Sessions; update and confirm do not accept automatic_payment_methods | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355 |
| 20 | Callbacks removed from API methods (v22) | `stripe.customers.create(params, (err, c) => {})` | removed: use async/await; callback arg no longer supported | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L855-L860 |
| 21 | Plain API key as function arg removed (v22) | `stripe.customers.create(params, 'sk_...')` | removed: per-request key must be `RequestOptions.apiKey` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L857-L858 |
| 22 | params/options no longer mixed (v22) | `stripe.customers.create({ ...params, ...options })` | removed: RequestParams first, RequestOptions second; pass `undefined` for options-only | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L859-L859 |
| 23 | Per-request host override removed (v22) | `stripe.customers.create(params, { host: 'example.com' })` | removed: set `host` in client config (`new Stripe(key, { host })`) | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L833-L854 |
| 24 | decimal_string fields now Stripe.Decimal (v22) | `price.unit_amount_decimal.startsWith(...)` | type: string → Stripe.Decimal; use `Decimal.from('1.23')` / `.toString()` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L892-L905 |
| 25 | V2.Event resources moved to V2.Core.Events (v21) | `Stripe.V2.Event` / `stripe.v2.events` | type/removed: use `Stripe.V2.Core.Event` / `V2.Core.Events` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1176-L1181 |
| 26 | ErrorType export removed (v23) | `import { ErrorType } from 'stripe'` | removed: use `stripe.errors` (type + value) | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L310-L312 |
| 27 | V1-only fields removed from V2 list types (v23) | `v2List.object` / `.has_more` / `.url` | type: fields removed from `Stripe.V2List<T>` (never populated) | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L302-L304 |
| 28 | Incomplete response bodies → connection error (v23) | catching `StripeAPIError` for stalled bodies | behavior: now throws `StripeConnectionError` instead of `StripeAPIError` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L313-L315 |
| 29 | verifyHeader tolerance default + 0 semantics (v23) | `verifyHeader(payload, header, secret)` / `constructEvent(..., 0)` | behavior: omitted tolerance now defaults to DEFAULT_TOLERANCE; passing 0 now skips tolerance | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L320-L323 |
| 30 | Node 18 dropped (v23), min Node 20 | running on Node 18 | removed support: `engines.node: ">=20"` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L317-L319 · https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26 |
| 31 | Node 16 dropped (v22) | running on Node 16 | removed support | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L888-L888 |
| 32 | Node <16 dropped (v21) | running on Node 14 | removed support | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1182-L1182 |
| 33 | Legacy Usage Records removed (v18) | `stripe.subscriptionItems.createUsageRecord(siId, {...})` | removed: use Billing Meters `billing.meterEvents.create` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1414-L1416 · https://docs.stripe.com/api/billing/meter-event/create |
| 34 | Invoice.retrieveUpcoming/listUpcomingLines removed (v18) | `stripe.invoices.retrieveUpcoming(...)` | removed: use `invoices.createPreview` | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1415-L1415 · https://docs.stripe.com/api/invoices/create_preview |
| 35 | Charges API is legacy | `stripe.charges.create({ amount, currency, source })` | behavior: legacy flow; no SCA/lifecycle; use PaymentIntents/Checkout | https://docs.stripe.com/payments/charges-api |
| 36 | apiVersion defaults to release-time pin | `new Stripe(key)` (no apiVersion) | behavior: uses latest version at time of release; pin explicitly | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/README.md#L248-L250 · https://docs.stripe.com/api/versioning |
| 37 | maxNetworkRetries default | `new Stripe(key)` | behavior: default retries = 2 in the code (the README table says 1); tune for transient failures | https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/platform/PlatformFunctions.ts#L93-L95 |
| 38 | Idempotency keys expire ~24h | reusing an idempotencyKey days later | behavior: keys removed after >=24h; reuse treated as new request | https://docs.stripe.com/api/idempotent_requests |
| 39 | Meter event timestamp window | `billing.meterEvents.create({ timestamp: old })` | API: must be within past 35 days / +5 minutes | https://docs.stripe.com/api/billing/meter-event/create |
| 40 | Meter event identifier uniqueness | retrying meterEvents.create without identifier | behavior: identifier dedupes within rolling window; omitted = generated | https://docs.stripe.com/api/billing/meter-event/create |

## Notes for the engine team

- Rows 1–17 are synchronous runtime throws with paired upstream tests where
  cited; they are the highest-value deterministic checks.
- Rows 18–34 are removals/breaking changes across v18–v23; many are type-level
  (compile-time) rather than runtime, so a checker should distinguish "removed
  symbol" (definite) from "changed type" (needs type context).
- Row 3 is a **valid** pattern that naive missing-key checks would false-positive
  on; any key check must allow `config.authenticator`.
- Instance receivers (`const s = new Stripe(k); s.webhooks.constructEvent(...)`,
  `s.paymentIntents.create(...)`) are valid runtime code. Whether the current AST
  engine resolves them is an engine capability question tracked separately in
  [evidence.md](evidence.md) (Engine Gaps); it does **not** change the truth of
  these contracts.