# resend v6 code-assist pack

Pinned package: **resend@6.50.0** (npm, Node.js SDK). Upstream repository `resend/resend-node`, pinned commit `661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11`. The package root is the repository root, so every source citation below points at `src/`, `package.json`, `readme.md` or `CHANGELOG.md` in that commit.

This pack teaches an assistant to write correct code against the Resend Node SDK v6 - the client and its `{ data, error }` result envelope, transactional email and template sends, batch and scheduled sending, idempotency keys and retries, webhook signature verification, domain provisioning and deliverability, and error/secret handling. It ships a small set of deterministic AST rules for the contracts that are provable in the pinned source, plus 35 best-practice entries organised into 7 topics; see `evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract inventory.

## Deterministic rules

10 rules: 1 blocking (the `engines.node` manifest rule) and 9 advisory. Advisory rules are real, verified SDK contracts, but they are not provable as hard blockers under this pack's zero-false-positive policy, so they never fail a build.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| RESEND-001 | manifest engines.node | blocking | Consumer Node.js engine must overlap the published `engines.node` range `>=20` of the package manifest. |
| RESEND-002 | instance requireAwait | advisory | `resend.emails.send/create` are async and resolve to `{ data, error }` - an un-awaited call returns a truthy Promise, so `error` is never observed. |
| RESEND-003 | instance requireAwait | advisory | `resend.batch.send/create` are async and resolve to `{ data, error }` (per-email ids plus `errors` in permissive mode) - await them. |
| RESEND-004 | new argumentContract | advisory | `new Resend(key?)` accepts a string key, a sync/async key function, or nothing (then `RESEND_API_KEY` is read); an options object such as `{ apiKey }` is not supported. |
| RESEND-005 | instance checks | advisory | `idempotencyKey` belongs in the second (request options) argument; inside the email payload it is dropped by `parseEmailToApiOptions()` and no `Idempotency-Key` header is sent. |
| RESEND-006 | instance checks | advisory | `resend.webhooks.verify()` is synchronous and takes one object `{ payload, headers: { id, timestamp, signature }, webhookSecret }`; positional arguments or the raw `svix-*` header bag make verification throw. |
| RESEND-007 | instance checks | advisory | `contacts.get/update` with an options object need `id` or `email`; otherwise the SDK returns `missing_required_field` (message: Missing "id" or "email" field) without calling the API. |
| RESEND-008 | instance checks | advisory | `contacts.update({...})` returns `missing_required_field` when the payload carries neither `id` nor `email`. |
| RESEND-009 | instance checks | advisory | `contactProperties.update({...})` returns `missing_required_field` (message: Missing "id" field) when `id` is empty or missing. |
| RESEND-010 | instance checks | advisory | `contacts.create({ audienceId, segments })` returns `invalid_parameter` - the deprecated `audienceId` cannot be combined with `segments` or `topics`. |

Rule sources:

- The `engines.node` rule cites [package.json L11-L13](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13).
- The selector rules cite the pinned implementation and, where one exists, the paired upstream test - for example [emails.ts L52-L76](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76), [batch.ts L15-L55](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55), [webhooks.ts L130-L137](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) and [webhooks.spec.ts L915-L958](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.spec.ts#L915-L958).
- `webhooks.verify` argument shape and header names follow the official page [verify-webhooks-requests](https://resend.com/docs/webhooks/verify-webhooks-requests.md).

## Best practices

35 entries (`RESEND-BP-001` ... `RESEND-BP-035`), every one with the full 13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `sending-and-templates` | 6 |
| `batch-and-scheduling` | 5 |
| `idempotency-and-retries` | 4 |
| `webhooks-and-verification` | 5 |
| `domains-and-deliverability` | 4 |
| `error-handling-and-security` | 5 |
| **total** | **35** |

### How `core` renders

The 6 `core` entries render inline in the main guide produced by `renderGuide(pack)`, together with every deterministic rule ID (both blocking and advisory) and an index of the other topics. The six non-core topics render as separate topic guides through `renderTopicGuides(pack)`: `sending-and-templates`, `batch-and-scheduling`, `idempotency-and-retries`, `webhooks-and-verification`, `domains-and-deliverability`, `error-handling-and-security`. Each topic guide contains its own entries with their guidance, avoid/prefer pairs, checklists, examples and citations.

## Files in this pack

- `pack.json` - catalog entry: manifest declaration, selectors, evidence list and best practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, manual verification notes, deliberate omissions and best-practice coverage.
- `docs/sdk-contracts.md` - 87 numbered contracts (throws, API rejections, type constraints, behavioural surprises and removed/renamed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at commit `661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11` with an in-range line anchor, or an archived `resend.com/docs` page. Package metadata is also published at https://www.npmjs.com/package/resend.

