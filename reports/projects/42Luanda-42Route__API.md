# 42Luanda-42Route/API

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [42Luanda-42Route/API](https://github.com/42Luanda-42Route/API) |
| Commit | [`39bf10e`](https://github.com/42Luanda-42Route/API/tree/39bf10eb9ed697ae92a5e8114476b9d8be01985c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 130 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 106 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 37 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 52 | The rule does not concern this place or the installed version |
| **Total** | **106** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [42Luanda-42Route__API.csv](42Luanda-42Route__API.csv).

## Findings

### 1. Warning: `JWT-017`, 1 place

| | |
|---|---|
| Rule | `JWT-017` ([source](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189)) |
| Severity | Warning |
| Library | `jsonwebtoken` 9.0.2 |
| Review | Unclear |

**Problem.** jsonwebtoken#default.verify requires ignoreExpiration and ignoreNotBefore.

**Fix.** Remove ignoreExpiration/ignoreNotBefore and use a small numeric clockTolerance instead; keep the flags behind an explicit, documented test-only path if they are unavoidable.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/utils/jwt.ts:56](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L56) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [src/utils/jwt.ts:62](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L62) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [src/utils/jwt.ts:77](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L77) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [src/utils/jwt.ts:81](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L81) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-003` | [src/utils/jwt.ts:85](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [src/utils/jwt.ts:77](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L77) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [src/utils/jwt.ts:81](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L81) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [src/utils/jwt.ts:85](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/utils/jwt.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `SOCKETIO-002` | [src/WebSockets/socket.ts:283](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L283) | A condition decides whether socket.io#Server runs |
| 10 | `SOCKETIO-002` | [src/WebSockets/socket.ts:294](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L294) | A condition decides whether socket.io#Server runs |
| 11 | `SOCKETIO-002` | [src/WebSockets/socket.ts:335](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L335) | A condition decides whether socket.io#Server runs |
| 12 | `SOCKETIO-002` | [src/WebSockets/socket.ts:343](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L343) | A condition decides whether socket.io#Server runs |
| 13 | `SOCKETIO-002` | [src/WebSockets/socket.ts:422](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L422) | A condition decides whether socket.io#Server runs |
| 14 | `SOCKETIO-002` | [src/WebSockets/socket.ts:431](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L431) | A condition decides whether socket.io#Server runs |
| 15 | `SOCKETIO-002` | [src/WebSockets/socket.ts:439](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L439) | A condition decides whether socket.io#Server runs |
| 16 | `SOCKETIO-004` | [src/WebSockets/socket.ts:85](https://github.com/42Luanda-42Route/API/blob/39bf10eb9ed697ae92a5e8114476b9d8be01985c/src/WebSockets/socket.ts#L85) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 6.14.0 | 0 | 0 | 0 | 41 |
| `jsonwebtoken` | 9.0.2 | 1 | 20 | 8 | 11 |
| `socket.io` | 4.8.1 | 0 | 14 | 8 | 0 |
| `fastify` | 5.5.0 | 0 | 3 | 0 | 0 |
| `axios` | 1.12.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **37** | **16** | **52** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 1 | 0 | 0 | 2 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 6 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 5 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 5 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 5 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 5 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 5 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 5 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 5 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 3 | 0 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 10 | 7 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.14.0 (rules cover 7.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@faker-js/faker`, `@fastify/cors`, `@fastify/helmet`, `@fastify/jwt`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`, `@types/bcryptjs`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/simple-oauth2`, `bcryptjs`, `dotenv`, `fastify-cors`, `fastify-plugin`, `jest`, `nodemon`, `prisma`, `prisma-json-schema-generator`, `simple-oauth2`, `socket.io-client`, `ts-jest`, `ts-node`, `ts-node-dev`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/42Luanda-42Route/API.git
cd API
git checkout 39bf10eb9ed697ae92a5e8114476b9d8be01985c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
