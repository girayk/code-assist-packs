# Molunerfinn/PicGo

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Molunerfinn/PicGo](https://github.com/Molunerfinn/PicGo), "A powerful & simple image uploader for creators." |
| Commit | [`853ee60`](https://github.com/Molunerfinn/PicGo/tree/853ee60dc9a0702a9d04e647f8f0480cddcebc77) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 441 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 994 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 566 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 407 | The rule does not concern this place or the installed version |
| **Total** | **994** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Molunerfinn__PicGo.csv](Molunerfinn__PicGo.csv).

## Findings

### 1. Warning: `AWS-S3-007`, 2 places

| | |
|---|---|
| Rule | `AWS-S3-007` ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235)) |
| Severity | Warning |
| Library | `@aws-sdk/client-s3` 3.948.0 |
| Review | Confirmed by reading the code |

**Problem.** These AWS SDK v2 client configuration keys are not part of the v3 S3ClientConfig (none of them occurs in clients/client-s3/src, @aws-sdk/middleware-sdk-s3 or @aws-sdk/checksums). JavaScript callers get no error when they pass them, the options are simply never read, so path-style access, retry counts or HTTP options are silently not applied.

**Fix.** Use the v3 names: forcePathStyle (was s3ForcePathStyle), bucketEndpoint (was s3BucketEndpoint), useArnRegion (was s3UseArnRegion), maxAttempts = maxRetries + 1, requestHandler for httpOptions; signatureVersion, sslEnabled, computeChecksums and correctClockSkew have no v3 equivalent.

<details>
<summary>All 2 places</summary>

