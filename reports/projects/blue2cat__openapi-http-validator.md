# blue2cat/openapi-http-validator

The scan reported no problems. 6 of the 307 checks stayed open.

| | |
|---|---|
| Project | [blue2cat/openapi-http-validator](https://github.com/blue2cat/openapi-http-validator), "Validate HTTP requests and responses against OpenAPI 3.0 and 3.1 in Express, Hono and Fetch applications." |
| Commit | [`7732370`](https://github.com/blue2cat/openapi-http-validator/tree/7732370f7077ed99fc0431d462844983cd3f89c1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 148 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 307 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 296 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **307** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blue2cat__openapi-http-validator.csv](blue2cat__openapi-http-validator.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `EXPRESS-005` | [test/express-response.test.ts:70](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/express-response.test.ts#L70) | Unresolved argument of express#default |
| 2 | `EXPRESS-005` | [test/lifecycle.test.ts:88](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/lifecycle.test.ts#L88) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [test/lifecycle.test.ts:177](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/lifecycle.test.ts#L177) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [test/lifecycle.test.ts:361](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/lifecycle.test.ts#L361) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-022` | [test/lifecycle.test.ts:178](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/lifecycle.test.ts#L178) | Unresolved argument of express#default.Router |
| 6 | `SUPERTEST-001` | [test/parity/runners/express-app.ts:257](https://github.com/blue2cat/openapi-http-validator/blob/7732370f7077ed99fc0431d462844983cd3f89c1/test/parity/runners/express-app.ts#L257) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 265 | 1 | 0 |
| `express` | 5.3.0 | 0 | 26 | 5 | 5 |
| `vitest` | 5.1.2 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **296** | **6** | **5** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 18 | 4 | 1 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 7 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 28 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 131 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 54 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 51 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@types/cookie-parser`, `@types/express`, `@types/express4`, `@types/node`, `@types/supertest`, `ajv`, `ajv-draft-04`, `ajv-formats`, `express-openapi-validator`, `express4`, `fast-uri`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `publint`, `tsdown`, `tsrs`, `typescript`, `typescript-5.0`, `vitepress`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blue2cat/openapi-http-validator.git
cd openapi-http-validator
git checkout 7732370f7077ed99fc0431d462844983cd3f89c1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
