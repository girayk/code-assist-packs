# Eyevinn/srt-whip-gateway

The scan reported no problems. 3 of the 6 checks stayed open.

| | |
|---|---|
| Project | [Eyevinn/srt-whip-gateway](https://github.com/Eyevinn/srt-whip-gateway), "SRT WHIP Gateway Service" |
| Commit | [`48b216d`](https://github.com/Eyevinn/srt-whip-gateway/tree/48b216df32b5ee755380076e7213bd17816ebb36) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Eyevinn__srt-whip-gateway.csv](Eyevinn__srt-whip-gateway.csv).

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
| 1 | `FASTIFY-014` | [src/server.ts:21](https://github.com/Eyevinn/srt-whip-gateway/blob/48b216df32b5ee755380076e7213bd17816ebb36/src/server.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-016` | [src/server.ts:21](https://github.com/Eyevinn/srt-whip-gateway/blob/48b216df32b5ee755380076e7213bd17816ebb36/src/server.ts#L21) | Cannot verify fastify#default bodyLimit |
| 3 | `FASTIFY-021` | [src/server.ts:21](https://github.com/Eyevinn/srt-whip-gateway/blob/48b216df32b5ee755380076e7213bd17816ebb36/src/server.ts#L21) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.3 | 0 | 1 | 3 | 2 |
| **Total** | | **0** | **1** | **3** | **2** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cors`, `@fastify/static`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@types/jest`, `@types/node`, `@typescript-eslint/eslint-plugin`, `eslint`, `eslint-config-prettier`, `jest`, `mock-spawn`, `parcel`, `prettier`, `ts-jest`, `tsc-watch`, `typebox`, `typescript`, `typescript-eslint`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Eyevinn/srt-whip-gateway.git
cd srt-whip-gateway
git checkout 48b216df32b5ee755380076e7213bd17816ebb36
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
