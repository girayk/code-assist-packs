# Fraga9/NeoleoRuta

The scan reported no problems. 6 of the 26 checks stayed open.

| | |
|---|---|
| Project | [Fraga9/NeoleoRuta](https://github.com/Fraga9/NeoleoRuta) |
| Commit | [`6663bdf`](https://github.com/Fraga9/NeoleoRuta/tree/6663bdff82dfc2a00d6ddac50b67e4d1b4649202) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 26 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **26** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Fraga9__NeoleoRuta.csv](Fraga9__NeoleoRuta.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [seed.ts:10](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/seed.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [src/lib/server/supabaseAdmin.ts:7](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/src/lib/server/supabaseAdmin.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [src/lib/supabaseClient.ts:5](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/src/lib/supabaseClient.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-003` | [seed.ts:10](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/seed.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-003` | [src/lib/server/supabaseAdmin.ts:7](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/src/lib/server/supabaseAdmin.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-003` | [src/lib/supabaseClient.ts:5](https://github.com/Fraga9/NeoleoRuta/blob/6663bdff82dfc2a00d6ddac50b67e4d1b4649202/src/lib/supabaseClient.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@supabase/supabase-js` | 2.98.0 | 0 | 3 | 6 | 0 |
| `ai` | 6.0.116 | 0 | 0 | 0 | 6 |
| `@sveltejs/kit` | 2.53.4 | 0 | 0 | 0 | 5 |
| `zod` | 4.3.6 | 0 | 4 | 0 | 0 |
| `vitest` | 4.1.5 | 0 | 0 | 0 | 2 |
| `svelte` | 5.53.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **6** | **13** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 4 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 4 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.53.4 (rules cover 3.x), `ai` 6.0.116 (rules cover 7.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 4.1.5 (rules cover 5.x).
- **No matching code.** The rules for `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/svelte`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@vitest/ui`, `dotenv`, `maplibre-gl`, `marked`, `supabase`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Fraga9/NeoleoRuta.git
cd NeoleoRuta
git checkout 6663bdff82dfc2a00d6ddac50b67e4d1b4649202
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
