# stripe v23 evidence ledger

Pinned release: **stripe 23.4.0**. Upstream: `stripe/stripe-node`, tag `v23.4.0`,
peeled commit `56bd3cdbdfb4ea89d9f178735d931888844fcc90` (matches the npm
`gitHead`). All `blob/<SHA>` URLs below were checked against a clone at that exact
commit; line anchors are within the cited file's length. All `docs.stripe.com`
URLs were fetched live (HTTP 200) and the page text was checked against the claim.

## Deterministic rule evidence

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| STRIPE-001 | `package.json#L24-L26` (`engines.node: ">=20"`); `CHANGELOG.md#L317-L319` | — (manifest requirement) | Node 18 support dropped in 23.0.0; minimum Node 20. |
| STRIPE-002 | `src/stripe.core.ts#L1355-L1372` (`_setAuthenticator`) | `test/stripe.spec.ts#L146-L150` (`Stripe(null)` throws) | Reproduced. A missing or empty key throws `Neither apiKey nor config.authenticator provided`; `Stripe(null,{authenticator})` is valid (`test/stripe.spec.ts#L162-L169`). A key object, a number or `true` is not rejected by the constructor. |
| STRIPE-003 | `src/stripe.core.ts#L1590-L1627` (`_getPropsFromConfig`) | `test/stripe.spec.ts#L34-L52` | Reproduced. Config must be object or apiVersion string; `123`, `true` and `['2019-12-12']` throw `Config must either be an object or a string`. `0`, `false`, `''` and null work. |
| STRIPE-004 | `CHANGELOG.md#L305-L307` (removal entry) | — (explicit official removal; runtime `typeof Stripe.constructEventWithoutVerification === 'undefined'` confirmed in the published package) | Reproduced. `Stripe.constructEventWithoutVerification()` removed in 23.0.0 (`is not a function`); use `stripe.webhooks.constructEventWithoutVerification(payload)`. |
| STRIPE-005 | `src/Webhooks.ts#L387-L395` (`parseEventDetails` falsy payload) | `test/Webhook.spec.ts#L190-L203` (null/undefined/'' reject) | Reproduced. Empty payloads throw `No webhook payload was provided.`; a parsed JSON object, a number and a boolean throw `Webhook payload must be provided as a string or a Buffer`, also with a valid signature header (run with 23.4.0). A list that holds the raw text works and is accepted. Buffer payloads valid (`#L136-L149`). |
| STRIPE-006 | `src/Webhooks.ts#L381-L412` (array header + null/empty header) | `test/Webhook.spec.ts#L205-L216` (array header rejects) | Reproduced. Header must be a non-empty string/Uint8Array; arrays throw, null/'' throw `No stripe-signature header value was provided.`. |
| STRIPE-007 | `src/Webhooks.ts#L278-L283`; `src/utils.ts#L568-L570` (`isBlankWebhookSecret`) | `test/Webhook.spec.ts#L738-L768` (blank/nullish secrets reject) | Reproduced. Empty and nullish secrets throw `No webhook secret value was provided...`. Whitespace-padded secrets valid (`#L770-L780`). |
| STRIPE-008 (advisory) | `src/stripe.core.ts#L1363-L1365` | `test/stripe.spec.ts#L154-L160` | Both set throws `Can't specify both apiKey and authenticator`. An empty key with an authenticator works, and an authenticator that is undefined at run time works too. |
| STRIPE-009 | `src/stripe.core.ts#L964-L980`, `#L1613-L1624` | `test/stripe.spec.ts#L54-L72` | Reproduced. An unknown key throws `Config object may only contain the following: ...`. |
| STRIPE-010 | `src/stripe.core.ts#L1378-L1385` | — | Reproduced. A text, number or `true` throws `AppInfo must be an object.`; a list throws `AppInfo.name is required`. |
| STRIPE-011 | `src/Webhooks.ts#L387-L395` | `test/Webhook.spec.ts#L190-L203` | Reproduced. Same contract as STRIPE-005 on a client instance. |
| STRIPE-012 | `src/Webhooks.ts#L381-L412` | `test/Webhook.spec.ts#L205-L216` | Reproduced. Same contract as STRIPE-006 on a client instance. |
| STRIPE-013 | `src/Webhooks.ts#L278-L283` | `test/Webhook.spec.ts#L738-L768` | Reproduced. Same contract as STRIPE-007 on a client instance. |
| STRIPE-014 (advisory) | `src/autoPagination.ts#L490-L500` | — | A missing limit throws; a limit above 10000 throws. |
| STRIPE-015 | `src/utils.ts#L217-L225` | — | Reproduced for every listed `create` method: `Can't specify both stripeAccount and stripeContext.` |
| STRIPE-016 | `CHANGELOG.md#L1414-L1416` | — (removal) | Reproduced: `stripe.subscriptionItems.createUsageRecord is not a function`. |
| STRIPE-017 | `CHANGELOG.md#L1415-L1415` | — (removal) | Reproduced: `stripe.invoices.retrieveUpcoming is not a function`, and the same for `listUpcomingLines`. |
| STRIPE-018, STRIPE-019 (advisory) | `CHANGELOG.md#L355-L355` | — | Removed from the types. The SDK still sends the parameter; only the local API mock was run and it refused it, not the real API. |

