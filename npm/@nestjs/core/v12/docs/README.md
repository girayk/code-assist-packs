# nestjs (`@nestjs/core` v12)

NestJS runtime pack: modules and the DI container, the request pipeline (middleware,
guards, interceptors, pipes, exception filters), provider scopes, lifecycle hooks and
application shutdown. Companion packages such as `@nestjs/swagger`, `@nestjs/jwt`,
`@nestjs/config`, `@nestjs/graphql` and `@nestjs/microservices` are **not** part of this
pack and are not asserted by any rule or best practice here.

## Versions and pins

| Fact | Value |
| --- | --- |
| Pack line / dependency | `nestjs` / `@nestjs/core` |
| Pinned pack version | `12.7.2` |
| Offline archive release | `12.7.3` |
| Full pinned commit (all source citations) | `5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf` |
| Upstream repository | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/Readme.md |
| Node.js requirement (manifest) | `engines.node: ">= 20"` |
| Package format | ESM-only (`type: module`) |
| Additional pinned release | `../releases/12.6.3.json` (JSON pointer, not a web URL) |

Archive metadata, docs coverage and the pinned checkout were verified before this pass;
source citations in the pack and in `evidence.md` use the upstream `v12.7.2` tag URLs that
the coordinator's selectors already carried, while the documents in this directory cite the
full 40-character commit so every line range is reproducible offline.

## What this pack verifies

The pack carries 43 selectors (18 rules), 34 scope/files/contracts rules and one advisory manifest rule (`NEST-NODE-001`) — 53 rule IDs in total. They are
deliberately narrow: each rule blocks only on a shape that NestJS rejects at bootstrap or
at the relevant call site, and the paired upstream test for every blocking rule is listed in
[`evidence.md`](./evidence.md).

**No new selectors were added in this enrichment pass.** The `selectors`, `manifest`,
`version`, `requires`, `scope`, `evidence`, `files`, `contracts` and `releases/` content is
unchanged; this pass only appends `bestPractices` to `pack.json` and rewrites this
documentation directory. `evidence.md` records the deliberate zero-false-positive omissions
and why each candidate stayed out.

### Rule summary (preserved rule groups)

