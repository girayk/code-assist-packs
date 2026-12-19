# Evidence — `@nestjs/jwt` v12.0.5 pack

Pinned checkout: `nestjs/jwt` @ `11a32a6a01fb90c6bdd941186d85078b9e6d55d4` (release `12.0.5`).
Every link below is either a pinned `blob/<sha>/...#Lx-Ly` permalink at that commit or the archived
official documentation page (kept with its `.md` suffix, or the `llms-full.txt#<anchor>` form).

The three pre-existing rules (`NEST-JWT-001` … `NEST-JWT-003`) still carry the permalinks they were
published with, which point at an earlier commit of the same files; `pack.json` keeps those values
untouched. The line numbers quoted in this document were re-checked against the pinned checkout.

Status meanings:

- **Block** — allowed to fail a build: manifest `engines.node` match, `prohibit` on a symbol verified
  absent from the pinned package, or a runtime `throw` with a paired upstream test.
- **Document** — real contract provable from the pinned checkout but not under the blocking bar;
  shipped as `advisory`.
- **Hold** — contract known but deliberately not encoded as a rule (reason given).

## Rule rows

| Rule | Status | Why | Source / test |
| --- | --- | --- | --- |
| NEST-JWT-001 | Block (c) | `sign()` and `signAsync()` throw `Payload as string is not allowed with the following sign options: …` when the payload is a string and any merged sign option is outside `['secret', 'privateKey']`. The upstream suite asserts the exact message for a per-call option and for a module-level `signOptions` default, and asserts that an object payload does not throw. | [jwt.service.ts#L53-L63](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L53-L63), [jwt.service.ts#L92-L105](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L92-L105); test [jwt.service.spec.ts#L515-L566](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.spec.ts#L515-L566) |
| NEST-JWT-002 | Document (advisory) | `register(options)` reads `options.global` on the first statement of the dynamic-module factory, so a call with no argument throws a `TypeError`. No upstream test asserts this call shape, so it cannot be blocking. | [jwt.module.ts#L19-L25](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L19-L25) |
| NEST-JWT-003 | Document (advisory) | `registerAsync(options)` reads `options.global`, `options.imports` and `options.extraProviders`, so a call with no argument throws for the same reason; again with no upstream test. | [jwt.module.ts#L27-L37](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L27-L37) |
| NEST-JWT-004 | Document (advisory) | Both async methods are declared as returning a Promise and are implemented as `new Promise(...)` around the jsonwebtoken callback, so the token or payload only exists after the promise settles. Un-awaited statement calls are a real defect, but no upstream test asserts an un-awaited call, so the rule stays advisory. | [jwt.service.ts#L68-L117](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L68-L117), [jwt.service.ts#L143-L168](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L143-L168); related [jwt.service.spec.ts#L567-L594](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.spec.ts#L567-L594) |
| NEST-JWT-005 | Document (advisory) | `createAsyncProviders` branches on `useExisting \|\| useFactory` and otherwise registers `{ provide: options.useClass, useClass: options.useClass }`, while `createAsyncOptionsProvider` injects `[options.useExisting \|\| options.useClass]` when no `useFactory` is given. With none of the three keys the options provider resolves to nothing and Nest cannot supply `JWT_MODULE_OPTIONS`; the failure surfaces in the container, not in this package, and no upstream test asserts it. | [jwt.module.ts#L39-L70](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L39-L70) |
| NEST-JWT-006 | Document (advisory) | `getSecretKey` calls `this.options.secretOrKeyProvider(secretRequestType, token, options)` whenever the option is truthy, so a non-function value fails on the first sign or verify with a `TypeError`. The option is typed as a function in the interface; the runtime check is not covered by an upstream test. | [jwt.service.ts#L215-L233](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L215-L233), [jwt-module-options.interface.ts#L22-L26](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/interfaces/jwt-module-options.interface.ts#L22-L26) |

## NEST-JWT-004 — un-awaited `signAsync` / `verifyAsync`

- Selector: `{ feature: "jwtAsync", kind: "instance", names: ["JwtService"], from: "@nestjs/jwt",
  members: ["signAsync", "verifyAsync"], requireAwait: { id: "NEST-JWT-004", advisory: true } }`.
- Contract: `signAsync` is declared `Promise<string>` and returns `new Promise((resolve, reject) =>
  Promise.resolve().then(() => secret).then(scrt => jsonwebtoken.sign(..., (err, encoded) =>
  err ? reject(err) : resolve(encoded))))`; `verifyAsync` has the same shape around
  `jsonwebtoken.verify`. Nothing resolves synchronously, so a statement-level call that is neither
  awaited nor returned drops the token and turns a rejection into an unhandled rejection.
- Why advisory: no upstream test asserts an un-awaited call; the blocking bar requires a paired
  rejection test.
- Zero-false-positive guards (all exercised by the smoke fixtures): a receiver that only arrives
  through a constructor type annotation is treated as unproven and skipped, optional-chain calls
  (`jwtService?.signAsync(...)`) are inapplicable, and awaited or returned calls, including
  `return jwtService.signAsync(...)`, are not reported.
- Smoke: violating fixture fires `NEST-JWT-004`; awaited/returned neighbour and the optional-chain
  and injected-receiver edge cases stay clean.

## NEST-JWT-005 — `registerAsync` needs a provider source

- Selector: `{ feature: "jwtModuleAsyncSource", kind: "call", names: ["JwtModule.registerAsync"],
  from: "@nestjs/jwt", checks: [{ argument: 0, fields: ["useFactory", "useClass", "useExisting"],
  expect: "atLeastOnePresent", rule: { id: "NEST-JWT-005", advisory: true } }] }`.
- Contract: `createAsyncProviders` returns
  `[createAsyncOptionsProvider(options)]` when `useExisting || useFactory`, and otherwise adds
  `{ provide: options.useClass, useClass: options.useClass }`; `createAsyncOptionsProvider` returns
  the `useFactory` provider (with `inject: options.inject || []`) or
  `{ provide: JWT_MODULE_OPTIONS, useFactory: async (optionsFactory) => await
  optionsFactory.createJwtOptions(), inject: [options.useExisting || options.useClass] }`. With
  none of the three keys the inject list holds `undefined`, so Nest cannot resolve the options.
- Why advisory: the error is raised by the Nest container at bootstrap, not by a throw in this
  package, and there is no upstream test for the empty-options call.
- Zero-false-positive guards: `atLeastOnePresent` leaves the check unresolved when the argument is
  opaque (a spread from an unresolved binding), a variable holding a non-literal, a factory call,
  or when any of the three keys is merely *maybe* present. It reports only an options object that
  provably carries none of the three keys — including the no-argument call, which is why the
  `NEST-JWT-003` regression fixture fires both ids.
- Smoke: violating fixture (`registerAsync({ global: true })`) fires `NEST-JWT-005`; `useFactory`,
  `useClass` and `useExisting` neighbours stay clean; the factory-call and opaque-spread edge cases
  report `unknown` and no finding.

## NEST-JWT-006 — `secretOrKeyProvider` must be a function

- Selector: `{ feature: "jwtSecretProvider", kind: "call", names: ["JwtModule.register"],
  from: "@nestjs/jwt", checks: [{ argument: 0, fields: ["secretOrKeyProvider"], expect: "function",
  allowMissing: true, when: { field: "secretOrKeyProvider", truthy: true },
  rule: { id: "NEST-JWT-006", advisory: true } }] }`.
- Contract: `getSecretKey` starts with
  `this.options.secretOrKeyProvider ? this.options.secretOrKeyProvider(secretRequestType, token,
  options) : …`, so the option is invoked on every sign and verify. A truthy non-function value (for
  example a secret string typed into the provider field by mistake) throws `TypeError: … is not a
  function` on the first token operation.
- Why advisory: the failure is a `TypeError` at first use, not a checked throw in the module, and
  no upstream test asserts it.
- Zero-false-positive guards: `allowMissing` plus `when.truthy` on the same field keep an absent
  field and an explicit `secretOrKeyProvider: undefined` inactive (the upstream test suite itself
  passes `secretOrKeyProvider: undefined` to disable a provider). A provider that is a reference to
  an imported function is unresolved by the engine and produces no finding.
- Smoke: violating fixture (string value) fires `NEST-JWT-006`; arrow-function and plain-`secret`
  neighbours stay clean; `undefined` and the imported-reference edge case stay clean and report
  `unknown`.

## Deferred / deliberately omitted

| Candidate | Status | Why it is not a rule | Evidence |
| --- | --- | --- | --- |
| `sign()`/`signAsync()`/`verify()`/`verifyAsync()` called with no payload or token | Hold | The wrapper passes the argument straight to jsonwebtoken (`jsonwebtoken.sign(payload, secret, signOptions)`); any rejection comes from jsonwebtoken 9.0.3, not from this repository, and no test in this repository asserts it. | [jwt.service.ts#L65-L65](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L65-L65), [jwt.service.ts#L136-L140](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L136-L140) |
| `decode()` accepts anything and returns `null` for malformed tokens | Hold | A single pass-through to `jsonwebtoken.decode` with no guard and no error path, so there is nothing to decide statically. Covered by `NEST-JWT-BP-015`. | [jwt.service.ts#L182-L187](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L182-L187) |
| A truthy `secretOrPrivateKey` overrides the resolved key and logs a deprecation warning | Hold | Expressible only as "this field must be absent", and the enrichment was bounded to three new rules (`NEST-JWT-004` … `NEST-JWT-006`). It is also falsy-tolerant: the override only happens when the value is truthy, so an `absent` check would need a `when.truthy` gate. First candidate if the pack grows. Covered meanwhile by `NEST-JWT-BP-007`. | [jwt.service.ts#L204-L213](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L204-L213), [jwt.service.spec.ts#L278-L323](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.spec.ts#L278-L323) |
| An async `secretOrKeyProvider` used with sync `sign()`/`verify()` throws `WrongSecretProviderError` | Hold | The decision depends on what the provider function returns at runtime (a Promise or a plain key); nothing at the call site proves it. Covered by `NEST-JWT-BP-008` and `NEST-JWT-BP-016`. | [jwt.service.ts#L45-L51](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L45-L51), [jwt.service.ts#L128-L134](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L128-L134), [jwt.errors.ts#L1-L1](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.errors.ts#L1-L1) |
| `registerAsync` with *more than one* of `useFactory`/`useClass`/`useExisting` | Hold | The implementation silently prefers `useFactory` over `useExisting`/`useClass`, so the combination is a real smell, but "at most one of three" needs an exclusive-count test kind over possibly unresolved values, and a factory arriving from a variable would produce a false positive. `NEST-JWT-005` deliberately checks only that at least one source exists. | [jwt.module.ts#L39-L70](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L39-L70) |
| `global` must be a boolean, and `signOptions`/`verifyOptions` must be plain objects | Hold | Both are real shape contracts, but a wrong type fails later inside Nest or jsonwebtoken with an unrelated message, and the static win is marginal next to the best-practice guidance. Also, `global` is frequently computed from configuration, which the engine leaves unresolved. | [jwt.module.ts#L19-L37](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L19-L37), [jwt-module-options.interface.ts#L12-L28](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/interfaces/jwt-module-options.interface.ts#L12-L28) |
| `secretOrKeyProvider` configured together with `secret`/`privateKey` | Hold | Not a throw: the provider simply wins (`getSecretKey` checks it first), so this is a precedence surprise rather than a defect, and reporting it would flag legitimate setups that keep a static fallback for tests. Covered by `NEST-JWT-BP-010`. | [jwt.service.ts#L221-L228](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.service.ts#L221-L228) |
| `@Module`-nested `JwtModule.register(...)` call sites | Hold | Call sites inside a decorator are not evaluated by the engine (they surface as `unknown`), so `NEST-JWT-002`, `NEST-JWT-003`, `NEST-JWT-005` and `NEST-JWT-006` only decide on calls the engine can evaluate. This is an engine property, not an upstream contract. | [jwt.module.ts#L19-L37](https://github.com/nestjs/jwt/blob/11a32a6a01fb90c6bdd941186d85078b9e6d55d4/lib/jwt.module.ts#L19-L37) |
| Two external research links that used to sit in `docs/README.md` | Hold | They pointed at documents in another repository on an unpinned branch, which the citation rules do not allow, so the enriched README carries only pinned permalinks and archived docs URLs. | — |
