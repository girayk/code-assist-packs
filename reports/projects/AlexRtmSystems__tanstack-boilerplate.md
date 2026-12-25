# AlexRtmSystems/tanstack-boilerplate

The scan reported no problems. 29 of the 135 checks stayed open.

| | |
|---|---|
| Project | [AlexRtmSystems/tanstack-boilerplate](https://github.com/AlexRtmSystems/tanstack-boilerplate) |
| Commit | [`a322c99`](https://github.com/AlexRtmSystems/tanstack-boilerplate/tree/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 135 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 42 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 64 | The rule does not concern this place or the installed version |
| **Total** | **135** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AlexRtmSystems__tanstack-boilerplate.csv](AlexRtmSystems__tanstack-boilerplate.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/server/auth.ts:17](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/server/auth.ts#L17) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-008` | [src/components/ui/date-picker.tsx:46](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/components/ui/date-picker.tsx#L46) | A condition decides whether date-fns#format runs |
| 3 | `REACT-002` | [src/components/props-provider.tsx:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/components/props-provider.tsx#L13) | A condition decides whether react#cloneElement runs |
| 4 | `REACT-007` | [src/router.ts:73](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/router.ts#L73) | A condition decides whether react#lazy runs |
| 5 | `REACT-007` | [src/router.ts:79](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/router.ts#L79) | A condition decides whether react#lazy runs |
| 6 | `TQ-QUERY-003` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 7 | `TQ-QUERY-003` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 8 | `TQ-QUERY-003` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 9 | `TQ-QUERY-006` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 12 | `TQ-QUERY-014` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 13 | `TQ-QUERY-014` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 14 | `TQ-QUERY-014` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 15 | `TQ-QUERY-015` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 16 | `TQ-QUERY-015` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 17 | `TQ-QUERY-015` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 18 | `TQ-QUERY-016` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 19 | `TQ-QUERY-016` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 20 | `TQ-QUERY-016` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 21 | `TQ-QUERY-017` | [src/services/auth.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/auth.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 22 | `TQ-QUERY-017` | [src/services/i18n.query.ts:12](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/i18n.query.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 23 | `TQ-QUERY-017` | [src/services/preference.query.ts:13](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/services/preference.query.ts#L13) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 24 | `TQ-ROUTER-004` | [src/router.ts:27](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/router.ts#L27) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 25 | `TQ-ROUTER-008` | [src/routes/admin.tsx:15](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/routes/admin.tsx#L15) | A condition decides whether @tanstack/react-router#redirect runs |
| 26 | `TQ-ROUTER-008` | [src/routes/auth.tsx:21](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/routes/auth.tsx#L21) | A condition decides whether @tanstack/react-router#redirect runs |
| 27 | `TQ-ROUTER-008` | [src/routes/auth.tsx:27](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/routes/auth.tsx#L27) | A condition decides whether @tanstack/react-router#redirect runs |
| 28 | `TQ-ROUTER-008` | [src/routes/user.tsx:15](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/routes/user.tsx#L15) | A condition decides whether @tanstack/react-router#redirect runs |
| 29 | `TQ-ROUTER-017` | [src/components/ui/link.tsx:23](https://github.com/AlexRtmSystems/tanstack-boilerplate/blob/a322c99c93dfa0b489484f0b0aa43e5d77bbb47b/src/components/ui/link.tsx#L23) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.23.8 | 0 | 0 | 0 | 42 |
| `@tanstack/react-query` | 5.62.2 | 0 | 21 | 18 | 0 |
| `@tanstack/react-router` | 1.85.10 | 0 | 7 | 6 | 0 |
| `react` | 19.0.0 | 0 | 10 | 3 | 0 |
| `nodemailer` | 6.9.16 | 0 | 0 | 0 | 9 |
| `@prisma/client` | 6.0.1 | 0 | 0 | 0 | 7 |
| `@tanstack/react-form` | 0.39.0 | 0 | 0 | 0 | 5 |
| `better-auth` | 1.0.10 | 0 | 1 | 1 | 1 |
| `date-fns` | 4.1.0 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.0.0 | 0 | 1 | 0 | 0 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 0 |
| `pg` | 8.13.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **42** | **29** | **64** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 0 | 0 | 1 |
| [`TQ-FORM-002`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L167-L175) | 0 | 0 | 0 | 1 |
| [`TQ-FORM-003`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FieldApi.ts#L738-L741) | 0 | 0 | 0 | 1 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 0 | 0 | 1 |
| [`TQ-FORM-012`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/types.ts#L13-L15) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 4 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 10 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 28 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.0.1 (rules cover 7.x), `@tanstack/react-form` 0.39.0 (rules cover 1.x), `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `nodemailer` 6.9.16 (rules cover 10.x), `tailwindcss` 3.4.16 (rules cover 4.x), `zod` 3.23.8 (rules cover 4.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 83 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/noto-sans-tc`, `@mantine/hooks`, `@nekochan0122/config`, `@node-rs/argon2`, `@prisma/adapter-pg`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@react-email/components`, `@stylistic/eslint-plugin`, `@tanstack/react-form-zod-adapter`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-with-query`, `@tanstack/react-store`, `@tanstack/react-virtual`, `@tanstack/start`, `@tanstack/zod-adapter`, `@total-typescript/ts-reset`, `@twemoji/api`, `@types/eslint-plugin-tailwindcss`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `ansi-colors`, `autoprefixer`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv-cli`, `es-toolkit`, `eslint`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-compiler`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`, `eslint-plugin-tailwindcss`, `eslint-plugin-tanstack-query`, `eslint-plugin-tanstack-router`, `eslint-plugin-unicorn`, `faker`, `globals`, `http-status`, `outdent`, `postcss`, `prisma`, `react-day-picker`, `react-email`, `react-icons`, `react-phone-number-input`, `rimraf`, `sonner`, `tailwind-merge`, `tailwindcss-plugin-animate`, `type-fest`, `typescript`, `typescript-eslint`, `use-intl`, `vaul`, `vinxi`, `vite-plugin-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AlexRtmSystems/tanstack-boilerplate.git
cd tanstack-boilerplate
git checkout a322c99c93dfa0b489484f0b0aa43e5d77bbb47b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
