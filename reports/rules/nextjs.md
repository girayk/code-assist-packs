# Rules for next

This page shows the evidence for each of the 47 rules for `next`. The rules were reviewed for release 16.5.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 4 |
| Catches known mistakes, decides in real code | 37 |
| Catches known mistakes, no decision in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](#next-action-001) | Error | Catches known mistakes, decides in real code | 2,854 | 20,862 | 0 | 0 | 0 | 9 of 9 |
| [`NEXT-APP-001`](#next-app-001) | Error | Catches known mistakes, decides in real code | 10,719 | 8,548 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-BUILD-001`](#next-build-001) | Error | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-CACHE-001`](#next-cache-001) | Error | Catches known mistakes, decides in real code | 124 | 16,624 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-CLIENT-001`](#next-client-001) | Error | Catches known mistakes, decides in real code | 3,212 | 1,656 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-CONFIG-001`](#next-config-001) | Error | Catches known mistakes, decides in real code | 1 | 153 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-CONFIG-002`](#next-config-002) | Error | Catches known mistakes, decides in real code | 2 | 156 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-CONFIG-003`](#next-config-003) | Error | Catches known mistakes, decides in real code | 3 | 156 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-DYN-001`](#next-dyn-001) | Error | Catches known mistakes, decides in real code | 65 | 31 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-DYN-002`](#next-dyn-002) | Error | Catches known mistakes, decides in real code | 65 | 31 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-DYN-003`](#next-dyn-003) | Error | Catches known mistakes, decides in real code | 38 | 20 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-EXPORT-001`](#next-export-001) | Error | Catches known mistakes, decides in real code | 9 | 141 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-EXPORT-API`](#next-export-api) | Warning | Catches known mistakes, no decision in real code | 0 | 10 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-EXPORT-SSR`](#next-export-ssr) | Error | Catches known mistakes, decides in real code | 6 | 81 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-FETCH-001`](#next-fetch-001) | Warning | Catches known mistakes, decides in real code | 2,466 | 6,894 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-FILE-001`](#next-file-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-FILE-002`](#next-file-002) | Warning | Confirmed in real code | 27 | 49 | 1 | 0 | 0 | 3 of 3 |
| [`NEXT-FONT-001`](#next-font-001) | Error | Catches known mistakes, decides in real code | 148 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-GROUP-001`](#next-group-001) | Error | Confirmed in real code | 4,233 | 2,271 | 1 | 0 | 0 | 12 of 18 |
| [`NEXT-HANDLER-001`](#next-handler-001) | Error | Confirmed in real code | 49 | 12,834 | 2 | 0 | 0 | 3 of 3 |
| [`NEXT-HEADER-001`](#next-header-001) | Error | Catches known mistakes, decides in real code | 172 | 34 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-IMAGE-001`](#next-image-001) | Warning | Confirmed in real code | 102 | 1,169 | 4 | 0 | 0 | 6 of 6 |
| [`NEXT-INSTRUMENT-001`](#next-instrument-001) | Error | Catches known mistakes, decides in real code | 32 | 50 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-INTERCEPT-001`](#next-intercept-001) | Error | Catches known mistakes, decides in real code | 2 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-ISR-001`](#next-isr-001) | Error | Catches known mistakes, decides in real code | 70 | 11,459 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-LAYOUT-001`](#next-layout-001) | Warning | Catches known mistakes, decides in real code | 250 | 152 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-LINK-001`](#next-link-001) | Error | Catches known mistakes, decides in real code | 14,786 | 3,453 | 0 | 0 | 0 | 9 of 9 |
| [`NEXT-LOADING-001`](#next-loading-001) | Warning | Catches known mistakes, decides in real code | 389 | 454 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-LOCALE-001`](#next-locale-001) | Error | Catches known mistakes, decides in real code | 12 | 163 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-META-001`](#next-meta-001) | Error | Catches known mistakes, decides in real code | 6,404 | 5,408 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-MIG-001`](#next-mig-001) | Warning | Catches known mistakes, decides in real code | 319 | 0 | 0 | 0 | 0 | 2 of 2 |
| [`NEXT-PAGES-001`](#next-pages-001) | Error | Catches known mistakes, decides in real code | 709 | 81 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-PROXY-001`](#next-proxy-001) | Error | Catches known mistakes, decides in real code | 95 | 82 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-PROXY-002`](#next-proxy-002) | Error | Catches known mistakes, decides in real code | 94 | 83 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-REDIRECT-001`](#next-redirect-001) | Error | Catches known mistakes, decides in real code | 228 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-RENDER-001`](#next-render-001) | Error | Catches known mistakes, decides in real code | 44 | 283 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-REVALIDATE-001`](#next-revalidate-001) | Warning | Catches known mistakes, decides in real code | 206 | 25 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-REWRITE-001`](#next-rewrite-001) | Error | Catches known mistakes, decides in real code | 39 | 11 | 0 | 0 | 0 | 6 of 6 |
| [`NEXT-ROUTER-001`](#next-router-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEXT-RSC-001`](#next-rsc-001) | Error | Catches known mistakes, decides in real code | 23,914 | 32,790 | 0 | 0 | 0 | 39 of 39 |
| [`NEXT-RUNTIME-001`](#next-runtime-001) | Error | Catches known mistakes, decides in real code | 3 | 933 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-RUNTIME-002`](#next-runtime-002) | Error | Catches known mistakes, decides in real code | 1,278 | 8,570 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-SCRIPT-001`](#next-script-001) | Warning | Catches known mistakes, decides in real code | 204 | 1,425 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-SLOT-001`](#next-slot-001) | Error | Catches known mistakes, decides in real code | 3 | 5 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-TARGET-001`](#next-target-001) | Error | Catches known mistakes, no decision in real code | 0 | 152 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-TEST-001`](#next-test-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEXT-WORKSPACE-001`](#next-workspace-001) | Error | Catches known mistakes, decides in real code | 34 | 152 | 0 | 0 | 0 | 3 of 3 |

## NEXT-ACTION-001

Only async functions may be exported at runtime from a use server module. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,854 checks passed and 20,862 stayed open. The rule reached a decision in 72 repositories.
- **New projects:** 346 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 3 of 3).

## NEXT-APP-001

An active page and route handler cannot own the same route segment. Check the active app root and page extensions first. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10,719 checks passed and 8,548 stayed open. The rule reached a decision in 234 repositories.
- **New projects:** 1,157 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-BUILD-001

The default build fails with custom Webpack and no Turbopack configuration. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-CACHE-001

Cached functions and components must be async with Cache Components enabled. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 124 checks passed and 16,624 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-CLIENT-001

Metadata exports belong to Server Components. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,212 checks passed and 1,656 stayed open. The rule reached a decision in 134 repositories.
- **New projects:** 628 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-CONFIG-001

An explicit pageExtensions list must be a non-empty array of strings. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 153 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-CONFIG-002

An explicit build output directory must be a non-blank string. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 156 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-CONFIG-003

A non-empty basePath must start with a slash and must not end with one. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 156 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-DYN-001

A catch-all must be the last segment. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 65 checks passed and 31 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-DYN-002

Each dynamic parameter name must be unique along a route. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 65 checks passed and 31 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-DYN-003

Dynamic segments sharing a node must use the same parameter name. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 38 checks passed and 20 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-EXPORT-001

Static output does not support Cache Components or Partial Prefetching. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 141 stayed open. The rule reached a decision in 9 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-EXPORT-API

Static output cannot serve Pages API routes. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 10 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-EXPORT-SSR

Static output cannot run getServerSideProps. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 81 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-FETCH-001

A server fetch cannot combine no-store with a positive revalidation interval. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,466 checks passed and 6,894 stayed open. The rule reached a decision in 227 repositories.
- **New projects:** 275 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-FILE-001

An App Router error boundary must be a Client Component. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-FILE-002

The global error entry replaces the root document and requires html and body. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167))

- **Verdict:** Confirmed in real code.
- **Real code:** 27 checks passed and 49 stayed open. The rule reached a decision in 28 repositories.
- **Findings:** 1 right.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-FONT-001

A local font needs src. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 148 checks passed and 0 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-GROUP-001

Different groups cannot publish the same page URL. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31))

- **Verdict:** Confirmed in real code.
- **Real code:** 4,233 checks passed and 2,271 stayed open. The rule reached a decision in 230 repositories.
- **Findings:** 1 right.
- **New projects:** 449 decisions, no findings.
- **Known mistakes:** 12 of 18 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 4 of 6, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 4 of 6, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 4 of 6).
- **Missed known mistakes:** 3 no result, 3 passed.

## NEXT-HANDLER-001

A normally completed Route Handler must yield a Response. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520))

- **Verdict:** Confirmed in real code.
- **Real code:** 49 checks passed and 12,834 stayed open. The rule reached a decision in 23 repositories.
- **Findings:** 2 right.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-HEADER-001

Each route must have a nonempty list of string key and value pairs. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 172 checks passed and 34 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-IMAGE-001

A remote image needs both dimensions unless fill is enabled. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118))

