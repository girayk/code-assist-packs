# nordeck/matrix-meetings

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [nordeck/matrix-meetings](https://github.com/nordeck/matrix-meetings) |
| Commit | [`6e540ed`](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 564 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,004 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 786 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,209 | The rule does not concern this place or the installed version |
| **Total** | **3,004** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nordeck__matrix-meetings.csv.gz](nordeck__matrix-meetings.csv.gz).

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [matrix-meetings-widget/src/reducer/meetingsApi/helpers.ts:20](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-widget/src/reducer/meetingsApi/helpers.ts#L20)
- [matrix-meetings-widget/src/reducer/meetingsApi/meetingsApi.ts:38](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-widget/src/reducer/meetingsApi/meetingsApi.ts#L38)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [matrix-meetings-bot/src/app.module.ts:233](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/app.module.ts#L233) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-FILTER-001` | [matrix-meetings-bot/src/controller/CommandController.ts:27](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/controller/CommandController.ts#L27) | Unproven argument context |
| 3 | `NEST-FILTER-001` | [matrix-meetings-bot/src/controller/GuestMemberController.ts:31](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/controller/GuestMemberController.ts#L31) | Unproven argument context |
| 4 | `NEST-FILTER-001` | [matrix-meetings-bot/src/controller/MeetingController.ts:54](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/controller/MeetingController.ts#L54) | Unproven argument context |
| 5 | `NEST-FILTER-001` | [matrix-meetings-bot/src/controller/WelcomeWorkflowController.ts:31](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/controller/WelcomeWorkflowController.ts#L31) | Unproven argument context |
| 6 | `NEST-PIPE-001` | [matrix-meetings-bot/src/controller/MeetingController.ts:56](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/controller/MeetingController.ts#L56) | Unproven argument context |
| 7 | `RXJS-007` | [matrix-meetings-bot/src/rpc/MatrixServer.ts:392](https://github.com/nordeck/matrix-meetings/blob/6e540ed2141434fee3c6993e99e1124705686b99/matrix-meetings-bot/src/rpc/MatrixServer.ts#L392) | A condition decides whether rxjs#lastValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 12.1.5 | 0 | 0 | 0 | 1,790 |
| `@testing-library/user-event` | 14.6.15 | 0 | 693 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 314 |
| `vitest` | 5.1.2 | 0 | 82 | 0 | 0 |
| `react-i18next` | 14.1.3 | 0 | 0 | 0 | 69 |
| `@reduxjs/toolkit` | 1.9.7 | 0 | 0 | 0 | 19 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 9 |
| `@nestjs/core` | 12.7.4 | 0 | 3 | 5 | 0 |
| `i18next` | 25.10.10 | 0 | 0 | 0 | 6 |
| `rxjs` | 7.8.2 | 2 | 2 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `react-router` | 7.18.8 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.7.4 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **786** | **7** | **2,209** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 3 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 2 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 4 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 28 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 62 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 219 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-010`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23) | 0 | 0 | 0 | 8 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 67 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 0 | 2 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 0 | 0 | 2 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 0 | 0 | 2 |
| [`RTK-005`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createReducer.ts#L140-L146) | 0 | 0 | 0 | 1 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 0 | 0 | 2 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 0 | 0 | 2 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 0 | 0 | 2 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 0 | 0 | 2 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 0 | 2 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 0 | 2 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 0 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 502 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 502 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 112 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 137 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 34 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 502 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 320 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 46 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 1 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 274 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 51 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 23 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 31 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 21 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@reduxjs/toolkit` 1.9.7 (rules cover 2.x), `@testing-library/react` 12.1.5 (rules cover 16.x), `i18next` 25.10.10 (rules cover 27.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 14.1.3 (rules cover 18.x), `react-router` 7.18.8 (rules cover 8.x).
- **No matching code.** The rules for `@nestjs/microservices`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 87 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@changesets/cli`, `@eslint/js`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/react`, `@fullcalendar/timegrid`, `@matrix-widget-toolkit/api`, `@matrix-widget-toolkit/events`, `@matrix-widget-toolkit/mui`, `@matrix-widget-toolkit/react`, `@matrix-widget-toolkit/testing`, `@mui/icons-material`, `@mui/material`, `@mui/utils`, `@mui/x-date-pickers`, `@nestjs/common`, `@nestjs/platform-express`, `@playwright/test`, `@supercharge/promise-pool`, `@testing-library/jest-dom`, `@testing-library/react-hooks`, `@types/express`, `@types/lodash`, `@types/luxon`, `@types/mime-types`, `@types/mustache`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-i18next`, `@types/uuid`, `@vitejs/plugin-basic-ssl`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `base64url`, `class-transformer`, `class-validator`, `copyfiles`, `depcheck`, `dotenv-cli`, `eslint`, `eslint-plugin-notice`, `eslint-plugin-playwright`, `eslint-plugin-promise`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-testing-library`, `happy-dom`, `html-entities`, `husky`, `i18next-browser-languagedetector`, `i18next-chained-backend`, `i18next-cli`, `i18next-fs-backend`, `i18next-http-backend`, `i18next-http-middleware`, `joi`, `lint-staged`, `lodash`, `luxon`, `matrix-bot-sdk`, `matrix-widget-api`, `mime-types`, `msw`, `mustache`, `nestjs-pino`, `pino-http`, `prettier`, `prettier-plugin-organize-imports`, `react-redux`, `react-use`, `redux`, `reflect-metadata`, `reselect`, `rfc4648`, `rrule`, `testcontainers`, `timezones-ical-library`, `ts-mockito`, `typescript`, `typescript-eslint`, `uuid`, `vitest-axe`, `yarn-deduplicate`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nordeck/matrix-meetings.git
cd matrix-meetings
git checkout 6e540ed2141434fee3c6993e99e1124705686b99
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
