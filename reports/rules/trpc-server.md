# Rules for @trpc/server

This page shows the evidence for each of the 19 rules for `@trpc/server`. The rules were reviewed for release 11.37.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 14 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TRPC-001`](#trpc-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TRPC-002`](#trpc-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 57 of 57 |
| [`TRPC-003`](#trpc-003) | Error | Catches known mistakes, decides in real code | 336 | 53 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-004`](#trpc-004) | Warning | Catches known mistakes, decides in real code | 37 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-005`](#trpc-005) | Warning | Catches known mistakes, decides in real code | 117 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`TRPC-006`](#trpc-006) | Warning | Catches known mistakes, decides in real code | 37 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-007`](#trpc-007) | Warning | Catches known mistakes, decides in real code | 117 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`TRPC-008`](#trpc-008) | Error | Catches known mistakes, decides in real code | 3 | 2 | 0 | 0 | 0 | 9 of 9 |
| [`TRPC-009`](#trpc-009) | Error | Catches known mistakes, decides in real code | 10 | 54 | 0 | 0 | 0 | 27 of 27 |
| [`TRPC-010`](#trpc-010) | Warning | Catches known mistakes, decides in real code | 3,805 | 1,499 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-011`](#trpc-011) | Warning | Catches known mistakes, decides in real code | 3,813 | 1,491 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-012`](#trpc-012) | Error | Catches known mistakes, decides in real code | 3,892 | 1,412 | 0 | 0 | 0 | 12 of 12 |
| [`TRPC-013`](#trpc-013) | Error | Catches known mistakes, decides in real code | 33 | 0 | 0 | 0 | 0 | 33 of 33 |
| [`TRPC-014`](#trpc-014) | Error | Catches known mistakes, decides in real code | 354 | 35 | 0 | 0 | 0 | 36 of 36 |
| [`TRPC-015`](#trpc-015) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 33 of 33 |
| [`TRPC-016`](#trpc-016) | Error | Catches known mistakes, no decision in real code | 0 | 16 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-017`](#trpc-017) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-018`](#trpc-018) | Warning | Catches known mistakes, decides in real code | 5 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TRPC-019`](#trpc-019) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |

## TRPC-001

v11 replaced resolveHTTPResponse with the Fetch based resolveResponse. No entry point exports resolveHTTPResponse any more: a named import fails with a SyntaxError and a call through a namespace import throws TypeError: resolveHTTPResponse is not a function. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/www/v11/docs/migrate-from-v10-to-v11.md#L252-L256))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 4 of 4, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 4 of 4, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 4 of 4).

## TRPC-002

All experimental form-data helpers of v10 were removed in v11. The module '@trpc/server/adapters/node-http/content-type/form-data' that exported them is no longer in the package exports, so the import fails with ERR_PACKAGE_PATH_NOT_EXPORTED, and no other entry point exports the names. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/www/v11/docs/migrate-from-v10-to-v11.md#L266-L277))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 57 of 57 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 19 of 19, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 19 of 19, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 19 of 19).

## TRPC-003

Router records may not use the top-level keys then, call or apply, also with the value undefined: t.router({ then: ... }) throws Error: Reserved words used in `router({})` call: then. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 336 checks passed and 53 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 41 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).
- **Not counted:** 30 tries, because router() accepts a number and does not throw.

## TRPC-004

initTRPC.create() takes only the runtime config keys declared by RuntimeConfigOptions: transformer, errorFormatter, allowOutsideOfServer, isServer, isDev, defaultMeta, sse, jsonl, pathSeparator and experimental. Any other key is silently ignored at runtime. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 37 checks passed and 0 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-005

The create() call at the end of the initTRPC.context&lt;T>() / .meta&lt;T>() chain takes the same RuntimeConfigOptions object as initTRPC.create(): transformer, errorFormatter, allowOutsideOfServer, isServer, isDev, defaultMeta, sse, jsonl, pathSeparator and experimental. Other keys are ignored. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 117 checks passed and 0 stayed open. The rule reached a decision in 68 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 8 of 8, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 8 of 8, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 8 of 8).

## TRPC-006

The create() stores errorFormatter as it is and calls it for every failed procedure. With a value that is not a function, successful calls work, but the first error makes the handler reject with TypeError: config.errorFormatter is not a function. undefined and null give the default formatter. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 37 checks passed and 0 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-007

The chained create() stores errorFormatter as it is and calls it for every failed procedure. With a value that is not a function, successful calls work, but the first error makes the handler reject with TypeError: config.errorFormatter is not a function. undefined and null give the default formatter. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 117 checks passed and 0 stayed open. The rule reached a decision in 68 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 8 of 8, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 8 of 8, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 8 of 8).

## TRPC-008

create() reads transformer with 'input' in transformer. A string, a number or a boolean throws TypeError: Cannot use 'in' operator to search for 'input' in …. undefined and null mean no transformer. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 2 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 3 of 3, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 3 of 3).

## TRPC-009

create() reads transformer with 'input' in transformer. A string, a number or a boolean throws TypeError: Cannot use 'in' operator to search for 'input' in …. undefined and null mean no transformer. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 54 stayed open. The rule reached a decision in 9 repositories.
- **Known mistakes:** 27 of 27 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 9 of 9, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 9 of 9, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 9 of 9).

## TRPC-010

TRPCError.code must be one of the 21 keys of TRPC_ERROR_CODES_BY_KEY (PARSE_ERROR, BAD_REQUEST, INTERNAL_SERVER_ERROR, NOT_IMPLEMENTED, BAD_GATEWAY, SERVICE_UNAVAILABLE, GATEWAY_TIMEOUT, UNAUTHORIZED, PAYMENT_REQUIRED, FORBIDDEN, NOT_FOUND, METHOD_NOT_SUPPORTED, TIMEOUT, CONFLICT, PRECONDITION_FAILED, PAYLOAD_TOO_LARGE, UNSUPPORTED_MEDIA_TYPE, UNPROCESSABLE_CONTENT, PRECONDITION_REQUIRED, TOO_MANY_REQUESTS, CLIENT_CLOSED_REQUEST). ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,805 checks passed and 1,499 stayed open. The rule reached a decision in 66 repositories.
- **New projects:** 472 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-011

The TRPCError constructor always assigns this.code = opts.code, so an options object without a code produces an error whose code is undefined and which serialises as an unknown 500. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,813 checks passed and 1,491 stayed open. The rule reached a decision in 66 repositories.
- **New projects:** 475 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-012

The TRPCError constructor reads opts.cause, so new TRPCError() and new TRPCError(null) throw TypeError: Cannot read properties of undefined (reading 'cause') instead of making a TRPCError. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,892 checks passed and 1,412 stayed open. The rule reached a decision in 67 repositories.
- **New projects:** 477 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 4 of 4, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 4 of 4, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 4 of 4).

## TRPC-013

t.createCallerFactory(router) destructures router._def at once. Without a router it throws TypeError: Cannot destructure property '_def' of 'router' as it is undefined. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L510-L576))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 33 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 33 of 33 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 11 of 11, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 11 of 11, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 11 of 11).

