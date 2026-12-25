# Rules for elysia

This page shows the evidence for each of the 9 rules for `elysia`. The rules were reviewed for release 1.4.33. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`ELYSIA-001`](#elysia-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 16 of 16 |
| [`ELYSIA-002`](#elysia-002) | Warning | Catches known mistakes, decides in real code | 2 | 5 | 0 | 0 | 0 | 4 of 4 |
| [`ELYSIA-003`](#elysia-003) | Error | Catches known mistakes, decides in real code | 4 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`ELYSIA-004`](#elysia-004) | Warning | Catches known mistakes, decides in real code | 3 | 19 | 0 | 0 | 0 | 8 of 8 |
| [`ELYSIA-005`](#elysia-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 16 of 16 |
| [`ELYSIA-006`](#elysia-006) | Warning | Catches known mistakes, decides in real code | 5 | 0 | 0 | 0 | 0 | 8 of 8 |
| [`ELYSIA-007`](#elysia-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 8 of 8 |
| [`ELYSIA-008`](#elysia-008) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 8 of 8 |
| [`ELYSIA-009`](#elysia-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 8 of 8 |

## ELYSIA-001

Elysia is an ES class exported as both the default and the named Elysia export; calling it as a function without new throws a native TypeError. ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L196-L196))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 16 of 16 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 4 of 4, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 4 of 4, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 4 of 4, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 4 of 4).

## ELYSIA-002

sse() retry must be a non-negative safe integer; a negative or fractional retry makes the returned payload throw a TypeError when serialized to SSE. ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 5 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 4 of 4 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 1 of 1, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 1 of 1, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 1 of 1).

## ELYSIA-003

signCookie(value, secret) throws a TypeError('Secret key must be provided') when secret is null or undefined. ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 10 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 3 of 3, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 3 of 3, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 3 of 3).

## ELYSIA-004

Enabling cookie.sign without a usable cookie.secrets value makes signed-cookie handling throw at runtime ('cookie secret must be defined' or "cookie secret can't be an empty string"). ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 19 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 8 of 8 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 2 of 2, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 2 of 2, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 2 of 2).

## ELYSIA-005

Elysia 1.1 renamed the onResponse lifecycle hook to onAfterResponse; the Elysia instance no longer defines onResponse, so calling app.onResponse(...) throws a TypeError. ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L1121-L1121))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 16 of 16 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 4 of 4, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 4 of 4, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 4 of 4, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 4 of 4).

## ELYSIA-006

Elysia 1.3 removed as('plugin') in favour of as('scoped'); as() treats every value other than 'scoped' as 'global', silently promoting local hooks to global scope. A missing argument means 'scoped'. ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678))

- **Verdict:** Catches known mistakes, decides in real code.
- **Applies from** release 1.3.0 on.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 8 of 8 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 2 of 2, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 2 of 2, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 2 of 2).

## ELYSIA-007

replaceSchemaType(schema, { rootOnly: true, excludeRoot: true }) throws "Can't set both rootOnly and excludeRoot". ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L52-L58))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 8 of 8 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 2 of 2, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 2 of 2, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 2 of 2).

## ELYSIA-008

replaceSchemaType(schema, { rootOnly: true, onlyFirst: 'object' }) throws "Can't set both rootOnly and onlyFirst". ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L59-L61))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 8 of 8 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 2 of 2, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 2 of 2, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 2 of 2).

## ELYSIA-009

replaceSchemaType(schema, { rootOnly: true, untilObjectFound: true }) throws "Can't set both rootOnly and untilObjectFound". ([source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L62-L64))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 8 of 8 caught ([LibirSoft/elysia-adapter](https://github.com/LibirSoft/elysia-adapter/tree/613211030d609717f52cd56cd94eaba76e61c40f) with release 1.4.32: 2 of 2, [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) with release 1.4.22: 2 of 2, [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) with release 1.4.9: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.4.32: 2 of 2).

[All rules](../rules.md)
