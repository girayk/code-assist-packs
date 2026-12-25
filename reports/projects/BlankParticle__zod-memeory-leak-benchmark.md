# BlankParticle/zod-memeory-leak-benchmark

The scan reported no problems. 13 of the 13 checks stayed open.

| | |
|---|---|
| Project | [BlankParticle/zod-memeory-leak-benchmark](https://github.com/BlankParticle/zod-memeory-leak-benchmark) |
| Commit | [`c106b22`](https://github.com/BlankParticle/zod-memeory-leak-benchmark/tree/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BlankParticle__zod-memeory-leak-benchmark.csv](BlankParticle__zod-memeory-leak-benchmark.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/valibot.ts:4](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L4) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-007` | [src/valibot.ts:11](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L11) | A condition decides whether valibot#pipe runs |
| 3 | `VALIBOT-007` | [src/valibot.ts:27](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L27) | A condition decides whether valibot#pipe runs |
| 4 | `VALIBOT-008` | [src/valibot.ts:11](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L11) | A condition decides whether valibot#pipe runs |
| 5 | `VALIBOT-008` | [src/valibot.ts:27](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L27) | A condition decides whether valibot#pipe runs |
| 6 | `VALIBOT-016` | [src/valibot.ts:12](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L12) | A condition decides whether valibot#object runs |
| 7 | `VALIBOT-016` | [src/valibot.ts:28](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/valibot.ts#L28) | A condition decides whether valibot#object runs |
| 8 | `ZOD-028` | [src/zod.ts:11](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L11) | A condition decides whether zod/v4#z.object runs |
| 9 | `ZOD-028` | [src/zod.ts:26](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L26) | A condition decides whether zod/v4#z.object runs |
| 10 | `ZOD-056` | [src/zod.ts:13](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L13) | A condition decides whether zod/v4#z.string runs |
| 11 | `ZOD-056` | [src/zod.ts:14](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L14) | A condition decides whether zod/v4#z.number runs |
| 12 | `ZOD-056` | [src/zod.ts:28](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L28) | A condition decides whether zod/v4#z.string runs |
| 13 | `ZOD-056` | [src/zod.ts:29](https://github.com/BlankParticle/zod-memeory-leak-benchmark/blob/c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f/src/zod.ts#L29) | A condition decides whether zod/v4#z.number runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 0 | 7 | 0 |
| `zod` | 4.1.6 | 0 | 0 | 6 | 0 |
| **Total** | | **0** | **0** | **13** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 0 | 2 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 2 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `dax-sh`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BlankParticle/zod-memeory-leak-benchmark.git
cd zod-memeory-leak-benchmark
git checkout c106b2230a92553ba6ecaeeb5c83dd3bed0e2e8f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
