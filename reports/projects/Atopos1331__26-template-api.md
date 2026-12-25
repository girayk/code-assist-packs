# Atopos1331/26-template-api

The scan reported no problems.

| | |
|---|---|
| Project | [Atopos1331/26-template-api](https://github.com/Atopos1331/26-template-api), "A simple, singular Fastify + TypeScript + MongoDB service template for USThing, running on Bun." |
| Commit | [`8edfaa7`](https://github.com/Atopos1331/26-template-api/tree/8edfaa76cd1fdaa05efb308a89d24c368c277168) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 99 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Atopos1331__26-template-api.csv](Atopos1331__26-template-api.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.4 | 0 | 17 | 0 | 0 |
| **Total** | | **0** | **17** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fastify/autoload`, `@fastify/cors`, `@fastify/mongodb`, `@fastify/sensible`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@js-temporal/polyfill`, `@scalar/fastify-api-reference`, `@types/bun`, `ajv`, `cheerio`, `fastify-cli`, `fastify-plugin`, `highs`, `ical.js`, `mongodb`, `mongodb-memory-server`, `typebox`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Atopos1331/26-template-api.git
cd 26-template-api
git checkout 8edfaa76cd1fdaa05efb308a89d24c368c277168
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
