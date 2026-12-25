# MinBZK/par-dpia-form

The scan reported no problems. 21 of the 1,027 checks stayed open.

| | |
|---|---|
| Project | [MinBZK/par-dpia-form](https://github.com/MinBZK/par-dpia-form) |
| Commit | [`b6a5e86`](https://github.com/MinBZK/par-dpia-form/tree/b6a5e8670a3559270eec72c120d95e5c9d397513) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 294 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,027 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,001 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **1,027** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MinBZK__par-dpia-form.csv](MinBZK__par-dpia-form.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-009` | [apps/boekhouding-backend/scripts/seed-dev.ts:17](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/scripts/seed-dev.ts#L17) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 2 | `DRIZZLE-009` | [apps/boekhouding-backend/scripts/seed-dev.ts:22](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/scripts/seed-dev.ts#L22) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 3 | `DRIZZLE-014` | [apps/boekhouding-backend/src/middleware/auth.ts:198](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/middleware/auth.ts#L198) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 4 | `DRIZZLE-014` | [apps/boekhouding-backend/src/middleware/auth.ts:222](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/middleware/auth.ts#L222) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 5 | `DRIZZLE-014` | [apps/boekhouding-backend/src/routes/assessments.ts:81](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/routes/assessments.ts#L81) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 6 | `DRIZZLE-014` | [apps/boekhouding-backend/src/routes/assessments.ts:167](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/routes/assessments.ts#L167) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 7 | `DRIZZLE-014` | [apps/boekhouding-backend/src/routes/comments.ts:339](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/routes/comments.ts#L339) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 8 | `DRIZZLE-018` | [apps/boekhouding-backend/scripts/seed-versions.ts:80](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/scripts/seed-versions.ts#L80) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 9 | `DRIZZLE-018` | [apps/boekhouding-backend/src/middleware/auth.ts:236](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/middleware/auth.ts#L236) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 10 | `DRIZZLE-018` | [apps/boekhouding-backend/src/routes/members.ts:95](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/routes/members.ts#L95) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 11 | `FASTIFY-013` | [apps/boekhouding-backend/src/app.ts:235](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/app.ts#L235) | A condition decides whether fastify#default runs |
| 12 | `FASTIFY-014` | [apps/boekhouding-backend/src/app.ts:235](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/app.ts#L235) | A condition decides whether fastify#default runs |
| 13 | `FASTIFY-015` | [apps/boekhouding-backend/src/app.ts:235](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/app.ts#L235) | A condition decides whether fastify#default runs |
| 14 | `FASTIFY-016` | [apps/boekhouding-backend/src/app.ts:235](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/app.ts#L235) | A condition decides whether fastify#default runs |
| 15 | `FASTIFY-021` | [apps/boekhouding-backend/src/app.ts:235](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-backend/src/app.ts#L235) | A condition decides whether fastify#default runs |
| 16 | `VUE-005` | [apps/boekhouding-frontend/src/main.ts:45](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-frontend/src/main.ts#L45) | Unresolved argument of vue#createApp |
| 17 | `VUE-005` | [apps/standalone-form/src/main.ts:13](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/standalone-form/src/main.ts#L13) | Unresolved argument of vue#createApp |
| 18 | `VUE-007` | [apps/boekhouding-frontend/src/main.ts:48](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-frontend/src/main.ts#L48) | Unresolved argument of vue#createApp |
| 19 | `VUE-007` | [apps/boekhouding-frontend/src/main.ts:49](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/boekhouding-frontend/src/main.ts#L49) | Unresolved argument of vue#createApp |
| 20 | `VUE-007` | [apps/standalone-form/src/main.ts:15](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/apps/standalone-form/src/main.ts#L15) | Unresolved argument of vue#createApp |
| 21 | `VUE-008` | [packages/assessment-core/test/cov/components-Form.cov.test.ts:466](https://github.com/MinBZK/par-dpia-form/blob/b6a5e8670a3559270eec72c120d95e5c9d397513/packages/assessment-core/test/cov/components-Form.cov.test.ts#L466) | Unresolved argument of vue#watch |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 500 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 416 | 10 | 0 |
| `vue` | 3.5.47 | 0 | 49 | 6 | 0 |
| `fastify` | 5.12.10 | 0 | 11 | 5 | 4 |
| `playwright` | 1.66.0 | 0 | 18 | 0 | 1 |
| `jose` | 6.3.1 | 0 | 7 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,001** | **21** | **5** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 347 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 9 | 5 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 48 | 3 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 2 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 1 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 16 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 114 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 237 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 9 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 93 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 47 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 3 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 11 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 26 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/compress`, `@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`, `@nldd/design-system`, `@pdfme/pdf-lib`, `@tsconfig/node22`, `@types/jexl`, `@types/node`, `@types/pdfmake`, `@vitejs/plugin-vue`, `@vitest/coverage-istanbul`, `@vue/eslint-config-prettier`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `ajv`, `ajv-formats`, `dompurify`, `drizzle-kit`, `eslint`, `eslint-plugin-vue`, `fp-ts`, `io-ts`, `jexl`, `jiti`, `jsdom`, `keycloak-js`, `marked`, `nanoid`, `npm-run-all2`, `pdfmake`, `pinia`, `pnpm`, `postgres`, `prettier`, `tsx`, `typescript`, `vite-plugin-singlefile`, `vite-plugin-vue-devtools`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MinBZK/par-dpia-form.git
cd par-dpia-form
git checkout b6a5e8670a3559270eec72c120d95e5c9d397513
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
