# Shourya523/EduSync

The scan reported no problems. 35 of the 612 checks stayed open.

| | |
|---|---|
| Project | [Shourya523/EduSync](https://github.com/Shourya523/EduSync) |
| Commit | [`f265972`](https://github.com/Shourya523/EduSync/tree/f265972f50752541f09a19a3aa11e6fe35621b3e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 612 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 170 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 407 | The rule does not concern this place or the installed version |
| **Total** | **612** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Shourya523__EduSync.csv](Shourya523__EduSync.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 16 | Another function builds it. |
| The call cannot be followed | 16 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-BUILD-001` | [next.config.ts:2](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/next.config.ts#L2) | Alternate command configuration |
| 2 | `NEXT-HANDLER-001` | [src/app/api/auth/firebase/google/contact/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/auth/firebase/google/contact/route.ts#L6) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/firebase/google/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/auth/firebase/google/route.ts#L6) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/files/route.ts:11](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/files/route.ts#L11) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/files/route.ts:49](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/files/route.ts#L49) | Unresolved result flow for DELETE |
| 6 | `NEXT-HANDLER-001` | [src/app/api/generate-timetable/route.ts:3](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/generate-timetable/route.ts#L3) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/marketplace/route.ts:24](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L24) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [src/app/api/marketplace/route.ts:37](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L37) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/marketplace/route.ts:88](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L88) | Unresolved result flow for DELETE |
| 10 | `NEXT-HANDLER-001` | [src/app/api/messages/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/messages/route.ts#L6) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/orders/route.ts:17](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/orders/route.ts#L17) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/update-phone/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/update-phone/route.ts#L6) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/upload/route.ts:11](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/upload/route.ts#L11) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/user/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/user/route.ts#L6) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/videos/route.ts:32](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L32) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/videos/route.ts:53](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L53) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/videos/route.ts:81](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L81) | Unresolved result flow for DELETE |
| 18 | `NEXT-ISR-001` | [src/app/api/auth/firebase/google/contact/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/auth/firebase/google/contact/route.ts#L6) | Unsupported invocation path |
| 19 | `NEXT-ISR-001` | [src/app/api/auth/firebase/google/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/auth/firebase/google/route.ts#L6) | Unsupported invocation path |
| 20 | `NEXT-ISR-001` | [src/app/api/files/route.ts:11](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/files/route.ts#L11) | Unsupported invocation path |
| 21 | `NEXT-ISR-001` | [src/app/api/files/route.ts:49](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/files/route.ts#L49) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [src/app/api/generate-timetable/route.ts:3](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/generate-timetable/route.ts#L3) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [src/app/api/marketplace/route.ts:24](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L24) | Unsupported invocation path |
| 24 | `NEXT-ISR-001` | [src/app/api/marketplace/route.ts:37](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L37) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [src/app/api/marketplace/route.ts:88](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/marketplace/route.ts#L88) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [src/app/api/messages/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/messages/route.ts#L6) | Unsupported invocation path |
| 27 | `NEXT-ISR-001` | [src/app/api/orders/route.ts:17](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/orders/route.ts#L17) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [src/app/api/update-phone/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/update-phone/route.ts#L6) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [src/app/api/upload/route.ts:11](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/upload/route.ts#L11) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [src/app/api/user/route.ts:6](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/user/route.ts#L6) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [src/app/api/videos/route.ts:32](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L32) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [src/app/api/videos/route.ts:53](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L53) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [src/app/api/videos/route.ts:81](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/app/api/videos/route.ts#L81) | Unsupported invocation path |
| 34 | `NEXT-LINK-001` | [src/components/SideBar.tsx:59](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/components/SideBar.tsx#L59) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [src/components/UtilitySidebar.tsx:27](https://github.com/Shourya523/EduSync/blob/f265972f50752541f09a19a3aa11e6fe35621b3e/src/components/UtilitySidebar.tsx#L27) | Cannot verify next/link#default href, as |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.0 | 0 | 134 | 35 | 407 |
| `react` | 19.2.3 | 0 | 34 | 0 | 0 |
| `mongoose` | 9.0.2 | 0 | 2 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `resend` | 6.6.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `zod` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **170** | **35** | **407** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 135 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 24 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 1 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 135 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 22 | 0 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 15 | 0 | 11 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 16 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 16 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 26 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 32 | 0 | 11 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 37 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 25 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `next-auth`, `react-dom`, `resend`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/generative-ai`, `@googleworkspace/drive-picker-element`, `@googleworkspace/drive-picker-react`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@react-email/components`, `@tailwindcss/postcss`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `cloudinary`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `firebase`, `firebase-admin`, `googleapis`, `leaflet`, `lucide-react`, `next-cloudinary`, `react-markdown`, `react-snowfall`, `react-toastify`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Shourya523/EduSync.git
cd EduSync
git checkout f265972f50752541f09a19a3aa11e6fe35621b3e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
