# elPyzi/zvyappy

The scan reported no problems. 87 of the 170 checks stayed open.

| | |
|---|---|
| Project | [elPyzi/zvyappy](https://github.com/elPyzi/zvyappy), "OpenAPI code generator for TypeScript with a plugin system — generates types, typed request functions, Zod/Valibot/Yup schemas, TanStack Query / SWR hooks, React Hook Form resolvers, Faker factories, " |
| Commit | [`f5d30c9`](https://github.com/elPyzi/zvyappy/tree/f5d30c96ec0e8195840cba908e68204bfe645fdf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 209 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 170 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 83 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **170** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [elPyzi__zvyappy.csv](elPyzi__zvyappy.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 87 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **87** | |

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:15](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L15) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 2 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 4 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:33](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 5 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:45](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L45) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 6 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 8 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:63](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L63) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 9 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 11 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:100](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L100) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 12 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:112](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L112) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 13 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 15 | `TQ-QUERY-006` | [examples/petstore/generated/tanstack.ts:130](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L130) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 16 | `TQ-QUERY-008` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 17 | `TQ-QUERY-008` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 18 | `TQ-QUERY-008` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 19 | `TQ-QUERY-008` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 20 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 22 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 24 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 26 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 28 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:33](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:63](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L63) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 34 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 35 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 36 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:100](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L100) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 38 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-014` | [examples/petstore/generated/tanstack.ts:130](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L130) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 40 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 41 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 42 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:33](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 43 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:36](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L36) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 44 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 45 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 46 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:63](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L63) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:66](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L66) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 48 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:73](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L73) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 49 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 50 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 51 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:100](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L100) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 52 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:103](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L103) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 53 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 55 | `TQ-QUERY-015` | [examples/petstore/generated/tanstack.ts:130](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L130) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 56 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 58 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:33](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 59 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 61 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:63](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L63) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 62 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 63 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 64 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:100](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L100) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 65 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 66 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 67 | `TQ-QUERY-016` | [examples/petstore/generated/tanstack.ts:130](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L130) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 68 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 70 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:33](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L33) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 71 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 72 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 73 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:63](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L63) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 74 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 75 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 76 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:100](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L100) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 77 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 78 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 79 | `TQ-QUERY-017` | [examples/petstore/generated/tanstack.ts:130](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L130) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 80 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:21](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L21) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 81 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:24](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L24) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 82 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:51](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L51) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 83 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:54](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 84 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:88](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L88) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 85 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:91](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L91) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 86 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:118](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L118) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 87 | `TQ-QUERY-019` | [examples/petstore/generated/tanstack.ts:121](https://github.com/elPyzi/zvyappy/blob/f5d30c96ec0e8195840cba908e68204bfe645fdf/examples/petstore/generated/tanstack.ts#L121) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.102.8 | 0 | 37 | 87 | 0 |
| `zod` | 4.5.4 | 0 | 46 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `valibot` | 1.4.2 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **83** | **87** | **0** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 15 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 8 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 12 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 12 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 12 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 8 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios`, `valibot`, `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@faker-js/faker`, `@hey-api/openapi-ts`, `@hookform/resolvers`, `@inquirer/prompts`, `@kubb/cli`, `@kubb/core`, `@kubb/plugin-client`, `@kubb/plugin-oas`, `@kubb/plugin-ts`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@scalar/openapi-parser`, `@scalar/openapi-upgrader`, `@tanstack/solid-query`, `@tanstack/svelte-query`, `@tanstack/vue-query`, `@types/bun`, `commander`, `husky`, `jiti`, `kubb`, `ky`, `msw`, `ofetch`, `openapi-types`, `orval`, `oxlint`, `prettier`, `swr`, `swrv`, `tsc-alias`, `typescript`, `wretch`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/elPyzi/zvyappy.git
cd zvyappy
git checkout f5d30c96ec0e8195840cba908e68204bfe645fdf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