| Group | Rule IDs | What it catches | Representative source |
| --- | --- | --- | --- |
| Module graph — invalid class as a module | `NEST-MOD-001`, `NEST-MOD-002`, `NEST-MOD-003` | an `@Injectable()`, `@Controller()` or `@Catch()` class listed in `imports` → `InvalidClassModuleException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L245 |
| Module graph — empty entries | `NEST-MOD-004` … `NEST-MOD-008` | `undefined` in `imports` / `providers` / `controllers` / `exports`, `null` in `imports` → `UndefinedModuleException`, `InvalidModuleException`, `UndefinedModuleEntryException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L190 |
| Module graph — export rule | `NEST-MOD-009` | an exported token that is neither a local provider nor an imported module → `UnknownExportException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508 |
| Module metadata keys | `NEST-CTX-001` | an `@Module()` / application metadata key outside `imports`, `exports`, `controllers`, `providers` | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/utils/validate-module-keys.util.ts#L8-L23 |
| Provider binding | `NEST-PRV-001` | a `{ provide }` registration with no accepted binding → `InvalidProviderException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351 |
| DI resolution | `NEST-DI-001`, `NEST-DI-006`, `NEST-DI-009` | nil factory `inject` slots, a required token that cannot resolve, a provider depending on its own token | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680 |
| Scoped static access | `NEST-DI-002`, `NEST-DI-003` | `get()` on a `REQUEST` or `TRANSIENT` provider → `InvalidClassScopeException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35 |
| Custom-provider cycles | `NEST-CIRC-002`, `NEST-CIRC-003` | two- and three-provider factory rings → `CircularDependencyException` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235 |
| Lifecycle & deferred loading | `NEST-LIFE-001`, `NEST-LAZY-001`, `NEST-DISCOVERY-001` | `enableShutdownHooks()` signal mapping, `LazyModuleLoader.load()` callback, `DiscoveryService` query options | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts |
| Controllers & middleware | `NEST-CTRL-002`, `NEST-CTRL-003`, `NEST-MW-001` | a controller without `@Controller()` path metadata, a `host` entry that is not a string or `RegExp`, a truthy non-function `apply()` entry | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139 |
| Global enhancers | `NEST-GLOBAL-001`, `NEST-GLOBAL-002`, `NEST-GLOBAL-003` | an `APP_*` enhancer value without the required method, a factory result without it, or a static global enhancer depending on a request-scoped provider | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797 |
| HTTP application options | `NEST-HTTP-002`, `NEST-HTTP-003`, `NEST-HTTP-004` | request-level security hooks enabled after `init()` or twice, and an empty `cookies.secret` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714 |
| Routing & responses | `NEST-ROUTE-001`, `NEST-ROUTE-002`, `NEST-RESP-001`, `NEST-RESP-002` | duplicate/shadow routes under the error policy, native-response mode without sending, `@Sse()` handlers that do not produce an Observable | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316 |
| Guards, pipes, interceptors, filters | `NEST-GUARD-001`, `NEST-GUARD-002`, `NEST-PIPE-001`, `NEST-PIPE-002`, `NEST-PIPE-003`, `NEST-INT-001`, `NEST-INT-002`, `NEST-FILTER-001` | decorator and global enhancer values without their required method, also in a called bootstrap function, and `new ParseEnumPipe()` without an enum | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54 |
| Validation, serialization, context | `NEST-VALIDATE-001`, `NEST-VALIDATE-002`, `NEST-SERIALIZE-001`, `NEST-SERIALIZE-002`, `NEST-CONTEXT-001`, `NEST-REFLECTOR-001`, `NEST-REFLECTOR-002` | non-callable `exceptionFactory`, a serializer schema without `~standard.validate`, a `ClassSerializerInterceptor` without a reflector, nullish arguments to `ExecutionContextHost` and `Reflector` helpers | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts |
| Async context, logging, manifest | `NEST-ASYNC-CONTEXT-001`, `NEST-ASYNC-CONTEXT-002`, `NEST-LOG-001`, `NEST-NODE-001` | non-callable `AsyncLocalStorage.run` / `exit` callbacks, `Logger.overrideLogger` with a `Logger` subclass instance, and a Node.js range with no overlap with `@nestjs/core` | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json |

Documentation pages referenced by these rules:
[modules](https://docs.nestjs.com/modules.md) ·
[controllers](https://docs.nestjs.com/controllers.md) ·
[pipes](https://docs.nestjs.com/pipes.md) ·
[exception filters](https://docs.nestjs.com/exception-filters.md) ·
[server-sent events](https://docs.nestjs.com/http/server-sent-events.md) ·
[async local storage](https://docs.nestjs.com/recipes/async-local-storage.md)

## Best-practice topics

`bestPractices` holds 45 entries, `NEST-BP-001` … `NEST-BP-045`, split over eight topics.
The `core` entries render inline in the release guide; every other topic renders as its own
topic guide file, `nestjs/<topic>.md` (also addressable as `nest/<topic>.md`).

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 7 | the invariants every Nest 12 app depends on: encapsulation, `@Optional()` ownership, bootstrap order, `forwardRef`, `APP_*` tokens, route conflicts, default scope |
| `modules-and-di` | 6 | export surfaces, `@Global()`, dynamic modules, `useExisting`, `ModuleRef`, lazy modules |
| `request-lifecycle` | 6 | middleware binding, native-response mode, stage ordering, interceptor chains, versioning, streaming/SSE |
| `guards-pipes-interceptors` | 6 | fail-closed guards, `Reflector` precedence, `ValidationPipe` options, Standard Schema, built-in parse pipes, pipe purity |
| `exception-filters` | 5 | `HttpException` contracts, filter precedence, context-agnostic filters, `errorCode`, `http-errors` mapping |
| `providers-and-scopes` | 5 | durable providers, context holders, per-request cleanup, factory `inject`, custom-provider shapes |
| `shutdown-and-performance` | 5 | shutdown hooks, idempotent `close()`, drain options, hook cost, request-path allocation |
| `testing-and-v12` | 5 | standalone contexts, `abortOnError`, the v12 ESM floor, standard-schema serialization, startup logging |

Every entry carries `severity` (`must` / `should` / `prefer`), a trigger, concrete guidance
with the runtime invariant behind it, a checklist and a short example. Sources are either
archived `docs.nestjs.com` pages (always the `.md` form) or pinned GitHub blobs of the
commit above with in-range line numbers.

## Documents in this directory

| File | Contents |
| --- | --- |
| [`evidence.md`](./evidence.md) | per-rule evidence table for all 53 rule IDs (status `Test` / `Document (advisory)` / `Manifest`, source and test links reused verbatim from `pack.json`), the deferred / zero-false-positive omission table, the skipped list, and a scope-and-examples table |
| [`sdk-contracts.md`](./sdk-contracts.md) | engine-independent inventory scoped to `packages/core`: throw sites and argument contracts, DI lookup ordering, module encapsulation and scanning rules, request lifecycle and enhancer order, exception-filter precedence, provider scope rules, lifecycle/shutdown ordering, deprecated and v12-changed APIs, and option defaults/enums — every row pinned to the commit above |

This directory is ignored by the runtime loader and is not part of the distributed pack.
