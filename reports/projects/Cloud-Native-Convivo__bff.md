# Cloud-Native-Convivo/bff

The scan reported no problems. 77 of the 225 checks stayed open.

| | |
|---|---|
| Project | [Cloud-Native-Convivo/bff](https://github.com/Cloud-Native-Convivo/bff), "BFF (Backend for Frontend) de CONVIVO - punto central entre AWS API Gateway y los microservicios" |
| Commit | [`3d9acd8`](https://github.com/Cloud-Native-Convivo/bff/tree/3d9acd856b76d30bdcbd9d0a6fb57006d7384485) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 225 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 142 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **225** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cloud-Native-Convivo__bff.csv](Cloud-Native-Convivo__bff.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 40 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/auth/cognito-email.service.ts:29](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/cognito-email.service.ts#L29) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/auth/identity-mapper.ts:31](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/identity-mapper.ts#L31) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/auth/jwt-auth.guard.ts:34](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-auth.guard.ts#L34) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/auth/jwt-auth.guard.ts:34](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-auth.guard.ts#L34) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/auth/jwt-cognito.strategy.ts:14](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-cognito.strategy.ts#L14) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/auth/jwt.strategy.ts:13](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt.strategy.ts#L13) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/authorization/roles.guard.ts:18](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/authorization/roles.guard.ts#L18) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/health/health.controller.ts:15](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/health/health.controller.ts#L15) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/messaging/messaging.service.ts:35](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/messaging/messaging.service.ts#L35) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/proxy/eureka-discovery.service.ts:17](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/eureka-discovery.service.ts#L17) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/proxy/proxy.service.ts:59](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.service.ts#L59) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/proxy/proxy.service.ts:60](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.service.ts#L60) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/auth/jwt-auth.guard.ts:34](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-auth.guard.ts#L34) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [src/authorization/roles.guard.ts:18](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/authorization/roles.guard.ts#L18) | Unsupported or implicit key |
| 15 | `NEST-GLOBAL-001` | [src/app.module.ts:28](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L28) | Unresolved shared registration |
| 16 | `NEST-GLOBAL-002` | [src/app.module.ts:28](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L28) | Unresolved shared registration |
| 17 | `NEST-GLOBAL-003` | [src/app.module.ts:28](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L28) | Unresolved shared registration |
| 18 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L16) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [src/auth/auth.module.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/proxy/proxy.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.module.ts#L16) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L16) | Unresolved import marker |
| 22 | `NEST-MOD-002` | [src/auth/auth.module.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/proxy/proxy.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.module.ts#L16) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L16) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [src/auth/auth.module.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [src/proxy/proxy.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.module.ts#L16) | Unresolved import marker |
| 27 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L16) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/auth/auth.module.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [src/proxy/proxy.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.module.ts#L16) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/app.module.ts#L16) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/auth/auth.module.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/proxy/proxy.module.ts:16](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/proxy.module.ts#L16) | Unresolved collection entry |
| 33 | `NEST-PASSPORT-001` | [src/auth/jwt-cognito.strategy.ts:10](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-cognito.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 34 | `NEST-PASSPORT-001` | [src/auth/jwt.strategy.ts:11](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt.strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 35 | `NEST-PIPE-002` | [src/main.ts:24](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/main.ts#L24) | Unresolved callable member transform |
| 36 | `NEST-RESP-001` | [src/proxy/espacios-proxy.controller.ts:49](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L49) | Unresolved application route settings |
| 37 | `NEST-RESP-001` | [src/proxy/espacios-proxy.controller.ts:70](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L70) | Unresolved application route settings |
| 38 | `NEST-RESP-001` | [src/proxy/espacios-proxy.controller.ts:75](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L75) | Unresolved application route settings |
| 39 | `NEST-RESP-001` | [src/proxy/gastos-pdf-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L32) | Unresolved application route settings |
| 40 | `NEST-RESP-001` | [src/proxy/gastos-pdf-proxy.controller.ts:87](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L87) | Unresolved application route settings |
| 41 | `NEST-RESP-001` | [src/proxy/gastos-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L32) | Unresolved application route settings |
| 42 | `NEST-RESP-001` | [src/proxy/gastos-proxy.controller.ts:96](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L96) | Unresolved application route settings |
| 43 | `NEST-RESP-001` | [src/proxy/jobs-proxy.controller.ts:11](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L11) | Unresolved application route settings |
| 44 | `NEST-RESP-001` | [src/proxy/jobs-proxy.controller.ts:27](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L27) | Unresolved application route settings |
| 45 | `NEST-RESP-001` | [src/proxy/panel.controller.ts:15](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/panel.controller.ts#L15) | Unresolved application route settings |
| 46 | `NEST-RESP-002` | [src/proxy/espacios-proxy.controller.ts:49](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L49) | Unresolved application route settings |
| 47 | `NEST-RESP-002` | [src/proxy/espacios-proxy.controller.ts:70](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L70) | Unresolved application route settings |
| 48 | `NEST-RESP-002` | [src/proxy/espacios-proxy.controller.ts:75](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L75) | Unresolved application route settings |
| 49 | `NEST-RESP-002` | [src/proxy/gastos-pdf-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L32) | Unresolved application route settings |
| 50 | `NEST-RESP-002` | [src/proxy/gastos-pdf-proxy.controller.ts:87](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L87) | Unresolved application route settings |
| 51 | `NEST-RESP-002` | [src/proxy/gastos-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L32) | Unresolved application route settings |
| 52 | `NEST-RESP-002` | [src/proxy/gastos-proxy.controller.ts:96](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L96) | Unresolved application route settings |
| 53 | `NEST-RESP-002` | [src/proxy/jobs-proxy.controller.ts:11](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L11) | Unresolved application route settings |
| 54 | `NEST-RESP-002` | [src/proxy/jobs-proxy.controller.ts:27](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L27) | Unresolved application route settings |
| 55 | `NEST-RESP-002` | [src/proxy/panel.controller.ts:15](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/panel.controller.ts#L15) | Unresolved application route settings |
| 56 | `NEST-ROUTE-001` | [src/proxy/espacios-proxy.controller.ts:49](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L49) | Unresolved application route settings |
| 57 | `NEST-ROUTE-001` | [src/proxy/espacios-proxy.controller.ts:70](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L70) | Unresolved application route settings |
| 58 | `NEST-ROUTE-001` | [src/proxy/espacios-proxy.controller.ts:75](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L75) | Unresolved application route settings |
| 59 | `NEST-ROUTE-001` | [src/proxy/gastos-pdf-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L32) | Unresolved application route settings |
| 60 | `NEST-ROUTE-001` | [src/proxy/gastos-pdf-proxy.controller.ts:87](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L87) | Unresolved application route settings |
| 61 | `NEST-ROUTE-001` | [src/proxy/gastos-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L32) | Unresolved application route settings |
| 62 | `NEST-ROUTE-001` | [src/proxy/gastos-proxy.controller.ts:96](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L96) | Unresolved application route settings |
| 63 | `NEST-ROUTE-001` | [src/proxy/jobs-proxy.controller.ts:11](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L11) | Unresolved application route settings |
| 64 | `NEST-ROUTE-001` | [src/proxy/jobs-proxy.controller.ts:27](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L27) | Unresolved application route settings |
| 65 | `NEST-ROUTE-001` | [src/proxy/panel.controller.ts:15](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/panel.controller.ts#L15) | Unresolved application route settings |
| 66 | `NEST-ROUTE-002` | [src/proxy/espacios-proxy.controller.ts:49](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L49) | Unresolved application route settings |
| 67 | `NEST-ROUTE-002` | [src/proxy/espacios-proxy.controller.ts:70](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L70) | Unresolved application route settings |
| 68 | `NEST-ROUTE-002` | [src/proxy/espacios-proxy.controller.ts:75](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/espacios-proxy.controller.ts#L75) | Unresolved application route settings |
| 69 | `NEST-ROUTE-002` | [src/proxy/gastos-pdf-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L32) | Unresolved application route settings |
| 70 | `NEST-ROUTE-002` | [src/proxy/gastos-pdf-proxy.controller.ts:87](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-pdf-proxy.controller.ts#L87) | Unresolved application route settings |
| 71 | `NEST-ROUTE-002` | [src/proxy/gastos-proxy.controller.ts:32](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L32) | Unresolved application route settings |
| 72 | `NEST-ROUTE-002` | [src/proxy/gastos-proxy.controller.ts:96](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/gastos-proxy.controller.ts#L96) | Unresolved application route settings |
| 73 | `NEST-ROUTE-002` | [src/proxy/jobs-proxy.controller.ts:11](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L11) | Unresolved application route settings |
| 74 | `NEST-ROUTE-002` | [src/proxy/jobs-proxy.controller.ts:27](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/jobs-proxy.controller.ts#L27) | Unresolved application route settings |
| 75 | `NEST-ROUTE-002` | [src/proxy/panel.controller.ts:15](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/proxy/panel.controller.ts#L15) | Unresolved application route settings |
| 76 | `RXJS-006` | [src/auth/jwt-auth.guard.ts:53](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-auth.guard.ts#L53) | A condition decides whether rxjs#firstValueFrom runs |
| 77 | `RXJS-006` | [src/auth/jwt-auth.guard.ts:62](https://github.com/Cloud-Native-Convivo/bff/blob/3d9acd856b76d30bdcbd9d0a6fb57006d7384485/src/auth/jwt-auth.guard.ts#L62) | A condition decides whether rxjs#firstValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 123 | 73 | 4 |
| `axios` | 1.22.0 | 0 | 6 | 0 | 2 |
| `rxjs` | 7.8.2 | 0 | 4 | 2 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **142** | **77** | **6** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 17 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 27 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 13 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 7 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 2 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 10 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 10 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 0 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/terminus` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-cognito-identity-provider`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/amqplib`, `@types/express`, `@types/jest`, `@types/node`, `@types/opossum`, `@types/passport-jwt`, `amqplib`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `jest`, `jwks-rsa`, `opossum`, `passport-jwt`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-loader`, `ts-node`, `typescript`, `typescript-eslint`, `webpack`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cloud-Native-Convivo/bff.git
cd bff
git checkout 3d9acd856b76d30bdcbd9d0a6fb57006d7384485
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
