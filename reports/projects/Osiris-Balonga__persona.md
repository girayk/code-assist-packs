# Osiris-Balonga/persona

The scan reported no problems. 63 of the 160 checks stayed open.

| | |
|---|---|
| Project | [Osiris-Balonga/persona](https://github.com/Osiris-Balonga/persona) |
| Commit | [`7417e2f`](https://github.com/Osiris-Balonga/persona/tree/7417e2f642cf7a9c01069c8b8f50e4718ce678c6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 211 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 160 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 63 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 53 | The rule does not concern this place or the installed version |
| **Total** | **160** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Osiris-Balonga__persona.csv](Osiris-Balonga__persona.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 63 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **63** | |

<details>
<summary>All 63 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/app.ts:163](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/app.ts#L163) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/review/server.ts:37](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L37) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/review/server.ts:38](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L38) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/review/server.ts:39](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L39) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/review/server.ts:40](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L40) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/review/server.ts:41](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L41) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/review/server.ts:42](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L42) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/review/server.ts:43](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L43) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/review/server.ts:44](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L44) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/review/server.ts:45](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L45) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/review/server.ts:46](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L46) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [src/review/server.ts:47](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L47) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [src/review/server.ts:51](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L51) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [src/review/server.ts:60](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L60) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [src/review/server.ts:64](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L64) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/review/server.ts:68](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L68) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [src/review/server.ts:72](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L72) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/review/server.ts:76](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L76) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [src/review/server.ts:80](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L80) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [src/review/server.ts:84](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L84) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-014` | [test/fixtures/shutdown-server.ts:5](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/fixtures/shutdown-server.ts#L5) | Cannot verify fastify#default handlerTimeout |
| 22 | `FASTIFY-014` | [test/integration/public-guardrails.test.ts:24](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/public-guardrails.test.ts#L24) | Cannot verify fastify#default handlerTimeout |
| 23 | `FASTIFY-014` | [test/integration/public-guardrails.test.ts:25](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/public-guardrails.test.ts#L25) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-014` | [test/integration/shutdown.test.ts:13](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/shutdown.test.ts#L13) | Cannot verify fastify#default handlerTimeout |
| 25 | `FASTIFY-016` | [src/app.ts:163](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/app.ts#L163) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [src/review/server.ts:37](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L37) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [src/review/server.ts:38](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L38) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [src/review/server.ts:39](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L39) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [src/review/server.ts:40](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L40) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-016` | [src/review/server.ts:41](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L41) | Cannot verify fastify#default bodyLimit |
| 31 | `FASTIFY-016` | [src/review/server.ts:42](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L42) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [src/review/server.ts:43](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L43) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-016` | [src/review/server.ts:44](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L44) | Cannot verify fastify#default bodyLimit |
| 34 | `FASTIFY-016` | [src/review/server.ts:45](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L45) | Cannot verify fastify#default bodyLimit |
| 35 | `FASTIFY-016` | [src/review/server.ts:46](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L46) | Cannot verify fastify#default bodyLimit |
| 36 | `FASTIFY-016` | [src/review/server.ts:47](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L47) | Cannot verify fastify#default bodyLimit |
| 37 | `FASTIFY-016` | [src/review/server.ts:51](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L51) | Cannot verify fastify#default bodyLimit |
| 38 | `FASTIFY-016` | [src/review/server.ts:60](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L60) | Cannot verify fastify#default bodyLimit |
| 39 | `FASTIFY-016` | [src/review/server.ts:64](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L64) | Cannot verify fastify#default bodyLimit |
| 40 | `FASTIFY-016` | [src/review/server.ts:68](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L68) | Cannot verify fastify#default bodyLimit |
| 41 | `FASTIFY-016` | [src/review/server.ts:72](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L72) | Cannot verify fastify#default bodyLimit |
| 42 | `FASTIFY-016` | [src/review/server.ts:76](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L76) | Cannot verify fastify#default bodyLimit |
| 43 | `FASTIFY-016` | [src/review/server.ts:80](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L80) | Cannot verify fastify#default bodyLimit |
| 44 | `FASTIFY-016` | [src/review/server.ts:84](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L84) | Cannot verify fastify#default bodyLimit |
| 45 | `FASTIFY-016` | [test/fixtures/shutdown-server.ts:5](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/fixtures/shutdown-server.ts#L5) | Cannot verify fastify#default bodyLimit |
| 46 | `FASTIFY-016` | [test/integration/public-guardrails.test.ts:24](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/public-guardrails.test.ts#L24) | Cannot verify fastify#default bodyLimit |
| 47 | `FASTIFY-016` | [test/integration/public-guardrails.test.ts:25](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/public-guardrails.test.ts#L25) | Cannot verify fastify#default bodyLimit |
| 48 | `FASTIFY-016` | [test/integration/shutdown.test.ts:13](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/shutdown.test.ts#L13) | Cannot verify fastify#default bodyLimit |
| 49 | `FASTIFY-021` | [src/app.ts:163](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/app.ts#L163) | Cannot verify fastify#default schema.body |
| 50 | `FASTIFY-021` | [src/review/server.ts:37](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L37) | Cannot verify fastify#default schema.body |
| 51 | `FASTIFY-021` | [src/review/server.ts:38](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L38) | Cannot verify fastify#default schema.body |
| 52 | `FASTIFY-021` | [src/review/server.ts:39](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L39) | Cannot verify fastify#default schema.body |
| 53 | `FASTIFY-021` | [src/review/server.ts:40](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L40) | Cannot verify fastify#default schema.body |
| 54 | `FASTIFY-021` | [src/review/server.ts:41](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L41) | Cannot verify fastify#default schema.body |
| 55 | `FASTIFY-021` | [src/review/server.ts:42](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L42) | Cannot verify fastify#default schema.body |
| 56 | `FASTIFY-021` | [src/review/server.ts:43](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L43) | Cannot verify fastify#default schema.body |
| 57 | `FASTIFY-021` | [src/review/server.ts:44](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L44) | Cannot verify fastify#default schema.body |
| 58 | `FASTIFY-021` | [src/review/server.ts:45](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L45) | Cannot verify fastify#default schema.body |
| 59 | `FASTIFY-021` | [src/review/server.ts:46](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L46) | Cannot verify fastify#default schema.body |
| 60 | `FASTIFY-021` | [src/review/server.ts:47](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/src/review/server.ts#L47) | Cannot verify fastify#default schema.body |
| 61 | `FASTIFY-021` | [test/fixtures/shutdown-server.ts:5](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/fixtures/shutdown-server.ts#L5) | Cannot verify fastify#default schema.body |
| 62 | `FASTIFY-021` | [test/integration/public-guardrails.test.ts:25](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/public-guardrails.test.ts#L25) | Cannot verify fastify#default schema.body |
| 63 | `FASTIFY-021` | [test/integration/shutdown.test.ts:13](https://github.com/Osiris-Balonga/persona/blob/7417e2f642cf7a9c01069c8b8f50e4718ce678c6/test/integration/shutdown.test.ts#L13) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.5 | 0 | 30 | 63 | 53 |
| `vitest` | 5.0.1 | 0 | 14 | 0 | 0 |
| **Total** | | **0** | **44** | **63** | **53** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 9 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 9 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 26 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 24 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 26 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 24 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 15 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@faker-js/faker`, `@fastify/cors`, `@fastify/rate-limit`, `@fastify/type-provider-typebox`, `@types/node`, `esbuild`, `fflate`, `iso-3166`, `libphonenumber-js`, `miniflare`, `sharp`, `tsx`, `typebox`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Osiris-Balonga/persona.git
cd persona
git checkout 7417e2f642cf7a9c01069c8b8f50e4718ce678c6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
