# nest-bullmq (`@nestjs/bullmq` v12)

BullMQ integration pack: the `BullModule` dynamic-module API (`forRoot`, `forRootAsync`,
`registerQueue`, `registerQueueAsync`, `registerFlowProducer`, `registerFlowProducerAsync`),
the `@Processor` / `@QueueEventsListener` decorators and their worker hosts, the queue and
shared-configuration injection tokens, and the registration/shutdown lifecycle driven by
`BullRegistrar` and `BullExplorer`. `bullmq` itself (jobs, flows, retries, schedulers) is
documented here only where the NestJS wrapper forwards options to it; the job engine is not
asserted by any rule. Companion packages such as `@nestjs/bull` (Bull, not BullMQ) and
`@nestjs/bull-shared` are **not** separate selector targets — `@nestjs/bull-shared` is a
dependency of this package and its token helpers are cited as part of `@nestjs/bullmq`'s
contract.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `nest-bullmq` / `@nestjs/bullmq` |
| Pinned pack version | `12.0.2` |
| Offline archive release | `12.0.2` (no delta: pack version equals the archived release) |
| Full pinned commit (all source citations) | `e1161aa41c204d583d8d4869a6234efc942464c8` |
| Upstream repository | https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/README.md |
| Node.js requirement (manifest) | none declared — the published `packages/bullmq/package.json` has no `engines` field, so this pack carries no manifest rule |
| Package format | ESM (`"type": "module"`, `main: dist/index.js`, `exports` map) |
| Peer ranges declared upstream | `@nestjs/common`, `@nestjs/core` `^10 \|\| ^11 \|\| ^12`; `bullmq` `^3 \|\| ^4 \|\| ^5 \|\| ^6` |
| Pack `requires` | `@nestjs/core` `12.7.2`, `@nestjs/common` `12.7.2` |

The published tarball metadata and the pinned checkout agree: `npm` reports `gitHead`
`e1161aa41c204d583d8d4869a6234efc942464c8`, which is the commit every citation in this pack
uses (full 40-character SHA, so each line range is reproducible). The `evidence` array that
shipped with the pack is preserved verbatim and still carries its original `v12`-tag URLs.
Two citations in the pre-existing `features[0].rule` (`NEST-QUEUE-004`) already point at the
same full SHA.

## What this pack verifies

The pack carries **3 selectors** (1 preserved + 2 appended) and **5 rule IDs**: 2 blocking
`extends` contracts, 1 advisory feature rule and 2 advisory selector rules. There is no
`manifest` block and no `manifest` rule, because the published package declares no
`engines.node` range. Nothing in `format`, `type`, `name`, `dependency`, `version`,
`requires`, `evidence`, `selectors[0]`, `participants` or `features` was modified in this
enrichment pass; only `selectors[1]`, `selectors[2]` and the new top-level `bestPractices`
array were added.

### Rule-ID inventory

| Rule ID | Layer | Status | What it catches |
| --- | --- | --- | --- |
| `NEST-QUEUE-001` | `participants.contracts` (kind `extends`) | **blocking** (preserved, intentionally without a `test` permalink) | a provider decorated with `@Processor()` whose class does not extend `WorkerHost` — registration throws `InvalidProcessorClassError` |
| `NEST-QUEUE-002` | `participants.contracts` (kind `extends`) | **blocking** (preserved, intentionally without a `test` permalink) | a provider decorated with `@QueueEventsListener()` whose class does not extend `QueueEventsHost` — registration throws `InvalidQueueEventsListenerClassError` |
| `NEST-QUEUE-004` | `features[0].rule` (queue visibility) | advisory (preserved) | a `@InjectQueue('name')` whose named queue is not registered in, or exported to, the owning module |
| `NEST-QUEUE-005` | `selectors[1]` — `call` + `argumentContract` (`plainObject`, `allowMissing`) | advisory (new) | `BullModule.registerQueue` / `registerQueueAsync` / `registerFlowProducer` / `registerFlowProducerAsync` called with something that is not an options object (a queue-name string, an array, a number); the implementation reads `option.name`, `option.configKey` and `option.processors` from each entry, so such an argument leaves those reads undefined and the queue options provider is registered under a token no `@InjectQueue('name')` resolves |
| `NEST-QUEUE-006` | `selectors[2]` — `call` + `argumentContract` (`anyOf` `nonEmptyString` \| `plainObject`) | advisory (new) | `BullModule.forRoot()` / `forRootAsync()` called with no first argument; `forRoot` destructures `sharedBullConfig` and `forRootAsync` reads `.imports` on it, so both throw a `TypeError` while the module file is being evaluated |

