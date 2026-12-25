# BeastMasterGrinder/Qalb

The scan reported no problems. 29 of the 204 checks stayed open.

| | |
|---|---|
| Project | [BeastMasterGrinder/Qalb](https://github.com/BeastMasterGrinder/Qalb) |
| Commit | [`ba51b32`](https://github.com/BeastMasterGrinder/Qalb/tree/ba51b320ef161b94c9fdc495a7107964fc8df09b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 160 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 204 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 154 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **204** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BeastMasterGrinder__Qalb.csv](BeastMasterGrinder__Qalb.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/blog/AnimateBlogCard.tsx:26](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/blog/AnimateBlogCard.tsx#L26) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/blog/slug/AnimateBlogContent.tsx:48](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/blog/slug/AnimateBlogContent.tsx#L48) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/blog/slug/BlogContent.tsx:41](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/blog/slug/BlogContent.tsx#L41) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/chat/custom-textarea.tsx:162](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/chat/custom-textarea.tsx#L162) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [components/chat/custom-textarea.tsx:164](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/chat/custom-textarea.tsx#L164) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-009` | [lib/utils.ts:80](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/lib/utils.ts#L80) | Unresolved argument of date-fns#parseISO |
| 7 | `DATEFNS-015` | [components/journal/journal-card.tsx:42](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/journal/journal-card.tsx#L42) | Unresolved argument of date-fns#formatDistanceToNow |
| 8 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 9 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 10 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration field distDir |
| 11 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration field distDir |
| 12 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration field basePath |
| 13 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration field basePath |
| 14 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration combination |
| 15 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration combination |
| 16 | `NEXT-IMAGE-001` | [app/mdx-components.js:131](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/app/mdx-components.js#L131) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [components/lanterns/ThemeLanterns.tsx:103](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/lanterns/ThemeLanterns.tsx#L103) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [components/lanterns/ThemeLanterns.tsx:128](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/lanterns/ThemeLanterns.tsx#L128) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [components/lanterns/ThemeLanterns.tsx:153](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/lanterns/ThemeLanterns.tsx#L153) | Cannot verify next/image#default width, height |
| 20 | `NEXT-LINK-001` | [app/mdx-components.js:57](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/app/mdx-components.js#L57) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LINK-001` | [components/navbar/menu-items.tsx:65](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/components/navbar/menu-items.tsx#L65) | Cannot verify next/link#default href, as |
| 22 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration combination |
| 23 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration combination |
| 24 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration field target |
| 25 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration field target |
| 26 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 27 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 28 | `SUPABASE-002` | [utils/supabase/auth.ts:14](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/utils/supabase/auth.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |
| 29 | `SUPABASE-003` | [utils/supabase/auth.ts:14](https://github.com/BeastMasterGrinder/Qalb/blob/ba51b320ef161b94c9fdc495a7107964fc8df09b/utils/supabase/auth.ts#L14) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.5 | 0 | 104 | 0 | 0 |
| `next` | 16.2.4 | 0 | 34 | 20 | 3 |
| `axios` | 1.15.2 | 0 | 14 | 0 | 6 |
| `date-fns` | 4.1.0 | 0 | 1 | 7 | 0 |
| `stripe` | 18.5.0 | 0 | 0 | 0 | 7 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 5 |
| `@supabase/supabase-js` | 2.104.1 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.2.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **154** | **29** | **21** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 5 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 8 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 3 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 26 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 44 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 27 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 18.5.0 (rules cover 23.x), `tailwindcss` 3.4.17 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `@next/third-parties`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@stripe/stripe-js`, `@supabase/ssr`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `eslint-config-next`, `eslint-config-prettier`, `framer-motion`, `lucide-react`, `moment`, `motion`, `next-mdx-remote`, `next-themes`, `postcss`, `posthog-js`, `prettier`, `primereact`, `react-showdown`, `sqlite3`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BeastMasterGrinder/Qalb.git
cd Qalb
git checkout ba51b320ef161b94c9fdc495a7107964fc8df09b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
