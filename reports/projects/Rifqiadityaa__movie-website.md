# Rifqiadityaa/movie-website

The scan reported no problems. 30 of the 47 checks stayed open.

| | |
|---|---|
| Project | [Rifqiadityaa/movie-website](https://github.com/Rifqiadityaa/movie-website) |
| Commit | [`02b5f5e`](https://github.com/Rifqiadityaa/movie-website/tree/02b5f5ec7bb541f6b090af634fa756f55abfa335) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 799 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 47 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **47** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Rifqiadityaa__movie-website.csv](Rifqiadityaa__movie-website.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-006` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 2 | `TQ-QUERY-006` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-006` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 4 | `TQ-QUERY-006` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 5 | `TQ-QUERY-008` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 6 | `TQ-QUERY-008` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 7 | `TQ-QUERY-012` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 8 | `TQ-QUERY-012` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 11 | `TQ-QUERY-014` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 12 | `TQ-QUERY-014` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 13 | `TQ-QUERY-014` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 14 | `TQ-QUERY-014` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 15 | `TQ-QUERY-015` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 16 | `TQ-QUERY-015` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 17 | `TQ-QUERY-015` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 18 | `TQ-QUERY-015` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 19 | `TQ-QUERY-016` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 20 | `TQ-QUERY-016` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 21 | `TQ-QUERY-016` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 22 | `TQ-QUERY-016` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 23 | `TQ-QUERY-017` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 24 | `TQ-QUERY-017` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 25 | `TQ-QUERY-017` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 26 | `TQ-QUERY-017` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 27 | `TQ-QUERY-019` | [src/hooks/useGetMovieBySearchQuery.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieBySearchQuery.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 28 | `TQ-QUERY-019` | [src/hooks/useGetMovieCredits.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieCredits.ts#L26) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 29 | `TQ-QUERY-019` | [src/hooks/useGetMovieDetail.ts:26](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMovieDetail.ts#L26) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 30 | `TQ-QUERY-019` | [src/hooks/useGetMoviesByFilter.ts:33](https://github.com/Rifqiadityaa/movie-website/blob/02b5f5ec7bb541f6b090af634fa756f55abfa335/src/hooks/useGetMoviesByFilter.ts#L33) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.83.0 | 0 | 7 | 30 | 0 |
| `react` | 19.1.0 | 0 | 5 | 0 | 0 |
| `react-router` | 7.7.0 | 0 | 0 | 0 | 4 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| `vite` | 7.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **30** | **4** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react-router` 7.7.0 (rules cover 8.x), `vite` 7.0.4 (rules cover 8.x).
- **No matching code.** The rules for `date-fns`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@openapitools/openapi-generator-cli`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react-swc`, `class-variance-authority`, `clsx`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `fs-extra`, `globals`, `lucide-react`, `react-error-boundary`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Rifqiadityaa/movie-website.git
cd movie-website
git checkout 02b5f5ec7bb541f6b090af634fa756f55abfa335
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
