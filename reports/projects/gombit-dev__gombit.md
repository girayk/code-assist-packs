# gombit-dev/gombit

The scan reported no problems. 14 of the 241 checks stayed open.

| | |
|---|---|
| Project | [gombit-dev/gombit](https://github.com/gombit-dev/gombit) |
| Commit | [`d66d8ec`](https://github.com/gombit-dev/gombit/tree/d66d8ec178d5108385e2b51ed952b219edc81bce) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 172 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 241 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 138 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 89 | The rule does not concern this place or the installed version |
| **Total** | **241** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [gombit-dev__gombit.csv](gombit-dev__gombit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-001` | [benchmarks/apps/nestjs/ensure\_db.js:34](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L34) | A condition decides whether pg#Client runs |
| 2 | `PG-004` | [benchmarks/apps/nestjs/ensure\_db.js:34](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L34) | A condition decides whether pg#Client runs |
| 3 | `PG-006` | [benchmarks/apps/nestjs/ensure\_db.js:34](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L34) | A condition decides whether pg#Client runs |
| 4 | `PG-008` | [benchmarks/apps/nestjs/ensure\_db.js:34](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L34) | A condition decides whether pg#Client runs |
| 5 | `PG-010` | [benchmarks/apps/nestjs/ensure\_db.js:34](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L34) | A condition decides whether pg#Client runs |
| 6 | `PG-011` | [benchmarks/apps/nestjs/ensure\_db.js:24](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/benchmarks/apps/nestjs/ensure_db.js#L24) | Cannot verify pg#Client sslnegotiation |
| 7 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:75](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L75) | Cannot verify react-hook-form#Controller name |
| 8 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:85](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L85) | Cannot verify react-hook-form#Controller name |
| 9 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:113](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L113) | Cannot verify react-hook-form#Controller name |
| 10 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:134](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L134) | Cannot verify react-hook-form#Controller name |
| 11 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:165](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L165) | Cannot verify react-hook-form#Controller name |
| 12 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:378](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L378) | Cannot verify react-hook-form#Controller name |
| 13 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:398](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L398) | Cannot verify react-hook-form#Controller name |
| 14 | `RHF-010` | [internal/adminui/src/components/FieldWidget.tsx:618](https://github.com/gombit-dev/gombit/blob/d66d8ec178d5108385e2b51ed952b219edc81bce/internal/adminui/src/components/FieldWidget.tsx#L618) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 71 | 0 | 0 |
| `@nestjs/core` | 11.2.3 | 0 | 0 | 0 | 43 |
| `react-hook-form` | 7.85.0 | 0 | 24 | 8 | 0 |
| `react` | 19.2.8 | 0 | 28 | 0 | 0 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 26 |
| `pg` | 8.23.0 | 0 | 10 | 6 | 2 |
| `openapi-fetch` | 0.17.0 | 0 | 4 | 0 | 3 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 5 |
| `@nestjs/typeorm` | 11.0.3 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 11.2.3 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `react-router` | 7.18.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **138** | **14** | **89** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 2 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 2 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 4 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 4 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 4 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 11 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 8 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 43 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 26 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 1 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 2 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 21 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.3 (rules cover 12.x), `@nestjs/testing` 11.2.3 (rules cover 12.x), `@nestjs/typeorm` 11.0.3 (rules cover 12.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `react-router` 7.18.2 (rules cover 8.x), `typeorm` 0.3.31 (rules cover 1.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `openapi-fetch`, `react`, `react-dom`, `react-hook-form`, `react-router`, `vite`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `class-transformer`, `class-validator`, `jest`, `lossless-json`, `reflect-metadata`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gombit-dev/gombit.git
cd gombit
git checkout d66d8ec178d5108385e2b51ed952b219edc81bce
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
