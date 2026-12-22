# Helmet

The [pack](../pack.json) pins [Helmet](https://helmet.js.org/) 9.0.0 (repository commit `53ad221cd2c9e888b44ce5bc550c3b208fa02bed`). It checks for a Node.js range that overlaps `engines.node: ">=22.0.0"` (advisory), blocks the two middlewares Helmet no longer ships (`helmet.expectCt()`, `helmet.featurePolicy()`), blocks the duplicated option pairs that make `helmet()` throw when a legacy alias and its header-named replacement are given together, blocks options passed to middlewares that accept none, blocks invalid `Strict-Transport-Security`, `Referrer-Policy` and cross-origin policy values, and blocks `helmet()` calls whose first argument is `null` or a simple value such as a string.

Every deterministic rule is either a manifest range (`HELMET-001`), a `prohibit` on an officially removed symbol (`HELMET-003`, `HELMET-004`), or a runtime rejection paired with the upstream test that asserts the same error (`test` permalink on every other rule).

The [evidence](evidence.md) records the upstream lines, the paired tests, the synthetic examples and the contracts the engine cannot express. The [SDK contracts](sdk-contracts.md) inventory the runtime behaviour of 9.0.0, including parts the deterministic engine does not cover.

## Rules

| Rule | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| HELMET-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=22.0.0`. |
| HELMET-002 | argument contract | yes | `helmet(x)` throws when `x` is `null`, a string, a number or a boolean. |
| HELMET-003 | `prohibit` | yes | `helmet.expectCt()` was removed in Helmet 7. |
| HELMET-004 | `prohibit` | yes | `helmet.featurePolicy()` was removed in Helmet 4. |
| HELMET-005..012 | `checks` (`exclusiveKeys`) | yes | `strictTransportSecurity`/`hsts`, `xContentTypeOptions`/`noSniff`, `xDnsPrefetchControl`/`dnsPrefetchControl`, `xDownloadOptions`/`ieNoOpen`, `xFrameOptions`/`frameguard`, `xPermittedCrossDomainPolicies`/`permittedCrossDomainPolicies`, `xPoweredBy`/`hidePoweredBy` and `xXssProtection`/`xssFilter` may not both be present. |
| HELMET-013..017 | `checks` (`boolean`) | yes | `xPoweredBy`, `xDownloadOptions`, `originAgentCluster`, `xContentTypeOptions` and `xXssProtection`, and the aliases `hidePoweredBy`, `ieNoOpen`, `noSniff` and `xssFilter`, take `true`/`false` only. |
| HELMET-018 | `checks` (`number`) | yes | `strictTransportSecurity({ maxAge })` must be a finite number in `0..3153600000`. |
| HELMET-019..020 | `checks` (`absent`) | yes | `maxage` and `includeSubdomains` are rejected typos. |
| HELMET-021 | `checks` (`oneOf`, arrays) | yes | `referrerPolicy({ policy })` must use the eight supported tokens. |
| HELMET-022..025 | `checks` (`oneOf`) | yes | `crossOriginEmbedderPolicy`, `crossOriginOpenerPolicy`, `crossOriginResourcePolicy` and `xPermittedCrossDomainPolicies` policy enums. |

Engine limit: an optional call (`helmet.expectCt?.()`) and a member that the file adds to `helmet` itself run, but HELMET-003 and HELMET-004 still report them.

## Best practices

18 entries across three topics. `core` renders inline in the generated guide; `csp-and-cross-origin` and `headers-and-v9-migration` render as topic guides next to it (the pack has more than 12 entries across two non-`core` topics).

| Topic | Entries | Subject |
| --- | --- | --- |
| `core` | 5 | Mount order, one option spelling per header, `false` instead of `null`, recording opt-outs, Node 22+. |
| `csp-and-cross-origin` | 6 | Default-directive overrides, quoting, `null` deletions, per-request nonce functions, report-only rollout, Cross-Origin-Embedder-Policy. |
| `headers-and-v9-migration` | 7 | Removed middlewares, HSTS range, Referrer-Policy tokens, X-Frame-Options, legacy aliases, X-XSS-Protection, X-Powered-By. |
