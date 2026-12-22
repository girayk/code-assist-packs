# Evidence ledger — `sentry-node` (`@sentry/node` 11.28.0)

Pinned upstream: `getsentry/sentry-javascript` @ `5de8a7284fa68d83585022218b1a2d69db575441`
(tag `11.28.0`). The Node SDK source lives in `packages/node/`, shared exports in
`packages/core/`, framework/server helpers in `packages/server-utils/`.

## 1. Deterministic rules

| Rule | Source (pinned) | Status | Verified contract |
| --- | --- | --- | --- |
| SENTRY-NODE-001 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11 | Advisory: manifest rule, range equals the published `engines.node` verbatim | `engines.node` is exactly `>=20.19.0 <22.0.0 \|\| >=22.12.0 <23.0.0 \|\| >=23.2.0`. |
| SENTRY-NODE-002 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/src/index.ts#L1-L268 | Reproduced: `TypeError: Sentry.startTransaction is not a function` | `startTransaction` and `configureScope` removed in 8.x; both absent from `packages/node/src/index.ts` (grep count 0). |
| SENTRY-NODE-003 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/docs/migration/v8-to-v9.md#L267 | Reproduced: `TypeError: Sentry.getCurrentHub is not a function` | `getCurrentHub()`, `Hub`, `getCurrentHubShim()` removed in 9.x; `getCurrentHub`/`getCurrentHubShim` absent from `packages/node/src/index.ts` (grep count 0). |
| SENTRY-NODE-004 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/docs/migration/v7-to-v8.md#L600-L610 | Reproduced: `TypeError: Cannot read properties of undefined (reading 'requestHandler')` | No `Handlers` export exists anywhere in the v11 public surface, so all four `Handlers` calls (`requestHandler`, `tracingHandler`, `errorHandler`, `trpcMiddleware`) throw on property access of `undefined`. |
| SENTRY-NODE-005 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/src/index.ts#L1-L268 | Reproduced: `TypeError: Sentry.otlpIntegration is not a function`, the same for the other five names | `otlpIntegration` → `openTelemetryIntegration`, `inboundFiltersIntegration` → `eventFiltersIntegration`, `instrumentLangGraph` → `instrumentStateGraph`; `connectIntegration`, `generateInstrumentOnce`, `preloadOpenTelemetry` deleted. All 6 names absent from `packages/node/src/index.ts`. |
| SENTRY-NODE-006 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1652-L1654 | Reproduced: `ERR_PACKAGE_PATH_NOT_EXPORTED` for `import` and `require` | `@sentry/node/init`, `@sentry/node/preload`, `@sentry/node/loader` removed; the `exports` map only keeps `.`, `./import`, `./vite`, `./rollup`, `./webpack`, `./esbuild`, `./nitro`, `./package.json`. |
| SENTRY-NODE-007 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565 | Advisory: runs without an error or a warning | `sendDefaultPii`, `skipOpenTelemetrySetup`, `enableLogs`, `enableMetrics` are removed and absent from `Options`/`NodeOptions`; passing them is ignored. |
| SENTRY-NODE-008 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221 | Advisory: data is lost with `process.exit()`, but not when the process ends by itself | `flush(timeout?)` and `close(timeout?)` are `async` and return `Promise<boolean>`; both resolve `false` when no client is bound. Without a DSN a client is bound and both resolve `true`. |
| SENTRY-NODE-009 | https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79 | Advisory: still exported and functional | `setupExpressErrorHandler`, `setupFastifyErrorHandler`, `setupKoaErrorHandler`, `setupHapiErrorHandler`, `expressErrorHandler` carry `@deprecated` JSDoc and are documented for removal in the next major. |

Ledger: 9 rules — 5 blocking (absent-symbol `prohibit`, each failure reproduced with the real package),
4 advisory (1 manifest + 3). There is no upstream test for the absence of an export.

## 2. Manual verification notes (what was read/grepped in the pinned tree)

**Exports surface (SENTRY-NODE-002 … 005, 009).** Read `packages/node/src/index.ts` in full
(268 lines). It is the single public entry point (`exports["."]` → `build/{esm,cjs}/runtime/index.js`).
Grep counts in that file: `startTransaction` 0, `configureScope` 0, `getCurrentHub` 0, `makeMain` 0,
`Hub` 0, `Handlers` 0, `Integrations` 0, `captureUserFeedback` 0, `otlpIntegration` 0,
`inboundFiltersIntegration` 0, `instrumentLangGraph` 0, `connectIntegration` 0,
`generateInstrumentOnce` 0, `preloadOpenTelemetry` 0, `SentryContextManager` 0,
`SentryHttpInstrumentation` 0, `SentryNodeFetchInstrumentation` 0. Positive controls in the same
file: `openTelemetryIntegration`, `eventFiltersIntegration`, `instrumentStateGraph`,
`captureFeedback`, `setupExpressErrorHandler`, `setupFastifyErrorHandler`,
`setupKoaErrorHandler`, `setupHapiErrorHandler`, `expressErrorHandler` are all exported
(lines 6, 80, 82, 85, 125, 160 …).

