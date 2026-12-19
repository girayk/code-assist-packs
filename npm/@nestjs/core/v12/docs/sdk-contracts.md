# `@nestjs/core` 12.7.2 — engine-independent SDK contracts

Scope: the NestJS runtime shipped by `@nestjs/core` (modules, DI container, request
pipeline, enhancers, exception filters, provider scopes, lifecycle and shutdown) plus
the `@nestjs/common` helpers whose invariant is enforced inside `packages/core`.
Every row is verified against the pinned checkout at commit
`5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf` (archive release `12.7.3`, pack pin `12.7.2`).
Line ranges are 1-based and inclusive.

Nothing in this file describes `@nestjs/swagger`, `@nestjs/jwt`, `@nestjs/config`,
`@nestjs/microservices`, `@nestjs/graphql` or other companion packages as part of this
pack; where a path starts with `packages/common/`, the contract is only listed because
`packages/core` wires it into the pipeline.

## 1. Throw sites in `packages/core` and the wiring helpers it owns

| API / trigger | Condition | Error / message | Source |
| --- | --- | --- | --- |
| `@Module({ ... })` metadata key | key is not `imports`, `exports`, `controllers` or `providers` | `Error`: `Invalid property '<key>' passed into the @Module() decorator.` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/utils/validate-module-keys.util.ts#L15-L23 |
| module `imports` entry | entry is `undefined` (circular ESM import) | `UndefinedModuleException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L178-L182 |
| module `imports` entry | entry is falsy but not `undefined` (e.g. `null`) | `InvalidModuleException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L183-L190 |
| module `imports` entry | entry is an `@Injectable()` class | `InvalidClassModuleException(_, _, 'provider')` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L229-L235 |
| module `imports` entry | entry is an `@Controller()` class | `InvalidClassModuleException(_, _, 'controller')` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L236-L242 |
| module `imports` entry | entry is an `@Catch()` filter class | `InvalidClassModuleException(_, _, 'filter')` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L243-L245 |
| module `providers` entry | entry is `undefined` | `UndefinedModuleEntryException(module, 'providers', index)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L291-L294 |
| module `controllers` entry | entry is `undefined` | `UndefinedModuleEntryException(module, 'controllers', index)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L316-L319 |
| module `exports` entry | entry is `undefined` | `UndefinedModuleEntryException(module, 'exports', index)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L348-L351 |
| `insertImport()` | related module reference resolves to `undefined` | `CircularDependencyException(context)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L498-L501 |
| `container.addModule()` | `forwardRef(() => undefined)` metatype | `UndefinedForwardRefException(scope)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L103-L107 |
| `container.replaceModule()` | either metatype is falsy | `UndefinedForwardRefException(scope)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L144-L148 |
| `container.addProvider()` | provider is falsy | `CircularDependencyException(moduleName)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L282-L285 |
| `container.addProvider()` | module token is not registered | `UnknownModuleException` (no argument) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L286-L288 |
| `container.addInjectable()` | module token is not registered | `UnknownModuleException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L312-L315 |
| `container.addExportedProviderOrModule()` | module token unknown / export value nil | `UnknownModuleException` / `CircularDependencyException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L323-L330 |
| `container.addController()` | module token unknown / controller nil | `UnknownModuleException` / `CircularDependencyException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L334-L341 |
| module `exports` token | token is neither a local provider nor an imported module | `UnknownExportException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L492-L508 |
| custom provider object | no `useClass`, `useValue`, `useFactory` or `useExisting` binding | `InvalidProviderException(provide, moduleName)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L311-L332 |
| `ModuleRef.create(type)` | value is not a function with a prototype | `InvalidClassException(type)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L677-L685 |
| module `instance` getter | module class is not registered as a provider of itself | bare `RuntimeException` (no message) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L141-L147 |
| factory provider `inject` array | slot is `null`/`undefined` (including sparse slots) | `UndefinedDependencyException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L650-L680 |
| constructor / property parameter | resolved dependency is `undefined` | `UndefinedDependencyException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L734-L743 |
| `lookupComponent()` | the provider's own token is requested by itself | `UnknownDependenciesException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L901-L910 |
| `lookupComponentInParentModules()` | token not found after walking imports | `UnknownDependenciesException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L936-L951 |
| `loadInstance()` while host is pending | settlement signal reports a cycle for the inquirer | `CircularDependencyException('"<name>"')` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L227-L234 |
| `loadInstance()` | target wrapper missing from the collection | bare `RuntimeException` (no message) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L254-L258 |
| `ModuleRef.get()` / `app.get()` | token has no instance link, or no link for the requested module | `UnknownElementException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-links-host.ts#L72-L90 |
| `ModuleRef.get()` / `app.get()` | resolved provider is `REQUEST`- or `TRANSIENT`-scoped, or its tree is non-static | `InvalidClassScopeException(token)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/abstract-instance-resolver.ts#L26-L35 |
| `NestApplicationContext.select()` | module token is not in the container | `UnknownModuleException(type.name)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L118-L121 |
| router registration of a controller | no `PATH_METADATA` (`@Controller()` missing) | `UnknownRequestMappingException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-explorer.ts#L129-L139 |
| controller `host` option | entry is not a string, a `RegExp`, or a string path-to-regexp rejects | `TypeError` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-explorer.ts#L370-L391 |
| `apply()` in `configure()` | truthy entry that is not a function or class | `InvalidMiddlewareConfigurationException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/utils.ts#L283-L293 |
| `forRoutes()` / `exclude()` | class without `@Controller()`, or object that is not `{ path, method }` | `InvalidMiddlewareConfigurationException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/routes-mapper.ts#L44-L53 |
| middleware class instance | instance has no `use()` method | `InvalidMiddlewareException(metatype.name)` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/middleware-module.ts#L270-L274 |
| middleware binding | wrapper missing from the middleware collection | bare `RuntimeException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/middleware-module.ts#L219-L225 |
| `ExceptionsHandler.setCustomFilters()` | argument is not an array | `InvalidExceptionFilterException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L23-L28 |
| `ExternalExceptionsHandler.setCustomFilters()` | argument is not an array | `InvalidExceptionFilterException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/external-exceptions-handler.ts#L29-L34 |
| `useGlobalGuards` / `useGlobalInterceptors` / `useGlobalPipes` | bound value does not expose `canActivate` / `intercept` / `transform` | `InvalidEnhancerException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/assert-enhancer.ts#L21-L31 |
| `useGlobalFilters` / `APP_FILTER` value | bound value does not expose `catch` (thenables are excluded) | warning only, filter skipped | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/assert-enhancer.ts#L41-L57 |
| `APP_GUARD` / `APP_INTERCEPTOR` / `APP_PIPE` / `APP_FILTER` as `useClass` or `useExisting` | static registration whose dependency tree is not static | `RequestScopedGlobalEnhancerException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L784-L797 |
| `APP_*` static enhancer | wrapper was never instantiated (no usable instance) | `UninstantiatedGlobalEnhancerException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L798-L807 |
| route registration with a conflict policy | at least one conflict is at `'error'` level | aggregated `RouteConflictException` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/route-conflict-detector.ts#L291-L316 |
| `app.useSecurityHeaders()` / `app.enableCsrfProtection()` | adapter has no `registerSecurityHook`, app is initialized, or the hook was already enabled | `Error` (one of three messages) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L700-L714 |
| `cookies.secret` application option | empty string, empty array, or any non-string entry | `TypeError` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/cookies/cookie-signer.ts#L25-L36 |
| guard returns `false` (HTTP route) | `canActivate` resolves falsy | `ForbiddenException` thrown by the route wrapper | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-execution-context.ts#L523-L542 |
| guard returns `false` (external context) | `canActivate` resolves falsy | `ForbiddenException` thrown by the external wrapper | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/external-context-creator.ts#L488-L500 |
| `new ParseEnumPipe(enumType)` | `enumType` is falsy | `Error`: `"ParseEnumPipe" requires "enumType" argument specified ...` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/parse-enum.pipe.ts#L43-L51 |

`RuntimeException` is the base class (`errors/exceptions/runtime.exception.ts#L1-L8`); the
bare instances above carry no message and mark states the scanner should have caught.

