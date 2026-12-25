# oofengoo/nestjs-admin-mikroorm

The scan reported no problems. 44 of the 240 checks stayed open.

| | |
|---|---|
| Project | [oofengoo/nestjs-admin-mikroorm](https://github.com/oofengoo/nestjs-admin-mikroorm) |
| Commit | [`3ffbfa5`](https://github.com/oofengoo/nestjs-admin-mikroorm/tree/3ffbfa568239fb6ea526dd35b15eac231d51b8c1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 65 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 240 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 189 | The rule does not concern this place or the installed version |
| **Total** | **240** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [oofengoo__nestjs-admin-mikroorm.csv](oofengoo__nestjs-admin-mikroorm.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [src/modules/system/authorization/authorization.service.ts:44](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/authorization/authorization.service.ts#L44) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 2 | `MIKRO-012` | [src/modules/system/authorization/authorization.service.ts:86](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/authorization/authorization.service.ts#L86) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 3 | `MIKRO-012` | [src/modules/system/authorization/authorization.service.ts:102](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/authorization/authorization.service.ts#L102) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 4 | `MIKRO-012` | [src/modules/system/authorization/authorization.service.ts:130](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/authorization/authorization.service.ts#L130) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 5 | `MIKRO-012` | [src/modules/system/authorization/authorization.service.ts:138](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/authorization/authorization.service.ts#L138) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 6 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:40](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L40) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 7 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:45](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L45) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 8 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:67](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L67) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 9 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:128](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L128) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 10 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:135](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L135) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 11 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:166](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L166) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 12 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:174](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L174) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 13 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:192](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L192) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 14 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:201](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L201) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 15 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:224](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L224) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 16 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:278](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L278) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 17 | `MIKRO-012` | [src/modules/system/menu/menu.service.ts:302](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/menu/menu.service.ts#L302) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 18 | `MIKRO-012` | [src/modules/system/role/role.service.ts:31](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L31) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 19 | `MIKRO-012` | [src/modules/system/role/role.service.ts:57](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L57) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 20 | `MIKRO-012` | [src/modules/system/role/role.service.ts:75](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L75) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 21 | `MIKRO-012` | [src/modules/system/role/role.service.ts:87](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L87) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 22 | `MIKRO-012` | [src/modules/system/role/role.service.ts:108](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L108) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 23 | `MIKRO-012` | [src/modules/system/role/role.service.ts:115](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L115) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 24 | `MIKRO-012` | [src/modules/system/role/role.service.ts:136](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L136) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 25 | `MIKRO-012` | [src/modules/system/role/role.service.ts:145](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L145) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 26 | `MIKRO-012` | [src/modules/system/role/role.service.ts:175](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L175) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 27 | `MIKRO-012` | [src/modules/system/role/role.service.ts:184](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L184) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 28 | `MIKRO-012` | [src/modules/system/role/role.service.ts:193](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L193) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 29 | `MIKRO-012` | [src/modules/system/role/role.service.ts:196](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L196) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 30 | `MIKRO-012` | [src/modules/system/role/role.service.ts:204](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/role/role.service.ts#L204) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 31 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:14](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L14) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 32 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:22](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L22) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 33 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:30](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L30) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 34 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:51](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L51) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 35 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:58](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L58) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 36 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:69](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L69) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 37 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:76](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L76) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 38 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:88](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L88) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 39 | `MIKRO-012` | [src/modules/system/user-role/user-role.service.ts:95](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user-role/user-role.service.ts#L95) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 40 | `MIKRO-012` | [src/modules/system/user/user.service.ts:17](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user/user.service.ts#L17) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 41 | `MIKRO-012` | [src/modules/system/user/user.service.ts:25](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user/user.service.ts#L25) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 42 | `MIKRO-012` | [src/modules/system/user/user.service.ts:52](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user/user.service.ts#L52) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 43 | `MIKRO-012` | [src/modules/system/user/user.service.ts:70](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user/user.service.ts#L70) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 44 | `MIKRO-012` | [src/modules/system/user/user.service.ts:82](https://github.com/oofengoo/nestjs-admin-mikroorm/blob/3ffbfa568239fb6ea526dd35b15eac231d51b8c1/src/modules/system/user/user.service.ts#L82) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.5 | 0 | 0 | 0 | 180 |
| `@mikro-orm/core` | 7.0.2 | 0 | 7 | 44 | 0 |
| `@nestjs/config` | 4.0.2 | 0 | 0 | 0 | 3 |
| `@nestjs/jwt` | 11.0.0 | 0 | 0 | 0 | 3 |
| `@nestjs/cli` | 11.0.7 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.2.0 | 0 | 0 | 0 | 1 |
| `@mikro-orm/nestjs` | 7.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.1.5 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.1.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **44** | **189** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 7 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 44 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 6 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 21 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 21 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 3 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 3 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 3 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 12 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 3 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 3 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 3 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.7 (rules cover 12.x), `@nestjs/config` 4.0.2 (rules cover 12.x), `@nestjs/core` 11.1.5 (rules cover 12.x), `@nestjs/jwt` 11.0.0 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/swagger` 11.2.0 (rules cover 12.x), `@nestjs/testing` 11.1.5 (rules cover 12.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `passport`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/mysql`, `@mikro-orm/reflection`, `@mikro-orm/sql-highlighter`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@scalar/nestjs-api-reference`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/js-yaml`, `@types/log4js`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `bcrypt`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `js-yaml`, `log4js`, `passport-jwt`, `prettier`, `radash`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/oofengoo/nestjs-admin-mikroorm.git
cd nestjs-admin-mikroorm
git checkout 3ffbfa568239fb6ea526dd35b15eac231d51b8c1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
