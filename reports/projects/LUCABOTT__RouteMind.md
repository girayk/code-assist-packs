# LUCABOTT/RouteMind

The scan reported no problems. 17 of the 248 checks stayed open.

| | |
|---|---|
| Project | [LUCABOTT/RouteMind](https://github.com/LUCABOTT/RouteMind) |
| Commit | [`3d04371`](https://github.com/LUCABOTT/RouteMind/tree/3d04371629197cdddc20c6d08a7b0b8f52ee5142) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 151 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 248 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 225 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **248** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LUCABOTT__RouteMind.csv](LUCABOTT__RouteMind.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-INT-001` | [backend/src/evidencias/evidencias.controller.ts:31](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/evidencias/evidencias.controller.ts#L31) | Unresolved callable member intercept |
| 2 | `NEST-INT-001` | [backend/src/storage/storage.controller.ts:21](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/storage/storage.controller.ts#L21) | Unresolved callable member intercept |
| 3 | `NEST-JWT-001` | [backend/src/auth/auth.service.ts:101](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/auth/auth.service.ts#L101) | Unresolved payload or options |
| 4 | `NEST-JWT-006` | [backend/src/auth/auth.module.ts:16](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/auth/auth.module.ts#L16) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 5 | `NEST-PIPE-002` | [backend/src/main.ts:16](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/main.ts#L16) | Unproven argument context |
| 6 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/auth.guard.ts:28](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/auth/guards/auth.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/roles.guard.ts:16](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/auth/guards/roles.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |
| 8 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:14](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 9 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:14](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 10 | `NEST-TEST-001` | [backend/src/health/health.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 11 | `NEST-TEST-001` | [backend/src/health/health.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 12 | `NEST-TEST-001` | [backend/src/pedidos/pedidos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/pedidos/pedidos.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 13 | `NEST-TEST-001` | [backend/src/pedidos/pedidos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/pedidos/pedidos.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 14 | `NEST-TEST-001` | [backend/src/recorridos/recorridos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/recorridos/recorridos.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 15 | `NEST-TEST-001` | [backend/src/recorridos/recorridos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/recorridos/recorridos.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 16 | `NEST-TEST-001` | [backend/src/vehiculos/vehiculos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/vehiculos/vehiculos.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 17 | `NEST-TEST-001` | [backend/src/vehiculos/vehiculos.controller.spec.ts:12](https://github.com/LUCABOTT/RouteMind/blob/3d04371629197cdddc20c6d08a7b0b8f52ee5142/backend/src/vehiculos/vehiculos.controller.spec.ts#L12) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.0.0, 19.3.1 | 0 | 106 | 0 | 0 |
| `@nestjs/sequelize` | 12.0.0 | 0 | 77 | 0 | 0 |
| `@nestjs/testing` | 12.2.0 | 0 | 14 | 10 | 0 |
| `@vitejs/plugin-react` | 6.1.2, 6.3.0 | 0 | 10 | 0 | 2 |
| `supertest` | 7.3.1 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 12.2.0 | 0 | 1 | 5 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 1 | 2 | 3 |
| `@testing-library/react` | 16.3.3 | 0 | 3 | 0 | 1 |
| `@nestjs/websockets` | 12.3.3 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.0.0, 19.3.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.10 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-router` | 6.30.6 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5, 8.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **225** | **17** | **6** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-SEQUELIZE-001`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 3 | 0 | 0 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 37 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 37 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 10 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 61 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 6.30.6 (rules cover 8.x).
- **No matching code.** The rules for `@nestjs/config`, `cookie-parser`, `multer`, `pg`, `rxjs`, `sequelize`, `socket.io`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aparajita/capacitor-secure-storage`, `@capacitor/android`, `@capacitor/app`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/geolocation`, `@capacitor/haptics`, `@capacitor/keyboard`, `@capacitor/status-bar`, `@eslint/js`, `@ionic/eslint-config`, `@ionic/prettier-config`, `@ionic/react`, `@ionic/react-router`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@playwright/test`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/leaflet`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sequelize`, `@types/supertest`, `@vitejs/plugin-legacy`, `bcryptjs`, `class-transformer`, `class-validator`, `cloudinary`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `ionicons`, `jest`, `jsdom`, `leaflet`, `lucide-react`, `oxlint`, `pg-hstore`, `prettier`, `react-leaflet`, `react-router-dom`, `reflect-metadata`, `sequelize-cli`, `sequelize-typescript`, `socket.io-client`, `source-map-support`, `terser`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LUCABOTT/RouteMind.git
cd RouteMind
git checkout 3d04371629197cdddc20c6d08a7b0b8f52ee5142
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
