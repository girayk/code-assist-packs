# Rules for stripe

This page shows the evidence for each of the 19 rules for `stripe`. The rules were reviewed for release 23.4.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 11 |
| Catches known mistakes, no decision in real code | 8 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`STRIPE-001`](#stripe-001) | Warning | Catches known mistakes, decides in real code | 39 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`STRIPE-002`](#stripe-002) | Error | Catches known mistakes, decides in real code | 25 | 103 | 0 | 0 | 0 | 12 of 12 |
| [`STRIPE-003`](#stripe-003) | Error | Catches known mistakes, decides in real code | 104 | 24 | 0 | 0 | 0 | 12 of 12 |
| [`STRIPE-004`](#stripe-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`STRIPE-005`](#stripe-005) | Error | Catches known mistakes, no decision in real code | 0 | 17 | 0 | 0 | 0 | 27 of 27 |
| [`STRIPE-006`](#stripe-006) | Error | Catches known mistakes, no decision in real code | 0 | 17 | 0 | 0 | 0 | 21 of 21 |
| [`STRIPE-007`](#stripe-007) | Error | Catches known mistakes, decides in real code | 9 | 8 | 0 | 0 | 0 | 21 of 21 |
| [`STRIPE-008`](#stripe-008) | Warning | Catches known mistakes, no decision in real code | 0 | 27 | 0 | 0 | 0 | 6 of 6 |
| [`STRIPE-009`](#stripe-009) | Error | Catches known mistakes, decides in real code | 101 | 27 | 0 | 0 | 0 | 12 of 12 |
| [`STRIPE-010`](#stripe-010) | Error | Catches known mistakes, decides in real code | 65 | 28 | 0 | 0 | 0 | 9 of 9 |
| [`STRIPE-011`](#stripe-011) | Error | Catches known mistakes, no decision in real code | 0 | 27 | 0 | 0 | 0 | 21 of 21 |
| [`STRIPE-012`](#stripe-012) | Error | Catches known mistakes, no decision in real code | 0 | 27 | 0 | 0 | 0 | 15 of 15 |
| [`STRIPE-013`](#stripe-013) | Error | Catches known mistakes, decides in real code | 2 | 25 | 0 | 0 | 0 | 15 of 15 |
| [`STRIPE-014`](#stripe-014) | Warning | Catches known mistakes, decides in real code | 2 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`STRIPE-015`](#stripe-015) | Error | Catches known mistakes, decides in real code | 56 | 254 | 0 | 0 | 0 | 306 of 306 |
| [`STRIPE-016`](#stripe-016) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`STRIPE-017`](#stripe-017) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`STRIPE-018`](#stripe-018) | Warning | Catches known mistakes, decides in real code | 12 | 39 | 0 | 0 | 0 | 18 of 18 |
| [`STRIPE-019`](#stripe-019) | Warning | Catches known mistakes, decides in real code | 3 | 10 | 0 | 0 | 0 | 18 of 18 |

## STRIPE-001

The consumer Node.js engine declaration must overlap the range supported by stripe (>=20). ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 0 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 1 of 1).

## STRIPE-002

new Stripe() requires an API key unless config.authenticator is supplied; omitting both throws 'Neither apiKey nor config.authenticator provided'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25 checks passed and 103 stayed open. The rule reached a decision in 17 repositories.
- **Known mistakes:** 12 of 12 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 4 of 4, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 4 of 4).

## STRIPE-003

The Stripe constructor config must be an object or an apiVersion string; non-zero numbers, true and arrays throw 'Config must either be an object or a string'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 104 checks passed and 24 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 4 of 4, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 4 of 4).

## STRIPE-004

Stripe.constructEventWithoutVerification() was removed in stripe 23.0.0; calling it throws a TypeError. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L305-L307))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 4 of 4, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 4 of 4).

## STRIPE-005

webhooks.constructEvent/constructEventAsync require the raw webhook payload as a non-empty string or Uint8Array; null, undefined and empty payloads throw 'No webhook payload was provided.', and a parsed JSON object, a number or a boolean throws 'Webhook payload must be provided as a string or a Buffer'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 17 stayed open. The rule reached no decision.
- **Known mistakes:** 27 of 27 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 9 of 9, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 9 of 9, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 9 of 9).

## STRIPE-006

webhooks.constructEvent/constructEventAsync require the stripe-signature header as a non-empty string or Uint8Array; arrays throw, and null or empty headers throw 'No stripe-signature header value was provided.'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 17 stayed open. The rule reached no decision.
- **Known mistakes:** 21 of 21 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 7 of 7, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 7 of 7, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 7 of 7).

## STRIPE-007

webhooks.constructEvent/constructEventAsync require a non-empty webhook signing secret; blank or nullish secrets throw 'No webhook secret value was provided. It should start with `whsec_`'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 8 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 21 of 21 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 7 of 7, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 7 of 7, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 7 of 7).

## STRIPE-008

new Stripe() throws "Can't specify both apiKey and authenticator" when both are set. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 27 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 2 of 2).

## STRIPE-009

new Stripe() rejects unknown keys in the config object at runtime. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 101 checks passed and 27 stayed open. The rule reached a decision in 49 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 4 of 4, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 4 of 4).

## STRIPE-010

config.appInfo must be an object when provided; true-like non-object values throw 'AppInfo must be an object.' and a list throws 'AppInfo.name is required'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 65 checks passed and 28 stayed open. The rule reached a decision in 34 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 3 of 3).

## STRIPE-011

stripe.webhooks.constructEvent/constructEventAsync require the raw webhook payload as a non-empty string or Buffer; empty and nullish payloads throw 'No webhook payload was provided.', and a parsed JSON object, a number or a boolean throws 'Webhook payload must be provided as a string or a Buffer'. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 27 stayed open. The rule reached no decision.
- **Known mistakes:** 21 of 21 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 7 of 7, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 7 of 7, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 7 of 7).

## STRIPE-012

stripe.webhooks.constructEvent/constructEventAsync require the stripe-signature header as a non-empty string or Buffer. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 27 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 5 of 5, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 5 of 5, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 5 of 5).

