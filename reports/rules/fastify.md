# Rules for fastify

This page shows the evidence for each of the 23 rules for `fastify`. The rules were reviewed for release 5.12.10. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 18 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`FASTIFY-001`](#fastify-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`FASTIFY-002`](#fastify-002) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-003`](#fastify-003) | Error | Catches known mistakes, decides in real code | 110 | 2 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-004`](#fastify-004) | Error | Catches known mistakes, decides in real code | 39 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-005`](#fastify-005) | Error | Catches known mistakes, decides in real code | 257 | 107 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-006`](#fastify-006) | Error | Catches known mistakes, decides in real code | 242 | 122 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-007`](#fastify-007) | Error | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`FASTIFY-008`](#fastify-008) | Error | Catches known mistakes, decides in real code | 27 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`FASTIFY-009`](#fastify-009) | Error | Catches known mistakes, no decision in real code | 0 | 7 | 0 | 0 | 0 | 9 of 9 |
| [`FASTIFY-010`](#fastify-010) | Error | Catches known mistakes, decides in real code | 93 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-011`](#fastify-011) | Error | Catches known mistakes, decides in real code | 1,506 | 19 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-012`](#fastify-012) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`FASTIFY-013`](#fastify-013) | Error | Catches known mistakes, decides in real code | 42 | 68 | 0 | 0 | 0 | 57 of 57 |
| [`FASTIFY-014`](#fastify-014) | Error | Catches known mistakes, decides in real code | 229 | 842 | 0 | 0 | 0 | 57 of 57 |
| [`FASTIFY-015`](#fastify-015) | Error | Catches known mistakes, decides in real code | 42 | 68 | 0 | 0 | 0 | 57 of 57 |
| [`FASTIFY-016`](#fastify-016) | Error | Catches known mistakes, decides in real code | 225 | 846 | 0 | 0 | 0 | 60 of 60 |
| [`FASTIFY-017`](#fastify-017) | Error | Catches known mistakes, decides in real code | 33 | 1 | 0 | 0 | 0 | 15 of 15 |
| [`FASTIFY-018`](#fastify-018) | Error | Catches known mistakes, decides in real code | 4 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`FASTIFY-019`](#fastify-019) | Warning | Catches known mistakes, decides in real code | 29 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`FASTIFY-020`](#fastify-020) | Error | Catches known mistakes, decides in real code | 40 | 9 | 0 | 0 | 0 | 12 of 12 |
| [`FASTIFY-021`](#fastify-021) | Warning | Catches known mistakes, decides in real code | 128 | 581 | 0 | 0 | 0 | 6 of 6 |
| [`FASTIFY-022`](#fastify-022) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`FASTIFY-023`](#fastify-023) | Warning | Catches known mistakes, decides in real code | 42 | 7 | 0 | 0 | 0 | 6 of 6 |

## FASTIFY-001

LogController is a class and must be constructed with new; calling it as a function throws a TypeError. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/log-controller.js#L12-L26))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 3 of 3, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 3 of 3).

## FASTIFY-002

Fastify 5 removed getDefaultRoute() and setDefaultRoute(). ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L538-L540))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-003

fastify.setErrorHandler() requires an error handler function. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 110 checks passed and 2 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-004

fastify.route() requires a handler function. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 10 stayed open. The rule reached a decision in 13 repositories.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-005

fastify.addHook() only accepts the supported hook names; an unknown name is rejected with FST_ERR_HOOK_NOT_SUPPORTED. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 257 checks passed and 107 stayed open. The rule reached a decision in 73 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-006

fastify.addHook() requires a hook handler; null and undefined are rejected with FST_ERR_HOOK_INVALID_HANDLER. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 242 checks passed and 122 stayed open. The rule reached a decision in 70 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-007

fastify.setSchemaErrorFormatter() requires a synchronous formatter function. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L1053-L1058))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 3 of 3, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 3 of 3).

## FASTIFY-008

addContentTypeParser() only accepts parseAs 'string' or 'buffer' when the option is provided. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 5 stayed open. The rule reached a decision in 17 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 3 of 3, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 3 of 3).

## FASTIFY-009

A route-level errorHandler, when defined, must be a function. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 7 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 3 of 3, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 3 of 3).

## FASTIFY-010

fastify.decorate() accepts an optional dependencies array; other non-nullish values are rejected. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 93 checks passed and 0 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-011

fastify() rejects a truthy non-object options argument with FST_ERR_OPTIONS_NOT_OBJ; null, arrays and falsy placeholders are accepted. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,506 checks passed and 19 stayed open. The rule reached a decision in 152 repositories.
- **New projects:** 50 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-012

Fastify 5 removed reply.getResponseTime(); the reply object no longer defines it. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L372-L374))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 2 of 2, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 2 of 2).

