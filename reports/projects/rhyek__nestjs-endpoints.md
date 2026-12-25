# rhyek/nestjs-endpoints

The scan reported no problems. 117 of the 2,018 checks stayed open.

| | |
|---|---|
| Project | [rhyek/nestjs-endpoints](https://github.com/rhyek/nestjs-endpoints) |
| Commit | [`aacfb0b`](https://github.com/rhyek/nestjs-endpoints/tree/aacfb0b7adc866078f72cc29abfc9e8d870e1b81) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 794 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,018 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,875 | The code follows the rule |
| Open | 117 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **2,018** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rhyek__nestjs-endpoints.csv](rhyek__nestjs-endpoints.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 35 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 21 | Another function builds it. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **117** | |

<details>
<summary>All 117 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-010` | [docs/snippets/src/db/db.module.ts:11](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/db/db.module.ts#L11) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 2 | `NEST-ASYNC-CONTEXT-001` | [packages/test/test-app-express/src/ledger/router.ts:85](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/ledger/router.ts#L85) | A condition decides whether node:async_hooks#AsyncLocalStorage runs |
| 3 | `NEST-INT-001` | [benchmarks/nestjs-app/src/app.controller.ts:38](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-app/src/app.controller.ts#L38) | Unresolved callable member intercept |
| 4 | `NEST-INT-001` | [benchmarks/nestjs-app/src/breakdown/controllers.ts:58](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-app/src/breakdown/controllers.ts#L58) | Unresolved callable member intercept |
| 5 | `NEST-MOD-001` | [benchmarks/nestjs-endpoints-app/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-endpoints-app/src/app.module.ts#L6) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [docs/snippets/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/app.module.ts#L6) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [examples/file-based-routing/packages/api/src/app.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/api/src/app.module.ts#L8) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:32](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L32) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:33](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L33) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:34](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L34) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:35](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L35) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:36](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L36) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [packages/test/test-app-express/src/app.module.ts:37](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L37) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [packages/test/test-app-express/src/auth/auth.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/auth/auth.module.ts#L8) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [benchmarks/nestjs-endpoints-app/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-endpoints-app/src/app.module.ts#L6) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [docs/snippets/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/app.module.ts#L6) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [examples/file-based-routing/packages/api/src/app.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/api/src/app.module.ts#L8) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:32](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L32) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:33](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L33) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:34](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L34) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:35](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L35) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:36](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L36) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [packages/test/test-app-express/src/app.module.ts:37](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L37) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [packages/test/test-app-express/src/auth/auth.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/auth/auth.module.ts#L8) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [benchmarks/nestjs-endpoints-app/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-endpoints-app/src/app.module.ts#L6) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [docs/snippets/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/app.module.ts#L6) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [examples/file-based-routing/packages/api/src/app.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/api/src/app.module.ts#L8) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:32](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L32) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:33](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L33) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:34](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L34) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:35](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L35) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:36](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L36) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [packages/test/test-app-express/src/app.module.ts:37](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L37) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [packages/test/test-app-express/src/auth/auth.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/auth/auth.module.ts#L8) | Unresolved import marker |
| 35 | `NEST-MOD-004` | [benchmarks/nestjs-endpoints-app/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-endpoints-app/src/app.module.ts#L6) | Unresolved collection entry |
| 36 | `NEST-MOD-004` | [docs/snippets/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/app.module.ts#L6) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [examples/file-based-routing/packages/api/src/app.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/api/src/app.module.ts#L8) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:32](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L32) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:33](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L33) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:34](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L34) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:35](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L35) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:36](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L36) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [packages/test/test-app-express/src/app.module.ts:37](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L37) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [packages/test/test-app-express/src/auth/auth.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/auth/auth.module.ts#L8) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [benchmarks/nestjs-endpoints-app/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-endpoints-app/src/app.module.ts#L6) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [docs/snippets/src/app.module.ts:6](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/docs/snippets/src/app.module.ts#L6) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [examples/file-based-routing/packages/api/src/app.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/api/src/app.module.ts#L8) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:32](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L32) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:33](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L33) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:34](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L34) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:35](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L35) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:36](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L36) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [packages/test/test-app-express/src/app.module.ts:37](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L37) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [packages/test/test-app-express/src/auth/auth.module.ts:8](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/auth/auth.module.ts#L8) | Unresolved collection entry |
| 55 | `NEST-MOD-007` | [benchmarks/nestjs-app/src/breakdown/main.ts:45](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-app/src/breakdown/main.ts#L45) | Unresolved collection entry |
| 56 | `NEST-PIPE-002` | [benchmarks/nestjs-app/src/breakdown/main.ts:54](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-app/src/breakdown/main.ts#L54) | Unproven argument context |
| 57 | `NEST-PIPE-002` | [benchmarks/nestjs-app/src/main.ts:13](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/benchmarks/nestjs-app/src/main.ts#L13) | Unresolved callable member transform |
| 58 | `NEST-TEST-001` | [packages/test/test-app-express/test/router-context.e2e-spec.ts:172](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/router-context.e2e-spec.ts#L172) | Unresolved lookup lifetime |
| 59 | `NEST-TEST-001` | [packages/test/test-app-express/test/router-context.e2e-spec.ts:172](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/router-context.e2e-spec.ts#L172) | Unresolved lookup lifetime |
| 60 | `NEST-TEST-002` | [packages/test/test-app-express/test/invoke-routers.e2e-spec.ts:17](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/invoke-routers.e2e-spec.ts#L17) | Unresolved argument of @nestjs/testing#Test.createTestingModule |
| 61 | `REACT-DOM-001` | [packages/test/test-journey/assets/project/apps/web/src/main.tsx:10](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-journey/assets/project/apps/web/src/main.tsx#L10) | A condition decides whether react-dom/client#default.createRoot runs |
| 62 | `RXJS-008` | [packages/test/test-app-express/src/app.module.ts:21](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/src/app.module.ts#L21) | A condition decides whether rxjs#throwError runs |
| 63 | `SUPERTEST-001` | [packages/test/test-app-express/test/listed-routers.e2e-spec.ts:24](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/listed-routers.e2e-spec.ts#L24) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-001` | [packages/test/test-app-express/test/router-middleware.e2e-spec.ts:105](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/router-middleware.e2e-spec.ts#L105) | Unresolved argument of supertest#default |
| 65 | `TQ-FORM-001` | [examples/file-based-routing/packages/client/test/catering.spec.tsx:21](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/test/catering.spec.tsx#L21) | Unresolved argument of @tanstack/react-form#useForm |
| 66 | `TQ-FORM-009` | [examples/file-based-routing/packages/client/src/shop/Catering.tsx:14](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/src/shop/Catering.tsx#L14) | Cannot verify @tanstack/react-form#useForm defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, va |
| 67 | `TQ-FORM-009` | [examples/file-based-routing/packages/client/test/catering.spec.tsx:21](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/test/catering.spec.tsx#L21) | Cannot verify @tanstack/react-form#useForm defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, va |
| 68 | `TQ-QUERY-001` | [packages/test/test-react-query-client/src/ProfilePage.tsx:7](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/src/ProfilePage.tsx#L7) | Unresolved argument of @tanstack/react-query#useMutation |
| 69 | `TQ-QUERY-001` | [packages/test/test-react-query-client/test/operation-tree.spec.tsx:59](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/operation-tree.spec.tsx#L59) | Unresolved argument of @tanstack/react-query#useMutation |
| 70 | `TQ-QUERY-002` | [examples/file-based-routing/packages/client/src/App.tsx:19](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/src/App.tsx#L19) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 71 | `TQ-QUERY-002` | [packages/test/test-react-query-client/src/App.tsx:24](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/src/App.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 72 | `TQ-QUERY-002` | [packages/test/test-react-query-client/test/operation-tree.spec.tsx:25](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/operation-tree.spec.tsx#L25) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 73 | `TQ-QUERY-002` | [packages/test/test-react-query-client/test/query-key.spec.tsx:43](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/query-key.spec.tsx#L43) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 74 | `TQ-QUERY-002` | [packages/test/test-react-query-client/test/use-api-client.spec.tsx:15](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/use-api-client.spec.tsx#L15) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 75 | `TQ-QUERY-013` | [examples/file-based-routing/packages/client/test/catering.spec.tsx:42](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/test/catering.spec.tsx#L42) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 76 | `TQ-QUERY-013` | [packages/test/test-react-query-client/test/client.spec.tsx:154](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/client.spec.tsx#L154) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 77 | `TQ-QUERY-013` | [packages/test/test-react-query-client/test/retry.spec.tsx:42](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/retry.spec.tsx#L42) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 78 | `TQ-QUERY-013` | [packages/test/test-react-query-client/test/use-api-client.spec.tsx:76](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/use-api-client.spec.tsx#L76) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 79 | `TQ-QUERY-015` | [packages/test/test-react-query-client/src/ProfilePage.tsx:7](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/src/ProfilePage.tsx#L7) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 80 | `TQ-QUERY-015` | [packages/test/test-react-query-client/test/operation-tree.spec.tsx:59](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-react-query-client/test/operation-tree.spec.tsx#L59) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 81 | `TQ-ROUTER-004` | [packages/test/test-journey/assets/project/apps/web/src/router.tsx:5](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-journey/assets/project/apps/web/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 82 | `TQ-ROUTER-005` | [packages/test/test-journey/assets/project/apps/web/src/main.tsx:11](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-journey/assets/project/apps/web/src/main.tsx#L11) | Cannot verify @tanstack/react-router#RouterProvider router |
| 83 | `VITEST-002` | [examples/file-based-routing/packages/client/test/catering.spec.tsx:15](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/examples/file-based-routing/packages/client/test/catering.spec.tsx#L15) | Unresolved argument of vitest#afterEach |
| 84 | `ZOD-027` | [packages/nestjs-endpoints/src/codegen/setup.spec.ts:42](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/codegen/setup.spec.ts#L42) | Unresolved argument of zod#z.object |
| 85 | `ZOD-027` | [packages/nestjs-endpoints/src/two-copies.spec.ts:199](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/two-copies.spec.ts#L199) | Unresolved argument of zod#z.object |
| 86 | `ZOD-027` | [packages/nestjs-endpoints/src/two-copies.spec.ts:204](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/two-copies.spec.ts#L204) | Unresolved argument of zod#z.object |
| 87 | `ZOD-027` | [packages/nestjs-endpoints/src/two-copies.spec.ts:239](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/two-copies.spec.ts#L239) | Unresolved argument of zod#z.object |
| 88 | `ZOD-027` | [packages/nestjs-endpoints/src/two-copies.spec.ts:240](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/two-copies.spec.ts#L240) | Unresolved argument of zod#z.object |
| 89 | `ZOD-027` | [packages/nestjs-endpoints/test/endpoint-shapes.ts:398](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/test/endpoint-shapes.ts#L398) | Unresolved argument of zod#z.object |
| 90 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:97](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L97) | Unresolved argument of zod#z.object |
| 91 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:98](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L98) | Unresolved argument of zod#z.object |
| 92 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:99](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L99) | Unresolved argument of zod#z.object |
| 93 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:104](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L104) | Unresolved argument of zod#z.object |
| 94 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:105](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L105) | Unresolved argument of zod#z.object |
| 95 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:121](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L121) | Unresolved argument of zod#z.object |
| 96 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:162](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L162) | Unresolved argument of zod#z.object |
| 97 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:163](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L163) | Unresolved argument of zod#z.object |
| 98 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:190](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L190) | Unresolved argument of zod#z.object |
| 99 | `ZOD-027` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:220](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L220) | Unresolved argument of zod#z.object |
| 100 | `ZOD-027` | [packages/test/test-app-express/test/handler-results.e2e-spec.ts:44](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/handler-results.e2e-spec.ts#L44) | Unresolved argument of zod#z.object |
| 101 | `ZOD-027` | [packages/test/test-app-express/test/without-swagger/app.ts:43](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/without-swagger/app.ts#L43) | Unresolved argument of zod#z.object |
| 102 | `ZOD-027` | [packages/test/test-app-express/test/without-swagger/app.ts:44](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/without-swagger/app.ts#L44) | Unresolved argument of zod#z.object |
| 103 | `ZOD-056` | [packages/nestjs-endpoints/src/codegen/clients.spec.ts:31](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/codegen/clients.spec.ts#L31) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 104 | `ZOD-056` | [packages/nestjs-endpoints/src/codegen/setup.spec.ts:42](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/nestjs-endpoints/src/codegen/setup.spec.ts#L42) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 105 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:99](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L99) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 106 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:99](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L99) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 107 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:104](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L104) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 108 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:104](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L104) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 109 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:105](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L105) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 110 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:121](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L121) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 111 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:162](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L162) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 112 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:163](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L163) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 113 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:190](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L190) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 114 | `ZOD-056` | [packages/test/test-app-express/test/client-typecheck.e2e-spec.ts:220](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/client-typecheck.e2e-spec.ts#L220) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 115 | `ZOD-056` | [packages/test/test-app-express/test/handler-results.e2e-spec.ts:44](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/handler-results.e2e-spec.ts#L44) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 116 | `ZOD-056` | [packages/test/test-app-express/test/without-swagger/app.ts:43](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/without-swagger/app.ts#L43) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 117 | `ZOD-056` | [packages/test/test-app-express/test/without-swagger/app.ts:44](https://github.com/rhyek/nestjs-endpoints/blob/aacfb0b7adc866078f72cc29abfc9e8d870e1b81/packages/test/test-app-express/test/without-swagger/app.ts#L44) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 1,205 | 34 | 0 |
| `supertest` | 7.2.2 | 0 | 436 | 2 | 0 |
| `@nestjs/core` | 12.4.0, 12.6.3 | 0 | 34 | 56 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 72 | 0 | 18 |
| `@tanstack/react-query` | 5.102.8 | 0 | 25 | 13 | 0 |
| `@nestjs/testing` | 12.4.0 | 0 | 33 | 3 | 0 |
| `react` | 19.2.8, 19.3.1 | 0 | 18 | 0 | 0 |
| `@testing-library/user-event` | 14.6.13, 14.6.7 | 0 | 13 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1, 6.3.0 | 0 | 9 | 0 | 3 |
| `axios` | 1.20.0 | 0 | 4 | 0 | 5 |
| `vitest` | 5.0.0, 5.1.0 | 0 | 6 | 1 | 0 |
| `@tanstack/react-form` | 1.33.6 | 0 | 2 | 3 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 3 | 2 | 0 |
| `playwright` | 1.65.1 | 0 | 5 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 4 | 1 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 3 | 1 | 0 |
| `react-dom` | 19.2.8, 19.3.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.13, 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.4.0 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.2, 8.4.0 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.45 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,875** | **117** | **26** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 1 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 5 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 10 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 10 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 10 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 10 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 10 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 33 | 1 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 1 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 82 | 2 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 187 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 85 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 82 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 4 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 17 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 1 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 4 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 5 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 4 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 1 | 0 |
| [`TQ-FORM-007`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 5 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 1 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 6 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 14 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 9 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 9 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 6 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 510 | 19 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 24 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 53 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 563 | 15 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify`, `vite`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@dotenvx/dotenvx`, `@kubb/adapter-oas`, `@kubb/ast`, `@kubb/core`, `@kubb/kit`, `@kubb/parser-ts`, `@kubb/plugin-axios`, `@kubb/plugin-client`, `@kubb/plugin-fetch`, `@kubb/plugin-react-query`, `@kubb/plugin-ts`, `@kubb/plugin-zod`, `@kubb/renderer-jsx`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/schematics`, `@oxc-node/core`, `@shikijs/vitepress-twoslash`, `@swc-node/register`, `@swc/core`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/express`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/supertest`, `callsites`, `jsdom`, `lint-staged`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `qs`, `reflect-metadata`, `semver`, `simple-git-hooks`, `tsdown`, `typescript`, `vitepress`, `vitepress-plugin-llms`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rhyek/nestjs-endpoints.git
cd nestjs-endpoints
git checkout aacfb0b7adc866078f72cc29abfc9e8d870e1b81
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
