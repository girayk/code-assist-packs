# resend v6 - evidence ledger

Pinned package: `resend@6.50.0`. Upstream `resend/resend-node` at commit
`661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11` (the package root is the repository
root, so `src/`, `package.json`, `readme.md` and `CHANGELOG.md` are all in the
same tree). Every line range below was checked with the archive line printer
against that commit.

Also verified with **6.51.2** (tag `v6.51.2`; the npm metadata omits `gitHead`): the one
blocking rule is pinned in the [6.51.2 release](../releases/6.51.2.json) with the same proof
at the new commit. Run with the published package, `webhooks.verify()` without
`webhookSecret` throws `Error: Expected secret to be of type string`, the raw svix header
bag throws `WebhookVerificationError: Missing required headers`, and a payload signed with
the mapped `{ id, timestamp, signature }` headers verifies.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `RESEND-001` (manifest `engines.node`) | [package.json L11-L13](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | n/a (published manifest; the same block is `engines.node` in the archive `manifest.json`) | The manifest declares `"engines": { "node": ">=20" }`. The dev engine is `>=22.12.0` ([package.json L14-L19](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L14-L19)); the runtime code uses global `fetch`, `Headers` and `FormData`, so the consumer range must overlap `>=20`. |
| `RESEND-002` (advisory) | [emails.ts L52-L76](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | none asserts a failure from an un-awaited call | `emails.send()` delegates to `async create()`, which `await`s `resend.post()` and returns `Promise<CreateEmailResponse>`. Not awaiting yields a truthy Promise. |
| `RESEND-003` (advisory) | [batch.ts L15-L55](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55) | [batch.spec.ts L99-L156](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.spec.ts#L99-L156) (happy path only) | `batch.send()` delegates to `async create()`; the resolved value is `{ data: { data: [{ id }], errors? }, error }`. |
| `RESEND-004` (advisory) | [resend.ts L96-L127](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | [resend.spec.ts L132-L157](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.spec.ts#L132-L157) | The constructor accepts a string key, a function, or nothing (then `process.env.RESEND_API_KEY`). It only throws when both are empty. `ResendOptions` has just `baseUrl` and `userAgent` ([resend.ts L52-L55](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L52-L55)), so an object argument is stored as the key. |
| `RESEND-005` (advisory) | [parse-email-to-api-options.ts L41-L64](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64), [resend.ts L327-L329](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L327-L329) | [emails.spec.ts L98-L127](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.spec.ts#L98-L127) | `Idempotency-Key` is set only from `options.idempotencyKey` inside `post()`. The body is rebuilt from an explicit key list, so `idempotencyKey` in the payload never reaches the wire. |
| `RESEND-006` (blocking) | [webhooks.ts L130-L137](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137), header mapping [webhooks.ts L36-L46](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L36-L46) | [webhooks.spec.ts L915-L958](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.spec.ts#L915-L958) | `verify(payload: VerifyWebhookOptions): WebhookEventPayload` is synchronous and takes a single object; it forwards `headers.id/timestamp/signature` as `webhook-id/webhook-timestamp/webhook-signature` to `standardwebhooks`, which throws on a mismatch. Reproduced: three positional arguments throw `Expected secret to be of type string` or a TypeError, the raw `svix-*` headers throw `Missing required headers`. |
| `RESEND-007` (advisory) | [contacts.ts L133-L167](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167) | none asserts this branch | `contacts.get()` accepts a string id or an object; an object without `id` and `email` returns `{ data: null, error: { name: 'missing_required_field', message: 'Missing \`id\` or \`email\` field.', statusCode: null }, headers: null }` without a request. |
| `RESEND-008` (advisory) | [contacts.ts L169-L210](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L169-L210) | none asserts this branch | `contacts.update()` returns the same `missing_required_field` error when the payload has neither `id` nor `email`. |
| `RESEND-009` (advisory) | [contact-properties.ts L110-L133](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contact-properties/contact-properties.ts#L110-L133) | [contact-properties.spec.ts L262-L285](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contact-properties/contact-properties.spec.ts#L262-L285) | `contactProperties.update({ id, ... })` with an empty `id` returns `missing_required_field` `Missing \`id\` field.` - asserted by an inline snapshot in the upstream test. |
| `RESEND-010` (advisory) | [contacts.ts L61-L92](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | [contacts.spec.ts L186-L247](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.spec.ts#L186-L247) | `isLegacyCreateContactOptions()` treats `audienceId` as the legacy route and returns `invalid_parameter` when `'segments' in payload \|\| 'topics' in payload`; the upstream tests assert the exact message for both keys. |

### Why only RESEND-006 is blocking

`RESEND-001` is the manifest rule. It only compares declared version ranges, so it is advisory.
`RESEND-006` blocks: with a wrong argument shape `webhooks.verify()` always throws, in
every form that was run. Every other selector rule is `"advisory": true` on purpose:

* `RESEND-002` / `RESEND-003` (`requireAwait`) have no upstream test that proves
  the consequence of dropping the `await`; the happy-path specs only show the
  resolved shape.
* `RESEND-004` and `RESEND-005` are argument-shape rules whose failure mode is a
  *silent* wrong request (dropped header, invalid Authorization header).
* `RESEND-007` .. `RESEND-010` return an error object instead of throwing, so
  they do not meet the "runtime throw with a paired rejection test" bar even
  where an upstream test asserts the exact message (`RESEND-009`,
  `RESEND-010`).

## 2. Manual verification notes

* **`package.json` engines** - read `repo/package.json` lines 11-19: `engines.node`
  is `">=20"` and `devEngines.runtime.version` is `">=22.12.0"`; matches the
  archive `manifest.json` `engines.node` value exactly.
* **Constructor / env fallback** - read `repo/src/resend.ts` lines 96-127: the
  key is optional, `process.env.RESEND_API_KEY` is read when it is falsy, and the
  only throw is `Missing API key. Pass it to the constructor \`new Resend("re_123")\``.
  Grepped `repo/src/resend.spec.ts` for `new Resend()`: the specs cover the env
  fallback (`L132-L141`), the explicit-key precedence (`L143-L151`) and the
  empty-env throw (`L153-L157`). No rule requires an inline key.
* **`{ data, error }` contract** - read `repo/src/interfaces.ts` lines 26-49
  (`Response<T>` union and `ErrorResponse`) and `repo/src/resend.ts` lines
  202-303 (`fetchRequest`): every non-2xx, unparseable body and transport failure
  returns an error object, and an abort does too: the outer `catch` turns it into
  `application_error` with `statusCode: null`. Only a failing React render in
  `emails` and `batch` rejects.
* **Idempotency** - read `repo/src/resend.ts` lines 305-338 (`post()`), grepped
  `idempotencyKey` in `repo/src/emails/emails.spec.ts` (asserts the header is set
  from the second argument) and read the archived page
  [idempotency-keys](https://resend.com/docs/dashboard/emails/idempotency-keys.md)
  for the 24 h window, 256-character limit and supported endpoints.
* **Webhook verification** - read `repo/src/webhooks/webhooks.ts` lines 36-46 and
  130-137 together with `repo/src/webhooks/webhooks.spec.ts` lines 915-958 (a real
  `standardwebhooks` round trip plus the "throws when the signature does not
  match" case) and the archived page
  [verify-webhooks-requests](https://resend.com/docs/webhooks/verify-webhooks-requests.md)
  for the `svix-id` / `svix-timestamp` / `svix-signature` header names and the
  "raw request body" warning. There is no `resend.webhooks.has()` in v6: the class
  exposes `create`, `get`, `list`, `update`, `remove`, `rotateSigningSecret`,
  `verify` and the `events` sub-resource (`webhooks.ts` L48-L137).
* **Contacts / contact properties** - read `repo/src/contacts/contacts.ts` in full
  and grepped `repo/src/contacts/contacts.spec.ts` for `audienceId` (tests at
  L186-L247 assert the `invalid_parameter` message for `segments` and `topics`);
  read `repo/src/contact-properties/contact-properties.ts` and the
  `returns error when missing id` tests at L184-L206, L262-L285 and L318-L340 of
  its spec.
* **Not blocklisted by mistake** - grepped `repo/CHANGELOG.md`: the only removals
  recorded are the dead `resource` field (6.17.1) and response-type fixes (6.17.2);
  `resend.audiences` is still present as a deprecated alias of `resend.segments`
  (`resend.ts` L73-L78), so nothing in 6.50.0 qualifies for a `prohibit` rule.

## 3. Engine gaps / deliberate omissions

Contracts that were verified in the pinned tree but deliberately NOT encoded as
deterministic rules:

1. **`new Resend()` with an empty `RESEND_API_KEY` throws** (`resend.ts` L107-L111,
   test `resend.spec.ts` L153-L157). The trigger is the *absence of an environment
   variable*, which an argument contract cannot see. Encoding "the key argument is
   required" would false-positive on the documented `new Resend()` form, so this is
   covered by `RESEND-BP-001` and `sdk-contracts.md` row 1.
2. **Key-function result contracts** (`missing_api_key`, `invalid_api_key`,
   `application_error` with the thrown reason appended - `resend.ts` L148-L179,
   tests L270-L383). The failure depends on the value the function returns at
   runtime, not on the call shape.
3. **Server-side limits**: 100 emails per batch, no attachments in batch, 50 `to`
   recipients, 40 MB of attachments, 10 requests/second per team and 256-character
   idempotency keys. None of these is validated client-side in v6.50.0 (batch
   `create()` posts the array untouched), so a synchronous rule would fire on code
   that only fails at the API. Covered as `RESEND-BP-012`, `RESEND-BP-013` and
   `RESEND-BP-015`.
4. **Dot-segment path guard** (`resend.ts` L202-L213, test `resend.spec.ts`
   L676-L717). The guard inspects the runtime string; the AST engine cannot decide
   whether an arbitrary expression contains `..`, so this stays advisory advice in
   `RESEND-BP-035` and contract row 18.
5. **`contacts.remove({})`, `topics.get('')`, `topics.update({})`,
   `topics.remove('')`, `suppressions.get('')`, `contactProperties.get('')`,
   `contactProperties.remove('')`, inbox selector without `inboxId`/`emailAddress`**
   - the same short-circuit family as `RESEND-007`, `RESEND-008` and `RESEND-009`.
   Each method needs its own rule ID (one ID per rule object in this engine), so
   they are documented in `sdk-contracts.md` rows 53, 55, 57, 59 and 60 rather than
   inflating the rule count.
6. **`templates.create()/duplicate()` chainable thenable** (`templates.ts` L43-L49,
   `chainable-template-result.ts` L6-L42). A `requireAwait` rule would be wrong:
   awaiting the result is supported (it is `PromiseLike`) and `.publish()` is the
   intended chain. Nothing to prohibit.
7. **`webhooks.verify` is synchronous** (`webhooks.ts` L130). `await` on a non-promise is harmless, so no rule.
8. **`x-batch-validation` header precedence** over `batchValidation`
   (`batch.ts` L39-L46, test `batch.spec.ts` L59-L67). Depends on a header name
   inside a nested request-options object plus a second argument value - not
   expressible with the current `checks` predicates without a high false-positive
   risk.
9. **Deprecated `audienceId` alias on `broadcasts.create` / `contacts.list`**
   (`create-broadcast-options.interface.ts` L27-L38, `contacts.ts` L111-L131). It
   still works, so a `prohibit` would block valid code.
10. **`resend` has no default export** (`index.ts` L20-L34). Worth documenting
    (contract row 82) but `kind: "import"` prohibit only supports `names: ["*"]`
    for a subpath, which would block the whole package.

## 4. Best-practices coverage

35 entries, `RESEND-BP-001` .. `RESEND-BP-035`, all 13 required fields populated.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [resend.ts L96-L127](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127), [interfaces.ts L26-L49](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/interfaces.ts#L26-L49), [readme.md L136-L174](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/readme.md#L136-L174), [send-with-nodejs](https://resend.com/docs/send-with-nodejs.md), [pagination](https://resend.com/docs/api-reference/pagination.md) |
| `sending-and-templates` | 6 | [parse-email-to-api-options.ts L41-L64](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64), [render.ts L1-L12](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/render.ts#L1-L12), [create-email-options.interface.ts L112-L124](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/interfaces/create-email-options.interface.ts#L112-L124), [send-email](https://resend.com/docs/api-reference/emails/send-email.md), [template-variables](https://resend.com/docs/dashboard/templates/template-variables.md), [attachments](https://resend.com/docs/dashboard/emails/attachments.md), [custom-headers](https://resend.com/docs/dashboard/emails/custom-headers.md) |
| `batch-and-scheduling` | 5 | [batch.ts L15-L55](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55), [create-batch-options.interface.ts L26-L36](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/interfaces/create-batch-options.interface.ts#L26-L36), [emails.ts L104-L128](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L104-L128), [batch-sending](https://resend.com/docs/dashboard/emails/batch-sending.md), [schedule-email](https://resend.com/docs/dashboard/emails/schedule-email.md), [rate-limit](https://resend.com/docs/api-reference/rate-limit.md) |
| `idempotency-and-retries` | 4 | [resend.ts L327-L329](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L327-L329), [idempotent-request.interface.ts L1-L8](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/interfaces/idempotent-request.interface.ts#L1-L8), [idempotency-keys](https://resend.com/docs/dashboard/emails/idempotency-keys.md), [errors](https://resend.com/docs/api-reference/errors.md) |
| `webhooks-and-verification` | 5 | [webhooks.ts L130-L137](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137), [webhooks.spec.ts L915-L958](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.spec.ts#L915-L958), [verify-webhooks-requests](https://resend.com/docs/webhooks/verify-webhooks-requests.md), [retries-and-replays](https://resend.com/docs/webhooks/retries-and-replays.md), [event-types](https://resend.com/docs/webhooks/event-types.md), [create-webhook](https://resend.com/docs/webhooks/create-webhook.md) |
| `domains-and-deliverability` | 4 | [domains.ts L50-L85](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/domains/domains.ts#L50-L85), [domain.ts L24-L37](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/domains/interfaces/domain.ts#L24-L37), [suppressions.ts L41-L92](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/suppressions/suppressions.ts#L41-L92), [add-a-domain](https://resend.com/docs/add-a-domain.md), [email-suppressions](https://resend.com/docs/dashboard/emails/email-suppressions.md), [dmarc](https://resend.com/docs/dashboard/domains/dmarc.md) |
| `error-handling-and-security` | 5 | [resend.ts L140-L182](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L140-L182), [interfaces.ts L1-L24](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/interfaces.ts#L1-L24), [create-api-key-options.interface.ts L4-L8](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/api-keys/interfaces/create-api-key-options.interface.ts#L4-L8), [api-keys permissions](https://resend.com/docs/dashboard/api-keys/permissions.md), [how-to-handle-api-keys](https://resend.com/docs/knowledge-base/how-to-handle-api-keys.md), [errors](https://resend.com/docs/api-reference/errors.md) |

Examples are TypeScript/TSX for the pinned 6.x surface (`import { Resend } from 'resend'`,
`{ data, error }` results, `idempotencyKey` in the request options, `webhooks.verify`
with the `svix-*` header mapping). No best practice duplicates a deterministic
rule's wiring instructions; the rules carry the argument-shape contracts and the
best practices carry architecture, lifecycle, security boundaries and
cross-cutting decisions.
