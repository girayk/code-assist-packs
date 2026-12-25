# OfficialSubham/Self-Life-Household-Inventory-Tracker

The scan reported no problems. 43 of the 205 checks stayed open.

| | |
|---|---|
| Project | [OfficialSubham/Self-Life-Household-Inventory-Tracker](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker) |
| Commit | [`157d1fb`](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/tree/157d1fb249aa7b9eccb82caa52ed4afc55f90385) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 55 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 205 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 113 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 49 | The rule does not concern this place or the installed version |
| **Total** | **205** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OfficialSubham__Self-Life-Household-Inventory-Tracker.csv](OfficialSubham__Self-Life-Household-Inventory-Tracker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 2 | `JWT-001` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 3 | `JWT-002` | [actions/homeActions.ts:97](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/homeActions.ts#L97) | Unresolved argument of jsonwebtoken#sign |
| 4 | `JWT-002` | [app/api/auth/login/route.ts:48](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/auth/login/route.ts#L48) | Unresolved argument of jsonwebtoken#sign |
| 5 | `JWT-002` | [app/api/auth/register/route.ts:44](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/auth/register/route.ts#L44) | Unresolved argument of jsonwebtoken#sign |
| 6 | `JWT-002` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 7 | `JWT-002` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 8 | `JWT-003` | [actions/user.ts:19](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L19) | Unresolved argument of jsonwebtoken#verify |
| 9 | `JWT-003` | [actions/user.ts:45](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L45) | Unresolved argument of jsonwebtoken#verify |
| 10 | `JWT-003` | [actions/user.ts:85](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L85) | Unresolved argument of jsonwebtoken#verify |
| 11 | `JWT-003` | [lib/auth.ts:12](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/lib/auth.ts#L12) | Unresolved argument of jsonwebtoken#verify |
| 12 | `JWT-003` | [proxy.ts:27](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/proxy.ts#L27) | Unresolved argument of jsonwebtoken#verify |
| 13 | `JWT-004` | [actions/user.ts:19](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L19) | Unresolved argument of jsonwebtoken#verify |
| 14 | `JWT-004` | [actions/user.ts:45](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L45) | Unresolved argument of jsonwebtoken#verify |
| 15 | `JWT-004` | [actions/user.ts:85](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/actions/user.ts#L85) | Unresolved argument of jsonwebtoken#verify |
| 16 | `JWT-004` | [lib/auth.ts:12](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/lib/auth.ts#L12) | Unresolved argument of jsonwebtoken#verify |
| 17 | `JWT-004` | [proxy.ts:27](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/proxy.ts#L27) | Unresolved argument of jsonwebtoken#verify |
| 18 | `JWT-006` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 19 | `JWT-006` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 20 | `JWT-007` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 21 | `JWT-007` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 22 | `JWT-008` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 23 | `JWT-008` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 24 | `JWT-011` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 25 | `JWT-011` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 26 | `JWT-012` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 27 | `JWT-012` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 28 | `JWT-015` | [app/api/createHome/route.ts:17](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/createHome/route.ts#L17) | A condition decides whether jsonwebtoken#sign runs |
| 29 | `JWT-015` | [app/api/joinHome/route.ts:25](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/app/api/joinHome/route.ts#L25) | A condition decides whether jsonwebtoken#sign runs |
| 30 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 31 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 32 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration field distDir |
| 33 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration field distDir |
| 34 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration field basePath |
| 35 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration field basePath |
| 36 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration combination |
| 37 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration combination |
| 38 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration combination |
| 39 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration combination |
| 40 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration field target |
| 41 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration field target |
| 42 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 43 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker/blob/157d1fb249aa7b9eccb82caa52ed4afc55f90385/next.config.ts#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.3 | 0 | 14 | 29 | 37 |
| `drizzle-orm` | 0.45.2 | 0 | 66 | 0 | 0 |
| `next` | 16.2.4 | 0 | 0 | 14 | 2 |
| `react` | 19.2.4 | 0 | 15 | 0 | 0 |
| `nodemailer` | 8.0.10 | 0 | 0 | 0 | 10 |
| `zod` | 4.3.6 | 0 | 9 | 0 | 0 |
| `zustand` | 5.0.12 | 0 | 9 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **113** | **43** | **49** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 51 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 3 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 5 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 3 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 2 | 3 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 2 | 3 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 2 | 3 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 5 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 8.0.10 (rules cover 10.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `bcryptjs`, `cookies-next`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `html5-qrcode`, `js-cookie`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OfficialSubham/Self-Life-Household-Inventory-Tracker.git
cd Self-Life-Household-Inventory-Tracker
git checkout 157d1fb249aa7b9eccb82caa52ed4afc55f90385
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
