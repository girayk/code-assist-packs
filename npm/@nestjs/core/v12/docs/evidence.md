# Evidence — `@nestjs/core` 12.7.2 (pack line `nestjs`)

Pinned pack version: `12.7.2`. Offline archive release: `12.7.3`.
Full pinned commit: `4b4b1d5ff9a01666112a744227fc83e4c26d1ce4` (nestjs/nest, the `v12.7.2` tag
commit and npm `gitHead`).

Also verified with **12.7.6** (upstream commit `985066a0118ab5c31a3a23161d8e61c8afc5d249`, the
`v12.7.6` tag commit and npm `gitHead`): all 48 blocking rules are pinned in the
[12.7.6 release](../releases/12.7.6.json). Every cited line is unchanged except the moved
anchors, which the release file carries at their new lines, and `NEST-MOD-008`, whose block
gained the override handling; that rule cites the guard itself
(`packages/core/scanner.ts#L361-L363`). `NEST-CTRL-003` and `NEST-MW-001` no longer carry
the redundant `evidenceVersion` 12.7.2, so the release file lists them like every other
blocking rule; both throw the documented errors with the published 12.7.6 package.

Every rule below was preserved from the coordinator's verified selector set for this pack.
**No new selectors were added in this enrichment pass** — the 43 selectors, the 34 scope/files/contracts rules and the
manifest rule(s) in `pack.json` are byte-identical to the baseline, and the only change to
`pack.json` is the appended `bestPractices` array. The delivery of this pass is the
best-practice guidance (45 entries, 8 topics) and the three documents in this directory.

Status legend:

- **Test** — a paired upstream test (the `test` URL below) exercises the failure.
- **Reproduced** — no upstream test asserts the failure. It was run with the published release
  and fails every time.
- **Document (advisory)** — the rule warns: the code runs, or fails only in some cases. The
  evidence is the documented runtime contract.
- **Manifest** — the rule is decided from package metadata rather than source syntax.

## Per-rule evidence (53 rules)