- **Verdict:** Confirmed in real code.
- **Real code:** 102 checks passed and 1,169 stayed open. The rule reached a decision in 18 repositories.
- **Findings:** 4 right.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-INSTRUMENT-001

The Node.js server calls a truthy register export during instrumentation startup. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 50 stayed open. The rule reached a decision in 32 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-INTERCEPT-001

Interception cannot climb above the normalized route root. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/interception-routes.ts#L155-L210))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 7 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-ISR-001

updateTag is restricted to Server Actions and cannot run in a Route Handler. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 70 checks passed and 11,459 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-LAYOUT-001

Each root layout must define html and body. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 250 checks passed and 152 stayed open. The rule reached a decision in 229 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-LINK-001

Link requires href. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14,786 checks passed and 3,453 stayed open. The rule reached a decision in 303 repositories.
- **New projects:** 1,412 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 3 of 3).

## NEXT-LOADING-001

A numeric default export cannot render as the active segment's loading component. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 389 checks passed and 454 stayed open. The rule reached a decision in 59 repositories.
- **New projects:** 29 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-LOCALE-001

Built-in internationalized routing conflicts with static output. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 12 checks passed and 163 stayed open. The rule reached a decision in 12 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-META-001

A segment cannot export both static and generated metadata. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,404 checks passed and 5,408 stayed open. The rule reached a decision in 233 repositories.
- **New projects:** 800 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-MIG-001