## 2. DI resolution and lookup ordering invariants

| Invariant | Behaviour | Source |
| --- | --- | --- |
| Local providers are searched before parent modules | `lookupComponent` checks the module's own provider map, then delegates to `lookupComponentInParentModules` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L893-L927 |
| A token must be both exported and provided by an imported module | the import walk requires `exports.has(name)` and `providers.has(name)` on the related module | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L1005-L1006 |
| Traversal is narrowed by re-exports | while traversing, only imported modules that the current module exports are visited | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L992-L998 |
| Each module is visited at most once per lookup | visited module ids are tracked in `moduleRegistry` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L999-L1003 |
| Constructor parameter types come from `design:paramtypes` | `reflectConstructorParams` copies the metadata array and overlays `@Inject()` self-declarations by index | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L683-L691 |
| `@Optional()` markers belong to the constructor owner | `reflectOptionalParams` reads `OPTIONAL_DEPS_METADATA` with `getOwnMetadata` from the class that declares the constructor | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L693-L696 |
| Owner lookup walks the prototype chain | the first class with own paramtypes, optional deps or self-declared deps wins; a subclass without a constructor therefore keeps the parent's markers | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L705-L720 |
| Factory `inject` entries are mapped to tokens | `{ token, optional }` objects are unwrapped, `optional: true` pushes the index into `optionalDependenciesIds` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L667-L677 |
| Aliases resolve to the target provider | `resolvePerContext` replaces an alias wrapper with the aliased wrapper and its host collection before instantiating | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/abstract-instance-resolver.ts#L60-L70 |
| Static instances are returned without touching the context | a wrapper whose tree is static and which is not transient returns its instance directly | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/abstract-instance-resolver.ts#L68-L70 |
| Instance link lookup prefers the last registration | without `moduleId`, `get()` returns the last link for the token; `each: true` returns all of them | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-links-host.ts#L78-L91 |
| Instance links are rebuilt when the module graph revision changes | `get()` clears and re-indexes when `moduleRevisions` differs | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-links-host.ts#L64-L76 |
| Discovery filters by metadata key or by module list | `getProviders` / `getControllers` use the metadata index when the option is present, otherwise flatten the selected modules | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/discovery/discovery-service.ts#L85-L127 |
| Async factories are awaited before injection | a wrapper flagged `async` has `host.instance` awaited and stored back per context | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L873-L884 |

