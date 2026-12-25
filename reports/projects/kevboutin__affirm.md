# kevboutin/affirm

The scan reported no problems. 9 of the 186 checks stayed open.

| | |
|---|---|
| Project | [kevboutin/affirm](https://github.com/kevboutin/affirm), "Centralized authentication/authorization services" |
| Commit | [`50d3cb3`](https://github.com/kevboutin/affirm/tree/50d3cb337a1ef84ec377a7f4282836fb38f428ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 186 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 174 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **186** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kevboutin__affirm.csv](kevboutin__affirm.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-018` | [src/createApp.ts:59](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/createApp.ts#L59) | A condition decides whether hono/jwk#jwk runs |
| 2 | `HONO-018` | [src/createApp.ts:65](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/createApp.ts#L65) | A condition decides whether hono/jwk#jwk runs |
| 3 | `HONO-018` | [src/createApp.ts:71](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/createApp.ts#L71) | A condition decides whether hono/jwk#jwk runs |
| 4 | `JOSE-011` | [src/jwt.ts:24](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/jwt.ts#L24) | Unresolved argument of jose#SignJWT |
| 5 | `MONGOOSE-005` | [src/db/index.ts:122](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/db/index.ts#L122) | A condition decides whether mongoose#default.connect runs |
| 6 | `MONGOOSE-012` | [src/db/index.ts:122](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/db/index.ts#L122) | A condition decides whether mongoose#default.connect runs |
| 7 | `MONGOOSE-012` | [src/db/index.ts:138](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/db/index.ts#L138) | Unresolved argument of mongoose#default.connect |
| 8 | `MONGOOSE-012` | [src/db/index.ts:154](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/db/index.ts#L154) | Unresolved argument of mongoose#default.connect |
| 9 | `PINO-003` | [src/middleware/pinoLogger.ts:8](https://github.com/kevboutin/affirm/blob/50d3cb337a1ef84ec377a7f4282836fb38f428ab/src/middleware/pinoLogger.ts#L8) | Cannot verify pino#default transport |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 134 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 22 | 0 | 0 |
| `jose` | 6.2.18 | 0 | 9 | 1 | 0 |
| `mongoose` | 9.13.6 | 0 | 5 | 4 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `hono` | 5.0.1 | 0 | 1 | 3 | 0 |
| **Total** | | **0** | **174** | **9** | **3** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-018`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwk/jwk.ts#L70-L72) | 0 | 1 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 8 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 3 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 15 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 105 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@hono/node-server`, `@hono/zod-openapi`, `@scalar/core`, `@scalar/hono-api-reference`, `@types/bcrypt`, `@types/node`, `@vitest/coverage-v8`, `bcrypt`, `cross-env`, `dotenv`, `dotenv-expand`, `hono-pino`, `hono-rate-limiter`, `lint-staged`, `mongodb-memory-server`, `pino-pretty`, `prettier`, `tsc-alias`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kevboutin/affirm.git
cd affirm
git checkout 50d3cb337a1ef84ec377a7f4282836fb38f428ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
