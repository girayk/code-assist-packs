# next v16 evidence ledger

Pinned release: **next 16.5.2**. Upstream: `vercel/next.js`, tag `v16.5.2`.
Offline checkout used for every permalink below:
`975316f40fa35190800c810527eeeeba42f09310` (lightweight tag `v16.5.3`). Line
anchors were verified against that commit; the rules cite
`v16.5.2` release-tag blob paths, most of them with a line range that was checked
at that tag. The 16.5.3 commit SHA is never used as a rule source. See
[sdk-contracts.md](sdk-contracts.md) · Patch drift.

## Best-practice evidence basis

- **Getting started (App Router model).** Caching, revalidating, fetching data,
  mutating data, server and client components, layouts and pages, project
  structure, route handlers, images, fonts, proxy. Read at the pinned checkout;
  canonical pages: https://nextjs.org/docs/app/getting-started/caching ,
  https://nextjs.org/docs/app/getting-started/revalidating ,
  https://nextjs.org/docs/app/getting-started/mutating-data ,
  https://nextjs.org/docs/app/getting-started/server-and-client-components .
- **API reference — directives and functions.** `use cache`, `use cache: private`,
  `use cache: remote`, `use client`, `use server`, `cacheLife`, `cacheTag`,
  `revalidateTag`, `revalidatePath`, `updateTag`, `io`, `connection`, `fetch`,
  `cookies`, `generateMetadata`, `generateViewport`, `generateSitemaps`,
  `useRouter`. Canonical pages:
  https://nextjs.org/docs/app/api-reference/directives/use-cache ,
  https://nextjs.org/docs/app/api-reference/functions/revalidateTag ,
  https://nextjs.org/docs/app/api-reference/functions/updateTag ,
  https://nextjs.org/docs/app/api-reference/functions/generate-metadata .
- **API reference — file conventions and components.** `layout`, `page`, `route`,
  `loading`, `template`, `default`, `parallel-routes`, `intercepting-routes`,
  `route-groups`, `proxy`, `metadata` files, `next/image`, `next/font`,
  `next/script`, `next/link`, `next/form`. Canonical pages:
  https://nextjs.org/docs/app/api-reference/file-conventions/layout ,
  https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes ,
  https://nextjs.org/docs/app/api-reference/file-conventions/proxy ,
  https://nextjs.org/docs/app/api-reference/components/image .
- **API reference — next.config options.** `cacheComponents`,
  `partialPrefetching`, `images`, `headers`, `serverActions`, `output`,
  `deploymentId`, `htmlLimitedBots`, `poweredByHeader`, `crossOrigin`, `taint`,
  `skipProxyUrlNormalize`, `cacheHandlers`. Canonical pages:
  https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents ,
  https://nextjs.org/docs/app/api-reference/config/next-config-js/images ,
  https://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions .
- **Guides.** Authentication, data security, server actions, forms, streaming,
  lazy loading, package bundling, self-hosting, CDN caching, content security
  policy, environment variables, JSON-LD, static exports, production checklist,
  and the version 16 upgrade guide. Canonical pages:
  https://nextjs.org/docs/app/guides/authentication ,
  https://nextjs.org/docs/app/guides/data-security ,
  https://nextjs.org/docs/app/guides/streaming ,
  https://nextjs.org/docs/app/guides/upgrading/version-16 .
- **Upstream runtime source.** The `throw` sites behind the contracts were read
  from the checkout:
  https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45 ,
  https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/packages/next/src/server/config.ts#L694-L698 ,
  https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/packages/next/src/client/router.ts#L144-L153 .
- **Error documentation.** The `errors/` directory of the checkout supplies the
  user-facing message and the documented fix for the Pages Router hook contract:
  https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/errors/next-router-not-mounted.mdx .
- Pages under the legacy Pages Router section of the documentation were used
  only where a practice explicitly contrasts a migration path; they are not the
  basis of any App Router practice.

## Added rules (this pass)