Constructor signature reference: `src/stripe.core.ts#L1171-L1177`.
`constructEvent`/`constructEventAsync` bodies: `src/Webhooks.ts#L155-L188`, `#L190-L215`.

### How STRIPE-002 avoids the authenticator form

`Stripe(null, { authenticator })` is a valid, upstream-tested construction
(`test/stripe.spec.ts#L162-L169`). The rule therefore applies only when
`authenticator` is absent from the second argument
(`whenArg: { argument: 1, field: "authenticator", absent: true }`). It is
inapplicable when the option is present and `unknown` when the options cannot be read.
The build of an extensibility app needs no key, so the rule is inapplicable when the
project lists `@stripe/extensibility-sdk`.

## Best-practice source verification (live HTTP 200 + text checked)

| Claim | Verified page |
| --- | --- |
| Products + Prices catalog model; price change = create new + archive old; can't delete in-use products/prices; `unit_amount` immutable | `products-prices/how-products-and-prices-work` |
| Prices API replaces Plans API (backwards compatible) | `api/plans/object` |
| Product deletion requires no prices (and no SKUs for `type=good`) | `api/products/delete` |
| `lookup_key`, `currency_options`, `metadata` on Price create | `api/prices/create`, `api/prices/object` |
| Price update does not accept `unit_amount` | `api/prices/update` |
| Fulfill from `checkout.session.completed` webhook, not `success_url` | `checkout/fulfillment` |
| Raw-body `constructEvent` verification; secret rolling | `events/manage-webhook-endpoints` (effective target of `webhooks/signature`), `webhooks` |
| Idempotency keys on mutating POST | `api/idempotent_requests` |
| Zero-decimal (JPY/KRW) and three-decimal (BHD/KWD) currencies; presentment vs settlement | `currencies` |
| Multi-currency pricing models | `products-prices/pricing-models` |
| Server creates Checkout Session / PaymentIntent with desired amount and currency; `automatic_payment_methods` | `payments/accept-a-payment` |
| Checkout Sessions vs PaymentIntents vs SetupIntents | `payments/checkout`, `payments/payment-intents`, `payments/setup-intents` |
| Save methods, `off_session` reuse | `payments/save-and-reuse` |
| Charges API is legacy; use Payment Intents | `payments/charges-api` |
| `refunds.create`, `charge.refunded` (incl. partial) | `refunds` |
| Disputes/evidence; `charge.dispute.created` event | `disputes`, `api/events/types` |
| Customer per subscription; `default_incomplete`, `latest_invoice.confirmation_secret` | `billing/subscriptions/build-subscriptions` |
| Customer Portal manages billing/payment methods/subscription status | `customer-management` |
| Upgrade/downgrade; `proration_behavior` (`create_prorations`/`none`/`always_invoice`); `pause_collection`; `cancel_at` | `billing/subscriptions/change`, `api/subscriptions/update`, `billing/subscriptions/prorations` |
| `trial_end`, `trial_settings.end_behavior.missing_payment_method` | `billing/subscriptions/trials` |
| Subscription status enum (`past_due`, `incomplete`, ...); dunning events | `billing/subscriptions/overview`, `billing/subscriptions/webhooks`, `billing/revenue-recovery` |
| `cancel_at_period_end` reactivation; immediate cancel is permanent; proration on cancel | `billing/subscriptions/cancel` |
| Pause/resume without canceling | `billing/subscriptions/pause` |
| Fast 2xx; duplicate `event.id` dedupe; don't order by `created` | `webhooks` |
| Thin vs snapshot event formats | `events/how-events-work` (effective target of `event-destinations`) |
| API versioning / pinning; upgrades | `api/versioning`, `upgrades` |
| Pagination `autoPagingEach`, `starting_after`, `has_more` | `api/pagination` |
| `autoPagingEach` / `autoPagingToArray({limit})`; `apiVersion` default pinning | `README.md#L514-L545`, `#L547-L560`, `#L248-L250` (pinned blob) |
| Secret/restricted (`sk_`/`rk_`) server-side only; publishable client-side; never secret in client code | `keys` |
| `payment_method_types` removed from create/update/confirm params in 23.0.0 | `CHANGELOG.md#L355-L355` (pinned blob) |

