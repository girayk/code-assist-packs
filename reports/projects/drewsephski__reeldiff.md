# drewsephski/reeldiff

The scan reported no problems. 16 of the 112 checks stayed open.

| | |
|---|---|
| Project | [drewsephski/reeldiff](https://github.com/drewsephski/reeldiff) |
| Commit | [`d3bf672`](https://github.com/drewsephski/reeldiff/tree/d3bf67285a5d5b849761d2218d052b4716757df2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 112 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 60 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **112** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [drewsephski__reeldiff.csv](drewsephski__reeldiff.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [.trigger/tmp/build-xj7DBz/chunk-4SVM6RET.mjs:35205](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-4SVM6RET.mjs#L35205) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [.trigger/tmp/build-xj7DBz/chunk-M5TASOQU.mjs:21](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-M5TASOQU.mjs#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [.trigger/tmp/build-xj7DBz/chunk-XY7CG6K6.mjs:18](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-XY7CG6K6.mjs#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-002` | [src/jobs/distribute-video.ts:12](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/distribute-video.ts#L12) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-002` | [src/jobs/generate-video.ts:16](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/generate-video.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-002` | [src/jobs/github-webhook.ts:13](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/github-webhook.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 7 | `SUPABASE-002` | [src/lib/supabase.ts:14](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/lib/supabase.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-002` | [src/lib/supabase.ts:21](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/lib/supabase.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-003` | [.trigger/tmp/build-xj7DBz/chunk-4SVM6RET.mjs:35205](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-4SVM6RET.mjs#L35205) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-003` | [.trigger/tmp/build-xj7DBz/chunk-M5TASOQU.mjs:21](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-M5TASOQU.mjs#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `SUPABASE-003` | [.trigger/tmp/build-xj7DBz/chunk-XY7CG6K6.mjs:18](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/.trigger/tmp/build-xj7DBz/chunk-XY7CG6K6.mjs#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-003` | [src/jobs/distribute-video.ts:12](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/distribute-video.ts#L12) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-003` | [src/jobs/generate-video.ts:16](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/generate-video.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-003` | [src/jobs/github-webhook.ts:13](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/jobs/github-webhook.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-003` | [src/lib/supabase.ts:14](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/lib/supabase.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-003` | [src/lib/supabase.ts:21](https://github.com/drewsephski/reeldiff/blob/d3bf67285a5d5b849761d2218d052b4716757df2/src/lib/supabase.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.5 | 0 | 36 | 0 | 0 |
| `stripe` | 22.0.1 | 0 | 0 | 0 | 26 |
| `@supabase/supabase-js` | 2.103.0 | 0 | 8 | 16 | 0 |
| `zod` | 4.3.6 | 0 | 15 | 0 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `ai` | 6.0.158 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.2.5 | 0 | 1 | 0 | 0 |
| `@clerk/nextjs` | 7.0.12 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **60** | **16** | **36** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 2 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 4 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 4 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 4 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 4 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 4 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 2 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 8 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 8 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 8 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `ai` 6.0.158 (rules cover 7.x), `stripe` 22.0.1 (rules cover 23.x), `vite` 7.3.2 (rules cover 8.x).
- **No matching code.** The rules for `@clerk/nextjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/backend`, `@clerk/clerk-react`, `@eslint/js`, `@openrouter/ai-sdk-provider`, `@remotion/animation-utils`, `@remotion/light-leaks`, `@remotion/player`, `@remotion/renderer`, `@remotion/transitions`, `@stripe/stripe-js`, `@trigger.dev/build`, `@trigger.dev/sdk`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/kv`, `@vercel/node`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fingerprintjs`, `framer-motion`, `globals`, `lucide-react`, `react-router-dom`, `remotion`, `supabase`, `trigger.dev`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/drewsephski/reeldiff.git
cd reeldiff
git checkout d3bf67285a5d5b849761d2218d052b4716757df2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
