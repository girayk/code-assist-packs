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
| STRIPE-002 (advisory) | `src/stripe.core.ts#L1355-L1372` (`_setAuthenticator`) | `test/stripe.spec.ts#L146-L150` (`Stripe(null)` throws) | Missing key throws `Neither apiKey nor config.authenticator provided`; `Stripe(null,{authenticator})` is valid (`test/stripe.spec.ts#L162-L169`). |
| STRIPE-003 | `src/stripe.core.ts#L1590-L1627` (`_getPropsFromConfig`) | `test/stripe.spec.ts#L34-L52` | Config must be object or apiVersion string; `123` and `['2019-12-12']` throw `Config must either be an object or a string`. |
| STRIPE-004 | `CHANGELOG.md#L305-L307` (removal entry) | — (explicit official removal; runtime `typeof Stripe.constructEventWithoutVerification === 'undefined'` confirmed in the published package) | `Stripe.constructEventWithoutVerification()` removed in 23.0.0; use `stripe.webhooks.constructEventWithoutVerification(payload)`. |
| STRIPE-005 | `src/Webhooks.ts#L387-L395` (`parseEventDetails` falsy payload); `src/utils.ts#L553-L566` (`parsePayload`) | `test/Webhook.spec.ts#L190-L203` (null/undefined/'' reject); `#L167-L178` (invalid JSON rejects) | Raw payload must be a non-empty string/Uint8Array; pre-parsed objects fail `JSON.parse`. Buffer payloads valid (`#L136-L149`). |
| STRIPE-006 | `src/Webhooks.ts#L381-L412` (array header + null/empty header) | `test/Webhook.spec.ts#L205-L216` (array header rejects) | Header must be a non-empty string/Uint8Array; arrays throw, null/'' throw `No stripe-signature header value was provided.`. |
| STRIPE-007 | `src/Webhooks.ts#L278-L283`; `src/utils.ts#L568-L570` (`isBlankWebhookSecret`) | `test/Webhook.spec.ts#L738-L768` (blank/nullish secrets reject) | Secret must be non-empty; blank/nullish throw `No webhook secret value was provided...`. Whitespace-padded secrets valid (`#L770-L780`). |

Constructor signature reference: `src/stripe.core.ts#L1171-L1177`.
`constructEvent`/`constructEventAsync` bodies: `src/Webhooks.ts#L155-L188`, `#L190-L215`.

### Why STRIPE-002 is advisory

`Stripe(null, { authenticator })` is a valid, upstream-tested construction
(`test/stripe.spec.ts#L162-L169`). A blocking arg-0 `nonEmptyString` check would
flag it. The engine's `whenArg` guard only accepts string/number/boolean literals
(`src/pack.ts` `whenArg` schema), so it cannot express "apply only when
`config.authenticator` is absent". The rule is therefore advisory to preserve zero
false positives.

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

Real Stripe SDK contracts the current engine cannot express cleanly (verified by
smoke probes against `.build/engine.js`; see the gap cases in the smoke harness).
These are delivered as best practices or documented here rather than as blocking
rules, to keep zero false positives.

| # | Contract | Why the engine cannot express it cleanly | Evidence |
| --- | --- | --- | --- |
| 1 | Instance resource calls: `const stripe = new Stripe(key); stripe.webhooks.constructEvent(...)`, `stripe.paymentIntents.create(...)` | `callOrigin` does not propagate origin through `new`/call expressions, and `receiver()` resolves only direct instance members; nested property receivers (`webhooks`, `checkout.sessions`) resolve to an annotation/undefined origin. Static/namespace dotted origins DO resolve. | `src/sites.ts` `receiver` (L94-L192), `callOrigin` (L78-L91); `src/language.ts` `origin` (L622-L686); smoke probes `gap-instance-*`, `typed-instance-gap`. |
| 2 | `Stripe(key, {authenticator})` throws `Can't specify both apiKey and authenticator` | `whenArg` literals cannot be `null`, so the conflict cannot be guarded against the valid `Stripe(null,{authenticator})` form without a false positive. | `src/stripe.core.ts#L1363-L1365`; `test/stripe.spec.ts#L154-L169`; `src/pack.ts` `whenArg` schema (L273-L284); smoke `gap-auth-conflict`. |
| 3 | Missing-key blocking | Same cross-argument absence guard limitation as #2; STRIPE-002 kept advisory. | `test/stripe.spec.ts#L162-L169`. |
| 4 | Aliased/destructured receivers: `const wh = stripe.webhooks; wh.constructEvent(...)`, `const {webhooks} = stripe` | Receiver/origin resolution does not follow property-access aliases or destructuring of an instance. | smoke `gap-aliased-webhooks`, `gap-destructured-webhooks`. |
| 5 | Fluent pagination: `stripe.customers.list().autoPagingToArray({})` requires a `limit` (max 10000) | `callOrigin` does not traverse call results, so the fluent chain origin is unresolved. | `src/autoPagination.ts#L490-L498`; smoke `gap-fluent-pagination`. |
| 6 | CJS `const Stripe = require('stripe')` value origins | `require()` is tracked only as an import site, not a value origin; checks apply to ESM import forms. | `src/sites.ts#L262-L272`; smoke `gap-require-cjs`. |
| 7 | Whitespace-only signing secret rejection | `nonEmptyString` passes `' '` (SDK rejects whitespace-only secrets) to avoid false positives on valid whitespace-padded secrets. Deliberate false negative. | `src/utils.ts#L568-L570`; `test/Webhook.spec.ts#L770-L780`; smoke `ce-whitespace-secret-neighbor`. |
| 8 | Unknown constructor config keys throw | The constructor rejects any key outside `ALLOWED_CONFIG_PROPERTIES`, but arbitrary unknown keys cannot be enumerated declaratively; only the config-type rule (STRIPE-003) is shipped. | `src/stripe.core.ts#L964-L980`, `#L1613-L1624`; `test/stripe.spec.ts#L54-L72`. |

### Verified contracts delivered as best practices only (no runtime rejection)

- `payment_method_types` removal (STRIPE-BP-017): removed from SDK types in 23.0.0
  (`CHANGELOG.md#L355-L355`); no proven runtime API rejection, and instance resource
  calls are unresolved (Gap #1), so it is advisory guidance, not a blocking rule.
- Charges API legacy (STRIPE-BP-018), `apiVersion` pinning (STRIPE-BP-037),
  pagination (STRIPE-BP-038): official guidance without a deterministic runtime
  rejection expressible by the engine.