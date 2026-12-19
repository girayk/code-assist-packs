# `@nestjs/jwt` v12.0.5 — code-assist pack

Deterministic rules and reviewed best practices for **`@nestjs/jwt` 12.0.5**
(`nestjs/jwt`, pinned at `11a32a6a01fb90c6bdd941186d85078b9e6d55d4`). Everything in this pack is
derived from the pinned checkout and the archived official NestJS documentation; every citation is
a pinned `blob/<sha>/...#Lx-Ly` permalink or an archived docs URL.

- Rules: **6** unique ids, prefix `NEST-JWT-` — **1 blocking** (`NEST-JWT-001`), **5 advisory**
  (`NEST-JWT-002` … `NEST-JWT-006`). `NEST-JWT-001` … `NEST-JWT-003` are the pre-existing rules and
  are preserved unchanged; `NEST-JWT-004` … `NEST-JWT-006` were appended.
- Best practices: **21** entries, prefix `NEST-JWT-BP-`, across the 4 pack topics
  (`core` 5, `signing-and-keys` 6, `verification-and-guards` 5, `async-config-and-security` 5).
- Engine-independent contract inventory: **40** numbered rows in
  [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status and justification: [`evidence.md`](evidence.md).

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEST-JWT-001 | `payloadOptions` (instance `sign`/`signAsync`) | yes | A string payload cannot be combined with object-only sign options (`expiresIn`, `notBefore`, `noTimestamp`, `audience`, `issuer`, `subject`, `jwtid`) from the call or from the module `signOptions`; the service throws `Payload as string is not allowed with the following sign options: …`. Paired upstream test. |
| NEST-JWT-002 | `argumentContract` present (arg 0) | no | `JwtModule.register()` reads `options.global` immediately, so calling it without an options object throws while the module is built. |
| NEST-JWT-003 | `argumentContract` present (arg 0) | no | `JwtModule.registerAsync()` reads `options.global`, `options.imports` and `options.extraProviders`, so calling it without an options object throws. |
| NEST-JWT-004 | `requireAwait` (instance `signAsync`/`verifyAsync`) | no | `JwtService.signAsync` and `verifyAsync` return a Promise (`Promise<string>` / `Promise<T>`); a statement-level call that is neither awaited nor returned discards the token or the payload and hides rejections. |
| NEST-JWT-005 | `checks` `atLeastOnePresent` (`useFactory`, `useClass`, `useExisting`) | no | `JwtModule.registerAsync` builds its `JWT_MODULE_OPTIONS` provider from one of those three keys; with none of them the options provider injects a token that resolves to nothing, so Nest cannot resolve the options at startup. |
| NEST-JWT-006 | `checks` `function` (`secretOrKeyProvider`, `allowMissing`) | no | `secretOrKeyProvider` is invoked as a function on every sign and verify, so a truthy non-function value makes the first token operation throw a `TypeError`. Absent or `undefined` values stay inactive. |

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | One registration per application, object payloads with `sub`, awaiting the async methods, default `expiresIn` plus per-call overrides, deliberate `global: true`. |
| `signing-and-keys` | 6 | Symmetric versus PEM key selection, the deprecated `secretOrPrivateKey`, `secretOrKeyProvider` precedence and its async rule, `KeyObject` reuse, per-call key overrides, explicit algorithms. |
| `verification-and-guards` | 5 | Verifying inside one guard or strategy, mapping the re-exported jsonwebtoken error classes to 401, constraining `algorithms`/`issuer`/`audience`, `decode()` is not authorisation, `verifyAsync` with an async provider. |
| `async-config-and-security` | 5 | `registerAsync` for secrets that live in configuration, choosing `useFactory`/`useClass`/`useExisting`, the `global` flag on async registrations, rate-limiting the token-minting routes, a separate registration per token type. |

## Files

- `pack.json` — the pack: 6 selectors and 21 best practices, all citations pinned.
- [`evidence.md`](evidence.md) — one row per rule id with Block / Document / Hold status, the
  reason and pinned permalinks; a section for each new rule; the deferred list.
- [`sdk-contracts.md`](sdk-contracts.md) — 40 numbered, engine-independent contract rows for
  `@nestjs/jwt@12.0.5` with the observation that detects each one.

## Zero-false-positive notes

- Only `NEST-JWT-001` is blocking: it is a runtime throw with a paired upstream rejection test
  (`jwt.service.spec.ts`). Every rule added in this enrichment is `advisory: true`, because the
  remaining contracts are either an argument-presence check (`NEST-JWT-002`/`NEST-JWT-003`), an
  un-awaited-Promise check without an upstream test (`NEST-JWT-004`) or a shape check on an
  option field (`NEST-JWT-005`, `NEST-JWT-006`).
- `NEST-JWT-005` uses `atLeastOnePresent`, which the engine leaves unresolved when the options
  object is opaque (spread from an unresolved binding, variable, factory call) or when any of the
  three keys is merely *maybe* present. Only an object literal that provably carries none of the
  three keys is reported.
- `NEST-JWT-006` is gated with `when.truthy` on the same field, so `secretOrKeyProvider: undefined`
  and an absent field are both inactive; only a provably truthy non-function value is reported.
- Receivers that arrive through a constructor type annotation (`private readonly jwtService:
  JwtService`) are outside the engine's instance resolution, so `NEST-JWT-004` reports only
  receivers it can prove (`new JwtService(...)` bound to a `const`); optional-chain calls
  (`jwtService?.signAsync(...)`) are explicitly inapplicable.
- Call sites nested inside a decorator (`@Module({ imports: [JwtModule.register(...)] })`) are not
  evaluated by the engine and surface as `unknown` rather than as a finding, for the pre-existing
  rules and the new ones alike. The smoke cases therefore place the calls at module scope.

## Verification summary

- Offline gates (`verify.cjs`): `parsePack` ok, 3 preserved selectors + 3 appended, 51 URLs verified
  offline, 3 new selector rules all advisory, guide renders 21 best practices across the 4 topics,
  `sdk-contracts.md` has 40 numbered rows, 0 leaks.
- One gate does not apply to this pack's mandated topic list: the harness asks for 4–5 non-core
  topics while the pack's topic slugs are exactly `core`, `signing-and-keys`,
  `verification-and-guards`, `async-config-and-security` (3 non-core). The topic list was kept as
  specified; the mismatch is in the validator's expected count, not in the entries.
- Smoke cases (`smoke.cjs`, 17 fixtures): one violating, one valid-neighbour and one
  unresolved/opaque edge case per new rule, plus a violating and a valid fixture per pre-existing
  rule id `NEST-JWT-001`, `NEST-JWT-002`, `NEST-JWT-003`. All 17 pass.