## Engine Gaps

Real Stripe SDK contracts and how far the current engine covers them (checked with
probe cases).
These are delivered as best practices or documented here rather than as blocking
rules, to keep zero false positives.

| # | Contract | Why the engine cannot express it cleanly | Evidence |
| --- | --- | --- | --- |
| 1 | Instance resource calls: `const stripe = new Stripe(key); stripe.webhooks.constructEvent(...)`, `stripe.paymentIntents.create(...)` | Resolved: covered by STRIPE-011 to STRIPE-019. A client in a mutable class field (`private stripe = new Stripe(key)` without `readonly`) is still not followed. | — |
| 2 | `Stripe(key, {authenticator})` throws `Can't specify both apiKey and authenticator` | Partly: STRIPE-008 reports it as advisory. `whenArg` can test that the authenticator is present, not that it has a value. | `src/stripe.core.ts#L1363-L1365`; `test/stripe.spec.ts#L154-L169`; `src/pack.ts` `whenArg` schema (L273-L284); smoke `gap-auth-conflict`. |
| 3 | Missing-key blocking | Resolved: `whenArg.absent` limits STRIPE-002 to calls without `authenticator`, so the rule blocks. | `test/stripe.spec.ts#L162-L169`. |
| 4 | Aliased/destructured receivers: `const wh = stripe.webhooks; wh.constructEvent(...)`, `const {webhooks} = stripe` | Resolved: both forms are followed. | — |
| 5 | Fluent pagination: `stripe.customers.list().autoPagingToArray({})` requires a `limit` (max 10000) | Resolved: STRIPE-014 covers the chain. | `src/autoPagination.ts#L490-L500`. |
| 6 | CJS `const Stripe = require('stripe')` value origins | Resolved: `require()` is followed. | — |
| 7 | Whitespace-only signing secret rejection | `requiredTruthy` passes `' '` (SDK rejects whitespace-only secrets) to avoid false positives on valid whitespace-padded secrets. Deliberate false negative. | `src/utils.ts#L568-L570`; `test/Webhook.spec.ts#L770-L780`. |
| 8 | Unknown constructor config keys throw | Resolved: `allowedKeys` covers it as STRIPE-009. | `src/stripe.core.ts#L964-L980`, `#L1613-L1624`; `test/stripe.spec.ts#L54-L72`. |

### Verified contracts delivered as best practices only (no runtime rejection)

- `payment_method_types` removal (STRIPE-BP-019): removed from SDK types in 23.0.0
  (`CHANGELOG.md#L355-L355`); the SDK itself does not reject it, so STRIPE-018 and
  STRIPE-019 are advisory.
- Charges API legacy (STRIPE-BP-025), `apiVersion` pinning (STRIPE-BP-069),
  pagination (STRIPE-BP-070): official guidance without a deterministic runtime
  rejection expressible by the engine.