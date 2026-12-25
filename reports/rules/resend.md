# Rules for resend

This page shows the evidence for each of the 10 rules for `resend`. The rules were reviewed for release 6.50.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`RESEND-001`](#resend-001) | Warning | Catches known mistakes, decides in real code | 49 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`RESEND-002`](#resend-002) | Warning | Catches known mistakes, decides in real code | 104 | 0 | 0 | 0 | 1 | 6 of 6 |
| [`RESEND-003`](#resend-003) | Warning | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RESEND-004`](#resend-004) | Warning | Catches known mistakes, decides in real code | 21 | 254 | 0 | 0 | 0 | 3 of 3 |
| [`RESEND-005`](#resend-005) | Warning | Catches known mistakes, decides in real code | 79 | 59 | 0 | 0 | 0 | 3 of 3 |
| [`RESEND-006`](#resend-006) | Error | Catches known mistakes, no decision in real code | 0 | 22 | 0 | 0 | 0 | 24 of 24 |
| [`RESEND-007`](#resend-007) | Warning | Catches known mistakes, no decision in real code | 0 | 26 | 0 | 0 | 0 | 6 of 6 |
| [`RESEND-008`](#resend-008) | Warning | Catches known mistakes, no decision in real code | 0 | 17 | 0 | 0 | 0 | 6 of 6 |
| [`RESEND-009`](#resend-009) | Warning | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 3 of 3 |
| [`RESEND-010`](#resend-010) | Warning | Catches known mistakes, no decision in real code | 0 | 33 | 0 | 0 | 0 | 6 of 6 |

## RESEND-001

resend 6.50.0 declares engines.node ">=20"; the request layer relies on the global fetch, Headers and FormData APIs that are only guaranteed from Node.js 20 onward. The consumer Node.js engine declaration must overlap >=20. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 49 checks passed and 0 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 1 of 1, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 1 of 1).

## RESEND-002

resend.emails.send() and resend.emails.create() are async and resolve to { data, error }. An un-awaited call yields a pending Promise that is always truthy, so destructuring (`const { data, error } = resend.emails.send(...)`) or `if (error)` inspects the Promise and never sees the API error or data.id. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 104 checks passed and 0 stayed open. The rule reached a decision in 54 repositories.
- **Findings:** 1 unclear.
- **New projects:** 33 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 2 of 2, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 2 of 2).

## RESEND-003

resend.batch.send() and resend.batch.create() are async and resolve to { data, error } where data is the array of created email ids (plus `errors` when batchValidation is permissive). An un-awaited call returns a Promise, so per-email ids and batch errors are never observed. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 2 of 2, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 2 of 2).

## RESEND-004

The Resend constructor takes a string API key, a (sync or async) key function, or no argument at all - with no argument it reads process.env.RESEND_API_KEY and only throws "Missing API key. Pass it to the constructor `new Resend("re_123")`" when that env var is also empty. An object such as new Resend({ apiKey }) is not an option bag: it is stored as the key and every request is sent with an invalid Authorization header. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 254 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 1 of 1, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 1 of 1).

## RESEND-005

idempotencyKey belongs to the second (request options) argument: post() copies options.idempotencyKey into the Idempotency-Key header. The email body is re-serialised field by field by parseEmailToApiOptions(), which drops idempotencyKey, so `resend.emails.send({ ..., idempotencyKey })` silently sends no Idempotency-Key header and duplicate sends are not deduplicated. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 79 checks passed and 59 stayed open. The rule reached a decision in 43 repositories.
- **New projects:** 32 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 1 of 1, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 1 of 1).

## RESEND-006

resend.webhooks.verify() is synchronous and takes ONE object argument: { payload, headers: { id, timestamp, signature }, webhookSecret }. verify() maps headers.id/timestamp/signature onto the webhook-id, webhook-timestamp and webhook-signature headers that standardwebhooks verifies, so three positional arguments or the raw svix-id/svix-timestamp/svix-signature header bag leave a required value undefined, and verification throws. A parsed JSON body throws 'Expected payload to be of type string or Buffer.' ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 22 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 8 of 8, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 8 of 8, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 8 of 8).

## RESEND-007

contacts.get and contacts.remove accept a plain id string OR an options object that must carry `id` or `email`; contacts.update takes only the object. With neither key, the SDK returns { data: null, error: { name: "missing_required_field", message: "Missing `id` or `email` field." } } and never calls the API. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 26 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 2 of 2, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 2 of 2).

## RESEND-008

contacts.update() short-circuits to a missing_required_field error when the payload has neither id nor email. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L169-L210))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 17 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 2 of 2, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 2 of 2).

## RESEND-009

contactProperties.update({ id, ... }) short-circuits when id is missing or empty: it returns { data: null, error: { name: "missing_required_field", message: "Missing `id` field.", statusCode: null } } and sends no request. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contact-properties/contact-properties.ts#L110-L133))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 1 of 1, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 1 of 1).

## RESEND-010

`audienceId` is the deprecated Audiences identifier. contacts.create() rejects it when combined with `segments` or `topics`: it returns { data: null, error: { name: "invalid_parameter", message: "`audienceId` is deprecated, and cannot be used together with `segments` or `topics`. Use `segments` instead to add one or more segments to the new contact." } } and sends no request. ([source](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 33 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 6.50.0: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 6.35.0: 2 of 2, [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) with release 6.35.0: 2 of 2).

Every finding with its verdict is listed in [resend.csv](resend.csv).

[All rules](../rules.md)