| Rule | Layer | Status | Evidence | Source | Test |
| --- | --- | --- | --- | --- | --- |
| `NEST-DI-006` | DI resolution | Test | A required constructor token must resolve in the module context. Inherited explicit tokens survive unless overridden at the same position. Optional flags follow the constructor metadata owner. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955 | https://github.com/nestjs/nest/blob/v12.7.2/integration/injector/e2e/optional-factory-provider-dep.spec.ts#L79-L96 |
| `NEST-DI-009` | DI resolution | Test | A provider cannot directly require its own registration token. An explicit injection key takes precedence over a matching type annotation. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910 | https://github.com/nestjs/nest/blob/v12.7.2/integration/injector/e2e/injector.spec.ts#L237-L246 |
| `NEST-MOD-001` | Module graph | Test | An injectable class cannot be listed as an imported module. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L530-L536 |
| `NEST-MOD-002` | Module graph | Test | A controller cannot be listed as an imported module. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L537-L543 |
| `NEST-MOD-003` | Module graph | Test | An exception filter class cannot be listed as an imported module. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L544-L550 |
| `NEST-MOD-004` | Module graph | Test | An active module cannot contain undefined in imports. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L1123-L1132 |
| `NEST-MOD-005` | Module graph | Test | An active module cannot contain null in imports. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L1133-L1142 |
| `NEST-MOD-006` | Module graph | Test | An active module cannot contain undefined in providers. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L1144-L1164 |
| `NEST-MOD-007` | Module graph | Test | An active module cannot contain undefined in controllers. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L1144-L1164 |
| `NEST-MOD-008` | Module graph | Test | An active module cannot contain undefined in exports. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L1144-L1164 |
| `NEST-DI-001` | DI resolution | Test | Each factory injection position needs a non-null token. Sparse slots also fail. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/injector/injector.spec.ts#L2563-L2610 |
| `NEST-PRV-001` | Provider binding | Test | A token registration needs an accepted binding. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/injector/module.spec.ts#L185-L215 |
| `NEST-MOD-009` | Module graph | Test | Exported tokens must identify local providers or imported modules. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/injector/module.spec.ts#L581-L606 |
| `NEST-CIRC-002` | Circular dependency | Test | Required factory inputs cannot depend on one another in a closed cycle. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235 | https://github.com/nestjs/nest/blob/v12.7.2/integration/injector/e2e/circular-custom-providers.spec.ts#L56-L66 |
| `NEST-CIRC-003` | Circular dependency | Test | Required factory inputs cannot depend on one another in a closed cycle. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235 | https://github.com/nestjs/nest/blob/v12.7.2/integration/injector/e2e/circular-custom-providers.spec.ts#L68-L79 |
| `NEST-LIFE-001` | Lifecycle / shutdown | Reproduced | Shutdown hook registration maps an explicit signal list and stringifies each supplied entry. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts | — |
| `NEST-DISCOVERY-001` | Discovery | Reproduced | Discovery queries require an options object and a usable inclusion filter when filtering by module. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/discovery/discovery-service.ts#L85-L158 | — |
| `NEST-LAZY-001` | Lazy loading | Reproduced | The lazy loader invokes its callback and scans the returned module definition. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/lazy-module-loader/lazy-module-loader.ts | — |
| `NEST-DI-002` | DI resolution | Test | Static access cannot retrieve a request provider. A dependency module leaves the check open only when its inputs can reach the provider class. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-application-context.spec.ts#L762-L783 |
| `NEST-DI-003` | DI resolution | Test | Static access cannot retrieve a transient provider. A dependency module leaves the check open only when its inputs can reach the provider class. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-application-context.spec.ts#L785-L805 |
| `NEST-CTRL-002` | Routing / controllers | Test | Registered HTTP controllers require path metadata. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/router/router-explorer.spec.ts#L482-L497 |
| `NEST-CTRL-003` | Routing / controllers | Test | Host array entries must be strings or regular expressions. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L360-L391 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/router/router-explorer.spec.ts#L695-L720 |
| `NEST-MW-001` | Middleware | Test | Truthy middleware entries must be functions or classes. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/middleware/builder.spec.ts#L87-L106 |
| `NEST-CTX-001` | Module metadata | Test | Plain application metadata accepts only imports, exports, controllers and providers. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/utils/validate-module-keys.util.ts#L8-L23 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-factory.spec.ts#L182-L235 |
| `NEST-GLOBAL-001` | Global enhancers | Test | A guard class registered as a value must itself expose callable canActivate. Decorators that only record metadata do not change the class; any other decorator leaves it unknown. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L863-L878 |
| `NEST-GLOBAL-002` | Global enhancers | Test | A non-null guard factory result must provide callable canActivate. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L879-L886 |
| `NEST-GLOBAL-003` | Global enhancers | Test | A static global guard cannot depend on a request-scoped provider. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/scanner.spec.ts#L768-L815 |
| `NEST-HTTP-004` | HTTP application options | Test | Each signing secret must be a non-empty string. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/cookies/cookie-signer.ts#L25-L36 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-application.spec.ts#L42-L66 |
| `NEST-HTTP-002` | HTTP application options | Test | Security hooks must precede initialization. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-application.spec.ts#L655-L707 |
| `NEST-HTTP-003` | HTTP application options | Test | Each security hook is enabled at most once. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/nest-application.spec.ts#L797-L837 |
| `NEST-ROUTE-001` | Routing / controllers | Test | Duplicate routes abort initialization under the error policy. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316 | https://github.com/nestjs/nest/blob/v12.7.2/integration/route-conflict/e2e/conflict-policy.spec.ts#L205-L264 |
| `NEST-RESP-001` | Responses | Document (blocking) | Native response mode requires sending a response. | https://docs.nestjs.com/controllers | — |
| `NEST-RESP-002` | Responses | Test | A server-sent events handler must produce an Observable after awaiting its result. | https://docs.nestjs.com/http/server-sent-events | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/router/router-response-controller.spec.ts#L849-L869 |
| `NEST-ROUTE-002` | Routing / controllers | Test | An earlier parameter route shadows a literal sibling under declaration order and an explicit shadow error policy. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351 | https://github.com/nestjs/nest/blob/v12.7.2/integration/route-conflict/e2e/conflict-policy.spec.ts#L64-L204 |
| `NEST-PIPE-003` | Pipes | Test | ParseEnumPipe throws during construction if its enum argument is missing or falsy. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51 | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/test/pipes/parse-enum.pipe.spec.ts#L58-L66 |
| `NEST-GUARD-001` | Guards | Test | Each decorator item must be a function or expose callable canActivate. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54 | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/test/decorators/use-guards.decorator.spec.ts#L39-L61 |
| `NEST-PIPE-001` | Pipes | Test | UsePipes accepts a function or an object with callable transform. Nullish items, primitives, arrays and explicit noncallable members can block when every decorator that ran before it only records metadata. A missing member on an object is advisory. | https://docs.nestjs.com/pipes | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/test/decorators/use-pipes.decorator.spec.ts#L30-L43 |
| `NEST-INT-001` | Interceptors | Test | Each decorator item must be a function or expose callable intercept. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67 | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/test/decorators/use-interceptors.decorator.spec.ts#L31-L53 |
| `NEST-FILTER-001` | Exception filters | Test | UseFilters accepts a function or an object with callable catch. Nullish items, primitives, arrays and explicit noncallable members can block when every decorator that ran before it only records metadata. A missing member on an object is advisory. | https://docs.nestjs.com/exception-filters | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/test/decorators/exception-filters.decorator.spec.ts#L33-L40 |
| `NEST-VALIDATE-001` | Validation | Document (advisory) | A truthy StandardSchemaValidationPipe exceptionFactory option must be callable when validation produces issues. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts | — |
| `NEST-SERIALIZE-002` | Serialization | Document (advisory) | A truthy default schema must expose a callable ~standard.validate when the interceptor serializes a response with that schema. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts | — |
| `NEST-VALIDATE-002` | Validation | Document (advisory) | A truthy ValidationPipe exceptionFactory option must be callable when validation produces errors. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts | — |
| `NEST-SERIALIZE-001` | Serialization | Document (advisory) | An explicitly constructed ClassSerializerInterceptor needs a reflector to retrieve handler and controller options. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts | — |
| `NEST-CONTEXT-001` | Execution context | Reproduced | ExecutionContextHost.switchToHttp().getRequest() throws if the host was constructed with nullish arguments. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts | — |
| `NEST-REFLECTOR-001` | Reflection | Reproduced | Reflector.getAllAndOverride iterates its targets argument, which cannot be null or undefined. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts | — |
| `NEST-REFLECTOR-002` | Reflection | Reproduced | Reflector.get reads KEY from its first argument, which cannot be null or undefined. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts | — |
| `NEST-ASYNC-CONTEXT-001` | Async context | Reproduced | AsyncLocalStorage.run requires a callable callback as its second argument. | https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args | — |
| `NEST-ASYNC-CONTEXT-002` | Async context | Reproduced | AsyncLocalStorage.exit requires a callable callback as its first argument. | https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstorageexitcallback-args | — |
| `NEST-GUARD-002` | Guards | Test | Each non-null global value must expose callable canActivate. Checked at the top level and in a function that the entry file always calls; an `instrument` option leaves it unknown. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/application-config.spec.ts#L106-L137 |
| `NEST-PIPE-002` | Pipes | Test | Each non-null global value must expose callable transform. Checked as in `NEST-GUARD-002`. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/application-config.spec.ts#L106-L137 |
| `NEST-INT-002` | Interceptors | Test | Each non-null global value must expose callable intercept. Checked as in `NEST-GUARD-002`. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109 | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/test/application-config.spec.ts#L106-L137 |
| `NEST-LOG-001` | Logging | Reproduced | Logger.overrideLogger rejects instances of subclasses of Logger. | https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts | — |
| `NEST-NODE-001` | Manifest | Manifest (advisory) | The declared Node.js range has no overlap with this release of @nestjs/core. | https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json | — |

