# stripe pack (v23)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for the [`stripe`](https://www.npmjs.com/package/stripe)
Node SDK, pinned to **stripe 23.4.0** (upstream `stripe/stripe-node` commit
`56bd3cdbdfb4ea89d9f178735d931888844fcc90`, tag `v23.4.0`).

Every deterministic rule cites a pinned `blob/<SHA>/...#Lx-Ly` source verified
against the upstream repository; every best practice cites official Stripe
documentation verified live (HTTP 200 with the page text checked against the
claim). See [evidence.md](evidence.md) for the rule ledger and Engine Gaps, and
[sdk-contracts.md](sdk-contracts.md) for the full engine-independent contract
inventory.

## Deterministic rules (19: 14 blocking, 5 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| STRIPE-001 | manifest `engines.node` | advisory | Consumer Node engine range must overlap `>=20` (Node 18 dropped in 23.0.0). |
| STRIPE-002 | `new Stripe(key)` arg 0 | yes | A key that is not empty is required when `config.authenticator` is absent (`whenArg.absent`). Not checked in projects that list `@stripe/extensibility-sdk`. |
| STRIPE-003 | `new Stripe(key, config)` arg 1 | yes | Config must be an object or an apiVersion string; non-zero numbers, `true` and arrays throw. |
| STRIPE-004 | removed static call | yes | `Stripe.constructEventWithoutVerification()` was removed in 23.0.0; calling it throws a TypeError. |
| STRIPE-005 | static `webhooks.constructEvent[Async]` arg 0 | yes | Raw payload must be a non-empty string/Uint8Array; empty payloads, parsed JSON objects, numbers and booleans throw. |
| STRIPE-006 | static `webhooks.constructEvent[Async]` arg 1 | yes | `stripe-signature` header must be a non-empty string/Uint8Array; arrays and null/empty headers reject. |
| STRIPE-007 | static `webhooks.constructEvent[Async]` arg 2 | yes | Signing secret must not be empty or missing. |
| STRIPE-008 | `new Stripe(key, config)` arg 0 | advisory | Cannot specify both `apiKey` and `config.authenticator`. Advisory: an authenticator that is undefined at run time still works. |
| STRIPE-009 | `new Stripe(key, config)` arg 1 | yes | Unknown keys in the config object are rejected at runtime (`allowedKeys`). |
| STRIPE-010 | `new Stripe(key, config)` arg 1 | yes | `config.appInfo` must be an object when provided. |
| STRIPE-011 | instance `webhooks.constructEvent[Async]` arg 0 | yes | Instance webhook raw payload must be a non-empty string/Buffer; parsed JSON objects, numbers and booleans throw (covers aliases & destructuring). |
| STRIPE-012 | instance `webhooks.constructEvent[Async]` arg 1 | yes | Instance `stripe-signature` header must be non-empty string/Buffer. |
| STRIPE-013 | instance `webhooks.constructEvent[Async]` arg 2 | yes | Instance webhook signing secret must not be empty or missing. |
| STRIPE-014 | `*.list().autoPagingToArray(opts)` arg 0 | advisory | `limit` must be a number between 1 and 10000. |
| STRIPE-015 | `*.create(params, opts)` arg 1 | yes | Request options cannot combine `stripeAccount` and `stripeContext` (`exclusiveTruthy`). |
| STRIPE-016 | instance `subscriptionItems.createUsageRecord` | yes | Removed in v18; migrate to `stripe.billing.meterEvents.create(...)`. |
| STRIPE-017 | instance `invoices.retrieveUpcoming` / `listUpcomingLines` | yes | Removed in v18; use `stripe.invoices.createPreview(...)`. |
| STRIPE-018 | `checkout.sessions`/`paymentIntents`/`setupIntents.create` arg 0 | advisory | `payment_method_types` removed from v23 create params; use `automatic_payment_methods` for intents and leave it out for Checkout Sessions. |
| STRIPE-019 | `paymentIntents.update`/`confirm`, `setupIntents.update` arg 1 | advisory | `payment_method_types` removed from v23 update/confirm params; `automatic_payment_methods` is not accepted there either. |

The full engine-independent set of 40 SDK/API contracts is catalogued in [sdk-contracts.md](sdk-contracts.md).

## Best practices (75 across 13 topics)

`core` renders inline in `guides/stripe.md`; the other topics render as
`guides/stripe/<topic>.md` with a compact index in the main guide (topic-split
mode). Each entry gives exact API parameter names, exact webhook event names,
concrete local DB fields, edge cases, a `checklist`, and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 6 | Products+Prices source of truth, webhook fulfillment, raw-body verification, idempotency keys, integer minor units, server-side amount authority. |
| currencies | 5 | Zero/three-decimal, `currency_options`, presentment vs settlement, Adaptive Pricing/FX. |
| catalog | 6 | Plans/SKUs legacy, variants via `lookup_key`+`metadata`, archive vs delete, immutable `unit_amount`, tiered/volume pricing, local catalog sync. |
| payments | 8 | Checkout vs Payment Element/PI vs SI, `automatic_payment_methods`, Payment vs Card Element, off-session+SCA recovery, manual capture windows, refunds, disputes, Charges deprecation. |
| subscriptions | 8 | 1:1 Customer, Customer Portal, `default_incomplete`+`confirmation_secret`, full status enum + DB schema, prorations + previews, trials, dunning/Smart Retries, schedules + seats. |
| cancellations | 5 | `cancel_at_period_end` vs irreversible immediate, `pause_collection`, scheduled `cancel_at`, proration/credit notes, reactivation. |
| tax | 5 | `automatic_tax`, `tax_behavior` inclusive/exclusive, `tax_id_collection` B2B reverse charge, `customer_update` address, standalone Tax calculation flow. |
| discounts | 4 | Coupons vs Promotion Codes, `allow_promotion_codes` vs `discounts`, duration once/repeating/forever, stacking rules. |
| invoicing | 5 | `collection_method`, `billing_cycle_anchor`, invoice lifecycle, credit notes vs refunds, draft finalization. |
| usage-billing | 4 | Billing Meters `billing.meterEvents.create`, `identifier` idempotency, payload mapping + timestamp window, legacy Usage Records removal. |
| webhooks | 6 | Raw-body + dual-secret rotation, fast 2xx + async queue, `event.id` + resource idempotency, out-of-order re-fetch, minimal event matrix, thin vs snapshot. |
| connect | 6 | Accounts v2 instead of the legacy Express/Standard/Custom types, direct/destination/separate charges, `application_fee_amount`/`on_behalf_of`/`transfer_group`, `account.updated` gating, capabilities/requirements, Connect webhooks. |
| sdk-and-security | 7 | `apiVersion` pinning, pagination, idempotency 24h, `maxNetworkRetries`/429, metadata limits/no PII, `pk_`/`sk_`/`rk_` keys, test/live isolation. |

## SDK & API contract inventory

[sdk-contracts.md](sdk-contracts.md) lists 40 real static/runtime/API contracts
and breaking changes (v18–v23) with real code patterns, failure severity, and
live-verified pinned permalinks — independent of current engine support.

## Reading the guide

With `documentation: true` (the default), a bound consumer must `Read` the
complete `guides/stripe.md` before editing source files. Read the relevant
`guides/stripe/<topic>.md` before working in that area.