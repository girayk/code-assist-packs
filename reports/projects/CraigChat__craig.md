# CraigChat/craig

The scan reported no problems. 55 of the 268 checks stayed open.

| | |
|---|---|
| Project | [CraigChat/craig](https://github.com/CraigChat/craig) |
| Commit | [`7d63b19`](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 262 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 268 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 150 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 63 | The rule does not concern this place or the installed version |
| **Total** | **268** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CraigChat__craig.csv](CraigChat__craig.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 1 | Another function builds it. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [apps/kitchen/src/index.ts:39](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L39) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [apps/kitchen/src/index.ts:43](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L43) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [apps/kitchen/src/index.ts:54](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L54) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [apps/kitchen/src/index.ts:65](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L65) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [apps/kitchen/src/index.ts:69](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L69) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [apps/kitchen/src/index.ts:76](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L76) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [apps/kitchen/src/index.ts:89](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L89) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [apps/kitchen/src/index.ts:98](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L98) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [apps/kitchen/src/index.ts:121](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L121) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [apps/kitchen/src/index.ts:129](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L129) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [apps/kitchen/src/index.ts:146](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L146) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [apps/kitchen/src/index.ts:163](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L163) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-016` | [apps/kitchen/src/index.ts:39](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L39) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [apps/kitchen/src/index.ts:43](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L43) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [apps/kitchen/src/index.ts:54](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L54) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [apps/kitchen/src/index.ts:65](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L65) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [apps/kitchen/src/index.ts:69](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L69) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [apps/kitchen/src/index.ts:76](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L76) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [apps/kitchen/src/index.ts:89](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L89) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [apps/kitchen/src/index.ts:98](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L98) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [apps/kitchen/src/index.ts:121](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L121) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [apps/kitchen/src/index.ts:129](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L129) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [apps/kitchen/src/index.ts:146](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L146) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [apps/kitchen/src/index.ts:163](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L163) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-021` | [apps/kitchen/src/index.ts:39](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L39) | Cannot verify fastify#default schema.body |
| 26 | `FASTIFY-021` | [apps/kitchen/src/index.ts:43](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L43) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [apps/kitchen/src/index.ts:65](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L65) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [apps/kitchen/src/index.ts:69](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L69) | Cannot verify fastify#default schema.body |
| 29 | `FASTIFY-021` | [apps/kitchen/src/index.ts:121](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L121) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [apps/kitchen/src/index.ts:129](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L129) | Cannot verify fastify#default schema.body |
| 31 | `FASTIFY-021` | [apps/kitchen/src/index.ts:146](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/kitchen/src/index.ts#L146) | Cannot verify fastify#default schema.body |
| 32 | `IOREDIS-009` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default protocol |
| 33 | `IOREDIS-010` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default sentinels |
| 34 | `IOREDIS-011` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default name |
| 35 | `IOREDIS-016` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default retryStrategy |
| 36 | `IOREDIS-017` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default maxRetriesPerRequest |
| 37 | `IOREDIS-019` | [apps/ferret/src/lib/server/redis.ts:9](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/ferret/src/lib/server/redis.ts#L9) | Cannot verify ioredis#default himportFieldsets |
| 38 | `JOSE-005` | [apps/dashboard/src/routes/api/connections/google/callback/+server.ts:50](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/google/callback/%2Bserver.ts#L50) | A condition decides whether jose#decodeJwt runs |
| 39 | `JOSE-011` | [apps/dashboard/src/lib/server/jwt.ts:21](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/lib/server/jwt.ts#L21) | Unresolved argument of jose#SignJWT |
| 40 | `SENTRY-NODE-007` | [apps/bot/src/instrument.ts:69](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/bot/src/instrument.ts#L69) | A condition decides whether @sentry/node#init runs |
| 41 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/box/callback/+server.ts:39](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/box/callback/%2Bserver.ts#L39) | A condition decides whether @sveltejs/kit#redirect runs |
| 42 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/box/callback/+server.ts:67](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/box/callback/%2Bserver.ts#L67) | A condition decides whether @sveltejs/kit#redirect runs |
| 43 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/box/callback/+server.ts:68](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/box/callback/%2Bserver.ts#L68) | A condition decides whether @sveltejs/kit#redirect runs |
| 44 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/dropbox/callback/+server.ts:28](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/dropbox/callback/%2Bserver.ts#L28) | A condition decides whether @sveltejs/kit#redirect runs |
| 45 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/google/callback/+server.ts:28](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/google/callback/%2Bserver.ts#L28) | A condition decides whether @sveltejs/kit#redirect runs |
| 46 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:42](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L42) | A condition decides whether @sveltejs/kit#redirect runs |
| 47 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:75](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L75) | A condition decides whether @sveltejs/kit#redirect runs |
| 48 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:78](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L78) | A condition decides whether @sveltejs/kit#redirect runs |
| 49 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:79](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L79) | A condition decides whether @sveltejs/kit#redirect runs |
| 50 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:82](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L82) | A condition decides whether @sveltejs/kit#redirect runs |
| 51 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/microsoft/callback/+server.ts:88](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/microsoft/callback/%2Bserver.ts#L88) | A condition decides whether @sveltejs/kit#redirect runs |
| 52 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/patreon/callback/+server.ts:34](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/patreon/callback/%2Bserver.ts#L34) | A condition decides whether @sveltejs/kit#redirect runs |
| 53 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/patreon/callback/+server.ts:63](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/patreon/callback/%2Bserver.ts#L63) | A condition decides whether @sveltejs/kit#redirect runs |
| 54 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/patreon/callback/+server.ts:72](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/patreon/callback/%2Bserver.ts#L72) | A condition decides whether @sveltejs/kit#redirect runs |
| 55 | `SVELTEKIT-003` | [apps/dashboard/src/routes/api/connections/patreon/callback/+server.ts:84](https://github.com/CraigChat/craig/blob/7d63b19ef6b468b0a4df9420925aeffd6281c1b1/apps/dashboard/src/routes/api/connections/patreon/callback/%2Bserver.ts#L84) | A condition decides whether @sveltejs/kit#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.70.3, 3.5.3 | 0 | 65 | 15 | 21 |
| `fastify` | 5.12.10 | 0 | 15 | 31 | 30 |
| `ioredis` | 6.2.0 | 0 | 32 | 6 | 12 |
| `zod` | 4.6.7 | 0 | 32 | 0 | 0 |
| `jose` | 6.3.1 | 0 | 2 | 2 | 0 |
| `@sentry/node` | 11.28.0 | 0 | 1 | 1 | 0 |
| `i18next` | 27.2.13 | 0 | 2 | 0 | 0 |
| `kysely` | 0.29.10 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.61.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **150** | **55** | **63** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 2 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 2 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 0 | 12 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 12 | 2 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 0 | 12 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 12 | 2 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 2 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 7 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 2 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-010`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L689-L722) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 4 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 4 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 4 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 19 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 4 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 4 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 4 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 1 | 0 | 4 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 64 | 15 | 1 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 7 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 8 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.3 (rules cover 3.x).
- **No matching code.** The rules for `pg`, `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 111 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@discordjs/opus`, `@eslint/js`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/websocket`, `@floating-ui/core`, `@floating-ui/dom`, `@fontsource-variable/inter`, `@fontsource-variable/roboto-mono`, `@henrygd/queue`, `@henrygd/semaphore`, `@iconify-icons/cib`, `@iconify-icons/file-icons`, `@iconify-icons/logos`, `@iconify-icons/material-symbols`, `@iconify-icons/mdi`, `@iconify-icons/radix-icons`, `@iconify-icons/simple-icons`, `@iconify-icons/twemoji`, `@iconify/svelte`, `@mediabunny/flac-encoder`, `@prgm/sveltekit-progress-bar`, `@projectdysnomia/dysnomia`, `@sentry/cli`, `@snazzah/davey`, `@snazzah/emoji-sync`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/enhanced-img`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/common-tags`, `@types/he`, `@types/ms`, `@types/node`, `@types/pg`, `@types/semver`, `@types/wicg-file-system-access`, `@types/ws`, `@wasm-audio-decoders/flac`, `bits-ui`, `chalk`, `clsx`, `common-tags`, `cookie-es`, `cron`, `dayjs`, `destr`, `discord-api-types`, `dotenv-cli`, `dropbox`, `emittery`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `eslint-plugin-svelte`, `eslint-plugin-unused-imports`, `eventemitter3`, `execa`, `fastq`, `fflate`, `globals`, `googleapis`, `he`, `i18next-fs-backend`, `intl-messageformat`, `just-range`, `just-split`, `just-throttle`, `just-zip-it`, `mediabunny`, `ms`, `nanoid`, `opus-decoder`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `prisma`, `prisma-kysely`, `prom-client`, `rimraf`, `sass`, `slash-create`, `slash-up`, `sodium-native`, `svelte-awesome-color-picker`, `svelte-check`, `svelte-eslint-parser`, `svelte-floating-ui`, `svelte-i18n`, `svelte-persisted-store`, `svelte-portal`, `svelte-sonner`, `tailwind-merge`, `tailwindcss-animate`, `trap-focus-svelte`, `tsdown`, `tslib`, `tsx`, `turbo`, `tweetnacl`, `typescript`, `typescript-eslint`, `uWebSockets.js`, `undici-types`, `verkit`, `vite-plugin-devtools-json`, `winston`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CraigChat/craig.git
cd craig
git checkout 7d63b19ef6b468b0a4df9420925aeffd6281c1b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
