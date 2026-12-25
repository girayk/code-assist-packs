# ProtocolSage/Luna-Agent

The scan reported no problems. 14 of the 314 checks stayed open.

| | |
|---|---|
| Project | [ProtocolSage/Luna-Agent](https://github.com/ProtocolSage/Luna-Agent), "Production-Ready AI Assistant with Voice Interface" |
| Commit | [`c974422`](https://github.com/ProtocolSage/Luna-Agent/tree/c9744225c9cbc42e8f7b834668b4fa5368693123) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 243 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 314 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 33 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 267 | The rule does not concern this place or the installed version |
| **Total** | **314** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ProtocolSage__Luna-Agent.csv](ProtocolSage__Luna-Agent.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [backend/server.ts:278](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L278) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [backend/server.ts:281](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L281) | Cannot verify cors#default origin |
| 3 | `CORS-003` | [backend/server.ts:278](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L278) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 4 | `CORS-003` | [backend/server.ts:281](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L281) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 5 | `JWT-003` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-009` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify algorithms |
| 8 | `JWT-010` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify nonce |
| 9 | `JWT-013` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 10 | `JWT-014` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 11 | `JWT-016` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify algorithms |
| 12 | `JWT-017` | [backend/server.ts:455](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/server.ts#L455) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 13 | `SUPABASE-002` | [backend/config/supabase.ts:73](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/config/supabase.ts#L73) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-003` | [backend/config/supabase.ts:73](https://github.com/ProtocolSage/Luna-Agent/blob/c9744225c9cbc42e8f7b834668b4fa5368693123/backend/config/supabase.ts#L73) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 107 |
| `express` | 4.21.2 | 0 | 0 | 0 | 105 |
| `axios` | 1.11.0 | 0 | 27 | 0 | 9 |
| `openai` | 5.15.0 | 0 | 0 | 0 | 16 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 15 |
| `jsonwebtoken` | 9.0.2 | 0 | 1 | 8 | 0 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 9 |
| `cors` | 2.8.5 | 0 | 1 | 4 | 0 |
| `@supabase/supabase-js` | 2.57.4 | 0 | 2 | 2 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 3 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `mongoose` | 7.8.7 | 0 | 0 | 0 | 1 |
| `pg` | 8.16.3 | 0 | 1 | 0 | 0 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 1 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 1 |
| `@anthropic-ai/sdk` | 0.60.0 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **33** | **14** | **267** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 9 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 9 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 9 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 2 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 57 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 39 |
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
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 1 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 5 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 5 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 5 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 34 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 7 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 66 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 3 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.60.0 (rules cover 1.x), `express` 4.21.2 (rules cover 5.x), `helmet` 7.2.0 (rules cover 9.x), `mongoose` 7.8.7 (rules cover 9.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `openai` 5.15.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `redis` 4.7.1 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@esbuild/linux-x64`, `@picovoice/porcupine-node`, `@picovoice/porcupine-web`, `@ricky0123/vad-web`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/cheerio`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/crypto-js`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/node-fetch`, `@types/node-schedule`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/three`, `@types/uuid`, `@types/ws`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `abort-controller`, `bcryptjs`, `better-sqlite3`, `cheerio`, `compression`, `concurrently`, `cross-env`, `cross-fetch`, `crypto-js`, `css-loader`, `dotenv`, `electron`, `electron-builder`, `electron-rebuild`, `esbuild`, `esbuild-loader`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `express-rate-limit`, `express-session`, `express-validator`, `form-data`, `html-webpack-plugin`, `husky`, `identity-obj-proxy`, `jest`, `jest-dom`, `jest-environment-jsdom`, `jest-html-reporters`, `jest-junit`, `keytar`, `lint-staged`, `lucide-react`, `mic`, `module-alias`, `morgan`, `node-cron`, `node-fetch`, `node-forge`, `node-schedule`, `prettier`, `rimraf`, `sql.js`, `style-loader`, `three`, `ts-jest`, `ts-loader`, `typescript`, `uuid`, `wait-on`, `webpack`, `webpack-cli`, `webpack-dev-server`, `winston`, `winston-daily-rotate-file`, `ws`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ProtocolSage/Luna-Agent.git
cd Luna-Agent
git checkout c9744225c9cbc42e8f7b834668b4fa5368693123
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
