# nest-jwt evidence (`@nestjs/jwt` 12.0.5)

Pinned upstream: nestjs/jwt at `75cabf306592d81cd8e016ce40b10d3bc691851d`.

| ID | API | kind | severity | why |
|---|---|---|---|---|
| NEST-JWT-001 | `JwtService.sign` / `signAsync` | payloadOptions | blocking | A string payload combined with object-only sign options (from the call or module `signOptions`) throws; covered by `jwt.service.spec.ts` L555-L654. |
| NEST-JWT-002 | `JwtModule.register` | present (arg 0) | advisory | `register` reads `options.global` straight away (`jwt.module.ts` L19-L25), so calling it with no argument throws a TypeError while the module is being built. |
| NEST-JWT-003 | `JwtModule.registerAsync` | present (arg 0) | advisory | `registerAsync` reads `options.global`, `options.imports` and `options.extraProviders` (`jwt.module.ts` L27-L37), so calling it with no argument throws. |

## Deferred

- `JwtService.sign`/`signAsync`/`verify`/`verifyAsync` with no payload/token: the wrapper passes these through unchecked (`jwt.service.ts` L46-L191). Any rejection comes from the `jsonwebtoken` dependency, not this repository, and no nestjs/jwt test asserts it. The evidence would have to come from another repository at an unpinned version, so these were not added.
- `JwtService.decode`: delegates to `jsonwebtoken.decode` with no guard (L205-L210). Nothing to check.
- `secretOrPrivateKey` deprecation warning (L233-L242): logged only when the option is truthy at module level, and it is often set through factories. No supported test kind (present/nonNullFields/...) matches "field must be absent", so it cannot be expressed exactly.
- `secretOrKeyProvider` returning a Promise with sync `sign`/`verify` (L58-L64, L142-L148): throws `WrongSecretProviderError`, but this depends on what the provider returns at runtime, so it cannot be decided statically with these test kinds.
- `registerAsync` without `useFactory`/`useClass`/`useExisting` (L39-L70): this builds a provider with an undefined token, and Nest's container rejects it, not this module. There is no matching upstream test here, and "exactly one of" with possibly undefined values is not proven equivalent to `exactlyOneTruthy`.
