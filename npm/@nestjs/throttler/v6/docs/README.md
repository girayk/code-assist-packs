# nest-throttler (`@nestjs/throttler` v6.8.0) — code-assist pack

Deterministic rules and reviewed best practices for **`@nestjs/throttler` 6.8.0**
(repo `nestjs/throttler`, pinned `919f9c7613d8eec5b991a1ec65630a506749d98d`). Everything in this pack
is derived from that pinned checkout and the archived official documentation; every citation is a
pinned `blob/<sha>/...#Lx-Ly` permalink or an archived docs URL
([rate-limiting.md](https://docs.nestjs.com/security/rate-limiting.md),
[llms-full.txt#rate-limiting](https://docs.nestjs.com/llms-full.txt#rate-limiting)).

- Rules: **6** unique ids, prefix `NEST-THROTTLE-` — **2 blocking**, **4 advisory**.
- Best practices: **24** entries, prefix `NEST-THROTTLE-BP-`, across the 4 mandated topics.
- Engine-independent contract inventory: **48** numbered rows in [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status and justification: [`evidence.md`](evidence.md).

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEST-THROTTLE-001 | participants `numericOptions` | yes | Effective guard values for `limit`, `ttl` and `blockDuration` (module options or `@Throttle()` metadata) must be numeric or numeric strings; the guard throws `Invalid "<option>" for the "<name>" throttler: expected a number, got …` otherwise. |
| NEST-THROTTLE-002 | `argumentContract` `present` | no | `ThrottlerModule.forRootAsync()` has no default and reads `options.imports` immediately, so calling it without an argument throws while the module is defined. |
| NEST-THROTTLE-003 | manifest `engines.node` | yes | Consumer `package.json` `engines.node` must overlap `^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0`, the range this release declares. |
| NEST-THROTTLE-004 | `argumentContract` `atLeastOnePresent` | no | `ThrottlerModule.forRootAsync({...})` must provide one of `useFactory`, `useClass` or `useExisting`; with none of the three the options provider injects `[options.useExisting \|\| options.useClass]`, which resolves to nothing. |
| NEST-THROTTLE-005 | `argumentContract` `plainObject` | no | `@Throttle(...)` takes one options object keyed by throttler name since v5; the removed two-parameter form `@Throttle(limit, ttl)` registers no metadata. |
| NEST-THROTTLE-006 | `checks` `plainObject` | no | Each named entry of `@Throttle({ <name>: … })` must be an object: `setThrottlerMetadata` reads `.ttl`, `.limit`, `.blockDuration`, `.getTracker` and `.generateKey`, so a bare value such as `{ default: 3 }` defines no metadata. |

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | Non-empty throttler configuration, millisecond semantics and time helpers, guard binding, `forRootAsync` factories, the published `engines.node` range. |
| `multi-throttler-and-limits` | 6 | Named throttler sets and matching decorator keys, partial `@Throttle()` overrides, `@SkipThrottle()` defaults and un-skipping, `blockDuration` (including `0`), every throttler evaluated per request and `limit: 0`, `skipIf`. |
| `storage-and-distributed` | 5 | Shared storage for replicas, the `ThrottlerStorage.increment` contract, millisecond-in/seconds-out records, the built-in sweeper and shutdown hook, counter resets when the tracker or key format changes. |
| `guards-and-overrides` | 8 | `trust proxy` behind proxies, the IPv6-aware default tracker and `ipv6SubnetPrefix`, WebSocket/GraphQL guard subclasses, `errorMessage` and `ThrottlerException`/429 handling, rate limit headers and `setHeaders`, `getTracker`/`generateKey` precedence, `ignoreUserAgents`, letting the exception reach the Nest exception layer. |

## Files

- [`evidence.md`](evidence.md) — one row per rule id: Block / Document / Hold, the reason, pinned
  source and (where one exists) upstream test permalinks, a section per new rule, and the deferred
  items.
- [`sdk-contracts.md`](sdk-contracts.md) — 48 numbered, engine-independent contract rows for
  `@nestjs/throttler@6.8.0` with the detection pattern that would observe each one.

## Verification summary

- `verify.cjs` (offline gates): `parsePack ok`; manifest `engines.node` declaration accepted;
  3 preserved selectors + 3 appended; all pack URLs verified offline; 3 new selector rules (3
  advisory) checked against the blocking bar; 24 best practices across the 4 mandated topics;
  guide renders; 48 sdk-contract rows; leak scan clean.
- `smoke.cjs` with 19 fixtures through the real `analyze()`: 19/19 pass — every new rule has a
  violating case, a valid-neighbour case and an unresolved/opaque case, plus a violating and a clean
  fixture for each of NEST-THROTTLE-001 and NEST-THROTTLE-002, plus no-argument/`null` neighbours
  for the `@Throttle()` rules and a case proving `forRootAsync()` reports only NEST-THROTTLE-002.

## Zero-false-positive notes

- Blocking is limited to the two categories the authoring spec allows: the manifest `engines.node`
  rule (NEST-THROTTLE-003) and the existing `numericOptions` participants contract with a paired
  upstream test (NEST-THROTTLE-001). Everything new is advisory.
- NEST-THROTTLE-004 uses `atLeastOnePresent` with `allowMissing: true`: it only reports the case
  where a `forRootAsync` options object is present and declares none of `useFactory`/`useClass`/
  `useExisting`. Combinations that are merely redundant (for example `useFactory` plus `useClass`)
  are not reported, and options that arrive through a variable, a spread or a cast stay unresolved
  instead of producing a finding.
- NEST-THROTTLE-005 allows a missing or null argument, because `for...in` over `undefined`/`null`
  registers nothing and throws nothing; only a provably non-object argument is reported.
- NEST-THROTTLE-006 uses `objectOnly: true` (so a non-object argument is left to NEST-THROTTLE-005)
  and `allowMissing: true` (so a decorator that only overrides named throttlers is clean). It checks
  the `default` key only, because the engine cannot iterate arbitrary keys of the options object.
- Values that arrive from imports, variables, spreads or casts stay `unknown` (no finding); only
  values proven from the source text are reported.
