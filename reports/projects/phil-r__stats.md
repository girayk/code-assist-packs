# phil-r/stats

The scan reported no problems. 28 of the 87 checks stayed open.

| | |
|---|---|
| Project | [phil-r/stats](https://github.com/phil-r/stats), "Request statistics middleware" |
| Commit | [`da9f672`](https://github.com/phil-r/stats/tree/da9f67208aada22bdf62a26b8e552677983ecdc3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 87 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 37 | The rule does not concern this place or the installed version |
| **Total** | **87** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [phil-r__stats.csv](phil-r__stats.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [tests/node.integration.mjs:29](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/node.integration.mjs#L29) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [tests/node.integration.mjs:40](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/node.integration.mjs#L40) | Unresolved condition argument of express#default |
| 3 | `FASTIFY-006` | [tests/adapters.test.ts:11](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/adapters.test.ts#L11) | Unresolved argument of fastify#default |
| 4 | `FASTIFY-006` | [tests/endpoint-normalizer.test.ts:17](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/endpoint-normalizer.test.ts#L17) | Unresolved argument of fastify#default |
| 5 | `FASTIFY-006` | [tests/frameworks.integration.mjs:48](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L48) | Unresolved argument of fastify#default |
| 6 | `FASTIFY-006` | [tests/frameworks.integration.mjs:49](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L49) | Unresolved argument of fastify#default |
| 7 | `FASTIFY-006` | [tests/types.ts:35](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/types.ts#L35) | Unresolved argument of fastify#default |
| 8 | `FASTIFY-014` | [tests/adapters.test.ts:12](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/adapters.test.ts#L12) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [tests/frameworks.integration.mjs:53](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L53) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [tests/frameworks.integration.mjs:57](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L57) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [tests/frameworks.integration.mjs:60](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L60) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [tests/frameworks.integration.mjs:65](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L65) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [tests/frameworks.integration.mjs:70](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L70) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [tests/frameworks.integration.mjs:87](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L87) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-016` | [tests/adapters.test.ts:12](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/adapters.test.ts#L12) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [tests/frameworks.integration.mjs:53](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L53) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [tests/frameworks.integration.mjs:57](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L57) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [tests/frameworks.integration.mjs:60](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L60) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [tests/frameworks.integration.mjs:65](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L65) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [tests/frameworks.integration.mjs:70](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L70) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [tests/frameworks.integration.mjs:87](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L87) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-021` | [tests/adapters.test.ts:12](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/adapters.test.ts#L12) | Cannot verify fastify#default schema.body |
| 23 | `FASTIFY-021` | [tests/frameworks.integration.mjs:53](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L53) | Cannot verify fastify#default schema.body |
| 24 | `FASTIFY-021` | [tests/frameworks.integration.mjs:57](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L57) | Cannot verify fastify#default schema.body |
| 25 | `FASTIFY-021` | [tests/frameworks.integration.mjs:60](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L60) | Cannot verify fastify#default schema.body |
| 26 | `FASTIFY-021` | [tests/frameworks.integration.mjs:65](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L65) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [tests/frameworks.integration.mjs:70](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L70) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [tests/frameworks.integration.mjs:87](https://github.com/phil-r/stats/blob/da9f67208aada22bdf62a26b8e552677983ecdc3/tests/frameworks.integration.mjs#L87) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.8 | 0 | 14 | 26 | 16 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 18 |
| `express` | 5.3.0 | 0 | 7 | 2 | 1 |
| `hono` | 4.13.18 | 0 | 0 | 0 | 2 |
| `@nestjs/core` | 12.5.0 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.5.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **22** | **28** | **37** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 18 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 2 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 6 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 5 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 4 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 7 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 7 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 7 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.18 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/core`, `@nestjs/platform-fastify`, `elysia`, `express`, `fastify`, `hono`, `rxjs`, so their rules did not run.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/node-server`, `@nestjs/common`, `@nestjs/platform-express`, `@types/bun`, `@types/express`, `@types/node`, `@types/on-headers`, `@types/pretty-time`, `husky`, `on-headers`, `pretty-time`, `reflect-metadata`, `regexparam`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/phil-r/stats.git
cd stats
git checkout da9f67208aada22bdf62a26b8e552677983ecdc3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
