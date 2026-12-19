# TanStack React Query

The [pack](../pack.json) pins **@tanstack/react-query 5.108.7** at its npm provenance commit
`96e2e6e9227721f64ec1bfbb234c5cabbf47fe28`
([package manifest](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/package.json#L1-L10)).
The release peers on `react` `^18 || ^19` (plus an optional `@types/react` peer) and declares no `engines`
field of its own, so the pack contains no Node.js engine rule; the React 18 floor is documented in the
migration guide and covered by the best-practice entries instead.

## Deterministic checks (19 rules)

**Blocking (7)**

| Rule | Contract |
| --- | --- |
| TQ-QUERY-001 | `useQuery`, `useInfiniteQuery` and `useMutation` take one options object as their first argument; the v4 positional overloads throw in development. |
| TQ-QUERY-002 | `<QueryClientProvider>` requires the `client` prop; the first hook without a provided client throws. |
| TQ-QUERY-007 | `useQueries` / `useSuspenseQueries` require an array in the `queries` option. |
| TQ-QUERY-009 | `hashQueryKey` was renamed to `hashKey` in v5; calling the old export throws. |
| TQ-QUERY-010 | `useIsFetching` / `useIsMutating` accept a filters object when the first argument is supplied. |
| TQ-QUERY-011 | `useQueries` / `useSuspenseQueries` accept an options object as their first argument. |
| TQ-QUERY-012 | The `enabled` option must be a boolean or a callback returning a boolean; any other value throws `Expected enabled to be a boolean or a callback that returns a boolean`. |

**Advisory (12)**

| Rule | Contract |
| --- | --- |
| TQ-QUERY-003 | `useSuspenseQuery` / `useSuspenseInfiniteQuery` expect an options object. |
| TQ-QUERY-004 | `usePrefetchQuery` / `usePrefetchInfiniteQuery` expect an options object. |
| TQ-QUERY-005 | `queryOptions` / `infiniteQueryOptions` expect an options object. |
| TQ-QUERY-006 | The top-level `queryKey` must be an array. |
| TQ-QUERY-008 | Infinite query options need a `getNextPageParam` callback. |
| TQ-QUERY-013 | `new QueryClient()` reads only `queryCache`, `mutationCache` and `defaultOptions`. |
| TQ-QUERY-014 | `onSuccess`, `onError` and `onSettled` were removed from queries and are ignored there. |
| TQ-QUERY-015 | `useErrorBoundary` was renamed to `throwOnError`. |
| TQ-QUERY-016 | `cacheTime` was renamed to `gcTime`. |
| TQ-QUERY-017 | The `keepPreviousData` option was removed in favour of `placeholderData: keepPreviousData`. |
| TQ-QUERY-018 | `<QueryClientProvider>` accepts only `client` and `children`; the v4 `context` and `contextSharing` props are gone. |
| TQ-QUERY-019 | The `isDataEqual` option was removed in favour of `structuralSharing`. |

Every blocking rule is backed by an explicit upstream removal or a runtime throw with a paired upstream
rejection test; the remaining rules are advisory. See [evidence.md](evidence.md) for the per-rule proof,
synthetic examples and deferred candidates, and [sdk-contracts.md](sdk-contracts.md) for the complete
engine-independent contract inventory.

## Best practices (34 entries, 7 topics)

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | one `QueryClient` + provider, `defaultOptions`, server state vs `useState`, `queryOptions`, the v5 object signature |
| `query-keys-and-caching` | 5 | array keys with every variable, key factories, `staleTime` per volatility, `gcTime` vs `staleTime`, `select` |
| `mutations-and-invalidation` | 5 | mutation-only callbacks, targeted invalidation, awaiting invalidations, `setQueryData` from responses, mutation state and retries |
| `optimistic-updates` | 4 | UI-level optimistic state, `onMutate` cancel/snapshot/write, `onError` rollback + `onSettled` resync, pure cache updaters |
| `pagination-and-infinite` | 5 | `placeholderData: keepPreviousData`, page parameters in the key, `initialPageParam`/`getNextPageParam`, flattened pages + `maxPages`, `{ pages, pageParams }` cache shape |
| `suspense-and-ssr` | 5 | suspense + error boundaries, the reduced suspense option set, `useSuspenseQueries`, prefetch/dehydrate/hydrate, a client per server request |
| `error-and-retry` | 5 | retry and `retryDelay`, `throwOnError`, `QueryErrorResetBoundary`, failing from the query function, the abort signal and undefined data |

`core` entries render inline; the six remaining topics are split into per-topic guides when the pack is
rendered into a release guide. Every entry carries an official documentation source, a severity, an
`appliesTo` scope, a concrete `tsx`/`ts` example and an implementation checklist.

## Scope notes

- Only the React documentation set is cited. The Vue, Solid, Angular, Svelte, Lit, Preact and React Native
  adapter pages are out of scope and are not referenced anywhere in this pack.
- The `@tanstack/query-core` runtime is covered through the re-export surface of `@tanstack/react-query`
  (`export * from '@tanstack/query-core'`), which is how React applications consume it.
- The pack pins provenance commit `96e2e6e9227721f64ec1bfbb234c5cabbf47fe28` (5.108.7) while the archived
  checkout used to verify line numbers is `40991b1632e48d50b43c0016fdf4253bd78bc62e` (5.108.9). Both SHAs are
  used in permalinks here; see [evidence.md](evidence.md) for the details of that gap.
- Contracts that cannot be expressed as zero-false-positive selectors are listed at the end of
  [sdk-contracts.md](sdk-contracts.md).