## 3. Module encapsulation and scanning rules

| Rule | Behaviour | Source |
| --- | --- | --- |
| Module imports may be promises | `scanForModules` awaits a promise module definition before reading metadata | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L150-L153 |
| Static and dynamic import metadata are merged | a dynamic module contributes the class metadata imports plus its own `imports` array | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L162-L175 |
| Each module is scanned once | an already-registered module in the scan context registry is skipped | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L191-L193 |
| Lazy scans bind globals differently | `bindGlobalsToImports` runs when the module instance is created in a lazy scan | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L208-L211 |
| `reflectImports` merges decorator and dynamic metadata | dynamic `imports` metadata is appended to the class's `imports` metadata | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L265-L280 |
| `reflectProviders` merges and reflects enhancers | class providers get their dynamic metadata reflected; `useClass` providers reflect under their `provide` token | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L282-L305 |
| `reflectControllers` merges and reflects | controllers from decorator metadata and dynamic metadata are inserted, then their enhancers are reflected | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L308-L323 |
| Enhancer reflection order is fixed | guards, interceptors, exception filters, pipes, then route argument injectables | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L325-L338 |
| `reflectExports` merges both sources | exported providers or modules come from decorator metadata plus dynamic metadata | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L340-L354 |
| Module distance is only computed for non-global modules | the topology walk returns early for global modules and assigns depth otherwise | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L488-L496 |
| Lazy scans bind globals to imports | `bindGlobalsToImports` runs when a module instance is created in a scan flagged `lazy` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L208-L211 |
| Custom-provider detection needs a `provide` key | a provider is custom when it is truthy and its `provide` is not nil | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/scanner.ts#L511-L516 |
| Binding shapes are checked in a fixed priority | `useClass`, then `useValue` (own property), then `useFactory`, then `useExisting` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L317-L348 |
| A replaced token drops the replaced wrapper from discovery | the later provider for a token wins and the replaced wrapper is removed from discoverable collections | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/container.ts#L289-L304 |
| Exports accept local tokens or imported modules | `validateExportedProvider` returns a local token or an imported module metatype, otherwise throws | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/module.ts#L492-L508 |

