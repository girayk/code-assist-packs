# aemal/nylas-poc

The scan reported no problems. 11 of the 42 checks stayed open.

| | |
|---|---|
| Project | [aemal/nylas-poc](https://github.com/aemal/nylas-poc) |
| Commit | [`5fc68df`](https://github.com/aemal/nylas-poc/tree/5fc68df8a31acdbfcf080623eee1d068de635e96) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 42 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **42** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aemal__nylas-poc.csv](aemal__nylas-poc.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [index.ts:106](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L106) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [index.ts:111](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L111) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [index.ts:130](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L130) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [index.ts:240](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L240) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [index.ts:358](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L358) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-016` | [index.ts:106](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L106) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-016` | [index.ts:111](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L111) | Cannot verify fastify#default bodyLimit |
| 8 | `FASTIFY-016` | [index.ts:130](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L130) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-016` | [index.ts:240](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L240) | Cannot verify fastify#default bodyLimit |
| 10 | `FASTIFY-016` | [index.ts:358](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L358) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-021` | [index.ts:111](https://github.com/aemal/nylas-poc/blob/5fc68df8a31acdbfcf080623eee1d068de635e96/index.ts#L111) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.3.0 | 0 | 8 | 11 | 11 |
| `axios` | 1.8.4 | 0 | 7 | 0 | 5 |
| **Total** | | **0** | **15** | **11** | **16** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 5 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 5 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 2 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@types/bun`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aemal/nylas-poc.git
cd nylas-poc
git checkout 5fc68df8a31acdbfcf080623eee1d068de635e96
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
