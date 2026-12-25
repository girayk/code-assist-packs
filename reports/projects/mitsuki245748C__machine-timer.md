# mitsuki245748C/machine-timer

The scan reported no problems. 40 of the 512 checks stayed open.

| | |
|---|---|
| Project | [mitsuki245748C/machine-timer](https://github.com/mitsuki245748C/machine-timer) |
| Commit | [`4ac8046`](https://github.com/mitsuki245748C/machine-timer/tree/4ac80463588f9b32da4c4de870ece2506a12e7ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 512 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 154 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 318 | The rule does not concern this place or the installed version |
| **Total** | **512** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mitsuki245748C__machine-timer.csv](mitsuki245748C__machine-timer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 17 | Another function builds it. |
| The call cannot be followed | 17 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/admin/qr/page.tsx:1](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/admin/qr/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/layout.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-HANDLER-001` | [app/api/admin/usage/route.ts:42](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/usage/route.ts#L42) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [app/api/admin/users/route.ts:9](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/users/route.ts#L9) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [app/api/admin/users/route.ts:29](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/users/route.ts#L29) | Unresolved result flow for PATCH |
| 6 | `NEXT-HANDLER-001` | [app/api/cron/notify-deadline/route.ts:21](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/cron/notify-deadline/route.ts#L21) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/exercises/route.ts:4](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/exercises/route.ts#L4) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/machines/route.ts:15](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/machines/route.ts#L15) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [app/api/me/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/me/route.ts#L7) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/records/adjacent/route.ts:8](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/adjacent/route.ts#L8) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/records/exercises/route.ts:6](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/exercises/route.ts#L6) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/records/history/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/history/route.ts#L7) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/records/latest/route.ts:8](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/latest/route.ts#L8) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/records/route.ts:9](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/route.ts#L9) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/records/route.ts:32](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/route.ts#L32) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/records/sessions/route.ts:13](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/sessions/route.ts#L13) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/stopwatch/route.ts:266](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/stopwatch/route.ts#L266) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/stopwatch/route.ts:275](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/stopwatch/route.ts#L275) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/auth/callback/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/auth/callback/route.ts#L7) | Unresolved result flow for GET |
| 20 | `NEXT-ISR-001` | [app/api/admin/usage/route.ts:42](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/usage/route.ts#L42) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [app/api/admin/users/route.ts:9](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/users/route.ts#L9) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [app/api/admin/users/route.ts:29](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/admin/users/route.ts#L29) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [app/api/cron/notify-deadline/route.ts:21](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/cron/notify-deadline/route.ts#L21) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [app/api/exercises/route.ts:4](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/exercises/route.ts#L4) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [app/api/machines/route.ts:15](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/machines/route.ts#L15) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [app/api/me/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/me/route.ts#L7) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/records/adjacent/route.ts:8](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/adjacent/route.ts#L8) | Unsupported invocation expression |
| 28 | `NEXT-ISR-001` | [app/api/records/exercises/route.ts:6](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/exercises/route.ts#L6) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [app/api/records/history/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/history/route.ts#L7) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [app/api/records/latest/route.ts:8](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/latest/route.ts#L8) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [app/api/records/route.ts:9](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/route.ts#L9) | Unresolved invocation target |
| 32 | `NEXT-ISR-001` | [app/api/records/route.ts:32](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/route.ts#L32) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [app/api/records/sessions/route.ts:13](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/records/sessions/route.ts#L13) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [app/api/stopwatch/route.ts:266](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/stopwatch/route.ts#L266) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [app/api/stopwatch/route.ts:275](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/api/stopwatch/route.ts#L275) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [app/auth/callback/route.ts:7](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/auth/callback/route.ts#L7) | Unresolved invocation target |
| 37 | `NEXT-RSC-001` | [app/admin/qr/page.tsx:1](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/admin/qr/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/app/layout.tsx#L1) | Unresolved nested view calls |
| 39 | `SUPABASE-002` | [lib/supabase/server.ts:49](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/lib/supabase/server.ts#L49) | Unresolved argument of @supabase/supabase-js#createClient |
| 40 | `SUPABASE-003` | [lib/supabase/server.ts:49](https://github.com/mitsuki245748C/machine-timer/blob/4ac80463588f9b32da4c4de870ece2506a12e7ab/lib/supabase/server.ts#L49) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 104 | 38 | 314 |
| `react` | 19.2.8 | 0 | 44 | 0 | 0 |
| `nodemailer` | 10.2.1 | 0 | 5 | 0 | 4 |
| `@supabase/supabase-js` | 2.116.0 | 0 | 1 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **154** | **40** | **318** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 118 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 23 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 118 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 2 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 17 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 17 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 12 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 34 | 2 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 24 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/node`, `@types/nodemailer`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `lucide-react`, `qrcode`, `react-day-picker`, `shadcn`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mitsuki245748C/machine-timer.git
cd machine-timer
git checkout 4ac80463588f9b32da4c4de870ece2506a12e7ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
