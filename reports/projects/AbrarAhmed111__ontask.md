# AbrarAhmed111/ontask

The scan reported no problems. 37 of the 2,382 checks stayed open.

| | |
|---|---|
| Project | [AbrarAhmed111/ontask](https://github.com/AbrarAhmed111/ontask) |
| Commit | [`2c7aeb6`](https://github.com/AbrarAhmed111/ontask/tree/2c7aeb6261c298a08aa4ccc436cd892f52e4e848) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 423 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,382 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 139 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,206 | The rule does not concern this place or the installed version |
| **Total** | **2,382** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AbrarAhmed111__ontask.csv](AbrarAhmed111__ontask.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 22 | Another function builds it. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/lib/supabase/server.ts:49](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/supabase/server.ts#L49) | Unresolved use server contract |
| 2 | `NEXT-HANDLER-001` | [src/app/api/cron/daily-reports/route.ts:157](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/cron/daily-reports/route.ts#L157) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/cron/development-reconcile/route.ts:38](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/cron/development-reconcile/route.ts#L38) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/callback/route.ts:39](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/callback/route.ts#L39) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/disconnect/route.ts:10](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/disconnect/route.ts#L10) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/install/route.ts:24](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/install/route.ts#L24) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/installation/route.ts:12](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/installation/route.ts#L12) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/reconcile/route.ts:16](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/reconcile/route.ts#L16) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/repositories/route.ts:57](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/repositories/route.ts#L57) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/repositories/route.ts:88](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/repositories/route.ts#L88) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/integrations/github/webhook/route.ts:13](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/github/webhook/route.ts#L13) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/channels/route.ts:6](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/channels/route.ts#L6) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/disconnect/route.ts:5](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/disconnect/route.ts#L5) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/dispatch/route.ts:4](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/dispatch/route.ts#L4) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/oauth/authorize/route.ts:4](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/oauth/authorize/route.ts#L4) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/oauth/callback/route.ts:6](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/oauth/callback/route.ts#L6) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/settings/route.ts:5](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/settings/route.ts#L5) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/integrations/slack/status/route.ts:4](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/integrations/slack/status/route.ts#L4) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/workspace-insights/route.ts:62](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/workspace-insights/route.ts#L62) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/workspace-invitations/send-email/route.ts:12](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/workspace-invitations/send-email/route.ts#L12) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/workspace-live-comments/route.ts:39](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/workspace-live-comments/route.ts#L39) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/workspace-summaries/generate/route.ts:19](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/app/api/workspace-summaries/generate/route.ts#L19) | Unresolved result flow for POST |
| 23 | `NEXT-IMAGE-001` | [src/components/development/WorkspaceDevelopmentSection.tsx:60](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/development/WorkspaceDevelopmentSection.tsx#L60) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [src/components/layout/Footer.tsx:12](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/layout/Footer.tsx#L12) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [src/components/layout/Header.tsx:47](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/layout/Header.tsx#L47) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [src/components/settings/GithubIntegrationCard.tsx:46](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/settings/GithubIntegrationCard.tsx#L46) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [src/components/settings/SlackIntegrationCard.tsx:73](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/settings/SlackIntegrationCard.tsx#L73) | Cannot verify next/image#default width, height |
| 28 | `NEXT-LINK-001` | [src/components/development/WorkspaceDevelopmentSection.tsx:135](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/development/WorkspaceDevelopmentSection.tsx#L135) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [src/components/events/EventDetail.tsx:172](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/events/EventDetail.tsx#L172) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [src/components/events/UpcomingEventCard.tsx:85](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/events/UpcomingEventCard.tsx#L85) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [src/components/layout/Header.tsx:46](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/layout/Header.tsx#L46) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [src/components/notifications/NotificationPanel.tsx:150](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/components/notifications/NotificationPanel.tsx#L150) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [src/lib/toast.tsx:49](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/toast.tsx#L49) | Cannot verify next/link#default href, as |
| 34 | `NODEMAILER-009` | [src/lib/email/mailer.ts:11](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/email/mailer.ts#L11) | Cannot verify nodemailer#default.createTransport secure |
| 35 | `RTK-009` | [src/lib/redux/workspaceCacheSlice.ts:49](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/redux/workspaceCacheSlice.ts#L49) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 36 | `SUPABASE-002` | [src/lib/supabase/service.ts:20](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/supabase/service.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 37 | `SUPABASE-003` | [src/lib/supabase/service.ts:20](https://github.com/AbrarAhmed111/ontask/blob/2c7aeb6261c298a08aa4ccc436cd892f52e4e848/src/lib/supabase/service.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.0.7 | 0 | 127 | 33 | 1,659 |
| `react` | 18.3.1 | 0 | 0 | 0 | 444 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 98 |
| `@reduxjs/toolkit` | 2.12.0 | 0 | 8 | 1 | 0 |
| `nodemailer` | 10.0.10 | 0 | 3 | 1 | 3 |
| `@supabase/supabase-js` | 2.116.0 | 0 | 1 | 2 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **139** | **37** | **2,206** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 1 | 771 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 29 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 773 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 10 | 0 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 21 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 21 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 6 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 60 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 21 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 15 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 2 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 3 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 150 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 33 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 237 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 1 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 1 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 7 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 45 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 36 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 9 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 2.1.9 (rules cover 5.x).
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@supabase/ssr`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/react-test-renderer`, `autoprefixer`, `clsx`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fake-indexeddb`, `lucide-react`, `postcss`, `prettier`, `react-hot-toast`, `react-icons`, `react-redux`, `react-test-renderer`, `recharts`, `supabase`, `typescript`, `use-intl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AbrarAhmed111/ontask.git
cd ontask
git checkout 2c7aeb6261c298a08aa4ccc436cd892f52e4e848
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
