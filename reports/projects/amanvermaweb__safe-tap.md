# amanvermaweb/safe-tap

The scan reported no problems. 37 of the 593 checks stayed open.

| | |
|---|---|
| Project | [amanvermaweb/safe-tap](https://github.com/amanvermaweb/safe-tap) |
| Commit | [`dbe766d`](https://github.com/amanvermaweb/safe-tap/tree/dbe766d40d52f57756f28e7135c8554aa8c356df) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 593 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 175 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 381 | The rule does not concern this place or the installed version |
| **Total** | **593** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amanvermaweb__safe-tap.csv](amanvermaweb__safe-tap.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 10 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MONGOOSE-005` | [lib/db.ts:27](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/db.ts#L27) | A condition decides whether mongoose#default.connect runs |
| 2 | `MONGOOSE-012` | [lib/db.ts:27](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/db.ts#L27) | A condition decides whether mongoose#default.connect runs |
| 3 | `NEXT-ACTION-001` | [components/admin/live-tracking-map.tsx:87](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/live-tracking-map.tsx#L87) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/admin/routes-map.tsx:86](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/routes-map.tsx#L86) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/parents/live-route-map.tsx:144](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/live-route-map.tsx#L144) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [lib/route.ts:10](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L10) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [lib/route.ts:41](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L41) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [components/admin/live-tracking-map.tsx:87](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/live-tracking-map.tsx#L87) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [components/admin/routes-map.tsx:86](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/routes-map.tsx#L86) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [components/parents/live-route-map.tsx:144](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/live-route-map.tsx#L144) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [lib/route.ts:10](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L10) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [lib/route.ts:41](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L41) | Conditional module reachability |
| 13 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L5) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L4) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L4) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/bus/location/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L5) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/buses/live/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L5) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L5) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/rfid/scan/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L5) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/students/\[id\]/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 21 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L5) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L4) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L4) | Unsupported invocation path |
| 24 | `NEXT-ISR-001` | [app/api/bus/location/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L5) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [app/api/buses/live/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L5) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [app/api/notifications/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L5) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/rfid/scan/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L5) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [app/api/students/\[id\]/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 29 | `NEXT-LINK-001` | [components/admin/sidebar.tsx:70](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/sidebar.tsx#L70) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [components/parents/sidebar.tsx:57](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/sidebar.tsx#L57) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [components/teachers/alert-banner.tsx:83](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/alert-banner.tsx#L83) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [components/teachers/mobile-nav.tsx:83](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/mobile-nav.tsx#L83) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [components/teachers/sidebar.tsx:78](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/sidebar.tsx#L78) | Cannot verify next/link#default href, as |
| 34 | `REACT-002` | [components/ui/sheet.tsx:64](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/ui/sheet.tsx#L64) | A condition decides whether react#cloneElement runs |
| 35 | `REACT-002` | [components/ui/sheet.tsx:90](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/ui/sheet.tsx#L90) | A condition decides whether react#cloneElement runs |
| 36 | `SOCKETIO-004` | [lib/socket.ts:15](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/socket.ts#L15) | Unresolved argument of socket.io#Server |
| 37 | `SOCKETIO-004` | [server.ts:18](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/server.ts#L18) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 106 | 31 | 381 |
| `react` | 19.2.4 | 0 | 48 | 2 | 0 |
| `zod` | 4.4.3 | 0 | 17 | 0 | 0 |
| `mongoose` | 9.6.2 | 0 | 4 | 2 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **175** | **37** | **381** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 5 | 153 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 20 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 5 | 153 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 0 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 35 | 0 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 21 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `cookie`, `eslint`, `eslint-config-next`, `framer-motion`, `leaflet`, `lucide-react`, `react-leaflet`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amanvermaweb/safe-tap.git
cd safe-tap
git checkout dbe766d40d52f57756f28e7135c8554aa8c356df
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
