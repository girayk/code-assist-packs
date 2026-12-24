# mkizka/linkat

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [mkizka/linkat](https://github.com/mkizka/linkat) |
| Commit | [`9846a36`](https://github.com/mkizka/linkat/tree/9846a369db3514a376e9e8c6e4c38d57c99c4a7a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 248 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 312 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 261 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **312** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mkizka__linkat.csv](mkizka__linkat.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [app/server.ts:43](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/server.ts#L43) | Unresolved argument of express#default.static |
| 2 | `EXPRESS-005` | [app/server.ts:40](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/server.ts#L40) | Unresolved argument of express#default |
| 3 | `EXPRESS-005` | [app/server.ts:42](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/server.ts#L42) | Unresolved argument of express#default |
| 4 | `EXPRESS-019` | [app/server.ts:43](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/server.ts#L43) | Cannot verify express#default.static setHeaders |
| 5 | `PG-008` | [vitest/truncate.ts:17](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/vitest/truncate.ts#L17) | Cannot verify pg#Pool text |
| 6 | `PG-010` | [vitest/truncate.ts:17](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/vitest/truncate.ts#L17) | Unresolved condition argument of pg#Pool |
| 7 | `REACT-I18NEXT-001` | [app/entry.client.tsx:40](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/entry.client.tsx#L40) | Cannot verify react-i18next#I18nextProvider i18n |
| 8 | `REACT-I18NEXT-001` | [app/entry.server.tsx:45](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/entry.server.tsx#L45) | Cannot verify react-i18next#I18nextProvider i18n |
| 9 | `REACT-ROUTER-008` | [app/routes/board.$handle.tsx:6](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/board.%24handle.tsx#L6) | Unresolved argument of react-router#redirect |
| 10 | `REACT-ROUTER-008` | [app/routes/edit.tsx:30](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/edit.tsx#L30) | Unresolved argument of react-router#redirect |
| 11 | `REACT-ROUTER-008` | [app/routes/edit.tsx:72](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/edit.tsx#L72) | Unresolved argument of react-router#redirect |
| 12 | `REACT-ROUTER-008` | [app/routes/edit.tsx:80](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/edit.tsx#L80) | Unresolved argument of react-router#redirect |
| 13 | `REACT-ROUTER-008` | [app/routes/edit.tsx:90](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/edit.tsx#L90) | Unresolved argument of react-router#redirect |
| 14 | `REACT-ROUTER-008` | [app/routes/export.tsx:100](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/export.tsx#L100) | Unresolved argument of react-router#redirect |
| 15 | `REACT-ROUTER-008` | [app/routes/login.atpassport.callback.tsx:21](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/login.atpassport.callback.tsx#L21) | Unresolved argument of react-router#redirect |
| 16 | `REACT-ROUTER-008` | [app/routes/login.atpassport.tsx:9](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/login.atpassport.tsx#L9) | Unresolved argument of react-router#redirect |
| 17 | `REACT-ROUTER-008` | [app/routes/login.tsx:34](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/login.tsx#L34) | Unresolved argument of react-router#redirect |
| 18 | `REACT-ROUTER-008` | [app/routes/login.tsx:56](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/login.tsx#L56) | Unresolved argument of react-router#redirect |
| 19 | `REACT-ROUTER-008` | [app/routes/oauth.callback.tsx:17](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/oauth.callback.tsx#L17) | Unresolved argument of react-router#redirect |
| 20 | `REACT-ROUTER-008` | [app/routes/oauth.callback.tsx:30](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/oauth.callback.tsx#L30) | Unresolved argument of react-router#redirect |
| 21 | `REACT-ROUTER-008` | [app/routes/oauth.callback.tsx:37](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/oauth.callback.tsx#L37) | Unresolved argument of react-router#redirect |
| 22 | `REACT-ROUTER-008` | [app/routes/settings.tsx:18](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/routes/settings.tsx#L18) | Unresolved argument of react-router#redirect |
| 23 | `REACT-ROUTER-008` | [app/server/middleware/requireLogin.ts:28](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/server/middleware/requireLogin.ts#L28) | Unresolved argument of react-router#redirect |
| 24 | `ZOD-056` | [app/utils/env.ts:23](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L23) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 25 | `ZOD-056` | [app/utils/env.ts:24](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L24) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 26 | `ZOD-056` | [app/utils/env.ts:27](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L27) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 27 | `ZOD-056` | [app/utils/env.ts:28](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L28) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 28 | `ZOD-056` | [app/utils/env.ts:31](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L31) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 29 | `ZOD-056` | [app/utils/env.ts:32](https://github.com/mkizka/linkat/blob/9846a369db3514a376e9e8c6e4c38d57c99c4a7a/app/utils/env.ts#L32) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 1 | 113 | 2 | 14 |
| `react-i18next` | 18.0.3 | 0 | 44 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 40 | 6 | 0 |
| `react` | 19.3.1 | 0 | 27 | 0 | 0 |
| `react-router` | 8.5.3 | 0 | 12 | 15 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 13 | 0 | 0 |
| `express` | 5.3.0 | 0 | 4 | 4 | 3 |
| `pino` | 10.4.0 | 0 | 5 | 0 | 4 |
| `i18next` | 27.2.11 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **261** | **29** | **21** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 15 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 15 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 14 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 14 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 15 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 14 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 5 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 15 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 15 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 5 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 2 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 43 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 6 | 15 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 5 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 24 | 6 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 77 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@atpassport/client`, `@atproto-labs/handle-resolver-node`, `@atproto-labs/identity-resolver`, `@atproto/dev-env`, `@atproto/did`, `@atproto/jwk-jose`, `@atproto/lex`, `@atproto/oauth-client-node`, `@atproto/oauth-scopes`, `@atproto/syntax`, `@bsky/jetstream`, `@conform-to/react`, `@conform-to/zod`, `@emoji-mart/data`, `@emoji-mart/react`, `@gyaku/di`, `@heroicons/react`, `@mkizka/eslint-config`, `@mkizka/eslint-plugin-aaa`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/instrumentation`, `@playwright/test`, `@react-router/dev`, `@react-router/express`, `@react-router/fs-routes`, `@react-router/node`, `@resvg/resvg-js`, `@sentry/bundler-plugins`, `@sentry/react-router`, `@storybook/react-vite`, `@t3-oss/env-core`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testcontainers/postgresql`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/umami`, `@vitest/coverage-v8`, `clsx`, `daisyui`, `drizzle-kit`, `emoji-mart`, `emoji-regex`, `esbuild`, `eslint`, `husky`, `i18next-browser-languagedetector`, `icojs`, `import-in-the-middle`, `isbot`, `lint-staged`, `lru-cache`, `markdown-it`, `msw`, `npm-run-all2`, `pino-http`, `pino-pretty`, `prettier`, `prettier-plugin-pkg`, `railway`, `react-github-btn`, `react-movable`, `remix-i18next`, `remix-toast`, `remix-utils`, `satori`, `storybook`, `tailwind-merge`, `testcontainers`, `tsx`, `tw-animate-css`, `typescript`, `vitest-mock-extended`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mkizka/linkat.git
cd linkat
git checkout 9846a369db3514a376e9e8c6e4c38d57c99c4a7a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