`metadataDecorators` in `pack.json` lists the [`@nestjs/common` decorators](https://github.com/nestjs/nest/tree/v12.7.2/packages/common/decorators) that only record metadata. `Bind`, `applyDecorators` and `mixin` are left out because they run other decorators or create a class.

On 12.6.3 the host check of `NEST-CTRL-003` and the middleware check of `NEST-MW-001` do not exist: an application with these values starts. The [12.6.3 pin](../releases/12.6.3.json) lists both as not applicable.

`scope.lookup.constructs` names the class decorators for which Nest creates the class and [passes the instances of its parameter types](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L1252-L1287). The `instrument` start option can replace every instance (line 1279). Run with 12.7.2 and 12.6.3: the parameter receives the package's own instance, and another object with `useValue`, `useClass`, `useFactory` or `useExisting`.

## Deferred (needs engine support) / zero-FP omissions

No new selectors were authored for this pack. Each candidate below was evaluated and left
out because the selector engine cannot express it without false positives on valid Nest
code. Candidates marked "advisory" are still mentioned in the best practices.

| Candidate rule | Why it is deferred (engine gap) | Zero-FP reasoning | Where it is covered instead |
| --- | --- | --- | --- |
| Missing provider/export resolved through the module graph (`UnknownDependenciesException`, `UnknownExportException`) | requires the exports of the modules an `imports` entry resolves to at runtime; a single-file selector cannot see them | flagging class-shaped `imports` entries would fire on `forwardRef()` wrappers, dynamic modules and `Promise` module definitions | `NEST-MOD-009`, `NEST-DI-006` (advisory) plus `bestPractices` NEST-BP-001 |
| `@Optional()` marker ownership after a subclass redeclares its constructor | needs per-parameter optional metadata from the parent constructor, which decorators do not expose at the call site | any "subclass constructor lacks `@Optional()`" rule would block subclasses whose parameters are unrelated or required | `NEST-DI-006` (advisory) plus NEST-BP-002 |
| `app.get()` / `ModuleRef.get()` on a scoped token (`InvalidClassScopeException`) | the scope of the target token lives in another file and may come from a dynamic module | gating on the call shape would block valid static lookups | `NEST-DI-002`, `NEST-DI-003` (already block only known `REQUEST`/`TRANSIENT` members) |
| Duplicate / shadow route registration (`RouteConflictException`) | needs `path-to-regexp` pattern equivalence across controllers plus host and version axes; only computable at bootstrap | a syntactic check (two decorators on one class) misses cross-controller conflicts and false-positives on versioned or host-scoped duplicates | `NEST-ROUTE-001`, `NEST-ROUTE-002` plus NEST-BP-006 |
| Custom provider setting two bindings (`useClass` + `useFactory`) | needs cross-property reasoning over the object literal ("more than one of four keys") | spread and conditional binding patterns would be flagged although they are common and valid | sdk-contracts §1 (`InvalidProviderException`) and §3 (binding priority) |
| Dynamic module result without a `module` property | the returned value is usually a variable or function call, not an object literal | an object-literal check would false-positive on every factory indirection | NEST-BP-010 |
| `forRoutes()` / `exclude()` argument validation (`InvalidMiddlewareConfigurationException`) | distinguishing a `{ path, method }` object from a controller class requires evaluating the class decorators | the same call shape is valid for both forms | `NEST-MW-001` covers the `apply()` entry check; routes-mapper behaviour is in sdk-contracts §1 |
| `enableShutdownHooks()` signal list entries | already expressed by `NEST-LIFE-001` | a stricter arity/shape rule would duplicate the existing check | `NEST-LIFE-001` plus NEST-BP-036 |
| Deprecated APIs that still work in v12 (`MetadataScanner.scanFromPrototype`, `InstanceWrapper.attachRootInquirer`, `ParseArrayOptions`, `MaxFileSizeValidatorOptions.message`) | no deprecation-severity selector kind; these symbols are present and functional at the pinned SHA | a prohibit rule would block working code | sdk-contracts §8 |
| Stricter Node floor (`>= 20.19` / `22.12` for `require(esm)`) | the manifest field `engines.node` is `">= 20"`; a rule asserting `>= 20.19` would contradict the upstream manifest | no offline fact in the pack supports a stricter range | `NEST-NODE-001` (manifest) plus NEST-BP-043 |

## Skipped (runtime-only / silent / false-positive risk)

These were reviewed and skipped outright. None of them can fail in a way a static selector
can prove, or the failure mode is a valid program relying on runtime state.

- **Configuration advice without a runtime failure**: `ValidationPipe` `whitelist` /
  `forbidNonWhitelisted` / `transform` / `expectedType` / `errorFormat` choices,
  `StandardSchemaValidationPipe` `transform` and `validateCustomDecorators`, and
  `maxErrorMessagesLength` tuning. All combinations are legal programs.
- **`abortOnError` semantics**: the default exits the process on a bootstrap error, but the
  option itself is valid in every position; the choice is behavioural, not structural.
- **Route ordering under `routeResolutionStrategy: 'specificity'`**: whether an order is
  wrong depends on the adapter capability flag (`isRouteOrderSensitive`) and on resolved
  patterns; a declaration-order selector would false-positive on Fastify-style adapters.
- **`@Inject(REQUEST)` / `@Inject(INQUIRER)` usage**: valid and common; both are handled by
  the pack's implicit-key scope rules rather than by a dedicated prohibition.
- **`HttpExceptionOptions.errorCode` formatting**: additive v12 option; any string is a valid
  program, so no blocking rule is possible.
- **Test-harness defaults** (`@nestjs/testing`): outside this pack's `@nestjs/core` scope;
  `@nestjs/testing` is neither a dependency nor a selector target here.

## Scope and examples

| Rule | Invalid | Valid neighbor | Left unresolved (advisory) |
| --- | --- | --- | --- |
| `NEST-MOD-004` / `-006` / `-007` / `-008` | `imports: [undefined]`, `providers: [undefined]` | `imports: [CatsModule]`, `providers: [CatsService]` | `imports: [isDev && DevModule]` (runtime value) |
| `NEST-MOD-005` | `imports: [null]` | `imports: [CatsModule]` | `imports: [maybeModule]` |
| `NEST-DI-001` | `inject: [null]` (also sparse slots) | `inject: [ConfigService]` | `inject: tokens` (variable array) |
| `NEST-PRV-001` | `{ provide: TOKEN }` | `{ provide: TOKEN, useValue: 1 }` | `providers: [SomeClass]` (class provider form) |
| `NEST-PIPE-003` | `new ParseEnumPipe()` | `new ParseEnumPipe(Role)` | `new ParseEnumPipe(enumFromConfig)` |
| `NEST-CTRL-003` | `host: 123` | `host: /.*\.example\.com/` | `host: hosts[0]` |
| `NEST-HTTP-004` | `cookies: { secret: '' }` | `cookies: { secret: 'k' }` | `secret: process.env.COOKIE_SECRET` |
| `NEST-MW-001` | `apply(new LoggerMiddleware())` | `apply(LoggerMiddleware)` | `apply(middlewares[i])` |
| `NEST-GLOBAL-003` | static `APP_GUARD` whose class tree reaches a `REQUEST` provider | static guard with static dependencies | factory registration whose scope depends on computed options |

Best-practice documents split by topic: `nestjs/<topic>.md` (or `nest/<topic>.md`) for
`core` (inline), `modules-and-di`, `request-lifecycle`, `guards-pipes-interceptors`,
`exception-filters`, `providers-and-scopes`, `shutdown-and-performance`,
`testing-and-v12`.