## 4. Request lifecycle and enhancer order

| Stage / rule | Behaviour | Source |
| --- | --- | --- |
| `init()` sequence | optional socket/microservice modules, `applyOptions`, adapter init, parser middleware, `registerModules`, `registerRouter`, `callInitHook`, `registerRouterHooks`, `callBootstrapHook` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L196-L231 |
| Body parser can be disabled | parser middleware is registered only when `bodyParser !== false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L211-L213 |
| Router registration applies middleware first | `registerMiddleware` runs before routes are resolved | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L239-L243 |
| Conflict policy or specificity strategy defers registration | routes are collected first when a policy is set or the adapter is order-sensitive and specificity sorting is requested | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L245-L270 |
| Enhancer collection order | global metadata, then class metadata, then method metadata | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/context-creator.ts#L17-L42 |
| Pipes, guards and interceptors are resolved per route | the execution context creator resolves pipes, guards and interceptors before building the handler | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-execution-context.ts#L186-L221 |
| Guards run sequentially and short-circuit | the first falsy result returns `false` and stops the loop | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/guards/guards-consumer.ts#L22-L35 |
| An empty guard Observable denies | `lastValueFrom(..., { defaultValue: false })` turns an empty stream into `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/guards/guards-consumer.ts#L50-L62 |
| Pipes run sequentially and await thenables | the input is awaited once and each pipe's `transform` result is awaited in order | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/pipes/pipes-consumer.ts#L29-L42 |
| Pipe failures are marked on the request | a rejection from pipe application marks the request as rejected by pipes before rethrowing | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-execution-context.ts#L232-L241 |
| Only pipeable parameter kinds are validated | body, raw body, query, param, file, files, cookies, signed cookies and custom string types | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/router-execution-context.ts#L509-L520 |
| Interceptors are subscribed one level per link | an Observable result is subscribed directly; a promise of one is flattened | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/interceptors/interceptors-consumer.ts#L36-L56 |
| The interceptor chain always returns an Observable | no interceptors means `next()` is passed through; otherwise a new Observable subscribes level 0 | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/interceptors/interceptors-consumer.ts#L27-L29 |
| Handler arguments are resolved in a fixed argument order | `switchToHttp()` maps request/response/next to indexes 0/1/2, RPC maps data/context to 0/1 | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/execution-context-host.ts#L42-L62 |
| Middleware entries are filtered before binding | falsy entries are skipped, classes and functions are kept, anything else throws | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/utils.ts#L283-L293 |
| Middleware is instantiated per request only when scoped | middleware is bound statically when its dependency tree is static and it is not transient | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/middleware/middleware-module.ts#L276-L285 |

## 5. Exception filter precedence

