# DUCAT-UNIT/unit-cashu-mint

The scan reported no problems. 50 of the 262 checks stayed open.

| | |
|---|---|
| Project | [DUCAT-UNIT/unit-cashu-mint](https://github.com/DUCAT-UNIT/unit-cashu-mint), "Cashu ecash mint backed by Bitcoin Runes" |
| Commit | [`0b0b433`](https://github.com/DUCAT-UNIT/unit-cashu-mint/tree/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 125 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 262 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 208 | The rule does not concern this place or the installed version |
| **Total** | **262** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DUCAT-UNIT__unit-cashu-mint.csv](DUCAT-UNIT__unit-cashu-mint.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/app.ts:106](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L106) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/app.ts:112](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L112) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/app.ts:121](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L121) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-016` | [src/app.ts:106](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L106) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-016` | [src/app.ts:112](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L112) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [src/app.ts:121](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L121) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-021` | [src/app.ts:112](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L112) | Cannot verify fastify#default schema.body |
| 8 | `FASTIFY-021` | [src/app.ts:121](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/app.ts#L121) | Cannot verify fastify#default schema.body |
| 9 | `PG-002` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Unresolved argument of pg#Pool |
| 10 | `PG-002` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Unresolved argument of pg#Pool |
| 11 | `PG-002` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Unresolved argument of pg#Pool |
| 14 | `PG-002` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Unresolved argument of pg#Pool |
| 15 | `PG-002` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Unresolved argument of pg#Pool |
| 16 | `PG-005` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Unresolved argument of pg#Pool |
| 17 | `PG-005` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Unresolved argument of pg#Pool |
| 18 | `PG-005` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Unresolved argument of pg#Pool |
| 19 | `PG-005` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Unresolved argument of pg#Pool |
| 20 | `PG-005` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Unresolved argument of pg#Pool |
| 21 | `PG-005` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Unresolved argument of pg#Pool |
| 22 | `PG-005` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Unresolved argument of pg#Pool |
| 23 | `PG-006` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Unresolved argument of pg#Pool |
| 24 | `PG-006` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Unresolved argument of pg#Pool |
| 25 | `PG-006` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Unresolved argument of pg#Pool |
| 26 | `PG-006` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Unresolved argument of pg#Pool |
| 27 | `PG-006` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Unresolved argument of pg#Pool |
| 28 | `PG-006` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Unresolved argument of pg#Pool |
| 29 | `PG-006` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Unresolved argument of pg#Pool |
| 30 | `PG-008` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Cannot verify pg#Pool text |
| 31 | `PG-008` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Cannot verify pg#Pool text |
| 32 | `PG-008` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Cannot verify pg#Pool text |
| 33 | `PG-008` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Cannot verify pg#Pool text |
| 34 | `PG-008` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Cannot verify pg#Pool text |
| 35 | `PG-008` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Cannot verify pg#Pool text |
| 36 | `PG-008` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Cannot verify pg#Pool text |
| 37 | `PG-010` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Unresolved argument of pg#Pool |
| 38 | `PG-010` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Unresolved argument of pg#Pool |
| 39 | `PG-010` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Unresolved argument of pg#Pool |
| 40 | `PG-010` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Unresolved argument of pg#Pool |
| 41 | `PG-010` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Unresolved argument of pg#Pool |
| 42 | `PG-010` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Unresolved argument of pg#Pool |
| 43 | `PG-010` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Unresolved argument of pg#Pool |
| 44 | `PG-019` | [src/runes/UtxoManager.ts:31](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L31) | Unresolved argument of pg#Pool |
| 45 | `PG-019` | [src/runes/UtxoManager.ts:67](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L67) | Unresolved argument of pg#Pool |
| 46 | `PG-019` | [src/runes/UtxoManager.ts:83](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L83) | Unresolved argument of pg#Pool |
| 47 | `PG-019` | [src/runes/UtxoManager.ts:102](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L102) | Unresolved argument of pg#Pool |
| 48 | `PG-019` | [src/runes/UtxoManager.ts:118](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L118) | Unresolved argument of pg#Pool |
| 49 | `PG-019` | [src/runes/UtxoManager.ts:130](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L130) | Unresolved argument of pg#Pool |
| 50 | `PG-019` | [src/runes/UtxoManager.ts:154](https://github.com/DUCAT-UNIT/unit-cashu-mint/blob/0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c/src/runes/UtxoManager.ts#L154) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.5 | 0 | 0 | 0 | 128 |
| `pg` | 8.16.3 | 0 | 1 | 42 | 14 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 52 |
| `fastify` | 5.8.5 | 0 | 3 | 8 | 6 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 8 |
| **Total** | | **0** | **4** | **50** | **208** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 3 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 3 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 7 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 7 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 7 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 7 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 7 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 7 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 7 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 7 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 12 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 46 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 51 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 18 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 46 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `pino` 9.14.0 (rules cover 10.x), `vitest` 4.1.5 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bitcoinerlab/secp256k1`, `@cashu/cashu-ts`, `@fastify/cors`, `@fastify/rate-limit`, `@fastify/websocket`, `@noble/hashes`, `@noble/secp256k1`, `@scure/base`, `@types/node`, `@types/pg`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `bip32`, `bip39`, `bitcoinjs-lib`, `dotenv`, `eslint`, `eslint-config-prettier`, `pino-pretty`, `prettier`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DUCAT-UNIT/unit-cashu-mint.git
cd unit-cashu-mint
git checkout 0b0b4338ee0b06d8fe8ded6bed3ceafdba29940c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
