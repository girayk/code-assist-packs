# ismaeltec123/daweb_ec04

The scan reported no problems. 42 of the 129 checks stayed open.

| | |
|---|---|
| Project | [ismaeltec123/daweb_ec04](https://github.com/ismaeltec123/daweb_ec04) |
| Commit | [`0af2bf7`](https://github.com/ismaeltec123/daweb_ec04/tree/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 40 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 129 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 70 | The code follows the rule |
| Open | 42 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **129** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ismaeltec123__daweb_ec04.csv](ismaeltec123__daweb_ec04.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **42** | |

<details>
<summary>All 42 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [backend/index.js:24](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/index.js#L24) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [backend/index.js:25](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/index.js#L25) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [backend/index.js:26](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/index.js#L26) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [backend/index.js:27](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/index.js#L27) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-022` | [backend/routes/authRoutes.js:5](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/authRoutes.js#L5) | Unresolved argument of express#default.Router |
| 6 | `EXPRESS-022` | [backend/routes/authRoutes.js:6](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/authRoutes.js#L6) | Unresolved argument of express#default.Router |
| 7 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:8](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L8) | Unresolved argument of express#default.Router |
| 8 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:11](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L11) | Unresolved argument of express#default.Router |
| 9 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:12](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L12) | Unresolved argument of express#default.Router |
| 10 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:15](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L15) | Unresolved argument of express#default.Router |
| 11 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:16](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L16) | Unresolved argument of express#default.Router |
| 12 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:17](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L17) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-022` | [backend/routes/cursoRoutes.js:18](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/cursoRoutes.js#L18) | Unresolved argument of express#default.Router |
| 14 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:8](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L8) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:12](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L12) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:13](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L13) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:16](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L16) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:17](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L17) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-022` | [backend/routes/inscripcionRoutes.js:18](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/inscripcionRoutes.js#L18) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-022` | [backend/routes/userRoutes.js:6](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/routes/userRoutes.js#L6) | Unresolved argument of express#default.Router |
| 21 | `JWT-002` | [backend/controllers/authController.js:33](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/controllers/authController.js#L33) | Unresolved argument of jsonwebtoken#default.sign |
| 22 | `JWT-002` | [backend/controllers/authController.js:82](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/controllers/authController.js#L82) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-003` | [backend/middleware/authMiddleware.js:27](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/middleware/authMiddleware.js#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 24 | `JWT-004` | [backend/middleware/authMiddleware.js:27](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/middleware/authMiddleware.js#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `NEXT-CONFIG-001` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 26 | `NEXT-CONFIG-001` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 27 | `NEXT-CONFIG-002` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration field distDir |
| 28 | `NEXT-CONFIG-002` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration field distDir |
| 29 | `NEXT-CONFIG-003` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration field basePath |
| 30 | `NEXT-CONFIG-003` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration field basePath |
| 31 | `NEXT-LOCALE-001` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration combination |
| 32 | `NEXT-LOCALE-001` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration combination |
| 33 | `NEXT-TARGET-001` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration field target |
| 34 | `NEXT-TARGET-001` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration field target |
| 35 | `NEXT-WORKSPACE-001` | [frontend/next.config.js:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 36 | `NEXT-WORKSPACE-001` | [frontend/next.config.ts:1](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/frontend/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 37 | `SEQUELIZE-005` | [backend/db.js:11](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L11) | A condition decides whether sequelize#Sequelize runs |
| 38 | `SEQUELIZE-005` | [backend/db.js:68](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L68) | A condition decides whether sequelize#Sequelize runs |
| 39 | `SEQUELIZE-009` | [backend/db.js:11](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L11) | A condition decides whether sequelize#Sequelize runs |
| 40 | `SEQUELIZE-009` | [backend/db.js:68](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L68) | A condition decides whether sequelize#Sequelize runs |
| 41 | `SEQUELIZE-010` | [backend/db.js:11](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L11) | A condition decides whether sequelize#Sequelize runs |
| 42 | `SEQUELIZE-010` | [backend/db.js:68](https://github.com/ismaeltec123/daweb_ec04/blob/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab/backend/db.js#L68) | A condition decides whether sequelize#Sequelize runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.4 | 0 | 34 | 12 | 9 |
| `express` | 5.1.0 | 0 | 3 | 20 | 1 |
| `jsonwebtoken` | 9.0.2 | 0 | 15 | 4 | 5 |
| `react` | 19.1.0 | 0 | 18 | 0 | 0 |
| `sequelize` | 6.37.7 | 0 | 0 | 6 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `mysql2` | 3.14.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **70** | **42** | **17** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 4 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 16 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 6 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 34 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `mysql2`, `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `bcryptjs`, `dotenv`, `eslint`, `eslint-config-next`, `pg-hstore`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ismaeltec123/daweb_ec04.git
cd daweb_ec04
git checkout 0af2bf7d1531f9f0b6f8efb7103fb03478e915ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
