# Rules for @nestjs/core

This page shows the evidence for each of the 53 rules for `@nestjs/core`. The rules were reviewed for release 12.7.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 36 |
| Catches known mistakes, no decision in real code | 17 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-ASYNC-CONTEXT-001`](#nest-async-context-001) | Error | Catches known mistakes, decides in real code | 284 | 175 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-ASYNC-CONTEXT-002`](#nest-async-context-002) | Error | Catches known mistakes, decides in real code | 4 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-CIRC-002`](#nest-circ-002) | Error | Catches known mistakes, decides in real code | 256 | 146 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-CIRC-003`](#nest-circ-003) | Error | Catches known mistakes, decides in real code | 256 | 146 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-CONTEXT-001`](#nest-context-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-CTRL-002`](#nest-ctrl-002) | Error | Catches known mistakes, decides in real code | 2,167 | 8 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-CTRL-003`](#nest-ctrl-003) | Error | Catches known mistakes, no decision in real code | 0 | 31 | 0 | 0 | 0 | 4 of 4 |
| [`NEST-CTX-001`](#nest-ctx-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-DI-001`](#nest-di-001) | Error | Catches known mistakes, decides in real code | 487 | 181 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-DI-002`](#nest-di-002) | Error | Catches known mistakes, decides in real code | 1 | 125 | 0 | 0 | 0 | 3 of 6 |
| [`NEST-DI-003`](#nest-di-003) | Error | Catches known mistakes, decides in real code | 1 | 125 | 0 | 0 | 0 | 3 of 6 |
| [`NEST-DI-006`](#nest-di-006) | Error | Catches known mistakes, decides in real code | 20,100 | 19,959 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-DI-009`](#nest-di-009) | Error | Catches known mistakes, decides in real code | 26,870 | 13,189 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-DISCOVERY-001`](#nest-discovery-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-FILTER-001`](#nest-filter-001) | Error | Catches known mistakes, decides in real code | 12 | 130 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-GLOBAL-001`](#nest-global-001) | Error | Catches known mistakes, no decision in real code | 0 | 190 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-GLOBAL-002`](#nest-global-002) | Error | Catches known mistakes, no decision in real code | 0 | 190 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-GLOBAL-003`](#nest-global-003) | Error | Catches known mistakes, decides in real code | 97 | 201 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-GUARD-001`](#nest-guard-001) | Error | Catches known mistakes, decides in real code | 2,409 | 478 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-GUARD-002`](#nest-guard-002) | Error | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-HTTP-002`](#nest-http-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-HTTP-003`](#nest-http-003) | Error | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-HTTP-004`](#nest-http-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-INT-001`](#nest-int-001) | Error | Catches known mistakes, decides in real code | 289 | 322 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-INT-002`](#nest-int-002) | Error | Catches known mistakes, no decision in real code | 0 | 35 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-LAZY-001`](#nest-lazy-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-LIFE-001`](#nest-life-001) | Error | Catches known mistakes, decides in real code | 80 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-LOG-001`](#nest-log-001) | Error | Catches known mistakes, no decision in real code | 0 | 181 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MOD-001`](#nest-mod-001) | Error | Catches known mistakes, decides in real code | 5,756 | 2,648 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-002`](#nest-mod-002) | Error | Catches known mistakes, decides in real code | 5,756 | 2,648 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-003`](#nest-mod-003) | Error | Catches known mistakes, decides in real code | 5,756 | 2,648 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-004`](#nest-mod-004) | Error | Catches known mistakes, decides in real code | 5,991 | 2,626 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MOD-005`](#nest-mod-005) | Error | Catches known mistakes, decides in real code | 5,991 | 2,626 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MOD-006`](#nest-mod-006) | Error | Catches known mistakes, decides in real code | 13,126 | 86 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-007`](#nest-mod-007) | Error | Catches known mistakes, decides in real code | 3,401 | 59 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-008`](#nest-mod-008) | Error | Catches known mistakes, decides in real code | 4,240 | 447 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MOD-009`](#nest-mod-009) | Error | Catches known mistakes, decides in real code | 83 | 449 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-MW-001`](#nest-mw-001) | Error | Catches known mistakes, decides in real code | 40 | 6 | 0 | 0 | 0 | 4 of 4 |
| [`NEST-NODE-001`](#nest-node-001) | Warning | Catches known mistakes, decides in real code | 223 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-PIPE-001`](#nest-pipe-001) | Error | Catches known mistakes, decides in real code | 1 | 80 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-PIPE-002`](#nest-pipe-002) | Error | Catches known mistakes, no decision in real code | 0 | 110 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-PIPE-003`](#nest-pipe-003) | Error | Catches known mistakes, decides in real code | 5 | 63 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-PRV-001`](#nest-prv-001) | Error | Catches known mistakes, decides in real code | 1,942 | 158 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-REFLECTOR-001`](#nest-reflector-001) | Error | Catches known mistakes, decides in real code | 18 | 391 | 0 | 0 | 0 | 6 of 9 |
| [`NEST-REFLECTOR-002`](#nest-reflector-002) | Error | Catches known mistakes, decides in real code | 49 | 236 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-RESP-001`](#nest-resp-001) | Error | Catches known mistakes, no decision in real code | 0 | 133 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-RESP-002`](#nest-resp-002) | Error | Catches known mistakes, no decision in real code | 0 | 133 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-ROUTE-001`](#nest-route-001) | Error | Catches known mistakes, no decision in real code | 0 | 133 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-ROUTE-002`](#nest-route-002) | Error | Catches known mistakes, no decision in real code | 0 | 133 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-SERIALIZE-001`](#nest-serialize-001) | Warning | Catches known mistakes, decides in real code | 1 | 6 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-SERIALIZE-002`](#nest-serialize-002) | Warning | Catches known mistakes, decides in real code | 8 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-VALIDATE-001`](#nest-validate-001) | Warning | Catches known mistakes, decides in real code | 36 | 17 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-VALIDATE-002`](#nest-validate-002) | Warning | Catches known mistakes, decides in real code | 556 | 69 | 0 | 0 | 0 | 3 of 3 |

## NEST-ASYNC-CONTEXT-001

AsyncLocalStorage.run() calls its second argument, so a value that is not a function throws a TypeError. ([source](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 284 checks passed and 175 stayed open. The rule reached a decision in 27 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-ASYNC-CONTEXT-002

AsyncLocalStorage.exit() calls its first argument, so a value that is not a function throws a TypeError. ([source](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstorageexitcallback-args))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 5 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-CIRC-002

Required factory inputs cannot depend on one another in a closed cycle. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 256 checks passed and 146 stayed open. The rule reached a decision in 51 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-CIRC-003

Required factory inputs cannot depend on one another in a closed cycle. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 256 checks passed and 146 stayed open. The rule reached a decision in 51 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-CONTEXT-001

ExecutionContextHost.switchToHttp().getRequest() throws if the host was constructed with nullish arguments. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).
- **Not counted:** 3 tries, because creating the host with null works, only a later switchToHttp().getRequest() throws.

## NEST-CTRL-002

Registered HTTP controllers require path metadata. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,167 checks passed and 8 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 313 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-CTRL-003

Host array entries must be strings or regular expressions. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L360-L391))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 31 stayed open. The rule reached no decision.
- **Known mistakes:** 4 of 4 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).
- **Not counted:** 2 tries, because release 12.6.3 still accepts this code: https://github.com/nestjs/nest/blob/v12.6.3/packages/core/router/router-explorer.ts#L368-L383.

## NEST-CTX-001

Plain application metadata accepts only imports, exports, controllers and providers. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/utils/validate-module-keys.util.ts#L8-L23))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-DI-001

Each factory injection position needs a non-null token. Sparse slots also fail. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 487 checks passed and 181 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 71 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-DI-002

Static access cannot retrieve a request provider. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 125 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 2).
- **Missed known mistakes:** 3 stayed open.

## NEST-DI-003

Static access cannot retrieve a transient provider. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 125 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 2).
- **Missed known mistakes:** 3 stayed open.

## NEST-DI-006

A required constructor token must resolve in the module context. Inherited explicit tokens survive unless overridden at the same position. Optional flags follow the constructor metadata owner. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20,100 checks passed and 19,959 stayed open. The rule reached a decision in 148 repositories.
- **New projects:** 2,668 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-DI-009

A provider cannot directly require its own registration token. An explicit injection key takes precedence over a matching type annotation. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26,870 checks passed and 13,189 stayed open. The rule reached a decision in 160 repositories.
- **New projects:** 3,566 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-DISCOVERY-001

getProviders() and getControllers() throw a TypeError for null options and for an include filter that is not an array. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/discovery/discovery-service.ts#L85-L158))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-FILTER-001

UseFilters accepts a function or an object with callable catch. Nullish items, primitives, lists and explicit noncallable members can block. A missing member on an object is advisory. ([source](https://docs.nestjs.com/exception-filters))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 12 checks passed and 130 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-GLOBAL-001

A guard class registered as a value must itself expose callable canActivate. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 190 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-GLOBAL-002

A non-null guard factory result must provide callable canActivate. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 190 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-GLOBAL-003

A static global guard cannot depend on a request-scoped provider. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 97 checks passed and 201 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-GUARD-001

Each decorator item must be a function or expose callable canActivate. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,409 checks passed and 478 stayed open. The rule reached a decision in 130 repositories.
- **New projects:** 222 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-GUARD-002

Each non-null global value must expose callable canActivate. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-HTTP-002

Security hooks must precede initialization. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-HTTP-003

Each security hook is enabled at most once. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-HTTP-004

Each signing secret must be a non-empty string. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/cookies/cookie-signer.ts#L25-L36))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-INT-001

Each decorator item must be a function or expose callable intercept. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 289 checks passed and 322 stayed open. The rule reached a decision in 38 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-INT-002

Each non-null global value must expose callable intercept. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 35 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-LAZY-001

load() rejects with a TypeError when its argument is not a callable loader or the loader returns no module. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/lazy-module-loader/lazy-module-loader.ts#L31-L39))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-LIFE-001

enableShutdownHooks() throws a TypeError for a nonempty string, an object or a number instead of a list of signals, and for a list that contains null or undefined. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 80 checks passed and 2 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-LOG-001

Logger.overrideLogger() throws for an instance of a class that extends Logger. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 181 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-MOD-001

An injectable class cannot be listed as an imported module. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,756 checks passed and 2,648 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 887 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-002

A controller cannot be listed as an imported module. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,756 checks passed and 2,648 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 887 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-003

An exception filter class cannot be listed as an imported module. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,756 checks passed and 2,648 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 887 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-004

An active module cannot contain undefined in imports. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,991 checks passed and 2,626 stayed open. The rule reached a decision in 155 repositories.
- **New projects:** 893 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-MOD-005

An active module cannot contain null in imports. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,991 checks passed and 2,626 stayed open. The rule reached a decision in 155 repositories.
- **New projects:** 893 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-MOD-006

An active module cannot contain undefined in providers. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 13,126 checks passed and 86 stayed open. The rule reached a decision in 167 repositories.
- **New projects:** 1,639 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-007

An active module cannot contain undefined in controllers. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,401 checks passed and 59 stayed open. The rule reached a decision in 159 repositories.
- **New projects:** 313 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-008

An active module cannot contain undefined in exports. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,240 checks passed and 447 stayed open. The rule reached a decision in 141 repositories.
- **New projects:** 595 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MOD-009

Exported tokens must identify local providers or imported modules. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 449 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-MW-001

Truthy middleware entries must be functions or classes. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 40 checks passed and 6 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).
- **Not counted:** 2 tries, because release 12.6.3 still accepts this code: https://github.com/nestjs/nest/blob/v12.6.3/packages/core/middleware/utils.ts#L230-L233.

## NEST-NODE-001

The declared Node.js range has no overlap with this release of @nestjs/core. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 223 checks passed and 0 stayed open. The rule reached a decision in 132 repositories.
- **New projects:** 31 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-PIPE-001

UsePipes accepts a function or an object with callable transform. Nullish items, primitives, lists and explicit noncallable members can block. A missing member on an object is advisory. ([source](https://docs.nestjs.com/pipes))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 80 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-PIPE-002

Each non-null global value must expose callable transform. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 110 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-PIPE-003

ParseEnumPipe throws during construction if its enum argument is missing or falsy. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 63 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 3 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 3 of 3, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 3 of 3).

## NEST-PRV-001

A token registration needs an accepted binding. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,942 checks passed and 158 stayed open. The rule reached a decision in 129 repositories.
- **New projects:** 262 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-REFLECTOR-001

Reflector.getAllAndOverride() iterates its targets argument and throws a TypeError when it is null or undefined. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 18 checks passed and 391 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 3, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 3, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 3).
- **Missed known mistakes:** 3 stayed open.

## NEST-REFLECTOR-002

Reflector.get() reads KEY from its first argument and throws a TypeError when it is null or undefined. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 49 checks passed and 236 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-RESP-001

Native response mode requires sending a response. ([source](https://docs.nestjs.com/controllers))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 133 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-RESP-002

A server-sent events handler must produce an Observable after awaiting its result. ([source](https://docs.nestjs.com/http/server-sent-events))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 133 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-ROUTE-001

Duplicate routes abort initialization under the error policy. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 133 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-ROUTE-002

An earlier parameter route shadows a literal sibling under declaration order and an explicit shadow error policy. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 133 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 2 of 2, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 2 of 2, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 2 of 2).

## NEST-SERIALIZE-001

An explicitly constructed ClassSerializerInterceptor needs a reflector to retrieve handler and controller options. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/class-serializer.interceptor.ts))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 6 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-SERIALIZE-002

A truthy default schema must expose a callable ~standard.validate when the interceptor serializes a response with that schema. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-VALIDATE-001

A truthy StandardSchemaValidationPipe exceptionFactory option must be callable when validation produces issues. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 36 checks passed and 17 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

## NEST-VALIDATE-002

A truthy ValidationPipe exceptionFactory option must be callable when validation produces errors. ([source](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 556 checks passed and 69 stayed open. The rule reached a decision in 118 repositories.
- **New projects:** 93 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.2: 1 of 1, [miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.6.3: 1 of 1, [chaynHQ/bloom-backend](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) with release 12.7.4: 1 of 1).

[All rules](../rules.md)
