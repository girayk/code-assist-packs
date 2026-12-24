# alansahai/promptwars-legalai

The scan reported no problems. 26 of the 274 checks stayed open.

| | |
|---|---|
| Project | [alansahai/promptwars-legalai](https://github.com/alansahai/promptwars-legalai), "AI-powered legal document analysis platform (Gemini API)" |
| Commit | [`bd7158b`](https://github.com/alansahai/promptwars-legalai/tree/bd7158bbadcd848833a39970001687a199fe191c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 274 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 129 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 119 | The rule does not concern this place or the installed version |
| **Total** | **274** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alansahai__promptwars-legalai.csv](alansahai__promptwars-legalai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 8 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| No separate reason recorded | 3 | Usually a project-wide gap, listed below, keeps these checks open. |
| **Total** | **26** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L2))

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/api/server.ts:16](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/server.ts#L16) | Cannot verify cors#default origin |
| 2 | `EXPRESS-005` | [src/api/server.ts:25](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/server.ts#L25) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-022` | [src/api/routes/index.ts:17](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/routes/index.ts#L17) | Unresolved argument of express#Router |
| 4 | `EXPRESS-022` | [src/api/routes/index.ts:20](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/routes/index.ts#L20) | Unresolved argument of express#Router |
| 5 | `EXPRESS-022` | [src/api/routes/index.ts:21](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/routes/index.ts#L21) | Unresolved argument of express#Router |
| 6 | `EXPRESS-022` | [src/api/routes/index.ts:22](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/routes/index.ts#L22) | Unresolved argument of express#Router |
| 7 | `MULTER-004` | [pages/api/upload.ts:13](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/upload.ts#L13) | Cannot verify multer#default limits.fileSize |
| 8 | `MULTER-004` | [src/api/routes/index.ts:9](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/src/api/routes/index.ts#L9) | Cannot verify multer#default limits.fileSize |
| 9 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 10 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration field distDir |
| 11 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration field basePath |
| 12 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration combination |
| 13 | `NEXT-EXPORT-API` | [pages/api/analyze.ts:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/analyze.ts#L1) | Unresolved file contract |
| 14 | `NEXT-EXPORT-API` | [pages/api/ask.ts:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/ask.ts#L1) | Unresolved file contract |
| 15 | `NEXT-EXPORT-API` | [pages/api/compare.ts:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/compare.ts#L1) | Unresolved file contract |
| 16 | `NEXT-EXPORT-API` | [pages/api/health.ts:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/health.ts#L1) | Unresolved file contract |
| 17 | `NEXT-EXPORT-API` | [pages/api/upload.ts:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/api/upload.ts#L1) | Unresolved file contract |
| 18 | `NEXT-EXPORT-SSR` | [pages/404.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/404.tsx#L1) | Unresolved file contract |
| 19 | `NEXT-EXPORT-SSR` | [pages/dashboard.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/dashboard.tsx#L1) | Unresolved file contract |
| 20 | `NEXT-EXPORT-SSR` | [pages/index.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/index.tsx#L1) | Unresolved file contract |
| 21 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration combination |
| 22 | `NEXT-PAGES-001` | [pages/404.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/404.tsx#L1) | - |
| 23 | `NEXT-PAGES-001` | [pages/dashboard.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/dashboard.tsx#L1) | - |
| 24 | `NEXT-PAGES-001` | [pages/index.tsx:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/pages/index.tsx#L1) | - |
| 25 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration field target |
| 26 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/alansahai/promptwars-legalai/blob/bd7158bbadcd848833a39970001687a199fe191c/next.config.js#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 9 | 18 | 97 |
| `supertest` | 7.2.2 | 0 | 69 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 22 | 0 | 7 |
| `multer` | 2.3.0 | 0 | 15 | 2 | 0 |
| `express` | 5.2.1 | 0 | 10 | 5 | 0 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 15 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `react` | 19.3.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **129** | **26** | **119** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 4 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 46 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 5 | 0 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 3 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 0 | 3 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 18 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 7 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 7.2.0 (rules cover 9.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@google/generative-ai`, `@testing-library/jest-dom`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jest-axe`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-plugin-jsx-a11y`, `express-rate-limit`, `jest`, `jest-axe`, `jest-environment-jsdom`, `mammoth`, `pdf-parse`, `postcss`, `prettier`, `ts-jest`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alansahai/promptwars-legalai.git
cd promptwars-legalai
git checkout bd7158bbadcd848833a39970001687a199fe191c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