Rule-ID counts: **5 total**, **2 blocking** (`NEST-QUEUE-001`, `NEST-QUEUE-002`), **3
advisory** (`NEST-QUEUE-004`, `NEST-QUEUE-005`, `NEST-QUEUE-006`), **0 manifest**. Both new
rules are advisory because neither has an upstream test asserting the same rejection; the
per-rule evidence and the zero-false-positive reasoning are in [`evidence.md`](./evidence.md).

Documentation pages referenced: [queues (llms-full)](https://docs.nestjs.com/llms-full.txt#queues) ·
[queues](https://docs.nestjs.com/techniques/queues) ·
[configuration](https://docs.nestjs.com/llms-full.txt#configuration) ·
[lifecycle events](https://docs.nestjs.com/llms-full.txt#lifecycle-events) ·
[testing](https://docs.nestjs.com/llms-full.txt#testing) ·
[emails and background jobs](https://docs.nestjs.com/llms-full.txt#emails-and-background-jobs)

## Best-practice topics

`bestPractices` holds **24 entries**, `NEST-BULLMQ-BP-001` … `NEST-BULLMQ-BP-024`, split over
four topics (6 each). The `core` entries render inline in the release guide; every other
topic renders as its own topic guide file, `nest-bullmq/<topic>.md`.

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 6 | the invariants every BullMQ app depends on: connection from `ConfigService` via `forRootAsync`, one queue-name constant across the four name-derived tokens, queue visibility through `registerQueue` exports, `configKey` ↔ named `forRoot` pairing, providers discoverability, testing with `overrideProvider(getQueueToken(name))` |
| `queues-and-producers` | 6 | `queue.add(name, data, opts)` with serializable payloads, `attempts`/`backoff` (default is 1 attempt), idempotency through `jobId`, `removeOnComplete`/`removeOnFail` retention and `stackTraceLimit`, `upsertJobScheduler` instead of the removed `repeat` option, `delay`/`priority`/`lifo` ordering |
| `workers-and-processors` | 6 | `WorkerHost` + `process()` and `InvalidProcessorClassError`, return-vs-throw semantics, `switch (job.name)` instead of `@Process()`, `@Processor(name, workerOptions)` (`concurrency`, `limiter`, `lockDuration`), `@OnWorkerEvent` / `@OnQueueEvent` on static providers only, reading `this.worker` only after registration |
| `flows-and-reliability` | 6 | parent/child trees through a registered `FlowProducer` (and the `defaultJobOptions` caveat), graceful shutdown (`onModuleDestroy` closes workers, then queues close), `forceDisconnectOnShutdown` defaults (`false` for queues, `true` for flow producers), `Scope.REQUEST` processors with `JOB_REF`, `extraOptions.manualRegistration` + `BullRegistrar.register()`, alerting on the failed set and Redis durability |

Every entry carries `id`, `topic`, `title`, `appliesTo`, `severity` (`must` / `should` /
`avoid`), a concrete `when` trigger, `guidance` stating the runtime invariant, `avoid`,
`prefer`, a checklist and a code example with `exampleLang`, plus a primary `source` and one
to four additional `sources`. Sources are either archived `docs.nestjs.com` pages or pinned
GitHub blobs of the commit above with in-range line numbers.

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence table for all 5 rule IDs (`NEST-QUEUE-001`, `-002`, `-004`, `-005`, `-006`) with status `Contract (blocking extends)` / `Document (advisory)`, the deliberate zero-false-positive omissions table (candidates evaluated against `lib/` and why each stayed out), and the scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent contract inventory: throw sites and messages, token derivation (`BullQueue_*`, `BullMQQueueOptions_*`, `BullFlowProducer_*`, `BULLMQ_CONFIG(*)`, `BULLMQ_EXTRA_OPTIONS`, `JOB_REF`), decorator metadata keys and argument contracts, option defaults and merge order, registration and shutdown lifecycle ordering, deprecated/changed APIs, and the behaviours asserted by the upstream e2e tests — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.
