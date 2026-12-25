# farshed/sage

The scan reported no problems.

| | |
|---|---|
| Project | [farshed/sage](https://github.com/farshed/sage) |
| Commit | [`56f6ca0`](https://github.com/farshed/sage/tree/56f6ca01a0092f1150638c0c6e49da63696ed759) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [farshed__sage.csv](farshed__sage.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ai` | 4.1.28 | 0 | 0 | 0 | 1 |
| `elysia` | 1.2.12 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **0** | **0** | **2** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 1 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 4.1.28 (rules cover 7.x).
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/deepseek`, `@ai-sdk/openai`, `@ai-sdk/togetherai`, `@types/bun`, `ollama-ai-provider`, `open`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/farshed/sage.git
cd sage
git checkout 56f6ca01a0092f1150638c0c6e49da63696ed759
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
