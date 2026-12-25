# HeiCg/device-farm

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [HeiCg/device-farm](https://github.com/HeiCg/device-farm) |
| Commit | [`abcdf95`](https://github.com/HeiCg/device-farm/tree/abcdf95f344626aeab0fb85e1491f302a7825a19) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 685 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,698 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,225 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 456 | The rule does not concern this place or the installed version |
| **Total** | **1,698** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HeiCg__device-farm.csv](HeiCg__device-farm.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `ZOD-001`, 1 place

| | |
|---|---|
| Rule | `ZOD-001` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988)) |
| Severity | Warning |
| Library | `zod` 4.4.3 |
| Review | Confirmed by reading the code |

**Problem.** The typed record factory takes a key schema and a value schema.

**Fix.** Pass both schemas, using a string key schema to preserve the shorthand behavior.

<details>
<summary>The place</summary>

- [server/pipelines/internal/pipeline-schema.ts:27](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/pipelines/internal/pipeline-schema.ts#L27)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-005` | [server/api/\_\_tests\_\_/admin-config-patch.test.ts:55](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/api/__tests__/admin-config-patch.test.ts#L55) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-006` | [server/api/\_\_tests\_\_/admin-config-patch.test.ts:55](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/api/__tests__/admin-config-patch.test.ts#L55) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [server/auth/\_\_tests\_\_/auth-plugin.spec.ts:70](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/auth/__tests__/auth-plugin.spec.ts#L70) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [server/jobs/\_\_tests\_\_/parallel-deploy.spec.ts:151](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/jobs/__tests__/parallel-deploy.spec.ts#L151) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:72](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L72) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-016` | [server/auth/\_\_tests\_\_/auth-plugin.spec.ts:70](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/auth/__tests__/auth-plugin.spec.ts#L70) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [server/jobs/\_\_tests\_\_/parallel-deploy.spec.ts:151](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/jobs/__tests__/parallel-deploy.spec.ts#L151) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:72](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L72) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-021` | [server/auth/\_\_tests\_\_/auth-plugin.spec.ts:70](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/auth/__tests__/auth-plugin.spec.ts#L70) | Cannot verify fastify#default schema.body |
| 10 | `FASTIFY-021` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:72](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L72) | Cannot verify fastify#default schema.body |
| 11 | `PGBOSS-004` | [server/queue/plugin.ts:226](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/queue/plugin.ts#L226) | Unresolved argument of pg-boss#PgBoss |
| 12 | `PGBOSS-008` | [server/queue/plugin.ts:174](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/queue/plugin.ts#L174) | Unresolved argument of pg-boss#PgBoss |
| 13 | `PINO-003` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:68](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L68) | Cannot verify pino#default transport |
| 14 | `PINO-003` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:97](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L97) | Cannot verify pino#default transport |
| 15 | `PINO-009` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:68](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L68) | Cannot verify pino#default mixin |
| 16 | `PINO-009` | [server/telemetry/\_\_tests\_\_/pino-mixin.spec.ts:97](https://github.com/HeiCg/device-farm/blob/abcdf95f344626aeab0fb85e1491f302a7825a19/server/telemetry/__tests__/pino-mixin.spec.ts#L97) | Cannot verify pino#default mixin |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76, 4.4.3 | 1 | 977 | 0 | 0 |
| `vitest` | 1.6.1, 4.1.6 | 0 | 0 | 0 | 313 |
| `pino` | 10.3.1 | 0 | 102 | 4 | 132 |
| `fastify` | 5.8.5 | 0 | 106 | 10 | 6 |
| `drizzle-orm` | 0.45.2 | 0 | 32 | 0 | 0 |
| `pg-boss` | 12.18.2 | 0 | 7 | 2 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 3 |
| `@anthropic-ai/sdk` | 0.96.0 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 1 | 0 | 0 |
| `@sveltejs/kit` | 2.53.4 | 0 | 0 | 0 | 0 |
| `svelte` | 5.53.10 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,225** | **16** | **456** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 21 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 11 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 5 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 1 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 1 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 29 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 68 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 3 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 3 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 1 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 4 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 1 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 1 | 0 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 0 | 1 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 1 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 34 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 34 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 2 | 32 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 34 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 32 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 34 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 34 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 45 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 213 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 40 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 9 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 1 | 26 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 9 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 205 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 84 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 28 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 611 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.96.0 (rules cover 1.x), `@sveltejs/kit` 2.53.4 (rules cover 3.x), `jose` 5.10.0 (rules cover 6.x), `vite` 6.4.1 (rules cover 8.x), `vitest` 1.6.1, 4.1.6 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@dagrejs/dagre`, `@fastify/bearer-auth`, `@fastify/multipart`, `@fastify/request-context`, `@fastify/static`, `@fastify/swagger`, `@fastify/websocket`, `@modelcontextprotocol/sdk`, `@octokit/app`, `@octokit/auth-app`, `@octokit/webhooks-methods`, `@plist/parse`, `@sveltejs/adapter-static`, `@tailwindcss/vite`, `@types/js-yaml`, `@types/jsdom`, `@types/node`, `@types/qrcode`, `@types/ws`, `@types/yauzl`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `@xyflow/svelte`, `@yume-chan/adb`, `@yume-chan/adb-scrcpy`, `@yume-chan/adb-server-node-tcp`, `@yume-chan/fetch-scrcpy-server`, `@yume-chan/scrcpy`, `@yume-chan/stream-extra`, `appium-ios-simulator`, `async-mutex`, `bonjour-service`, `bplist-parser`, `clsx`, `concurrently`, `dependency-cruiser`, `drizzle-kit`, `drizzle-zod`, `eslint`, `eslint-plugin-local-rules`, `fast-xml-parser`, `fastify-plugin`, `fastify-zod-openapi`, `fuzzysort`, `js-yaml`, `jsdom`, `lru-cache`, `monaco-editor`, `openapi-typescript`, `pino-pretty`, `postgres`, `qrcode`, `sharp`, `sharp-phash`, `strip-ansi`, `svelte-check`, `tsx`, `typescript`, `ws`, `yaml`, `yauzl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HeiCg/device-farm.git
cd device-farm
git checkout abcdf95f344626aeab0fb85e1491f302a7825a19
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
