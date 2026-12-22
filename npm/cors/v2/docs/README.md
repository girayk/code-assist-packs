# cors

The [pack](../pack.json) pins [cors](https://expressjs.com/en/resources/middleware/cors.html) 2.8.6 (repository commit `f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb`). It checks for a Node.js range that overlaps `engines.node: ">= 0.10"` and adds two option rules, all advisory: `origin: '*'` (or an omitted `origin`, which defaults to `*`) combined with `credentials: true`, and option keys that `cors` silently ignores.

**cors 2.8.6 performs no validation of its options.** `lib/index.js` merges the caller's object over four defaults with `object-assign` and reads a fixed list of properties; `cors(options)` itself never throws. An explicit `methods: undefined` or `optionsSuccessStatus: undefined` replaces the default and makes every preflight fail with a `TypeError` or `RangeError`, while other requests still work. That is why no rule is blocking: `CORS-001` only compares declared version ranges, and for both selector rules (`CORS-002`, `CORS-003`) there is no upstream rejection to pair them with. A rule that claimed otherwise would be a false positive.

The [evidence](evidence.md) records the upstream lines, the synthetic examples and the contracts the engine cannot express. The [SDK contracts](sdk-contracts.md) inventory the runtime behaviour of 2.8.6, including parts the deterministic engine does not cover.

## Rules

| Rule | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| CORS-001 | manifest `engines.node` | no | Consumer Node range must overlap `>=0.10`. |
| CORS-002 | `checks` (`notEquals` gated on `credentials`) | no | `credentials: true` must not be paired with `origin: '*'` or with no `origin` at all; both emit `Access-Control-Allow-Origin: *` next to `Access-Control-Allow-Credentials: true`. Browsers block a request with credentials then; a request without credentials still works. |
| CORS-003 | `checks` (`allowedKeys`) | no | Only `origin`, `methods`, `allowedHeaders`, `exposedHeaders`, `credentials`, `maxAge`, `preflightContinue`, `optionsSuccessStatus` (and the undocumented `headers` alias) are read; anything else is silently ignored. |

`CORS-002` is gated so it can never fire on a legitimate credentialed configuration: `cors({ origin: 'https://app.example.com', credentials: true })`, `cors({ origin: true, credentials: true })`, an array or RegExp allowlist, `cors({ origin: '*' })` without credentials and `cors()` all pass. Both rules use `objectOnly`, so `cors()` and `cors(handler)` never produce a gap.

## Best practices

10 inline entries (`topic: "core"`), so the generated guide renders them directly with no topic split.

| Range | Subject |
| --- | --- |
| CORS-BP-001..003 | CORS as a browser read permission, the `*` + credentials footgun, scoping `cors()` at the application level. |
| CORS-BP-004..006 | Preflight OPTIONS handling, origin delegates and error propagation, exact option spelling. |
| CORS-BP-007..010 | `allowedHeaders`/`exposedHeaders`, preflight-only `maxAge`/`methods`, `optionsSuccessStatus`, exact origin strings. |
