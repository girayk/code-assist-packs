# bcgov/nr-old-growth

The scan reported no problems. 36 of the 112 checks stayed open.

| | |
|---|---|
| Project | [bcgov/nr-old-growth](https://github.com/bcgov/nr-old-growth) |
| Commit | [`2931cd7`](https://github.com/bcgov/nr-old-growth/tree/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 28 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 112 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **112** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bcgov__nr-old-growth.csv](bcgov__nr-old-growth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [backend/src/form/services/form.service.ts:46](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/services/form.service.ts#L46) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [backend/src/health/health.controller.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.controller.ts#L14) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [backend/src/health/health.controller.ts:15](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 4 | `NEST-LOG-001` | [backend/src/main.ts:11](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/main.ts#L11) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 5 | `NEST-MOD-001` | [backend/src/app.module.ts:13](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L13) | Unresolved import marker |
| 6 | `NEST-MOD-001` | [backend/src/app.module.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L14) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [backend/src/app.module.ts:24](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L24) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [backend/src/form/form.module.ts:9](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/form.module.ts#L9) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [backend/src/health/health.module.ts:6](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.module.ts#L6) | Unresolved import marker |
| 10 | `NEST-MOD-002` | [backend/src/app.module.ts:13](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L13) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [backend/src/app.module.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L14) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [backend/src/app.module.ts:24](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L24) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [backend/src/form/form.module.ts:9](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/form.module.ts#L9) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [backend/src/health/health.module.ts:6](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.module.ts#L6) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [backend/src/app.module.ts:13](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L13) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [backend/src/app.module.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L14) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [backend/src/app.module.ts:24](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L24) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [backend/src/form/form.module.ts:9](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/form.module.ts#L9) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [backend/src/health/health.module.ts:6](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.module.ts#L6) | Unresolved import marker |
| 20 | `NEST-MOD-004` | [backend/src/app.module.ts:13](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L13) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [backend/src/app.module.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L14) | Unresolved collection entry |
| 22 | `NEST-MOD-004` | [backend/src/app.module.ts:24](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L24) | Unresolved collection entry |
| 23 | `NEST-MOD-004` | [backend/src/form/form.module.ts:9](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/form.module.ts#L9) | Unresolved collection entry |
| 24 | `NEST-MOD-004` | [backend/src/health/health.module.ts:6](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.module.ts#L6) | Unresolved collection entry |
| 25 | `NEST-MOD-005` | [backend/src/app.module.ts:13](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L13) | Unresolved collection entry |
| 26 | `NEST-MOD-005` | [backend/src/app.module.ts:14](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L14) | Unresolved collection entry |
| 27 | `NEST-MOD-005` | [backend/src/app.module.ts:24](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.module.ts#L24) | Unresolved collection entry |
| 28 | `NEST-MOD-005` | [backend/src/form/form.module.ts:9](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/form.module.ts#L9) | Unresolved collection entry |
| 29 | `NEST-MOD-005` | [backend/src/health/health.module.ts:6](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/health/health.module.ts#L6) | Unresolved collection entry |
| 30 | `NEST-OAS-006` | [backend/src/main.ts:123](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/main.ts#L123) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 31 | `NEST-PIPE-002` | [backend/src/main.ts:108](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/main.ts#L108) | Unresolved callable member transform |
| 32 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:15](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 33 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:15](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 34 | `TYPEORM-009` | [backend/src/form/services/form.service.ts:183](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/services/form.service.ts#L183) | Unresolved argument of typeorm#Repository |
| 35 | `TYPEORM-009` | [backend/src/form/services/form.service.ts:438](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/services/form.service.ts#L438) | Unresolved argument of typeorm#Repository |
| 36 | `TYPEORM-009` | [backend/src/form/services/form.service.ts:443](https://github.com/bcgov/nr-old-growth/blob/2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0/backend/src/form/services/form.service.ts#L443) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.2 | 0 | 39 | 30 | 0 |
| `helmet` | 9.0.0 | 0 | 14 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 13 | 0 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 4 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 0 | 3 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 1 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **76** | **36** | **0** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 3 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 7 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `prettier`, `reflect-metadata`, `rimraf`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bcgov/nr-old-growth.git
cd nr-old-growth
git checkout 2931cd7638f51a7bae9c90a5a1d9b571c15d2cb0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
