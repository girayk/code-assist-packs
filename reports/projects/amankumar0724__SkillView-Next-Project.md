# amankumar0724/SkillView-Next-Project

The scan reported no problems. 25 of the 541 checks stayed open.

| | |
|---|---|
| Project | [amankumar0724/SkillView-Next-Project](https://github.com/amankumar0724/SkillView-Next-Project) |
| Commit | [`e573add`](https://github.com/amankumar0724/SkillView-Next-Project/tree/e573add1a1e95ea821bfa4556fcb9082b71a3498) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 79 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 541 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 155 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 361 | The rule does not concern this place or the installed version |
| **Total** | **541** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amankumar0724__SkillView-Next-Project.csv](amankumar0724__SkillView-Next-Project.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 13 | Another function builds it. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 1 | It comes from other components or from a condition. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(admin)/dashboard/page.tsx:121](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/%28admin%29/dashboard/page.tsx#L121) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/app/(admin)/dashboard/page.tsx:125](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/%28admin%29/dashboard/page.tsx#L125) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/components/CommentDialog.tsx:173](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/CommentDialog.tsx#L173) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/RecordingCard.tsx:21](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/RecordingCard.tsx#L21) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-013` | [src/lib/utils.ts:79](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/lib/utils.ts#L79) | Cannot verify date-fns#intervalToDuration start, end |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 7 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/auth/signup/route.ts:7](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/auth/signup/route.ts#L7) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/comments/route.ts:8](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/comments/route.ts#L8) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/comments/route.ts:28](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/comments/route.ts#L28) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/interviews/create/route.ts:7](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/interviews/create/route.ts#L7) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/interviews/mine/route.ts:8](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/interviews/mine/route.ts#L8) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/interviews/route.ts:8](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/interviews/route.ts#L8) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/interviews/stream/route.ts:5](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/interviews/stream/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/interviews/update-status/route.ts:5](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/interviews/update-status/route.ts#L5) | Unresolved result flow for PATCH |
| 16 | `NEXT-HANDLER-001` | [src/app/api/users/byId/route.ts:6](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/users/byId/route.ts#L6) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:8](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/users/route.ts#L8) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/users/sync/route.ts:6](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/users/sync/route.ts#L6) | Unresolved result flow for POST |
| 19 | `NEXT-IMAGE-001` | [src/components/CodeEditor.tsx:65](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/CodeEditor.tsx#L65) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [src/components/CodeEditor.tsx:82](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/CodeEditor.tsx#L82) | Cannot verify next/image#default width, height |
| 21 | `NEXT-IMAGE-001` | [src/components/Navbar.tsx:101](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/Navbar.tsx#L101) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [src/components/Navbar.tsx:147](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/components/Navbar.tsx#L147) | Cannot verify next/image#default width, height |
| 23 | `NEXT-SCRIPT-001` | [src/app/contact/page.tsx:1](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/contact/page.tsx#L1) | Unsupported view flow |
| 24 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 25 | `NEXTAUTH-003` | [src/middleware.ts:10](https://github.com/amankumar0724/SkillView-Next-Project/blob/e573add1a1e95ea821bfa4556fcb9082b71a3498/src/middleware.ts#L10) | Cannot verify next-auth/jwt#getToken req |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.5 | 0 | 98 | 18 | 357 |
| `react` | 19.1.0 | 0 | 49 | 0 | 0 |
| `next-auth` | 4.24.11 | 0 | 7 | 2 | 0 |
| `date-fns` | 4.1.0 | 0 | 1 | 5 | 0 |
| `mongoose` | 8.16.2 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **155** | **25** | **361** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 4 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 134 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 20 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 135 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 16 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 8 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 21 | 0 | 8 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 22 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 21 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.16.2 (rules cover 9.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emailjs/browser`, `@eslint/eslintrc`, `@monaco-editor/react`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@stream-io/node-sdk`, `@stream-io/video-react-sdk`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `badge`, `bcrypt`, `bcryptjs`, `calendar`, `class-variance-authority`, `clsx`, `dialog`, `eslint`, `eslint-config-next`, `input`, `label`, `lucide-react`, `next-themes`, `react-day-picker`, `react-hot-toast`, `react-icons`, `react-resizable-panels`, `resizable`, `select`, `separator`, `sonner`, `switch`, `tailwind-merge`, `textarea`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amankumar0724/SkillView-Next-Project.git
cd SkillView-Next-Project
git checkout e573add1a1e95ea821bfa4556fcb9082b71a3498
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
