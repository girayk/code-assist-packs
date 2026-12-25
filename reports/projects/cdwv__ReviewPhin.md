# cdwv/ReviewPhin

The scan reported no problems. 43 of the 755 checks stayed open.

| | |
|---|---|
| Project | [cdwv/ReviewPhin](https://github.com/cdwv/ReviewPhin) |
| Commit | [`a6731ff`](https://github.com/cdwv/ReviewPhin/tree/a6731ff23949f5e7792bf3d96dfdfa6139ea4839) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 268 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 755 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 693 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **755** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cdwv__ReviewPhin.csv](cdwv__ReviewPhin.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-004` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-004` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-009` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 4 | `FASTIFY-009` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 5 | `FASTIFY-013` | [src/app.ts:125](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L125) | A condition decides whether fastify#default runs |
| 6 | `FASTIFY-013` | [src/app.ts:131](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L131) | A condition decides whether fastify#default runs |
| 7 | `FASTIFY-013` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 8 | `FASTIFY-013` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 9 | `FASTIFY-013` | [src/app.ts:259](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L259) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-013` | [src/app.ts:260](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L260) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/app.ts:78](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L78) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [src/app.ts:113](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L113) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [src/app.ts:125](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L125) | A condition decides whether fastify#default runs |
| 14 | `FASTIFY-014` | [src/app.ts:131](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L131) | A condition decides whether fastify#default runs |
| 15 | `FASTIFY-014` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 16 | `FASTIFY-014` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 17 | `FASTIFY-014` | [src/app.ts:259](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L259) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/app.ts:260](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L260) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-015` | [src/app.ts:125](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L125) | A condition decides whether fastify#default runs |
| 20 | `FASTIFY-015` | [src/app.ts:131](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L131) | A condition decides whether fastify#default runs |
| 21 | `FASTIFY-015` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 22 | `FASTIFY-015` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 23 | `FASTIFY-015` | [src/app.ts:259](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L259) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-015` | [src/app.ts:260](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L260) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [src/app.ts:78](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L78) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [src/app.ts:113](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L113) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [src/app.ts:125](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L125) | A condition decides whether fastify#default runs |
| 28 | `FASTIFY-016` | [src/app.ts:131](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L131) | A condition decides whether fastify#default runs |
| 29 | `FASTIFY-016` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 30 | `FASTIFY-016` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 31 | `FASTIFY-016` | [src/app.ts:259](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L259) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [src/app.ts:260](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L260) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-020` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 34 | `FASTIFY-020` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 35 | `FASTIFY-021` | [src/app.ts:78](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L78) | Cannot verify fastify#default schema.body |
| 36 | `FASTIFY-021` | [src/app.ts:113](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L113) | Cannot verify fastify#default schema.body |
| 37 | `FASTIFY-021` | [src/app.ts:125](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L125) | A condition decides whether fastify#default runs |
| 38 | `FASTIFY-021` | [src/app.ts:131](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L131) | A condition decides whether fastify#default runs |
| 39 | `FASTIFY-023` | [src/app.ts:169](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L169) | A condition decides whether fastify#default runs |
| 40 | `FASTIFY-023` | [src/app.ts:174](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/app.ts#L174) | A condition decides whether fastify#default runs |
| 41 | `PINO-003` | [src/logger.ts:7](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/logger.ts#L7) | Cannot verify pino#default transport |
| 42 | `PINO-008` | [src/cli.ts:714](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/cli.ts#L714) | A condition decides whether pino#default runs |
| 43 | `PINO-008` | [src/cli.ts:781](https://github.com/cdwv/ReviewPhin/blob/a6731ff23949f5e7792bf3d96dfdfa6139ea4839/src/cli.ts#L781) | A condition decides whether pino#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.2 | 0 | 547 | 0 | 0 |
| `vitest` | 5.0.0 | 0 | 117 | 0 | 0 |
| `fastify` | 5.12.4 | 0 | 5 | 40 | 4 |
| `pino` | 10.3.1 | 0 | 20 | 3 | 15 |
| `astro` | 7.3.2 | 0 | 4 | 0 | 0 |
| **Total** | | **0** | **693** | **43** | **19** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 0 | 2 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 2 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 6 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 8 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 6 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 8 | 0 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 4 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 0 | 2 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 4 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 4 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 3 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 4 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 8 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 4 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 4 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 4 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 62 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 32 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 13 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 125 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 39 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 25 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 340 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@eslint/js`, `@fastify/static`, `@github/copilot-sdk`, `@types/node`, `@typescript/native`, `@vitest/coverage-v8`, `eslint`, `glob`, `globals`, `marked`, `marked-terminal`, `octokit`, `prettier`, `sharp`, `tar`, `tsx`, `typescript`, `typescript-eslint`, `ulidx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cdwv/ReviewPhin.git
cd ReviewPhin
git checkout a6731ff23949f5e7792bf3d96dfdfa6139ea4839
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
