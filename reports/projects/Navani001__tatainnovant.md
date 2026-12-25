# Navani001/tatainnovant

The scan reported no problems. 6 of the 59 checks stayed open.

| | |
|---|---|
| Project | [Navani001/tatainnovant](https://github.com/Navani001/tatainnovant), "Smart mobility app for Karur, India with Mapbox geolocation, food ordering, and AI-powered query parsing" |
| Commit | [`6c877c2`](https://github.com/Navani001/tatainnovant/tree/6c877c22f86a873389f26b8e855d904033837d7b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 59 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 26 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **59** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Navani001__tatainnovant.csv](Navani001__tatainnovant.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [index.ts:21](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [index.ts:30](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L30) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [index.ts:21](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L21) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [index.ts:30](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L30) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [index.ts:21](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L21) | Cannot verify fastify#default schema.body |
| 6 | `FASTIFY-021` | [index.ts:30](https://github.com/Navani001/tatainnovant/blob/6c877c22f86a873389f26b8e855d904033837d7b/index.ts#L30) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.11.0 | 0 | 21 | 0 | 7 |
| `fastify` | 5.2.1 | 0 | 5 | 6 | 6 |
| `@prisma/client` | 6.4.1 | 0 | 0 | 0 | 14 |
| **Total** | | **0** | **26** | **6** | **27** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 7 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 7 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 7 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.4.1 (rules cover 7.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/cors`, `@fastify/jwt`, `@fastify/sensible`, `@google/genai`, `@google/generative-ai`, `@types/bcrypt`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `dotenv`, `eslint`, `nodemon`, `prisma`, `ts-node`, `tsx`, `typescript`, `uninstall`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Navani001/tatainnovant.git
cd tatainnovant
git checkout 6c877c22f86a873389f26b8e855d904033837d7b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
