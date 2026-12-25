# The-Running-Dev/SubZeroDev.DockerWatchDog

The scan reported no problems. 52 of the 890 checks stayed open.

| | |
|---|---|
| Project | [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog), "SubZeroDev Docker Watchdog: container health monitor, scheduled updater and management UI" |
| Commit | [`423e6ee`](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 111 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 890 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 834 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **890** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [The-Running-Dev__SubZeroDev.DockerWatchDog.csv](The-Running-Dev__SubZeroDev.DockerWatchDog.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [apps/ui/src/format.ts:7](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/ui/src/format.ts#L7) | A condition decides whether date-fns#format runs |
| 2 | `NEST-DI-006` | [apps/api/src/auth/auth.guard.ts:12](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/auth/auth.guard.ts#L12) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [apps/api/src/docker/docker.service.ts:34](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/docker/docker.service.ts#L34) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [apps/api/src/engine/updater.service.ts:51](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.service.ts#L51) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [apps/api/src/engine/updater.service.ts:52](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.service.ts#L52) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [apps/api/src/logging/log.service.ts:15](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/logging/log.service.ts#L15) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [apps/api/src/restart/restart-executor.service.ts:34](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/restart/restart-executor.service.ts#L34) | Unsupported or implicit key |
| 8 | `NEST-DI-009` | [apps/api/src/auth/auth.guard.ts:12](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/auth/auth.guard.ts#L12) | Unsupported or implicit key |
| 9 | `NEST-JWT-001` | [apps/api/src/auth/auth.service.ts:57](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/auth/auth.service.ts#L57) | Unresolved payload or options |
| 10 | `NEST-MOD-001` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved import marker |
| 19 | `NEST-MOD-004` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 21 | `NEST-MOD-004` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [apps/api/src/app.module.ts:36](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/app.module.ts#L36) | Unresolved collection entry |
| 25 | `NEST-REFLECTOR-001` | [apps/api/src/auth/auth.guard.ts:18](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/auth/auth.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 26 | `NEST-RESP-001` | [apps/api/src/config/config.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/config/config.controller.ts#L9) | Unresolved application route settings |
| 27 | `NEST-RESP-001` | [apps/api/src/containers/containers.controller.ts:11](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/containers/containers.controller.ts#L11) | Unresolved application route settings |
| 28 | `NEST-RESP-001` | [apps/api/src/engine/updater.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.controller.ts#L16) | Unresolved application route settings |
| 29 | `NEST-RESP-001` | [apps/api/src/info/info.controller.ts:14](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/info/info.controller.ts#L14) | Unresolved application route settings |
| 30 | `NEST-RESP-001` | [apps/api/src/logging/logs.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/logging/logs.controller.ts#L9) | Unresolved application route settings |
| 31 | `NEST-RESP-001` | [apps/api/src/projects/projects.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/projects/projects.controller.ts#L16) | Unresolved application route settings |
| 32 | `NEST-RESP-002` | [apps/api/src/config/config.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/config/config.controller.ts#L9) | Unresolved application route settings |
| 33 | `NEST-RESP-002` | [apps/api/src/containers/containers.controller.ts:11](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/containers/containers.controller.ts#L11) | Unresolved application route settings |
| 34 | `NEST-RESP-002` | [apps/api/src/engine/updater.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.controller.ts#L16) | Unresolved application route settings |
| 35 | `NEST-RESP-002` | [apps/api/src/info/info.controller.ts:14](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/info/info.controller.ts#L14) | Unresolved application route settings |
| 36 | `NEST-RESP-002` | [apps/api/src/logging/logs.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/logging/logs.controller.ts#L9) | Unresolved application route settings |
| 37 | `NEST-RESP-002` | [apps/api/src/projects/projects.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/projects/projects.controller.ts#L16) | Unresolved application route settings |
| 38 | `NEST-ROUTE-001` | [apps/api/src/config/config.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/config/config.controller.ts#L9) | Unresolved application route settings |
| 39 | `NEST-ROUTE-001` | [apps/api/src/containers/containers.controller.ts:11](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/containers/containers.controller.ts#L11) | Unresolved application route settings |
| 40 | `NEST-ROUTE-001` | [apps/api/src/engine/updater.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.controller.ts#L16) | Unresolved application route settings |
| 41 | `NEST-ROUTE-001` | [apps/api/src/info/info.controller.ts:14](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/info/info.controller.ts#L14) | Unresolved application route settings |
| 42 | `NEST-ROUTE-001` | [apps/api/src/logging/logs.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/logging/logs.controller.ts#L9) | Unresolved application route settings |
| 43 | `NEST-ROUTE-001` | [apps/api/src/projects/projects.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/projects/projects.controller.ts#L16) | Unresolved application route settings |
| 44 | `NEST-ROUTE-002` | [apps/api/src/config/config.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/config/config.controller.ts#L9) | Unresolved application route settings |
| 45 | `NEST-ROUTE-002` | [apps/api/src/containers/containers.controller.ts:11](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/containers/containers.controller.ts#L11) | Unresolved application route settings |
| 46 | `NEST-ROUTE-002` | [apps/api/src/engine/updater.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/engine/updater.controller.ts#L16) | Unresolved application route settings |
| 47 | `NEST-ROUTE-002` | [apps/api/src/info/info.controller.ts:14](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/info/info.controller.ts#L14) | Unresolved application route settings |
| 48 | `NEST-ROUTE-002` | [apps/api/src/logging/logs.controller.ts:9](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/logging/logs.controller.ts#L9) | Unresolved application route settings |
| 49 | `NEST-ROUTE-002` | [apps/api/src/projects/projects.controller.ts:16](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/api/src/projects/projects.controller.ts#L16) | Unresolved application route settings |
| 50 | `REACT-ROUTER-005` | [apps/ui/src/main.tsx:7](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/ui/src/main.tsx#L7) | Unresolved argument of react-router#createBrowserRouter |
| 51 | `REACT-ROUTER-005` | [apps/ui/src/test-utils.tsx:76](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/ui/src/test-utils.tsx#L76) | Unresolved argument of react-router#createMemoryRouter |
| 52 | `REACT-ROUTER-010` | [apps/ui/src/App.tsx:13](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/blob/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6/apps/ui/src/App.tsx#L13) | Cannot verify react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 465 | 0 | 0 |
| `@nestjs/core` | 12.5.0 | 0 | 149 | 47 | 2 |
| `zod` | 4.6.7 | 0 | 64 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 38 | 0 | 1 |
| `vitest` | 5.1.0 | 0 | 39 | 0 | 0 |
| `react` | 19.3.1 | 0 | 26 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 25 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 7 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `react-router` | 8.5.1 | 0 | 3 | 3 | 0 |
| `zustand` | 5.1.0 | 0 | 6 | 0 | 0 |
| `@nestjs/testing` | 12.5.0 | 0 | 2 | 0 | 0 |
| `@nestjs/websockets` | 12.5.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 1 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **834** | **52** | **4** |

<details>
<summary>Results by rule (74 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 51 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 56 | 1 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 7 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 17 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 6 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 6 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 6 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 2 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 5 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 80 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 224 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 80 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 81 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 32 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 34 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 37 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `rxjs`, `socket.io`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@eslint/js`, `@hookform/resolvers`, `@mui/icons-material`, `@mui/material`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/dockerode`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `cron`, `dockerode`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jsdom`, `prettier`, `reflect-metadata`, `socket.io-client`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog.git
cd SubZeroDev.DockerWatchDog
git checkout 423e6eeb5dc70242d9e7dd3009e5869fb70e49a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