| Rule | Behaviour | Source |
| --- | --- | --- |
| First matching filter wins | `filters.find(...)` returns the first filter whose catch list matches by `instanceof` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/utils/select-exception-filter-metadata.util.ts#L3-L13 |
| An empty catch list matches every exception | `!exceptionMetatypes.length` short-circuits the match | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L38-L41 |
| Custom filters run before the built-in filter | `next()` returns early when a custom filter handled the exception, otherwise `super.catch()` replies | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L16-L21 |
| No matching filter falls through to the built-in reply | `invokeCustomFilters` returns `false` when the list is empty or nothing matched | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L30-L41 |
| A promise-returning filter is awaited asynchronously | the result is observed with `then()` and the built-in reply is deferred for unhandled results | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L42-L53 |
| An HTTP request left unanswered by a filter is answered later | `setImmediate` re-checks headers and replies only if the response is still open | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/exceptions-handler.ts#L62-L75 |
| External contexts treat `undefined` as "not handled" | a filter that returns nothing lets the external default handler run | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/external-exceptions-handler.ts#L16-L27 |
| External filter results are settled | a thenable or Observable result is awaited, and an Observable is reduced with `lastValueFrom` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/external-exceptions-handler.ts#L58-L61 |
| `HttpException` replies use the exception status and body | object responses are used verbatim; otherwise `{ statusCode, message, errorCode? }` is written | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/base-exception-filter.ts#L38-L58 |
| Recognition of `http-errors` / Fastify errors | Fastify errors and status-carrying values are replied with their own status, others become a generic 500 that is logged | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/base-exception-filter.ts#L60-L85 |
| A response whose headers were sent is not written twice | `isHeadersSent` routes to `abortResponse`, which destroys or ends the raw response | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/exceptions/base-exception-filter.ts#L101-L126 |

## 6. Provider scope rules

| Rule | Behaviour | Source |
| --- | --- | --- |
| Default scope is static and shared | `isStatic` returns `false` for non-static trees or non-static context ids, `true` for a transient dependency of a non-transient inquirer | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-wrapper.ts#L483-L517 |
| Durability starts at the `REQUEST` provider | `isDependencyTreeDurable` reads the provider's own `durable` flag, then requires every non-static dependency to be durable | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-wrapper.ts#L305-L335 |
| Transient instances are only exposed once constructed | `getStaticTransientInstances` filters out entries whose constructor has not run | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-wrapper.ts#L583-L596 |
| Request-scoped instances are skipped by hook collection | wrappers whose dependency tree is not static are excluded from the hierarchy-level grouping | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/utils/get-instances-grouped-by-hierarchy-level.ts#L22-L40 |
| One instance reached through several tokens has one hook call | instances are de-duplicated at the lowest hierarchy level they appear at | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/utils/get-instances-grouped-by-hierarchy-level.ts#L10-L20 |
| Context ids are derived per enhancer wrapper | `getContextId` asks the context for a parent derived from the wrapper token and tree durability; transient wrappers are never shared through a durable subtree | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/context-creator.ts#L75-L90 |
| Only the instance (not the class) executes a bound enhancer when it implements the method | `pickEnhancer` prefers the container instance, falling back to a static method only when the instance lacks it | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/context-creator.ts#L61-L73 |
| Static access to scoped providers is rejected | `find()` throws `InvalidClassScopeException` for `REQUEST`, `TRANSIENT` or non-static trees | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/abstract-instance-resolver.ts#L22-L40 |

## 7. Lifecycle and shutdown hook ordering