**Entry points (SENTRY-NODE-006).** Read `packages/node/package.json` lines 1–129: `engines.node`
(line 10) and the whole `exports` map (lines 19–80) list every resolvable subpath; `./import`
exists (lines 31–35) but `./init`, `./preload`, `./loader` do not. Cross-checked against
`MIGRATION.md` lines 1652–1654 (`@sentry/node/init` + `/preload`, `@sentry/node/loader`).

**Env fallbacks (no init-level credential rule).** `packages/node/src/sdk/index.ts`:
line 229 `dsn: options.dsn ?? process.env.SENTRY_DSN`, line 230
`environment: options.environment ?? process.env.SENTRY_ENVIRONMENT`, line 241
`debug: envToBool(options.debug ?? process.env.SENTRY_DEBUG)`, lines 271–283
`SENTRY_TRACES_SAMPLE_RATE`, lines 285–297 `SENTRY_TRACE_LIFECYCLE`, lines 305–311
`SENTRY_TRACE`/`SENTRY_BAGGAGE` behind `SENTRY_USE_ENVIRONMENT`. `packages/node/src/sdk/api.ts`
lines 11–23 implement the `SENTRY_RELEASE` chain. `packages/node/src/sdk/client.ts` line 46 adds
`SENTRY_NAME`. Because `init({})` is a valid call, **no** rule requires `dsn` or any credential.

