# Sebas200702/ai-service

The scan reported no problems. 3 of the 70 checks stayed open.

| | |
|---|---|
| Project | [Sebas200702/ai-service](https://github.com/Sebas200702/ai-service) |
| Commit | [`3e0bb71`](https://github.com/Sebas200702/ai-service/tree/3e0bb716e1ccf5a357b4e488233b37ec3153aa1f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 72 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 70 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 50 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **70** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sebas200702__ai-service.csv](Sebas200702__ai-service.csv).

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
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:50](https://github.com/Sebas200702/ai-service/blob/3e0bb716e1ccf5a357b4e488233b37ec3153aa1f/src/lib/auth.ts#L50) | Cannot verify better-auth#betterAuth secret |
| 2 | `SUPABASE-002` | [src/infra/supabase/client.ts:4](https://github.com/Sebas200702/ai-service/blob/3e0bb716e1ccf5a357b4e488233b37ec3153aa1f/src/infra/supabase/client.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-003` | [src/infra/supabase/client.ts:4](https://github.com/Sebas200702/ai-service/blob/3e0bb716e1ccf5a357b4e488233b37ec3153aa1f/src/infra/supabase/client.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.6 | 0 | 48 | 0 | 0 |
| `elysia` | 1.4.22 | 0 | 0 | 0 | 10 |
| `ai` | 6.0.63 | 0 | 0 | 0 | 6 |
| `@supabase/supabase-js` | 2.99.3 | 0 | 1 | 2 | 0 |
| `better-auth` | 1.5.6 | 0 | 1 | 1 | 1 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `pino` | 10.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **50** | **3** | **17** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 3 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 3 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 10 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 31 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.63 (rules cover 7.x).
- **No matching code.** The rules for `cors`, `pg`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/assemblyai`, `@ai-sdk/cerebras`, `@ai-sdk/cohere`, `@ai-sdk/deepinfra`, `@ai-sdk/elevenlabs`, `@ai-sdk/google`, `@ai-sdk/google-vertex`, `@ai-sdk/groq`, `@ai-sdk/huggingface`, `@ai-sdk/mistral`, `@ai-sdk/openai-compatible`, `@ai-sdk/perplexity`, `@biomejs/biome`, `@bogeychan/elysia-logger`, `@elysiajs/cors`, `@elysiajs/openapi`, `@huggingface/inference`, `@ofoundation/ollm`, `@openrouter/ai-sdk-provider`, `@types/bun`, `@types/cors`, `@types/pg`, `dotenv`, `music-metadata`, `pino-pretty`, `sharp`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sebas200702/ai-service.git
cd ai-service
git checkout 3e0bb716e1ccf5a357b4e488233b37ec3153aa1f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
