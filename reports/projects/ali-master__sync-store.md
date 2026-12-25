# ali-master/sync-store

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [ali-master/sync-store](https://github.com/ali-master/sync-store) |
| Commit | [`8a53e21`](https://github.com/ali-master/sync-store/tree/8a53e21257b68ada3f479f4934703bdeb486a4fa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 485 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,124 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 763 | The code follows the rule |
| Open | 268 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 92 | The rule does not concern this place or the installed version |
| **Total** | **1,124** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ali-master__sync-store.csv](ali-master__sync-store.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [apps/api/src/domains/sync-storage/interceptors/api-key-metrics.interceptor.ts:3](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/interceptors/api-key-metrics.interceptor.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 213 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 24 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **268** | |

The scan also recorded these project-wide gaps:

- No verified release binding for @nestjs/cqrs (missing lock evidence for @nestjs/core)
- No verified release binding for @nestjs/websockets (missing lock evidence for @nestjs/core)
- No verified application entry
- Cannot resolve configuration ([apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1))
- Unverified application startup ([apps/api/src/main.ts:71](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/main.ts#L71))

<details>
<summary>All 268 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [apps/api/test/unit/encrypted-transport.test.ts:40](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/unit/encrypted-transport.test.ts#L40) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [apps/api/test/unit/metrics.test.ts:185](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/unit/metrics.test.ts#L185) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [apps/api/test/unit/encrypted-transport.test.ts:40](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/unit/encrypted-transport.test.ts#L40) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [apps/api/test/unit/metrics.test.ts:185](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/unit/metrics.test.ts#L185) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [apps/api/test/unit/metrics.test.ts:185](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/unit/metrics.test.ts#L185) | Cannot verify fastify#default schema.body |
| 6 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/domains/sync-storage/repositories/mutation-context.ts:20](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/repositories/mutation-context.ts#L20) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 7 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/domains/sync-storage/repositories/mutation-context.ts:109](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/repositories/mutation-context.ts#L109) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 8 | `NEST-CONFIG-005` | [apps/api/src/app.module.ts:26](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/app.module.ts#L26) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 9 | `NEST-CQRS-004` | [apps/api/src/domains/mcp/storage.mcp.ts:349](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L349) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [apps/api/src/domains/mcp/storage.mcp.ts:383](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L383) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [apps/api/src/domains/mcp/storage.mcp.ts:409](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L409) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:159](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L159) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:182](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L182) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:329](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L329) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:156](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L156) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:191](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L191) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 17 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:348](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L348) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 18 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:30](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L30) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 19 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:44](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L44) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 20 | `NEST-CQRS-004` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:65](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L65) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 21 | `NEST-CQRS-005` | [apps/api/src/domains/mcp/storage.mcp.ts:220](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L220) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 22 | `NEST-CQRS-005` | [apps/api/src/domains/mcp/storage.mcp.ts:251](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L251) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 23 | `NEST-CQRS-005` | [apps/api/src/domains/mcp/storage.mcp.ts:291](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L291) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 24 | `NEST-CQRS-005` | [apps/api/src/domains/mcp/storage.mcp.ts:579](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L579) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 25 | `NEST-CQRS-005` | [apps/api/src/domains/mcp/storage.mcp.ts:600](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L600) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 26 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:127](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L127) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 27 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:279](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L279) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 28 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts:313](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/controllers/sync-storage.controller.ts#L313) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 29 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:222](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L222) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 30 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:292](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L292) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 31 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:37](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L37) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 32 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:51](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L51) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 33 | `NEST-CQRS-005` | [apps/api/src/domains/sync-storage/services/sync-storage.service.ts:58](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/sync-storage.service.ts#L58) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 34 | `NEST-LOG-001` | [apps/api/test/bench/storage-overwrite.ts:13](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/bench/storage-overwrite.ts#L13) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 35 | `NEST-PIPE-002` | [apps/api/src/main.ts:205](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/main.ts#L205) | Unproven argument context |
| 36 | `NEST-REFLECTOR-001` | [apps/api/src/domains/sync-storage/guards/api-key.guard.ts:78](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/guards/api-key.guard.ts#L78) | Unresolved argument of @nestjs/core#Reflector |
| 37 | `NEST-REFLECTOR-002` | [apps/api/src/interceptors/response-serializer.interceptor.ts:80](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/interceptors/response-serializer.interceptor.ts#L80) | Unresolved argument of @nestjs/core#Reflector |
| 38 | `NEXT-APP-001` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | - |
| 39 | `NEXT-APP-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/api/search/route.ts#L1) | - |
| 40 | `NEXT-APP-001` | [apps/docs/app/docs-og/\[\[...slug\]\]/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs-og/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 41 | `NEXT-APP-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 42 | `NEXT-CONFIG-001` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 43 | `NEXT-CONFIG-002` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration field distDir |
| 44 | `NEXT-CONFIG-003` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration field basePath |
| 45 | `NEXT-EXPORT-001` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration combination |
| 46 | `NEXT-FETCH-001` | [apps/docs/app/(home)/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/layout.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/layout.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [apps/docs/app/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.tsx#L1) | - |
| 51 | `NEXT-GROUP-001` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | - |
| 52 | `NEXT-HANDLER-001` | [apps/docs/app/api/search/route.ts:4](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/api/search/route.ts#L4) | Unresolved entry GET |
| 53 | `NEXT-HANDLER-001` | [apps/docs/app/docs-og/\[\[...slug\]\]/route.ts:5](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs-og/%5B%5B...slug%5D%5D/route.ts#L5) | Unresolved result flow for GET |
| 54 | `NEXT-ISR-001` | [apps/docs/app/api/search/route.ts:4](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/api/search/route.ts#L4) | Unresolved entry GET |
| 55 | `NEXT-ISR-001` | [apps/docs/app/docs-og/\[\[...slug\]\]/route.ts:5](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs-og/%5B%5B...slug%5D%5D/route.ts#L5) | Unresolved invocation target |
| 56 | `NEXT-LAYOUT-001` | [apps/docs/app/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.tsx#L1) | - |
| 57 | `NEXT-LINK-001` | [apps/docs/app/(home)/page.tsx:127](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L127) | Cannot verify next/link#default href, as |
| 58 | `NEXT-LINK-001` | [apps/docs/app/(home)/page.tsx:176](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L176) | Cannot verify next/link#default href, as |
| 59 | `NEXT-LOCALE-001` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration combination |
| 60 | `NEXT-META-001` | [apps/docs/app/(home)/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/layout.tsx#L1) | - |
| 61 | `NEXT-META-001` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | - |
| 62 | `NEXT-META-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 63 | `NEXT-META-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/layout.tsx#L1) | - |
| 64 | `NEXT-META-001` | [apps/docs/app/layout.tsx:7](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.tsx#L7) | - |
| 65 | `NEXT-RENDER-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:38](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L38) | Unresolved return for generateStaticParams |
| 66 | `NEXT-RSC-001` | [apps/docs/app/(home)/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/layout.tsx#L1) | - |
| 67 | `NEXT-RSC-001` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/api/search/route.ts#L1) | - |
| 69 | `NEXT-RSC-001` | [apps/docs/app/docs-og/\[\[...slug\]\]/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs-og/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 70 | `NEXT-RSC-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/layout.tsx#L1) | - |
| 72 | `NEXT-RSC-001` | [apps/docs/app/layout.config.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.config.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [apps/docs/app/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.tsx#L1) | - |
| 74 | `NEXT-RSC-001` | [apps/docs/app/logo.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/logo.tsx#L1) | - |
| 75 | `NEXT-RSC-001` | [apps/docs/lib/metadata.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/lib/metadata.ts#L1) | - |
| 76 | `NEXT-RSC-001` | [apps/docs/lib/source.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/lib/source.ts#L1) | - |
| 77 | `NEXT-RSC-001` | [apps/docs/mdx-components.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/mdx-components.tsx#L1) | - |
| 78 | `NEXT-RUNTIME-002` | [apps/docs/app/(home)/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 79 | `NEXT-RUNTIME-002` | [apps/docs/app/(home)/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/%28home%29/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 80 | `NEXT-RUNTIME-002` | [apps/docs/app/api/search/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/api/search/route.ts#L1) | Unresolved configuration field cacheComponents |
| 81 | `NEXT-RUNTIME-002` | [apps/docs/app/docs-og/\[\[...slug\]\]/route.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs-og/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 82 | `NEXT-RUNTIME-002` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 83 | `NEXT-RUNTIME-002` | [apps/docs/app/docs/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/docs/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 84 | `NEXT-RUNTIME-002` | [apps/docs/app/layout.tsx:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 85 | `NEXT-TARGET-001` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration field target |
| 86 | `NEXT-WORKSPACE-001` | [apps/docs/next.config.ts:1](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/docs/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 87 | `REACT-002` | [apps/dashboard/src/components/motion/tooltip.tsx:525](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/motion/tooltip.tsx#L525) | A condition decides whether react#cloneElement runs |
| 88 | `REACT-DOM-003` | [apps/dashboard/src/components/motion/animated-toast-stack.tsx:304](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/motion/animated-toast-stack.tsx#L304) | A condition decides whether react-dom#createPortal runs |
| 89 | `REACT-DOM-003` | [apps/dashboard/src/components/motion/table/table-menu.tsx:82](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/motion/table/table-menu.tsx#L82) | A condition decides whether react-dom#createPortal runs |
| 90 | `REDIS-002` | [apps/api/src/domains/sync-storage/services/outbox.service.ts:54](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/outbox.service.ts#L54) | A condition decides whether redis#createClient runs |
| 91 | `REDIS-003` | [apps/api/src/domains/sync-storage/services/outbox.service.ts:54](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/outbox.service.ts#L54) | A condition decides whether redis#createClient runs |
| 92 | `REDIS-006` | [apps/api/src/domains/sync-storage/services/outbox.service.ts:54](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/outbox.service.ts#L54) | A condition decides whether redis#createClient runs |
| 93 | `REDIS-007` | [apps/api/src/domains/sync-storage/services/outbox.service.ts:54](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/outbox.service.ts#L54) | A condition decides whether redis#createClient runs |
| 94 | `REDIS-008` | [apps/api/src/domains/sync-storage/services/outbox.service.ts:54](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/services/outbox.service.ts#L54) | A condition decides whether redis#createClient runs |
| 95 | `SOCKETIO-001` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:353](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L353) | Unresolved argument of socket.io#Server |
| 96 | `SOCKETIO-001` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:371](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L371) | Unresolved argument of socket.io#Server |
| 97 | `SOCKETIO-001` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:375](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L375) | Unresolved argument of socket.io#Server |
| 98 | `SOCKETIO-001` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:379](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L379) | Unresolved argument of socket.io#Server |
| 99 | `SOCKETIO-001` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:383](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L383) | Unresolved argument of socket.io#Server |
| 100 | `SOCKETIO-004` | [apps/api/test/integration/sdk-socket-recovery.test.ts:15](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/test/integration/sdk-socket-recovery.test.ts#L15) | Unresolved argument of socket.io#Server |
| 101 | `SOCKETIO-009` | [apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts:79](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/sync-storage/gateways/sync-storage.gateway.ts#L79) | Unresolved argument of socket.io#Server |
| 102 | `TQ-QUERY-002` | [apps/dashboard/src/lib/session.tsx:33](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/lib/session.tsx#L33) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 103 | `TQ-QUERY-006` | [apps/dashboard/src/pages/settings.tsx:203](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/pages/settings.tsx#L203) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 104 | `TQ-QUERY-012` | [apps/dashboard/src/App.tsx:46](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/App.tsx#L46) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [apps/dashboard/src/App.tsx:51](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/App.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [apps/dashboard/src/components/inspector/index.tsx:40](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/inspector/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [apps/dashboard/src/components/onboarding.tsx:124](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/onboarding.tsx#L124) | Cannot verify @tanstack/react-query#useQuery enabled |
| 108 | `TQ-QUERY-012` | [apps/dashboard/src/components/versioning.tsx:45](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/components/versioning.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 109 | `TQ-QUERY-012` | [apps/dashboard/src/pages/settings.tsx:203](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/pages/settings.tsx#L203) | Cannot verify @tanstack/react-query#useQuery enabled |
| 110 | `TQ-QUERY-012` | [apps/dashboard/src/pages/sign-in.tsx:26](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/pages/sign-in.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 111 | `TQ-ROUTER-001` | [apps/dashboard/src/router.tsx:82](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/router.tsx#L82) | Unresolved argument of @tanstack/react-router#createRoute |
| 112 | `TQ-ROUTER-004` | [apps/dashboard/src/router.tsx:90](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/router.tsx#L90) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 113 | `TQ-ROUTER-005` | [apps/dashboard/src/main.tsx:14](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/dashboard/src/main.tsx#L14) | Cannot verify @tanstack/react-router#RouterProvider router |
| 114 | `ZOD-001` | [apps/api/src/domains/mcp/storage.mcp.ts:315](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L315) | Unresolved argument of zod#record |
| 115 | `ZOD-015` | [apps/api/src/domains/mcp/admin.mcp.ts:259](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L259) | Unresolved argument of zod#union |
| 116 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:137](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L137) | Unresolved argument of zod#object |
| 117 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:151](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L151) | Unresolved argument of zod#object |
| 118 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:173](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L173) | Unresolved argument of zod#object |
| 119 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:184](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L184) | Unresolved argument of zod#object |
| 120 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:257](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L257) | Unresolved argument of zod#object |
| 121 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:299](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L299) | Unresolved argument of zod#object |
| 122 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:314](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L314) | Unresolved argument of zod#object |
| 123 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:335](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L335) | Unresolved argument of zod#object |
| 124 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:359](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L359) | Unresolved argument of zod#object |
| 125 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:374](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L374) | Unresolved argument of zod#object |
| 126 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:387](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L387) | Unresolved argument of zod#object |
| 127 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:405](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L405) | Unresolved argument of zod#object |
| 128 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:446](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L446) | Unresolved argument of zod#object |
| 129 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:461](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L461) | Unresolved argument of zod#object |
| 130 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:482](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L482) | Unresolved argument of zod#object |
| 131 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:486](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L486) | Unresolved argument of zod#object |
| 132 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:522](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L522) | Unresolved argument of zod#object |
| 133 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:560](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L560) | Unresolved argument of zod#object |
| 134 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:637](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L637) | Unresolved argument of zod#object |
| 135 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:659](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L659) | Unresolved argument of zod#object |
| 136 | `ZOD-027` | [apps/api/src/domains/mcp/admin.mcp.ts:698](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L698) | Unresolved argument of zod#object |
| 137 | `ZOD-027` | [apps/api/src/domains/mcp/backend.mcp.ts:65](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/backend.mcp.ts#L65) | Unresolved argument of zod#object |
| 138 | `ZOD-027` | [apps/api/src/domains/mcp/conflicts.mcp.ts:36](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L36) | Unresolved argument of zod#object |
| 139 | `ZOD-027` | [apps/api/src/domains/mcp/conflicts.mcp.ts:74](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L74) | Unresolved argument of zod#object |
| 140 | `ZOD-027` | [apps/api/src/domains/mcp/conflicts.mcp.ts:113](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L113) | Unresolved argument of zod#object |
| 141 | `ZOD-027` | [apps/api/src/domains/mcp/conflicts.mcp.ts:167](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L167) | Unresolved argument of zod#object |
| 142 | `ZOD-027` | [apps/api/src/domains/mcp/prompts.mcp.ts:25](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L25) | Unresolved argument of zod#object |
| 143 | `ZOD-027` | [apps/api/src/domains/mcp/prompts.mcp.ts:52](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L52) | Unresolved argument of zod#object |
| 144 | `ZOD-027` | [apps/api/src/domains/mcp/prompts.mcp.ts:70](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L70) | Unresolved argument of zod#object |
| 145 | `ZOD-027` | [apps/api/src/domains/mcp/prompts.mcp.ts:89](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L89) | Unresolved argument of zod#object |
| 146 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:111](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L111) | Unresolved argument of zod#object |
| 147 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:130](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L130) | Unresolved argument of zod#object |
| 148 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:146](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L146) | Unresolved argument of zod#object |
| 149 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:162](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L162) | Unresolved argument of zod#object |
| 150 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:163](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L163) | Unresolved argument of zod#object |
| 151 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:207](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L207) | Unresolved argument of zod#object |
| 152 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:208](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L208) | Unresolved argument of zod#object |
| 153 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:231](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L231) | Unresolved argument of zod#object |
| 154 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:232](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L232) | Unresolved argument of zod#object |
| 155 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:266](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L266) | Unresolved argument of zod#object |
| 156 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:272](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L272) | Unresolved argument of zod#object |
| 157 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:308](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L308) | Unresolved argument of zod#object |
| 158 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:322](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L322) | Unresolved argument of zod#object |
| 159 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:360](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L360) | Unresolved argument of zod#object |
| 160 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:361](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L361) | Unresolved argument of zod#object |
| 161 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:394](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L394) | Unresolved argument of zod#object |
| 162 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:395](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L395) | Unresolved argument of zod#object |
| 163 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:420](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L420) | Unresolved argument of zod#object |
| 164 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:456](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L456) | Unresolved argument of zod#object |
| 165 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:497](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L497) | Unresolved argument of zod#object |
| 166 | `ZOD-027` | [apps/api/src/domains/mcp/storage.mcp.ts:500](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L500) | Unresolved argument of zod#object |
| 167 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:44](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L44) | Unresolved argument of zod#object |
| 168 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:62](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L62) | Unresolved argument of zod#object |
| 169 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:89](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L89) | Unresolved argument of zod#object |
| 170 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:107](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L107) | Unresolved argument of zod#object |
| 171 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:130](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L130) | Unresolved argument of zod#object |
| 172 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:153](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L153) | Unresolved argument of zod#object |
| 173 | `ZOD-027` | [apps/api/src/domains/mcp/versioning.mcp.ts:178](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L178) | Unresolved argument of zod#object |
| 174 | `ZOD-029` | [apps/api/src/domains/mcp/admin.mcp.ts:185](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L185) | Unresolved argument of zod#enum |
| 175 | `ZOD-029` | [apps/api/src/domains/mcp/admin.mcp.ts:258](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L258) | Unresolved argument of zod#enum |
| 176 | `ZOD-029` | [apps/api/src/domains/mcp/admin.mcp.ts:561](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L561) | Unresolved argument of zod#enum |
| 177 | `ZOD-029` | [apps/api/src/domains/mcp/admin.mcp.ts:665](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L665) | Unresolved argument of zod#enum |
| 178 | `ZOD-029` | [apps/api/src/domains/mcp/prompts.mcp.ts:90](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L90) | Unresolved argument of zod#enum |
| 179 | `ZOD-031` | [apps/api/src/domains/mcp/storage.mcp.ts:170](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L170) | Unresolved argument of zod#array |
| 180 | `ZOD-031` | [apps/api/src/domains/mcp/storage.mcp.ts:171](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L171) | Unresolved argument of zod#array |
| 181 | `ZOD-031` | [apps/api/src/domains/mcp/storage.mcp.ts:237](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L237) | Unresolved argument of zod#array |
| 182 | `ZOD-031` | [apps/api/src/domains/mcp/storage.mcp.ts:277](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L277) | Unresolved argument of zod#array |
| 183 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:137](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L137) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 184 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:151](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L151) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 185 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:190](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L190) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 186 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:191](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L191) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 187 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:197](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L197) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 188 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:269](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L269) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 189 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:270](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L270) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 190 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:271](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L271) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 191 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:300](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L300) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 192 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:315](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L315) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 193 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:316](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L316) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 194 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:336](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L336) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 195 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:343](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L343) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 196 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:360](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L360) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 197 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:375](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L375) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 198 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:388](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L388) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 199 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:389](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L389) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 200 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:406](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L406) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 201 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:407](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L407) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 202 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:448](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L448) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 203 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:463](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L463) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 204 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:464](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L464) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 205 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:484](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L484) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 206 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:485](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L485) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 207 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:487](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L487) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 208 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:487](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L487) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 209 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:490](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L490) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 210 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:523](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L523) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 211 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:524](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L524) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 212 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:562](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L562) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 213 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:564](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L564) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 214 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:570](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L570) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 215 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:578](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L578) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 216 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:584](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L584) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 217 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:589](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L589) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 218 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:638](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L638) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 219 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:660](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L660) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 220 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:699](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L699) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 221 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:704](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L704) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 222 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:705](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L705) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 223 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:710](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L710) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 224 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:711](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L711) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 225 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:712](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L712) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 226 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:713](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L713) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 227 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:714](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L714) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 228 | `ZOD-056` | [apps/api/src/domains/mcp/admin.mcp.ts:715](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/admin.mcp.ts#L715) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 229 | `ZOD-056` | [apps/api/src/domains/mcp/conflicts.mcp.ts:37](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L37) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 230 | `ZOD-056` | [apps/api/src/domains/mcp/conflicts.mcp.ts:114](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L114) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 231 | `ZOD-056` | [apps/api/src/domains/mcp/conflicts.mcp.ts:118](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L118) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 232 | `ZOD-056` | [apps/api/src/domains/mcp/conflicts.mcp.ts:168](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/conflicts.mcp.ts#L168) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 233 | `ZOD-056` | [apps/api/src/domains/mcp/prompts.mcp.ts:27](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/prompts.mcp.ts#L27) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 234 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:112](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L112) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 235 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:113](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L113) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 236 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:130](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L130) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 237 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:146](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L146) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 238 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:164](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L164) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 239 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:165](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L165) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 240 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:166](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L166) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 241 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:167](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L167) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 242 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:168](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L168) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 243 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:169](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L169) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 244 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:170](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L170) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 245 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:171](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L171) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 246 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:172](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L172) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 247 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:173](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L173) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 248 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:174](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L174) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 249 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:208](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L208) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 250 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:233](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L233) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 251 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:234](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L234) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 252 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:235](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L235) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 253 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:236](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L236) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 254 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:237](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L237) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 255 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:269](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L269) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 256 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:273](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L273) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 257 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:274](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L274) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 258 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:275](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L275) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 259 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:276](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L276) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 260 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:316](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L316) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 261 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:361](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L361) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 262 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:361](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L361) | Cannot verify zod#boolean errorMap, invalid_type_error, required_error |
| 263 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:395](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L395) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 264 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:422](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L422) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 265 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:501](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L501) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 266 | `ZOD-056` | [apps/api/src/domains/mcp/storage.mcp.ts:501](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/storage.mcp.ts#L501) | Cannot verify zod#number errorMap, invalid_type_error, required_error |
| 267 | `ZOD-056` | [apps/api/src/domains/mcp/versioning.mcp.ts:63](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L63) | Cannot verify zod#string errorMap, invalid_type_error, required_error |
| 268 | `ZOD-056` | [apps/api/src/domains/mcp/versioning.mcp.ts:154](https://github.com/ali-master/sync-store/blob/8a53e21257b68ada3f479f4934703bdeb486a4fa/apps/api/src/domains/mcp/versioning.mcp.ts#L154) | Cannot verify zod#string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 457 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 78 | 155 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 150 | 9 | 0 |
| `next` | 16.5.0 | 0 | 5 | 49 | 59 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 6 | 25 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 14 | 6 | 1 |
| `@nestjs/websockets` | 12.6.3 | 0 | 18 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `react-dom` | 19.3.1 | 0 | 10 | 2 | 0 |
| `redis` | 6.4.0 | 0 | 2 | 5 | 5 |
| `@tanstack/react-router` | 1.170.46 | 0 | 8 | 3 | 0 |
| `fastify` | 5.12.8 | 0 | 2 | 5 | 4 |
| `socket.io` | 4.8.4 | 0 | 1 | 7 | 2 |
| `rxjs` | 7.8.2 | 1 | 5 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 1 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 1 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **763** | **268** | **92** |

<details>
<summary>Results by rule (126 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 7 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 6 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 12 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 13 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 8 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 8 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 21 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 4 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 21 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 5 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 5 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 12 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 7 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 4 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 26 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 20 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 118 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 43 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 239 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 8 | 2 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 4 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 5 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 0 | 0 | 2 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 11 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 18 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 58 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 5 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 4 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 44 | 86 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/event-emitter`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `axios`, `date-fns`, `express`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/cqrs`, `@nestjs/websockets`, so their rules did not run.
- **No rule pack.** 109 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@automerge/automerge`, `@aws-sdk/client-kms`, `@eslint/config-inspector`, `@eslint/eslintrc`, `@eslint/js`, `@eslint/json`, `@fastify/compress`, `@fastify/static`, `@fastify/view`, `@floating-ui/dom`, `@fontsource-variable/geist`, `@fumadocs/content-collections`, `@fumadocs/mdx-remote`, `@hpke/core`, `@hpke/hybridkem-x-wing`, `@hpke/ohttp`, `@maxmind/geoip2-node`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@nestjs/common`, `@nestjs/mcp`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@orama/cuid2`, `@prisma/orm-mongo`, `@prometheus-io/client`, `@scalar/api-client-react`, `@socket.io/redis-streams-adapter`, `@supercharge/request-ip`, `@swc/cli`, `@swc/core`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@toon-format/toon`, `@types/bcrypt`, `@types/express`, `@types/kill-port`, `@types/mdx`, `@types/node`, `@types/passport-jwt`, `@types/ramda`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript/native`, `@typescript/typescript6`, `@usex/prune-mod`, `@visulima/humanizer`, `@vitejs/plugin-react-swc`, `@vitest/coverage-istanbul`, `class-transformer`, `class-validator`, `clsx`, `decimal.js`, `dependency-cruiser`, `dotenv`, `dotenv-expand`, `effect`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-exception-handling`, `eslint-plugin-node`, `eslint-plugin-prettier`, `eslint-plugin-redos`, `eslint-plugin-security`, `eslint-plugin-sonarjs`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-openapi`, `fumadocs-typescript`, `fumadocs-ui`, `globals`, `isbot`, `joi`, `kill-port`, `knip`, `lucide-react`, `mongodb`, `motion`, `nest-winston`, `nestjs-cls`, `node-device-detector`, `openapi-types`, `passport-headerapikey`, `passport-jwt`, `prettier`, `prisma`, `ramda`, `reflect-metadata`, `release-it`, `rimraf`, `shadcn`, `shiki`, `socket.io-client`, `socket.io-parser`, `standard-version`, `tailwind-merge`, `tasuku`, `tiny-lru`, `tsconfig-paths`, `tsup`, `turbo`, `typescript`, `typescript-eslint`, `uncrypto`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ali-master/sync-store.git
cd sync-store
git checkout 8a53e21257b68ada3f479f4934703bdeb486a4fa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
