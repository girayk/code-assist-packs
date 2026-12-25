# FilPassOps/FilPass

The scan reported no problems. 19 of the 1,052 checks stayed open.

| | |
|---|---|
| Project | [FilPassOps/FilPass](https://github.com/FilPassOps/FilPass) |
| Commit | [`f3acf13`](https://github.com/FilPassOps/FilPass/tree/f3acf138762dc45ec72e1b3fbe535de3e815e725) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 212 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,052 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 137 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 896 | The rule does not concern this place or the installed version |
| **Total** | **1,052** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FilPassOps__FilPass.csv](FilPassOps__FilPass.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [domain/notifications/send-email-forgot-password.ts:41](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/notifications/send-email-forgot-password.ts#L41) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [domain/notifications/send-email-verification.ts:42](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/notifications/send-email-verification.ts#L42) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [domain/notifications/send-wallet-verification-notification.ts:44](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/notifications/send-wallet-verification-notification.ts#L44) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Unresolved condition argument of jsonwebtoken#default.sign |
| 5 | `JWT-003` | [domain/auth/reset-password.ts:41](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/auth/reset-password.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [domain/auth/verify-account.ts:39](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/auth/verify-account.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-003` | [lib/jwt.ts:6](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L6) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-003` | [lib/middleware.ts:114](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/middleware.ts#L114) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-004` | [domain/auth/reset-password.ts:41](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/auth/reset-password.ts#L41) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-004` | [domain/auth/verify-account.ts:39](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/domain/auth/verify-account.ts#L39) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-004` | [lib/jwt.ts:6](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L6) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-004` | [lib/middleware.ts:114](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/middleware.ts#L114) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-006` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 14 | `JWT-007` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 15 | `JWT-008` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign algorithm |
| 16 | `JWT-011` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 17 | `JWT-012` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 18 | `JWT-015` | [lib/jwt.ts:13](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/lib/jwt.ts#L13) | Cannot verify jsonwebtoken#default.sign header |
| 19 | `RHF-010` | [components/Shared/SelectTokenInput.tsx:52](https://github.com/FilPassOps/FilPass/blob/f3acf138762dc45ec72e1b3fbe535de3e815e725/components/Shared/SelectTokenInput.tsx#L52) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 13.5.5 | 0 | 0 | 0 | 780 |
| `react-hook-form` | 7.46.1 | 0 | 71 | 1 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 27 | 18 | 20 |
| `react` | 18.2.0 | 0 | 0 | 0 | 50 |
| `axios` | 1.5.1 | 0 | 38 | 0 | 5 |
| `@prisma/client` | 5.3.1 | 0 | 0 | 0 | 30 |
| `multer` | 1.4.5-lts.1 | 0 | 0 | 0 | 9 |
| `express` | 4.18.2 | 0 | 0 | 0 | 2 |
| `pg` | 8.11.3 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.3.3 | 0 | 0 | 0 | 0 |
| `yup` | 1.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **137** | **19** | **896** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 27 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 4 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 4 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 4 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 4 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 4 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 4 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 4 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 337 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 337 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 3 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 3 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 26 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 17 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 3 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 8 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 0 | 17 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 4 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 8 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 18 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 19 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 13 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 13 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 13 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 13 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 13 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 2 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.3.1 (rules cover 7.x), `express` 4.18.2 (rules cover 5.x), `multer` 1.4.5-lts.1 (rules cover 2.x), `next` 13.5.5 (rules cover 16.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `tailwindcss` 3.3.3 (rules cover 4.x).
- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ethersproject/abi`, `@ethersproject/providers`, `@filecoin-shipyard/lotus-client-provider-nodejs`, `@filecoin-shipyard/lotus-client-rpc`, `@filecoin-shipyard/lotus-client-schema`, `@floating-ui/react-dom`, `@glif/filecoin-address`, `@headlessui/react`, `@headlessui/tailwindcss`, `@heroicons/react`, `@hookform/resolvers`, `@metamask/onboarding`, `@nomicfoundation/hardhat-chai-matchers`, `@nomicfoundation/hardhat-network-helpers`, `@nomicfoundation/hardhat-toolbox`, `@nomiclabs/hardhat-ethers`, `@nomiclabs/hardhat-etherscan`, `@openzeppelin/contracts`, `@radix-ui/react-tooltip`, `@tailwindcss/forms`, `@testing-library/jest-dom`, `@typechain/ethers-v5`, `@typechain/hardhat`, `@types/bcrypt`, `@types/big.js`, `@types/chai`, `@types/csv-stringify`, `@types/express`, `@types/jest`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/lodash`, `@types/luxon`, `@types/mailgun-js`, `@types/mocha`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/node-schedule`, `@types/nprogress`, `@types/pg`, `@types/react`, `@types/react-datepicker`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@zondax/filecoin-solidity`, `@zondax/izari-filecoin`, `autoprefixer`, `aws-sdk`, `babel-jest`, `bcrypt`, `big.js`, `bottleneck`, `chai`, `cross-env`, `csv-parse`, `csv-stringify`, `deep-object-diff`, `dotenv-cli`, `eslint`, `eslint-config-next`, `ethers`, `express-rate-limit`, `hardhat`, `hardhat-gas-reporter`, `husky`, `iron-session`, `jest`, `js-cookie`, `js-file-download`, `lodash`, `luxon`, `magic-bytes.js`, `mailgun.js`, `node-cron`, `node-schedule`, `nodemon`, `nprogress`, `postcss`, `prettier`, `prisma`, `qs`, `react-datepicker`, `react-number-format`, `react-otp-input`, `solc`, `solidity-coverage`, `swr`, `tailwind-merge`, `ts-jest`, `ts-node`, `tsc-alias`, `tsconfig-paths`, `typechain`, `typescript`, `winston`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FilPassOps/FilPass.git
cd FilPass
git checkout f3acf138762dc45ec72e1b3fbe535de3e815e725
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
