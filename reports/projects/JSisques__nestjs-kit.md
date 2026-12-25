# JSisques/nestjs-kit

The scan reported no problems. 32 of the 112 checks stayed open.

| | |
|---|---|
| Project | [JSisques/nestjs-kit](https://github.com/JSisques/nestjs-kit), "NestJS modules for the recurring parts of an application, built on @jsisques/ddd-kit." |
| Commit | [`e5e4ac5`](https://github.com/JSisques/nestjs-kit/tree/e5e4ac50cced5925841a9c763f451c2d3864fb5d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 112 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 78 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **112** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JSisques__nestjs-kit.csv](JSisques__nestjs-kit.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-004` | [src/mikro-orm/mikro-orm.module.ts:45](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.ts#L45) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 2 | `MIKRO-008` | [src/mikro-orm/mikro-orm.module.spec.ts:96](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.spec.ts#L96) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 3 | `MIKRO-008` | [src/mikro-orm/outbox-inbox.spec.ts:63](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L63) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 4 | `MIKRO-008` | [src/mikro-orm/outbox-inbox.spec.ts:555](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L555) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 5 | `MIKRO-008` | [src/mikro-orm/outbox-inbox.spec.ts:586](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L586) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 6 | `MIKRO-008` | [src/mikro-orm/outbox-inbox.spec.ts:609](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L609) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 7 | `MIKRO-008` | [src/mikro-orm/repositories.spec.ts:213](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L213) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 8 | `MIKRO-009` | [src/mikro-orm/mikro-orm.module.spec.ts:96](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.spec.ts#L96) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 9 | `MIKRO-009` | [src/mikro-orm/outbox-inbox.spec.ts:63](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L63) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 10 | `MIKRO-009` | [src/mikro-orm/outbox-inbox.spec.ts:555](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L555) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 11 | `MIKRO-009` | [src/mikro-orm/outbox-inbox.spec.ts:586](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L586) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 12 | `MIKRO-009` | [src/mikro-orm/outbox-inbox.spec.ts:609](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L609) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 13 | `MIKRO-009` | [src/mikro-orm/repositories.spec.ts:213](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L213) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 14 | `MIKRO-012` | [src/mikro-orm/mikro-orm.module.spec.ts:92](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.spec.ts#L92) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 15 | `MIKRO-012` | [src/mikro-orm/mikro-orm.module.spec.ts:542](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.spec.ts#L542) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 16 | `MIKRO-012` | [src/mikro-orm/mikro-orm.module.spec.ts:543](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm.module.spec.ts#L543) | Cannot verify @mikro-orm/core#EntityManager fields, exclude |
| 17 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:111](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L111) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 18 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:149](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L149) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 19 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:303](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L303) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 20 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:341](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L341) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 21 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:404](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L404) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 22 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:433](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L433) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 23 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:572](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L572) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 24 | `MIKRO-012` | [src/mikro-orm/outbox-inbox.spec.ts:573](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L573) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 25 | `MIKRO-012` | [src/mikro-orm/repositories.spec.ts:189](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L189) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 26 | `MIKRO-012` | [src/mikro-orm/repositories.spec.ts:263](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L263) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 27 | `MIKRO-012` | [src/mikro-orm/repositories.spec.ts:318](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L318) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 28 | `MIKRO-012` | [src/mikro-orm/repositories.spec.ts:484](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/repositories.spec.ts#L484) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 29 | `NEST-ASYNC-CONTEXT-001` | [src/mikro-orm/mikro-orm-unit-of-work.ts:87](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/mikro-orm-unit-of-work.ts#L87) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 30 | `NEST-LOG-001` | [src/logging/logging.module.spec.ts:287](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/logging/logging.module.spec.ts#L287) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 31 | `NEST-MIKRO-001` | [src/mikro-orm/outbox-inbox.spec.ts:84](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/mikro-orm/outbox-inbox.spec.ts#L84) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 32 | `PINO-003` | [src/logging/create-pino.ts:17](https://github.com/JSisques/nestjs-kit/blob/e5e4ac50cced5925841a9c763f451c2d3864fb5d/src/logging/create-pino.ts#L17) | Cannot verify pino#pino transport |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.16 | 0 | 17 | 28 | 0 |
| `vitest` | 5.1.2 | 0 | 43 | 0 | 0 |
| `@nestjs/testing` | 12.7.6 | 0 | 10 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 4 | 1 | 2 |
| `@nestjs/core` | 12.7.6 | 0 | 2 | 2 | 0 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 2 | 1 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.6 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **78** | **32** | **2** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 6 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 8 | 0 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 0 | 1 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 6 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 6 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 2 | 15 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 2 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 10 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 32 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@mikro-orm/postgresql`, `@nestjs/platform-fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@jsisques/ddd-kit`, `@jsisques/eslint-config`, `@modelcontextprotocol/sdk`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@opentelemetry/exporter-prometheus`, `@opentelemetry/sdk-metrics`, `@testcontainers/postgresql`, `@types/node`, `eslint`, `reflect-metadata`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JSisques/nestjs-kit.git
cd nestjs-kit
git checkout e5e4ac50cced5925841a9c763f451c2d3864fb5d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
