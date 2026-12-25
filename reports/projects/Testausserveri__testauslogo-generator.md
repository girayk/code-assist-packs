# Testausserveri/testauslogo-generator

The scan reported no problems. 4 of the 10 checks stayed open.

| | |
|---|---|
| Project | [Testausserveri/testauslogo-generator](https://github.com/Testausserveri/testauslogo-generator) |
| Commit | [`26ad9b8`](https://github.com/Testausserveri/testauslogo-generator/tree/26ad9b886e9051b60a8cb2113237cf7903349e1b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Testausserveri__testauslogo-generator.csv](Testausserveri__testauslogo-generator.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [server.ts:180](https://github.com/Testausserveri/testauslogo-generator/blob/26ad9b886e9051b60a8cb2113237cf7903349e1b/server.ts#L180) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [server.ts:181](https://github.com/Testausserveri/testauslogo-generator/blob/26ad9b886e9051b60a8cb2113237cf7903349e1b/server.ts#L181) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [server.ts:180](https://github.com/Testausserveri/testauslogo-generator/blob/26ad9b886e9051b60a8cb2113237cf7903349e1b/server.ts#L180) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [server.ts:181](https://github.com/Testausserveri/testauslogo-generator/blob/26ad9b886e9051b60a8cb2113237cf7903349e1b/server.ts#L181) | Cannot verify fastify#default bodyLimit |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.6 | 0 | 2 | 4 | 4 |
| **Total** | | **0** | **2** | **4** | **4** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/text-to-svg`, `sharp`, `text-to-svg`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Testausserveri/testauslogo-generator.git
cd testauslogo-generator
git checkout 26ad9b886e9051b60a8cb2113237cf7903349e1b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