**Removed v11 options (SENTRY-NODE-007).** Grepped `packages/core/src/types/options.ts` for
`sendDefaultPii`, `skipOpenTelemetrySetup`, `autoSessionTracking`, `instrument`, `enableLogs`,
`enableMetrics` → 0 hits; `dataCollection?: DataCollection` at line 390 and `traceLifecycle?:`
at line 510 are the v11 replacements. Read `MIGRATION.md` lines 1543–1544 and 1565 for the removal
sentences, and the archived `configuration/options/` page ("SDK version 11 removed the `enableLogs`
option").

**Flush/close contracts (SENTRY-NODE-008).** Read `packages/core/src/exports.ts` lines 182–221:
`flush(timeout?)` returns `client.flush(timeout)` or `Promise.resolve(false)` with the debug
message `Cannot flush events. No client defined.`; `close(timeout?)` awaits `client.close(timeout)`
and then `scope.setClient(undefined)` so a later `init()` sets up a new client.

**Deprecated framework handlers (SENTRY-NODE-009).** `packages/server-utils/src/integrations/express/error-handler.ts`
lines 30–32 and 75–79 carry `@deprecated` JSDoc naming `expressIntegration()` and its
`shouldHandleError` option; `packages/server-utils/src/index.ts` lines 25–27, 54–56, 100–102
re-export the deprecated helpers. The archived `configuration/integrations/express/` page states
the SDK instruments Express through diagnostics channels "so you don't need to register a Sentry
error handler".

## 3. Engine gaps / deliberate omissions (zero false-positive policy)

| Contract found | Why it is NOT an engine rule |
| --- | --- |
| `new Sentry.Hub(...)`, `new SentryHttpInstrumentation()`, `new SentryNodeFetchInstrumentation()`, `new SentryContextManager()` | Removed classes, but the `call` selector shape only matches call sites, not `new` expressions. Encoding them as `kind: "new"` would need a second selector per rule for a pattern that already fails TypeScript compilation. Documented in `sdk-contracts.md` rows 22 and 27. |
| `beforeSendTransaction` / `ignoreTransactions` are no-ops in stream mode | Only true when `traceLifecycle` is the default `'stream'`; a project that sets `'static'` legitimately uses them. An AST rule would fire on valid dual-mode code → best practice BP-021 instead. |
| `tracesSampleRate: 0` does not disable tracing | Documented behavior, no throw; the value could legitimately be computed (`Number(process.env.X)`), so a literal-only check would be noisy → BP-018. |
| `Sentry.metrics.increment()` does not exist | Real `TypeError`. The `call` selector can match the name `metrics.increment` without touching `count`, `gauge` and `distribution`, so this is a possible rule and not an engine gap. Documented in `sdk-contracts.md` row 37 and BP-027. |
| `captureUserFeedback` is gone | The pinned CHANGELOG entry is `feat(browser)!: Remove captureUserFeedback method` — a browser-only removal, so a Node rule would be out of scope. |
| `const Sentry = require('@sentry/node')` followed by `Sentry.startTransaction()` | The engine gives the namespace object of a `require()` no origin, so this call is missed. `const { startTransaction } = require('@sentry/node')` and `require('@sentry/node/init')` are found and block. |
| `denyUrls`/`allowUrls`/`ignoreErrors` patterns, `dataCollection` category lists, `tracePropagationTargets` casing | Pure configuration policy with no failing behavior — encoded as best practices (BP-028 … BP-032) and contracts row 55. |
| `init()` called twice, `--require` warning, loader-thread no-op | The SDK only logs a warning / returns `undefined`; there is no throw to pair with a test, and detecting the CLI flag or a second call is outside the selector shapes → BP-001, BP-008, BP-012. |
| Engine/TS/Fastify minimums beyond `engines.node` | Only `engines.node` is a machine-readable manifest declaration; TypeScript 5.0.4 and Fastify 3.21 are documented in `sdk-contracts.md` rows 2–3. |
| Next.js, Astro, Vue, Svelte, Nuxt, React, browser and legacy `Raven` guidance | Out of scope for a Node server pack; those docs pages are neither cited nor distilled into best practices. |

## 3b. Engine exercise (offline probe against the parsed pack)

The pack was loaded with `parsePack` and run through `analyze` on a synthetic consumer
(`package.json` + `package-lock.json` pinning `@sentry/node@11.28.0`, deps not installed):

* `Sentry.init({ sendDefaultPii: true, enableLogs: true })` → **SENTRY-NODE-007**;
  `Sentry.init({ dataCollection: {...} })` → no finding.
* `startTransaction()` / `configureScope()` → **SENTRY-NODE-002**; `getCurrentHub()` →
  **SENTRY-NODE-003**; `Sentry.Handlers.requestHandler()` and `Sentry.Handlers.tracingHandler()` → **SENTRY-NODE-004**;
  `Sentry.otlpIntegration()` → **SENTRY-NODE-005**; `import '@sentry/node/preload'` →
  **SENTRY-NODE-006**; `Sentry.setupExpressErrorHandler(app)` → **SENTRY-NODE-009**.
* `Sentry.flush()` (no await) → **SENTRY-NODE-008**; `await Sentry.flush(2000)` and
  `await Sentry.close(2000)` → no finding.
* `engines: { node: "^18" }` → **SENTRY-NODE-001**; `engines: { node: ">=22.12.0" }` → no finding.
  The manifest rule uses range intersection, so a very wide consumer range such as `>=18`
  also intersects the supported range and is not flagged; the requirement text therefore
  states the intersection contract rather than "reject any range mentioning Node 18".

The valid-code fixture (dataCollection, startSpan, awaited flush/close, no legacy symbols)
produced zero findings.

## 4. Best-practices coverage

41 entries, `SENTRY-NODE-BP-001` … `SENTRY-NODE-BP-041`, spread over the 8 required topics:

| Topic | Count | Primary evidence used |
| --- | --- | --- |
| `core` | 7 | `install/install/`, `configuration/options/`, `configuration/integrations/`, `profiling/`, `troubleshooting/`, `opentelemetry/`; pinned `packages/node/src/sdk/index.ts`, `packages/node/src/types.ts`, `packages/core/src/sdk.ts`, `packages/core/src/exports.ts` |
| `initialization-and-preload` | 5 | `install/`, `install/late-initialization/`, `install/esm-without-import/`, `install/bundler/`; pinned `sdk/index.ts` (loader thread, `--require` warning), `MIGRATION.md#L1652-L1654`, `packages/node/package.json` exports map |
| `error-capturing-and-scopes` | 5 | `usage/`, `enriching-events/scopes/`, `enriching-events/request-isolation/`, `enriching-events/attributes/`, `configuration/integrations/express/`; pinned `packages/core/src/currentScopes.ts`, `packages/core/src/exports.ts`, `packages/core/src/client.ts`, `server-utils/.../error-handler.ts` |
| `tracing-and-performance` | 5 | `tracing/`, `tracing/configure-sampling/`, `tracing/instrumentation/`, `tracing/streamed-spans/`, `migration/v10-to-v11/`; pinned `packages/core/src/tracing/trace.ts`, `packages/core/src/tracing/spans/beforeSendSpan.ts`, `sdk/index.ts` |
| `profiling-and-logs` | 5 | `profiling/`, `logs/`, `configuration/integrations/pino/`, `metrics/`; pinned `packages/node/src/logs/exports.ts`, `packages/core/src/profiling.ts`, `packages/core/src/metrics/public-api.ts`, `MIGRATION.md#L1543-L1544`, `MIGRATION.md#L1565` |
| `pii-and-scrubbing` | 5 | `data-management/sensitive-data/`, `configuration/options/` (`dataCollection` table + denylist), `configuration/filtering/`, `migration/v10-to-v11/`; pinned `packages/core/src/utils/data-collection/resolveDataCollectionOptions.ts`, `MIGRATION.md#L2166-L2171` |
| `flush-and-serverless` | 4 | `metrics/` (flush snippet), `tracing/streamed-spans/`, `crons/`, `configuration/options/` (`shutdownTimeout`); pinned `packages/core/src/exports.ts`, `packages/node/src/index.ts#L121-L122` |
| `v11-migration` | 5 | `migration/v10-to-v11/`, `configuration/options/`, `opentelemetry/custom-setup/`; pinned `packages/node/src/types.ts`, `MIGRATION.md#L1642-L1655`, `packages/core/src/tracing/spans/beforeSendSpan.ts`, `packages/node/src/index.ts#L194-L204` |

No best practice repeats a deterministic rule's wiring instructions: the rules cover removed
symbols, removed entry points, removed options, the `flush`/`close` await contract and the
deprecated error-handler helpers, while the practices cover lifecycle, scoping, sampling,
telemetry routing, data-collection policy and migration sequencing.