| Rule | Behaviour | Source |
| --- | --- | --- |
| Shutdown sequence is fixed | `prepareClose`, `onModuleDestroy`, `beforeApplicationShutdown(signal)`, `dispose`, `onApplicationShutdown(signal)`, then signal listeners are detached | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L307-L319 |
| Teardown is memoized per cycle | concurrent callers await the same `shutdownPromise`, which is cleared once settled | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L298-L305 |
| Shutdown waits for a running initialization | the sequence awaits `initializationPromise`, ignoring its rejection so partial startup is still torn down | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L307-L313 |
| Signal lists are normalized | names are upper-cased, trimmed, de-duplicated and filtered against already-registered signals; an empty list means all `ShutdownSignal` values | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L368-L384 |
| `onModuleInit` runs ascending by hierarchy level | providers, controllers, injectables and middlewares are grouped by level and awaited level by level | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/on-module-init.hook.ts#L34-L50 |
| The module class itself initializes last | the module class hook is called after its instances and only for a static tree | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/on-module-init.hook.ts#L52-L60 |
| `onApplicationShutdown` runs descending by hierarchy level | levels are sorted `DESC` and each level is awaited with `Promise.allSettled`; rejections are logged | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/on-app-shutdown.hook.ts#L55-L68 |
| Module class shutdown errors are logged, not thrown | the module class hook is wrapped in `try/catch` and reported through `Logger.error` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/on-app-shutdown.hook.ts#L69-L81 |
| Level ordering helper | `getSortedHierarchyLevels` sorts numeric levels `ASC` by default and `DESC` on request | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/hooks/utils/get-sorted-hierarchy-levels.ts#L1-L11 |
| Application dispose order | socket module, microservices module, then microservices and the HTTP adapter close together | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L103-L122 |
| `init()` flushes buffered logs even when it throws | the flush runs in a `finally` block guarded by `autoFlushLogs` (default `true`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L224-L229 |

## 8. Deprecated and v12-changed APIs verified in the pinned tree

| API / flag | v12 status | Source |
| --- | --- | --- |
| `MetadataScanner.scanFromPrototype()` | deprecated in favour of `getAllMethodNames()`; still present | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/metadata-scanner.ts#L11-L16 |
| `MetadataScanner.getAllFilteredMethodNames()` | deprecated generator wrapper over `getAllMethodNames()` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/metadata-scanner.ts#L67-L76 |
| `InstanceWrapper.attachRootInquirer()` | deprecated: the injector no longer reads the root inquirer from the wrapper | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-wrapper.ts#L561-L572 |
| `InstanceWrapper.getRootInquirer()` | deprecated for the same reason | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/instance-wrapper.ts#L574-L581 |
| `ParseArrayOptions` type | deprecated alias of `ParseArrayPipeOptions` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/parse-array.pipe.ts#L73-L74 |
| `MaxFileSizeValidatorOptions.message` | deprecated in favour of `errorMessage` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/file/max-file-size.validator.ts#L15-L18 |
| Inherited `@Optional()` markers | no longer applied to a subclass that redeclares its constructor (`getOwnMetadata` on the owner) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/injector/injector.ts#L693-L720 |
| Package module format | `@nestjs/core` is ESM-only (`type: module`, `main: ./index.js`, `exports` map) and declares `engines.node: ">= 20"` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/package.json#L20-L36 |
| Optional `@nestjs/*` peers | `@nestjs/platform-express`, `@nestjs/microservices` and `@nestjs/websockets` are optional peer dependencies | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/package.json#L56-L74 |
| Route conflict diagnostics | new in v12: `routeConflictPolicy` and `routeResolutionStrategy`, both defaulting to previous behaviour | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/router-options.interface.ts#L7-L30 |
| `HttpExceptionOptions.errorCode` | new in v12: serialized into the default error body | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/exceptions/http.exception.ts#L8-L34 |
| `ValidationPipe` `errorFormat` | new in v12: `'list'` (default) keeps `message` as `string[]`, `'grouped'` returns `Record<string, string[]>` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/validation.pipe.ts#L38-L64 |

## 9. Option constraints, defaults and enums

| Option | Type / range | Default | Source |
| --- | --- | --- | --- |
| `NestApplicationOptions.cors` | `boolean \| CorsOptions \| CorsOptionsDelegate` | unset (disabled) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-options.interface.ts#L20-L20 |
| `NestApplicationOptions.bodyParser` | `boolean` | `true` (parser middleware registered unless `false`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L211-L213 |
| `NestApplicationOptions.rawBody` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L233-L237 |
| `NestApplicationOptions.return503OnClosing` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-options.interface.ts#L38-L43 |
| `NestApplicationOptions.forceCloseConnections` | `boolean` | unset | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-options.interface.ts#L33-L37 |
| `NestApplicationOptions.routeConflictPolicy` | `RouteConflictPolicy` (`duplicate`, `shadow`) | `undefined` (no diagnostics) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-options.interface.ts#L44-L50 |
| `RouteConflictPolicyLevel` | `'off' \| 'warn' \| 'error'` | each kind defaults to `'off'` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/router-options.interface.ts#L7-L20 |
| `NestApplicationOptions.routeResolutionStrategy` | `'declaration' \| 'specificity'` | `'declaration'` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/router-options.interface.ts#L22-L30 |
| `NestApplicationOptions.cookies` | `CookiesOptions` (`secret` required for signing) | unset | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-options.interface.ts#L58-L63 |
| `NestApplicationContextOptions.abortOnError` | `boolean` | `true` (process exits on bootstrap error) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L12-L18 |
| `NestApplicationContextOptions.bufferLogs` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L20-L24 |
| `NestApplicationContextOptions.autoFlushLogs` | `boolean` | `true` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L26-L31 |
| `NestApplicationContextOptions.preview` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L33-L39 |
| `NestApplicationContextOptions.snapshot` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L41-L46 |
| `NestApplicationContextOptions.moduleIdGeneratorAlgorithm` | `'deep-hash' \| 'reference'` | `'reference'` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L48-L55 |
| `NestApplicationContextOptions.forceConsole` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/interfaces/nest-application-context-options.interface.ts#L71-L76 |
| `ValidationPipeOptions.errorFormat` | `'list' \| 'grouped'` | `'list'` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/validation.pipe.ts#L128-L138 |
| `ValidationPipeOptions.expectedType` | `Type<any>` | unset (metatype from reflection) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/validation.pipe.ts#L43-L51 |
| `ValidationPipeOptions.maxErrorMessagesLength` | characters, `Infinity` allowed | `1_000_000` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/validation.pipe.ts#L65-L74 |
| `StandardSchemaValidationPipeOptions.transform` | `boolean` | `true` (schema output returned) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/standard-schema-validation.pipe.ts#L24-L30 |
| `StandardSchemaValidationPipeOptions.validateCustomDecorators` | `boolean` | `false` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/standard-schema-validation.pipe.ts#L31-L36 |
| `StandardSchemaValidationPipeOptions.errorHttpStatusCode` | `ErrorHttpStatusCode` | `HttpStatus.BAD_REQUEST` (400) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/standard-schema-validation.pipe.ts#L42-L46 |
| `StandardSchemaValidationPipeOptions.maxErrorMessagesLength` | characters, `Infinity` allowed | `1_000_000` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/standard-schema-validation.pipe.ts#L54-L63 |
| `ParseEnumPipeOptions.errorHttpStatusCode` | `ErrorHttpStatusCode` | `HttpStatus.BAD_REQUEST` | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/pipes/parse-enum.pipe.ts#L52-L58 |
| `StandardSchemaSerializerInterceptorOptions.schema` | `StandardSchemaV1` | unset (must come from `@SerializeOptions`) | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/serializer/standard-schema-serializer.interceptor.ts#L139-L149 |
| Handler vs class `@SerializeOptions` | merged key by key | handler value wins per key | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/common/serializer/standard-schema-serializer.interceptor.ts#L287-L296 |
| `CookieSigner` secret | non-empty `string` or non-empty `string[]` | throws `TypeError` otherwise | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/helpers/cookies/cookie-signer.ts#L25-L36 |
| `VersioningOptions.defaultVersion` | version or version array | duplicates collapsed when given as a list | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/application-config.ts#L164-L176 |
| `enableShutdownHooks(signals)` | optional list of signal names | all `ShutdownSignal` values when omitted/empty | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application-context.ts#L368-L384 |
| `app.use()` / `app.useBodyParser()` forwarding | arguments forwarded to the adapter | `useBodyParser` warns when the adapter does not support it | https://github.com/nestjs/nest/blob/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/nest-application.ts#L411-L428 |