## TRPC-014

t.router() calls Object.keys() on its argument. A missing or null argument throws TypeError: Cannot convert undefined or null to object. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 354 checks passed and 35 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 41 decisions, no findings.
- **Known mistakes:** 36 of 36 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 12 of 12, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 12 of 12, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 12 of 12).

## TRPC-015

t.mergeRouters(...routers) takes the routers as separate arguments and reads router._def.record of each one. A list, null or a simple value throws TypeError: Cannot read properties of undefined (reading 'record'). ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L592-L661))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 33 of 33 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 11 of 11, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 11 of 11, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 11 of 11).

## TRPC-016

tracked(id, data) throws an Error when id is an empty string (`id` must not be an empty string …) or contains a line break or a null character. The id becomes a Server-Sent Events id, which the client sends back as lastEventId. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/stream/tracked.ts#L46-L66))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 16 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).
- **Not counted:** 6 tries, because tracked() accepts a number as id and does not throw.

## TRPC-017

resolveResponse is an async function returning Promise&lt;Response>; dropping the promise leaves the request unanswered. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/http/resolveResponse.ts#L356-L358))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-018

callTRPCProcedure (callProcedure in the source) is an async function that finds the procedure at the path, runs it and returns its result. Without await the result is lost and an error becomes an unhandled rejection. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L471-L508))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

## TRPC-019

sse({ id, data }) is a deprecated wrapper that forwards to tracked(id, data); the v11 docs and source both point at tracked() as the supported way to tag subscription events. ([source](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/stream/tracked.ts#L24-L31))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([icflorescu/trpc-sveltekit](https://github.com/icflorescu/trpc-sveltekit/tree/420fc6dbcfda3d8b99111ed7a8e30bc056f0b62c) with release 11.25.2: 2 of 2, [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 11.37.2: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 11.36.7: 2 of 2).

[All rules](../rules.md)