- [scripts/upload-dist.js:109](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/scripts/upload-dist.js#L109)
- [scripts/upload-dist.js:110](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/scripts/upload-dist.js#L110)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [src/main/events/rpc/routes/toolbox/checkProxy.ts:69](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/main/events/rpc/routes/toolbox/checkProxy.ts#L69) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-009` | [src/main/events/rpc/routes/toolbox/checkProxy.ts:69](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/main/events/rpc/routes/toolbox/checkProxy.ts#L69) | A condition decides whether axios#default.get runs |
| 3 | `AXIOS-012` | [src/main/events/rpc/routes/toolbox/checkProxy.ts:69](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/main/events/rpc/routes/toolbox/checkProxy.ts#L69) | A condition decides whether axios#default.get runs |
| 4 | `REACT-DOM-003` | [src/renderer/components/main/album/masonry-view/masonry-view.tsx:463](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/components/main/album/masonry-view/masonry-view.tsx#L463) | A condition decides whether react-dom#createPortal runs |
| 5 | `TQ-QUERY-002` | [src/\_\_tests\_\_/renderer/components/album-sidebar.spec.tsx:55](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/__tests__/renderer/components/album-sidebar.spec.tsx#L55) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TQ-QUERY-002` | [src/\_\_tests\_\_/renderer/queries/picgo-cloud-album-stats.spec.tsx:46](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/__tests__/renderer/queries/picgo-cloud-album-stats.spec.tsx#L46) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-002` | [src/\_\_tests\_\_/renderer/queries/picgo-cloud-config-sync.spec.tsx:55](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/__tests__/renderer/queries/picgo-cloud-config-sync.spec.tsx#L55) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-006` | [src/renderer/queries/picgo-cloud-album-stats.ts:19](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-album-stats.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/renderer/queries/picgo-cloud-billing.ts:19](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-billing.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/renderer/queries/picgo-cloud-config-sync.ts:21](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-config-sync.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/renderer/queries/picgo-cloud-usage.ts:19](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-usage.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/renderer/queries/picgo-cloud.ts:19](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-012` | [src/renderer/queries/picgo-cloud-album-stats.ts:19](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-album-stats.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/renderer/queries/picgo-cloud-config-sync.ts:21](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/queries/picgo-cloud-config-sync.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-ROUTER-004` | [src/\_\_tests\_\_/renderer/routes/appShell.spec.tsx:87](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/__tests__/renderer/routes/appShell.spec.tsx#L87) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 16 | `TQ-ROUTER-004` | [src/renderer/App.tsx:15](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/App.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 17 | `TQ-ROUTER-004` | [src/renderer/router.ts:16](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/router.ts#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 18 | `TQ-ROUTER-005` | [src/\_\_tests\_\_/renderer/routes/appShell.spec.tsx:98](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/__tests__/renderer/routes/appShell.spec.tsx#L98) | Cannot verify @tanstack/react-router#RouterProvider router |
| 19 | `TQ-ROUTER-005` | [src/renderer/App.tsx:36](https://github.com/Molunerfinn/PicGo/blob/853ee60dc9a0702a9d04e647f8f0480cddcebc77/src/renderer/App.tsx#L36) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 245 | 0 | 46 |
| `vitest` | 4.0.16 | 0 | 0 | 0 | 250 |
| `react` | 19.2.4 | 0 | 177 | 0 | 0 |
| `react-i18next` | 16.5.6 | 0 | 0 | 0 | 92 |
| `@tanstack/react-query` | 5.100.9 | 0 | 70 | 10 | 0 |
| `@tanstack/react-router` | 1.166.2 | 0 | 40 | 5 | 0 |
| `axios` | 1.13.2 | 0 | 16 | 3 | 8 |
| `zustand` | 5.0.11 | 0 | 16 | 0 | 0 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `@aws-sdk/client-s3` | 3.948.0 | 2 | 0 | 0 | 2 |
| `i18next` | 25.8.14 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.2.4 | 0 | 2 | 1 | 0 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **566** | **19** | **407** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 2 | 0 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 6 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 1 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 5 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 75 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 85 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 92 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 42 | 0 | 4 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 7 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 46 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 4 | 0 | 42 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 7 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 49 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 23 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 7 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 46 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 11 | 3 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 5 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 15 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 67 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 12 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 152 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 8 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `i18next` 25.8.14 (rules cover 27.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `react-i18next` 16.5.6 (rules cover 18.x), `vite` 7.2.7 (rules cover 8.x), `vitest` 4.0.16 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@base-ui/react`, `@commitlint/cli`, `@eslint/js`, `@fontsource-variable/inter`, `@molunerfinn/vite-plugin-electron-renderer`, `@picgo/bump-version`, `@picgo/i18n`, `@picgo/store`, `@picgo/video-duration`, `@stylistic/eslint-plugin`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/history`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/electron-devtools-installer`, `@types/fs-extra`, `@types/inquirer`, `@types/js-yaml`, `@types/lodash`, `@types/lowdb`, `@types/mime-types`, `@types/multer`, `@types/node`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `@types/request-promise-native`, `@types/semver`, `@types/tunnel`, `@types/uuid`, `@types/write-file-atomic`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@virtuoso.dev/masonry`, `ahooks`, `autoprefixer`, `class-variance-authority`, `clip-filepaths`, `clsx`, `cn`, `comment-json`, `commitizen`, `compare-versions`, `conventional-changelog`, `core-js`, `cz-customizable`, `dayjs`, `dompurify`, `dotenv`, `dotenv-cli`, `dpdm`, `electron`, `electron-builder`, `electron-devtools-installer`, `electron-vite`, `epipebomb`, `eslint`, `eslint-plugin-import`, `eslint-plugin-promise`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fs-extra`, `globals`, `husky`, `immer`, `js-yaml`, `jsdom`, `keycode`, `lodash`, `lodash-id`, `lowdb`, `lucide-react`, `marked`, `mime`, `mime-types`, `mitt`, `motion`, `next-themes`, `postcss`, `prismjs`, `qrcode.react`, `react-virtuoso`, `semver`, `shadcn`, `shell-path`, `sonner`, `stylus`, `stylus-loader`, `systeminformation`, `tailwind-merge`, `tunnel`, `tw-animate-css`, `typescript`, `uuid`, `write-file-atomic`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Molunerfinn/PicGo.git
cd PicGo
git checkout 853ee60dc9a0702a9d04e647f8f0480cddcebc77
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