## FASTIFY-013

Route options handlerTimeout must be an integer between 1 and 2147483647; any other value throws FST_ERR_ROUTE_HANDLER_TIMEOUT_OPTION_NOT_INT. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 68 stayed open. The rule reached a decision in 15 repositories.
- **Known mistakes:** 57 of 57 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 19 of 19, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 19 of 19, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 19 of 19).

## FASTIFY-014

Shorthand route options handlerTimeout must be an integer between 1 and 2147483647; any other value throws FST_ERR_ROUTE_HANDLER_TIMEOUT_OPTION_NOT_INT. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 229 checks passed and 842 stayed open. The rule reached a decision in 42 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 57 of 57 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 19 of 19, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 19 of 19, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 19 of 19).

## FASTIFY-015

Route options bodyLimit must be a positive integer; any other value throws FST_ERR_ROUTE_BODY_LIMIT_OPTION_NOT_INT. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 68 stayed open. The rule reached a decision in 15 repositories.
- **Known mistakes:** 57 of 57 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 19 of 19, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 19 of 19, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 19 of 19).

## FASTIFY-016

Shorthand route options bodyLimit must be a positive integer; any other value throws FST_ERR_ROUTE_BODY_LIMIT_OPTION_NOT_INT. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 225 checks passed and 846 stayed open. The rule reached a decision in 41 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 60 of 60 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 20 of 20, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 20 of 20, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 20 of 20).

## FASTIFY-017

addContentTypeParser() needs a media type with a slash, such as 'text/csv', or '*'. An empty string throws FST_ERR_CTP_EMPTY_TYPE; a string without a slash, such as 'json', and any other value that is not a RegExp throw FST_ERR_CTP_INVALID_TYPE. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 33 checks passed and 1 stayed open. The rule reached a decision in 22 repositories.
- **Known mistakes:** 15 of 15 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 5 of 5, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 5 of 5, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 5 of 5).

## FASTIFY-018

In the two-argument addContentTypeParser(contentType, handler) form the handler must be a function; anything else throws, FST_ERR_CTP_INVALID_HANDLER in most cases and a TypeError for a string, a number or true. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 3 of 3, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 3 of 3).

## FASTIFY-019

In the three-argument addContentTypeParser(contentType, options, handler) form the handler is the third argument. A value that is not a function throws FST_ERR_CTP_INVALID_HANDLER; when the second argument is the handler, the options in third place are ignored without an error. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 29 checks passed and 1 stayed open. The rule reached a decision in 19 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 2 of 2, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 2 of 2).

## FASTIFY-020

fastify.route() requires method to be a string or an array of strings; a missing or non-string method throws FST_ERR_ROUTE_METHOD_INVALID, an empty string throws FST_ERR_ROUTE_METHOD_NOT_SUPPORTED. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 40 checks passed and 9 stayed open. The rule reached a decision in 13 repositories.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 4 of 4, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 4 of 4).

## FASTIFY-021

A GET route does not accept a body by default: schema.body throws FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED. It works only after addHttpMethod('GET', { hasBody: true, overrideExisting: true }), with the automatic HEAD route switched off or HEAD changed in the same way. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 128 checks passed and 581 stayed open. The rule reached a decision in 37 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 2 of 2, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 2 of 2).

## FASTIFY-022

A HEAD route does not accept a body by default: schema.body throws FST_ERR_ROUTE_BODY_VALIDATION_SCHEMA_NOT_SUPPORTED, unless the application called addHttpMethod('HEAD', { hasBody: true, overrideExisting: true }). ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 2 of 2, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 2 of 2).

## FASTIFY-023

The top-level route option `version` was removed in Fastify 5 and is no longer read; versioning must be expressed through route constraints. ([source](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 7 stayed open. The rule reached a decision in 15 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.12.10: 2 of 2, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 5.12.5: 2 of 2, [adrew201/geeks](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) with release 5.12.8: 2 of 2).

[All rules](../rules.md)