The upgrade guide lists TypeScript 5.1.0 as the minimum. The installed checker warns about older versions. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 319 checks passed and 0 stayed open. The rule reached a decision in 277 repositories.
- **New projects:** 34 decisions, no findings.
- **Known mistakes:** 2 of 2 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-PAGES-001

A page exporting getStaticPaths must export getStaticProps and cannot also export getServerSideProps. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 709 checks passed and 81 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 27 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-PROXY-001

A Proxy entry requires a default or named proxy function. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 95 checks passed and 82 stayed open. The rule reached a decision in 95 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-PROXY-002

Proxy does not support a runtime export. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 94 checks passed and 83 stayed open. The rule reached a decision in 94 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-REDIRECT-001

Each redirect needs a boolean permanent or a supported numeric statusCode. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 228 checks passed and 1 stayed open. The rule reached a decision in 32 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-RENDER-001

Return an array of parameters for a dynamic route. Cache Components requires at least one parameter. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 44 checks passed and 283 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-REVALIDATE-001

revalidateTag requires a cacheLife profile as its second argument in Next.js 16; the single-argument form is deprecated and produces a TypeScript error. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 206 checks passed and 25 stayed open. The rule reached a decision in 32 repositories.
- **Corrected:** with v2026.12.24, 161 findings were wrong. Now it is 0.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-REWRITE-001

Every rewrite needs a path source and a valid destination prefix. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 11 stayed open. The rule reached a decision in 18 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 2 of 2, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 2 of 2, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 2 of 2).

## NEXT-ROUTER-001

useRouter imported from next/router reads the Pages Router context and throws "NextRouter was not mounted" when an App Router page or layout renders it (only page and layout files under app/ are checked; a component under app/ can still be used by a pages/ route). ([source](https://github.com/vercel/next.js/blob/v16.5.2/errors/next-router-not-mounted.mdx#L9-L15))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 3 of 3, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 3 of 3, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 3 of 3).

## NEXT-RSC-001

Client hooks and other client-only exports of react, react-dom, next/navigation and next/link cannot be imported in a Server Component. ([source](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 23,914 checks passed and 32,790 stayed open. The rule reached a decision in 238 repositories.
- **New projects:** 1,707 decisions, no findings.
- **Known mistakes:** 39 of 39 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 13 of 13, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 13 of 13, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 13 of 13).

## NEXT-RUNTIME-001

Native filesystem operations cannot run in an Edge route. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 933 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-RUNTIME-002

Cache Components does not support a runtime route segment export. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,278 checks passed and 8,570 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 131 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-SCRIPT-001

Early scripts belong in a root layout or the Pages document. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 204 checks passed and 1,425 stayed open. The rule reached a decision in 89 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-SLOT-001

A named slot that can be unmatched requires a default file. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/parallel-routes.mdx#L92-L114))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 5 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-TARGET-001

A truthy legacy deployment target other than server is unsupported. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 152 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-TEST-001

This Next.js experimental-test command does not support Vitest as its runner. ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/cli/next-test.ts#L76-L93))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

## NEXT-WORKSPACE-001

A package cannot be both transpiled and externalized by the same application. ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 34 checks passed and 152 stayed open. The rule reached a decision in 30 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 16.2.2: 1 of 1, [joecohens/epoch](https://github.com/joecohens/epoch/tree/9a3516fbb01752b02f6d947125fc341d726b2d1d) with release 16.3.4: 1 of 1, [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) with release 16.5.3: 1 of 1).

Every finding with its verdict is listed in [nextjs.csv](nextjs.csv).

[All rules](../rules.md)
