# PeerDB-io/peerdb

The scan reported no problems. 35 of the 1,700 checks stayed open.

| | |
|---|---|
| Project | [PeerDB-io/peerdb](https://github.com/PeerDB-io/peerdb) |
| Commit | [`1d00152`](https://github.com/PeerDB-io/peerdb/tree/1d00152711a999018541caf27bc8d7336ec6d734) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 305 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,700 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 485 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,180 | The rule does not concern this place or the installed version |
| **Total** | **1,700** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PeerDB-io__peerdb.csv](PeerDB-io__peerdb.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| The call cannot be followed | 11 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:20](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L20) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [ui/app/api/mirror-types/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L5) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L5) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [ui/app/api/peer-types/route.ts:15](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L15) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L5) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [ui/app/api/supabase/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L6) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:4](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L4) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:21](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L21) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:40](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L40) | Unresolved result flow for DELETE |
| 11 | `NEXT-HANDLER-001` | [ui/app/api/version/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L6) | Unresolved result flow for GET |
| 12 | `NEXT-IMAGE-001` | [ui/app/alert-config/new.tsx:36](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/new.tsx#L36) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [ui/app/alert-config/page.tsx:27](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L27) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [ui/app/mirrors/create/CreateMirrors.tsx:53](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/CreateMirrors.tsx#L53) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [ui/app/scripts/list.tsx:75](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/list.tsx#L75) | Cannot verify next/image#default width, height |
| 16 | `NEXT-IMAGE-001` | [ui/components/PeerComponent.tsx:96](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/PeerComponent.tsx#L96) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [ui/components/PeerTypeComponent.tsx:51](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/PeerTypeComponent.tsx#L51) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [ui/components/SelectSource.tsx:44](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/SelectSource.tsx#L44) | Cannot verify next/image#default width, height |
| 19 | `NEXT-ISR-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:20](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L20) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [ui/app/api/mirror-types/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L5) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L5) | Unsupported invocation expression |
| 23 | `NEXT-ISR-001` | [ui/app/api/peer-types/route.ts:15](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L15) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L5) | Unsupported invocation expression |
| 25 | `NEXT-ISR-001` | [ui/app/api/supabase/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L6) | Unsupported invocation expression |
| 26 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:4](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L4) | Unsupported invocation expression |
| 27 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:21](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L21) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:40](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L40) | Unsupported invocation expression |
| 29 | `NEXT-ISR-001` | [ui/app/api/version/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L6) | Unresolved invocation target |
| 30 | `NEXT-LINK-001` | [ui/app/mirrors/create/cdc/guide.tsx:45](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/cdc/guide.tsx#L45) | Cannot verify next/link#default href, as |
| 31 | `NEXTAUTH-002` | [ui/app/api/auth/\[...nextauth\]/route.ts:9](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L9) | Cannot verify next-auth#default providers |
| 32 | `REACT-002` | [ui/lib/Color/Color.tsx:47](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Color/Color.tsx#L47) | A condition decides whether react#cloneElement runs |
| 33 | `REACT-013` | [ui/app/utils/useLocalStorage.ts:80](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/utils/useLocalStorage.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-014` | [ui/app/utils/useLocalStorage.ts:80](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/utils/useLocalStorage.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-020` | [ui/lib/Table/Table.tsx:69](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Table/Table.tsx#L69) | Unresolved argument of react#Children.map |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.0 | 0 | 146 | 30 | 1,180 |
| `zod` | 4.6.7 | 0 | 175 | 0 | 0 |
| `react` | 19.3.1 | 0 | 164 | 4 | 0 |
| `next-auth` | 4.24.15 | 0 | 0 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **485** | **35** | **1,180** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 9 | 0 | 509 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 518 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 24 | 0 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 0 | 21 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 7 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 27 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 26 | 0 | 21 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 35 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 32 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 94 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 25 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 129 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bufbuild/protobuf`, `@monaco-editor/react`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-form`, `@radix-ui/react-icons`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@types/node`, `@types/react`, `@types/react-dom`, `chart.js`, `classnames`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `less`, `material-symbols`, `moment`, `moment-timezone`, `prettier`, `prettier-plugin-organize-imports`, `protobufjs`, `react-chartjs-2`, `react-select`, `react-spinners`, `react-toastify`, `styled-components`, `swr`, `typescript`, `webpack`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PeerDB-io/peerdb.git
cd peerdb
git checkout 1d00152711a999018541caf27bc8d7336ec6d734
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
