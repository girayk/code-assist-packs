# Aikon-platform/aiiinotate

The scan reported no problems. 8 of the 15 checks stayed open.

| | |
|---|---|
| Project | [Aikon-platform/aiiinotate](https://github.com/Aikon-platform/aiiinotate), "a fast IIIF-compliant annotation server" |
| Commit | [`89ecbd1`](https://github.com/Aikon-platform/aiiinotate/tree/89ecbd11d6936021f10497721ff49e0899a655bd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **15** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Aikon-platform__aiiinotate.csv](Aikon-platform__aiiinotate.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-011` | [src/app.js:98](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/app.js#L98) | Unresolved argument of fastify#default |
| 2 | `PINO-001` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 3 | `PINO-002` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 4 | `PINO-003` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 5 | `PINO-007` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 6 | `PINO-009` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 7 | `PINO-010` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |
| 8 | `PINO-011` | [src/utils/logger.js:38](https://github.com/Aikon-platform/aiiinotate/blob/89ecbd11d6936021f10497721ff49e0899a655bd/src/utils/logger.js#L38) | A condition decides whether pino#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 10.3.1 | 0 | 3 | 7 | 4 |
| `fastify` | 5.9.0 | 0 | 0 | 1 | 0 |
| **Total** | | **0** | **3** | **8** | **4** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 1 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 1 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 1 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 1 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dotenvx/dotenvx`, `@eslint/css`, `@eslint/js`, `@eslint/json`, `@fastify/ajv-compiler`, `@fastify/cors`, `@fastify/mongodb`, `@fastify/pre-commit`, `@stylistic/eslint-plugin`, `commander`, `eslint`, `globals`, `migrate-mongo`, `mongodb`, `nodemon`, `p-limit`, `pino-pretty`, `svg-path-bbox`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Aikon-platform/aiiinotate.git
cd aiiinotate
git checkout 89ecbd11d6936021f10497721ff49e0899a655bd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
