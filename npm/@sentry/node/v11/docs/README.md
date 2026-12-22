# sentry-node — code-assist pack for `@sentry/node` 11.28.0

Pinned release: **`@sentry/node@11.28.0`**
Upstream repository: `getsentry/sentry-javascript` at commit **`5de8a7284fa68d83585022218b1a2d69db575441`** (the `11.28.0` tag).
Engine rule prefix: `SENTRY-NODE-`. Best-practice prefix: `SENTRY-NODE-BP-`.

## What this pack is

Guardrails for the **Node.js server SDK** `@sentry/node` v11 running in a Node.js process
(HTTP servers, workers, queue consumers, CLI scripts, serverless functions). v11 is a
rewrite of the SDK's internals: it no longer registers an OpenTelemetry tracer provider by
default (`enableOpenTelemetrySetup` defaults to `false`), instrumentation runs through Node
diagnostics channels instead of `import-in-the-middle`, tracing defaults to span streaming
(`traceLifecycle: 'stream'`), `sendDefaultPii` is replaced by `dataCollection` with
permissive defaults, and `--require` preloading is no longer supported. The deterministic
rules encode verifiable removals and async contracts from that release; the best practices
cover lifecycle, scopes, tracing, profiling/logs/metrics, PII, flush/shutdown and the
v10 → v11 migration.

Scope note: every rule and best practice here is Node-only. Browser, React, Next.js, Astro,
Nuxt, SvelteKit and legacy-SDK (`Raven`) guidance from the archived documentation set is
deliberately excluded, and no non-Node docs page is cited.

## Deterministic rules (9)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| SENTRY-NODE-001 | manifest `engines` / `node` | no (advisory) | `engines.node` must overlap `>=20.19.0 <22.0.0 \|\| >=22.12.0 <23.0.0 \|\| >=23.2.0` (Node 18 dropped; 22 needs 22.12+, 23 needs 23.2+). |
| SENTRY-NODE-002 | selector `call` → `prohibit` | yes (removed export) | `startTransaction()` and `configureScope()` were removed in 8.x and are absent from the v11 export surface; use `startSpan()` / `getCurrentScope()`. |
| SENTRY-NODE-003 | selector `call` → `prohibit` | yes (removed export) | `getCurrentHub()` and `getCurrentHubShim()` were removed in 9.x (with the `Hub` class); use `getCurrentScope()` / `getIsolationScope()` / `getClient()`. |
| SENTRY-NODE-004 | selector `call` → `prohibit` | yes (removed export) | The `Sentry.Handlers` facade (`Handlers.requestHandler`, `Handlers.tracingHandler`, `Handlers.errorHandler`, `Handlers.trpcMiddleware`) is not part of the v11 export surface. |
| SENTRY-NODE-005 | selector `call` → `prohibit` | yes (removed export) | v11 removed/renamed `otlpIntegration` → `openTelemetryIntegration`, `inboundFiltersIntegration` → `eventFiltersIntegration`, `instrumentLangGraph` → `instrumentStateGraph`, and deleted `connectIntegration`, `generateInstrumentOnce`, `preloadOpenTelemetry`. |
| SENTRY-NODE-006 | selector `import` → `prohibit` | yes (removed entry point) | `@sentry/node/init`, `@sentry/node/preload` and `@sentry/node/loader` are gone from the exports map; only `@sentry/node/import` remains. |
| SENTRY-NODE-007 | selector `call init` → `checks` | no (advisory) | `sendDefaultPii`, `skipOpenTelemetrySetup`, `enableLogs` and `enableMetrics` are no longer read by `init()`; they must be migrated to `dataCollection` / `enableOpenTelemetrySetup` / deleted. |
| SENTRY-NODE-008 | selector `call` → `requireAwait` | no (advisory) | `Sentry.flush()` and `Sentry.close()` return `Promise<boolean>`; an unawaited call can lose buffered events when `process.exit()` runs or an invocation is frozen. |
| SENTRY-NODE-009 | selector `call` → `prohibit` | no (advisory) | `setupExpressErrorHandler`, `setupFastifyErrorHandler`, `setupKoaErrorHandler`, `setupHapiErrorHandler` and `expressErrorHandler` are deprecated in v11 because the framework integrations capture route errors themselves. |

Blocking ledger: 5 blocking (removed-symbol prohibits, each reproduced with 11.28.0) and 4 advisory (1 manifest + 3).
No rule requires an inline DSN or any inline credential: `Sentry.init()` itself resolves
`dsn` from `process.env.SENTRY_DSN`, so no init-level "credentials required" rule exists.

## Best practices (41)

| Topic | Entries |
| --- | --- |
| `core` | 7 |
| `initialization-and-preload` | 5 |
| `error-capturing-and-scopes` | 5 |
| `tracing-and-performance` | 5 |
| `profiling-and-logs` | 5 |
| `pii-and-scrubbing` | 5 |
| `flush-and-serverless` | 4 |
| `v11-migration` | 5 |
| **total** | **41** |

IDs run `SENTRY-NODE-BP-001` … `SENTRY-NODE-BP-041` contiguously.

### How the guide renders

`renderGuide(pack)` produces the always-loaded guide: the 9 deterministic rules, then the
**7 `core` practices inline** (BP-001 … BP-007), then a topic index that points at the
per-topic guides. `renderTopicGuides(pack)` emits one guide per remaining topic
(`initialization-and-preload`, `error-capturing-and-scopes`, `tracing-and-performance`,
`profiling-and-logs`, `pii-and-scrubbing`, `flush-and-serverless`, `v11-migration`; 5/5/5/5/5/4/5
entries respectively), so those practices are loaded only when the task touches that area.

## Files

* `docs/evidence.md` — evidence ledger per deterministic rule, manual grep/read notes from
  the pinned tree, deliberate zero-false-positive omissions, and best-practice coverage.
* `docs/sdk-contracts.md` — engine-independent contract inventory (60 numbered rows):
  runtime throws, removed/renamed symbols, environment-variable fallbacks, flush/transport
  behavior, span-streaming changes and PII defaults found in the pinned repository.
