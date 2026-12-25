# 13axis/openapi-react

The scan reported no problems. 30 of the 88 checks stayed open.

| | |
|---|---|
| Project | [13axis/openapi-react](https://github.com/13axis/openapi-react), "Typed fetch and TanStack Query clients for the Routes map @axisma/openapi-tsgen generates" |
| Commit | [`29368c7`](https://github.com/13axis/openapi-react/tree/29368c752619807a94b14f50ebc80ba8769ca74f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 88 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 49 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **88** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [13axis__openapi-react.csv](13axis__openapi-react.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `OPENAPI-FETCH-005` | [test/hooks.test.ts:41](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/hooks.test.ts#L41) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-005` | [test/query.test.ts:30](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/query.test.ts#L30) | Cannot verify openapi-fetch#default fetch |
| 3 | `OPENAPI-FETCH-005` | [test/query.test.ts:152](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/query.test.ts#L152) | Cannot verify openapi-fetch#default fetch |
| 4 | `TLR-006` | [test/hooks.test.ts:71](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/hooks.test.ts#L71) | Cannot verify @testing-library/react#renderHook onUncaughtError |
| 5 | `TLR-008` | [test/hooks.test.ts:71](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/hooks.test.ts#L71) | Cannot verify @testing-library/react#renderHook legacyRoot |
| 6 | `TLR-015` | [test/hooks.test.ts:71](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/hooks.test.ts#L71) | Cannot verify @testing-library/react#renderHook initialProps, container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, h |
| 7 | `TQ-QUERY-001` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-003` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 9 | `TQ-QUERY-006` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 12 | `TQ-QUERY-008` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 13 | `TQ-QUERY-012` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 15 | `TQ-QUERY-014` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 16 | `TQ-QUERY-014` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 17 | `TQ-QUERY-014` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 18 | `TQ-QUERY-015` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 19 | `TQ-QUERY-015` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 20 | `TQ-QUERY-015` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 21 | `TQ-QUERY-015` | [src/query.ts:247](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L247) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 22 | `TQ-QUERY-016` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 23 | `TQ-QUERY-016` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 24 | `TQ-QUERY-016` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 25 | `TQ-QUERY-017` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 26 | `TQ-QUERY-017` | [src/query.ts:214](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L214) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 27 | `TQ-QUERY-017` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 28 | `TQ-QUERY-019` | [src/query.ts:212](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L212) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 29 | `TQ-QUERY-019` | [src/query.ts:218](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/src/query.ts#L218) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 30 | `VITEST-002` | [test/hooks.test.ts:18](https://github.com/13axis/openapi-react/blob/29368c752619807a94b14f50ebc80ba8769ca74f/test/hooks.test.ts#L18) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 36 | 3 | 3 |
| `@tanstack/react-query` | 5.105.0 | 0 | 5 | 23 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 3 | 3 | 6 |
| `react` | 19.3.1 | 0 | 4 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 1 | 0 |
| `openapi-react-query` | 0.5.4 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **49** | **30** | **9** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 3 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 2 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 4 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 2 | 0 | 0 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 1 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 18 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 1 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `openapi-react-query`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/changelog-github`, `@changesets/cli`, `@types/react`, `@types/react-dom`, `jsdom`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/13axis/openapi-react.git
cd openapi-react
git checkout 29368c752619807a94b14f50ebc80ba8769ca74f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