| Rule | Status | Evidence |
| --- | --- | --- |
| NEXT-REVALIDATE-001 | advisory · call contract on `revalidateTag` argument 1 (`next/cache`) | https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts (signature `revalidateTag(tag: string, profile: string \| CacheLifeConfig)`; the single-argument branch logs the deprecation warning) · https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45 · https://nextjs.org/docs/app/guides/upgrading/version-16 ("now requires a second argument … the single-argument form is deprecated and will produce a TypeScript error") |
| NEXT-ROUTER-001 | Reproduced (blocking) · prohibited call (`useRouter` from `next/router`) in App Router page and layout files | https://github.com/vercel/next.js/blob/v16.5.2/errors/next-router-not-mounted.mdx · https://github.com/vercel/next.js/blob/975316f40fa35190800c810527eeeeba42f09310/packages/next/src/client/router.ts#L144-L153 (`throw new Error('NextRouter was not mounted. …')`) · https://nextjs.org/docs/app/api-reference/functions/use-router |

`revalidateTag` with any second argument (a profile string, a `{ expire }`
object, or a variable) is accepted, and `next/compat/router` is a different
module and is not matched. The Pages Router hook rule looks only at page and
layout files under `app/`: a component there can still be used by a `pages/`
route, where the hook works.

## Rule status

Every rule except NEXT-MIG-001 (a version range) was run with next 16.5.2. The
38 blocking rules are reproduced: the build, the server start or every request
fails. These rules are advisory because the reported code can still run:

| Rule | Decision | Result with next 16.5.2 |
| --- | --- | --- |
| NEXT-IMAGE-001 | Advisory | build exits 0 and the page answers 200; only `next dev` throws `is missing required "width" property` |
| NEXT-REVALIDATE-001 | Advisory | the one-argument call expires the tag and logs a deprecation; TypeScript reports TS2554 |
| NEXT-EXPORT-API | Advisory | build exits 0 with a warning and leaves the API route out |
| NEXT-SCRIPT-001 | Advisory | the script is written into the page |
| NEXT-FETCH-001 | Advisory | the request is not cached; `next dev` prints a warning |
| NEXT-LAYOUT-001 | Advisory | the page is served and hydrates; only `next dev` shows an overlay |
| NEXT-FILE-002 | Advisory | the global error page renders in start and dev |
| NEXT-LOADING-001 | Advisory | fails in a server page, runs when page and loading file are Client Components |
| NEXT-MIG-001 | Advisory | version range |

## Deferred contract candidates

Contracts that were deliberately **not** turned into rules, with the reason:

- **`refresh()`, `revalidatePath`, `revalidateTag`, `updateTag` during render or
  outside a Server Action.** A Server Component may legally declare an inline
  `'use server'` function that calls them, and the engine cannot scope a call to
  the directive of its enclosing function, so a file-level exclusion would fire on
  the documented inline-action pattern.
- **`cacheTag` / `cacheLife` outside a `'use cache'` scope, and without
  `cacheComponents`.** Needs "call must be inside a directive scope" and
  "call requires a config boolean"; neither exists at selector level.
- **`partialPrefetching` / `cachedNavigations` / `exposeTestingApiInProductionBuild`
  requiring `cacheComponents`, and `experimental.useCache` being undefinable
  under it.** `settingContracts` has no "field A requires field B" form, and
  `experimental.*` is not a tracked config field.
- **`experimental.ppr` and `experimental.dynamicIO` being rejected.** Same reason:
  nested config paths are not tracked.
- **Synchronous request API access** (`const { slug } = params`,
  `cookies().get(...)`). Detecting a missing `await` needs promise-usage
  analysis; `requireAwait` only inspects bare expression statements.
- **Route segment config exports unsupported under Cache Components**
  (`dynamic`, `dynamicParams`, `revalidate`, `fetchCache`). Each of them stops
  the build: `Route segment config "revalidate" is not compatible with
  nextConfig.cacheComponents. Please remove it.` No rule covers them yet;
  `runtime` is already enforced by NEXT-RUNTIME-002 and the same contract would
  fit.
- **`images.qualities` allowlist and `remotePatterns` breadth.** Requires
  comparing a JSX prop against a project-supplied config list, and judging
  wildcard breadth in a config object.
- **`serverRuntimeConfig` / `publicRuntimeConfig` removed, AMP removed,
  `next lint` removed.** Removed config fields need to be tracked in the pack's
  field list, and a deleted CLI subcommand is not expressible with the current
  `manifest.commands` flag-conflict model.
- **Changed `next/image` defaults** (`minimumCacheTTL` 4 hours, `imageSizes`
  without `16`, `priority` deprecated, `next/legacy/image` deprecated). These are
  behaviour and deprecation notices rather than code-shape defects; the pack has
  no deprecation severity.
