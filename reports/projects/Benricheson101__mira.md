# Benricheson101/mira

The scan reported no problems. 4 of the 32 checks stayed open.

| | |
|---|---|
| Project | [Benricheson101/mira](https://github.com/Benricheson101/mira) |
| Commit | [`6a86a67`](https://github.com/Benricheson101/mira/tree/6a86a677c85c842045fabf9161681b3784d63575) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 32 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **32** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Benricheson101__mira.csv](Benricheson101__mira.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAI-002` | [src/ai.ts:93](https://github.com/Benricheson101/mira/blob/6a86a677c85c842045fabf9161681b3784d63575/src/ai.ts#L93) | A condition decides whether openai#OpenAI runs |
| 2 | `OPENAI-003` | [src/ai.ts:93](https://github.com/Benricheson101/mira/blob/6a86a677c85c842045fabf9161681b3784d63575/src/ai.ts#L93) | A condition decides whether openai#OpenAI runs |
| 3 | `OPENAI-009` | [scripts/synthidCheck.ts:22](https://github.com/Benricheson101/mira/blob/6a86a677c85c842045fabf9161681b3784d63575/scripts/synthidCheck.ts#L22) | Unresolved argument of openai#toStreamingFile |
| 4 | `OPENAI-009` | [src/tools/synthid.ts:48](https://github.com/Benricheson101/mira/blob/6a86a677c85c842045fabf9161681b3784d63575/src/tools/synthid.ts#L48) | Unresolved argument of openai#toStreamingFile |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.6 | 0 | 14 | 0 | 0 |
| `ai` | 6.0.146 | 0 | 0 | 0 | 12 |
| `openai` | 7.71.0 | 0 | 2 | 4 | 0 |
| **Total** | | **0** | **16** | **4** | **12** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 3 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 7 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 1 | 0 |
| [`OPENAI-009`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/uploads.ts#L63-L70) | 0 | 0 | 2 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.146 (rules cover 7.x).
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@benricheson101/util`, `@biomejs/biome`, `@openrouter/ai-sdk-provider`, `@openrouter/sdk`, `@types/json-schema`, `@types/node`, `ai-sdk-ollama`, `discord.js`, `mathjs`, `sqlite-vec`, `toml`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Benricheson101/mira.git
cd mira
git checkout 6a86a677c85c842045fabf9161681b3784d63575
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
