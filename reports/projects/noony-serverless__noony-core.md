# noony-serverless/noony-core

The scan reported no problems. 35 of the 137 checks stayed open.

| | |
|---|---|
| Project | [noony-serverless/noony-core](https://github.com/noony-serverless/noony-core), "A Middy base framework compatible with Firebase and GCP Cloud Functions with TypeScript" |
| Commit | [`50717b3`](https://github.com/noony-serverless/noony-core/tree/50717b345c8ce78a542b6eb07b83eb1906e90d69) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 106 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 137 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 57 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 45 | The rule does not concern this place or the installed version |
| **Total** | **137** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [noony-serverless__noony-core.csv](noony-serverless__noony-core.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [examples/fastify-production-api/src/server.ts:283](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L283) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-013` | [examples/fastify-production-api/src/server.ts:302](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L302) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:174](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L174) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:182](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L182) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:190](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L190) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:198](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L198) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:206](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L206) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:218](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L218) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:247](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L247) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:265](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L265) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:283](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L283) | A condition decides whether fastify#default runs |
| 12 | `FASTIFY-014` | [examples/fastify-production-api/src/server.ts:302](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L302) | A condition decides whether fastify#default runs |
| 13 | `FASTIFY-015` | [examples/fastify-production-api/src/server.ts:283](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L283) | A condition decides whether fastify#default runs |
| 14 | `FASTIFY-015` | [examples/fastify-production-api/src/server.ts:302](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L302) | A condition decides whether fastify#default runs |
| 15 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:174](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L174) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:182](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L182) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:190](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L190) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:198](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L198) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:206](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L206) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:218](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L218) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:247](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L247) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:265](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L265) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:283](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L283) | A condition decides whether fastify#default runs |
| 24 | `FASTIFY-016` | [examples/fastify-production-api/src/server.ts:302](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L302) | A condition decides whether fastify#default runs |
| 25 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:182](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L182) | Cannot verify fastify#default schema.body |
| 26 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:190](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L190) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:218](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L218) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:247](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L247) | Cannot verify fastify#default schema.body |
| 29 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:265](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L265) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:283](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L283) | A condition decides whether fastify#default runs |
| 31 | `FASTIFY-021` | [examples/fastify-production-api/src/server.ts:302](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/server.ts#L302) | A condition decides whether fastify#default runs |
| 32 | `JWT-002` | [examples/fastify-production-api/src/services/auth.service.ts:364](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/services/auth.service.ts#L364) | Unresolved condition argument of jsonwebtoken#default.sign |
| 33 | `JWT-003` | [examples/fastify-production-api/src/services/auth.service.ts:274](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/services/auth.service.ts#L274) | Unresolved argument of jsonwebtoken#default.verify |
| 34 | `JWT-008` | [examples/fastify-production-api/src/services/auth.service.ts:364](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/services/auth.service.ts#L364) | Cannot verify jsonwebtoken#default.sign algorithm |
| 35 | `JWT-009` | [examples/fastify-production-api/src/services/auth.service.ts:274](https://github.com/noony-serverless/noony-core/blob/50717b345c8ce78a542b6eb07b83eb1906e90d69/examples/fastify-production-api/src/services/auth.service.ts#L274) | Cannot verify jsonwebtoken#default.verify algorithms |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76, 4.1.5 | 0 | 44 | 0 | 26 |
| `fastify` | 5.5.0, 5.6.0 | 0 | 2 | 31 | 16 |
| `jsonwebtoken` | 9.0.2 | 0 | 11 | 4 | 2 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 1 |
| `axios` | 1.13.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **57** | **35** | **45** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 10 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 10 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 7 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 21 | 0 | 6 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 23 | 0 | 18 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `supertest` 6.3.4 (rules cover 7.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `cors`, `express`, `fastify`, `helmet`, `ioredis`, `jose`, `jsonwebtoken`, `redis`, `supertest`, `zod`, so their rules did not run.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`, `@google-cloud/firestore`, `@google-cloud/functions-framework`, `@google-cloud/pubsub`, `@types/bcrypt`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/module-alias`, `@types/node`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `artillery`, `bcrypt`, `concurrently`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-security`, `express-rate-limit`, `firebase-admin`, `firebase-functions`, `firebase-functions-test`, `jest`, `jsdoc`, `lru-cache`, `module-alias`, `node-cache`, `nodemon`, `prettier`, `prom-client`, `reflect-metadata`, `ts-jest`, `tsc-alias`, `tsx`, `typedi`, `typescript`, `uuid`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/noony-serverless/noony-core.git
cd noony-core
git checkout 50717b345c8ce78a542b6eb07b83eb1906e90d69
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
