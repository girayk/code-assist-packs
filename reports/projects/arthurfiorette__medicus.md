# arthurfiorette/medicus

The scan reported no problems. 3 of the 24 checks stayed open.

| | |
|---|---|
| Project | [arthurfiorette/medicus](https://github.com/arthurfiorette/medicus), "Flexible, framework-agnostic health check library for Node.js and TypeScript. Liveness and readiness checks with popular server integrations." |
| Commit | [`36747a3`](https://github.com/arthurfiorette/medicus/tree/36747a3fcb5902f3f66f3ec20666729c66458310) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 35 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 24 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **24** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [arthurfiorette__medicus.csv](arthurfiorette__medicus.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-022` | [test/integrations/express.test.ts:29](https://github.com/arthurfiorette/medicus/blob/36747a3fcb5902f3f66f3ec20666729c66458310/test/integrations/express.test.ts#L29) | Unresolved argument of express#default |
| 2 | `EXPRESS-022` | [test/integrations/express.test.ts:54](https://github.com/arthurfiorette/medicus/blob/36747a3fcb5902f3f66f3ec20666729c66458310/test/integrations/express.test.ts#L54) | Unresolved argument of express#default |
| 3 | `EXPRESS-022` | [test/integrations/express.test.ts:74](https://github.com/arthurfiorette/medicus/blob/36747a3fcb5902f3f66f3ec20666729c66458310/test/integrations/express.test.ts#L74) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.8 | 0 | 9 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 0 | 4 |
| `express` | 5.3.0 | 0 | 2 | 3 | 0 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 2 |
| `hono` | 5.0.3 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **15** | **3** | **6** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 3 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 9 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arthurfiorette/biomejs-config`, `@biomejs/biome`, `@fastify/under-pressure`, `@nolebase/vitepress-plugin-og-image`, `@shikijs/vitepress-twoslash`, `@sinclair/typebox`, `@tanstack/react-start`, `@types/express`, `@types/node`, `c8`, `close-with-grace`, `h3`, `husky`, `tslib`, `tsx`, `typescript`, `vitepress`, `vitepress-plugin-llms`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/arthurfiorette/medicus.git
cd medicus
git checkout 36747a3fcb5902f3f66f3ec20666729c66458310
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