## STRIPE-013

stripe.webhooks.constructEvent/constructEventAsync require a non-empty whsec_ signing secret. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 25 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 15 of 15 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 5 of 5, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 5 of 5, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 5 of 5).

## STRIPE-014

autoPagingToArray() requires a numeric limit option between 1 and 10000; omitting limit or exceeding 10000 throws. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/autoPagination.ts#L490-L500))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 4 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 2 of 2).

## STRIPE-015

Request options with both stripeAccount and stripeContext set throw "Can't specify both stripeAccount and stripeContext." before the request is sent. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 56 checks passed and 254 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 306 of 306 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 102 of 102, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 102 of 102, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 102 of 102).

## STRIPE-016

subscriptionItems.createUsageRecord() was removed in stripe v18; migrate to Billing Meters. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1414-L1416))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 3 of 3).

## STRIPE-017

invoices.retrieveUpcoming() and invoices.listUpcomingLines() were removed in stripe v18. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L1415-L1415))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 5 of 5, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 5 of 5, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 5 of 5).

## STRIPE-018

payment_method_types was removed from Checkout.SessionCreateParams, PaymentIntentCreateParams, and SetupIntentCreateParams in stripe 23.0.0. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 12 checks passed and 39 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 18 of 18 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 6 of 6, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 6 of 6, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 6 of 6).

## STRIPE-019

payment_method_types was removed from PaymentIntentUpdateParams, PaymentIntentConfirmParams, and SetupIntentUpdateParams in stripe 23.0.0. ([source](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 10 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 18 of 18 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 23.4.0: 6 of 6, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 23.0.0: 6 of 6, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 23.4.0: 6 of 6).

[All rules](../rules.md)
