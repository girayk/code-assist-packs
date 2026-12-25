# openapi-typesafe/openapi-typesafe

The scan reported no problems. 74 of the 601 checks stayed open.

| | |
|---|---|
| Project | [openapi-typesafe/openapi-typesafe](https://github.com/openapi-typesafe/openapi-typesafe) |
| Commit | [`84d1bc8`](https://github.com/openapi-typesafe/openapi-typesafe/tree/84d1bc8eb6a6e4d82a186984231b3112a5e1382a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,386 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 601 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 484 | The code follows the rule |
| Open | 74 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 43 | The rule does not concern this place or the installed version |
| **Total** | **601** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [openapi-typesafe__openapi-typesafe.csv](openapi-typesafe__openapi-typesafe.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 72 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **74** | |

<details>
<summary>All 74 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [packages/openapi-typesafe-fetch/examples/nextjs/app/page.tsx:1](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-fetch/examples/nextjs/app/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-RSC-001` | [packages/openapi-typesafe-fetch/examples/nextjs/app/page.tsx:1](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-fetch/examples/nextjs/app/page.tsx#L1) | Unresolved nested view calls |
| 3 | `TQ-QUERY-001` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-001` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Unresolved argument of @tanstack/react-query#useQuery |
| 5 | `TQ-QUERY-001` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Unresolved argument of @tanstack/react-query#useQuery |
| 7 | `TQ-QUERY-001` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-002` | [packages/openapi-typesafe-react-query/test/empty-error-responses.test.tsx:62](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/empty-error-responses.test.tsx#L62) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 9 | `TQ-QUERY-002` | [packages/openapi-typesafe-react-query/test/infinite-page-param-name.test.tsx:44](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/infinite-page-param-name.test.tsx#L44) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-002` | [packages/openapi-typesafe-react-query/test/infinite-query-fixes.test.tsx:45](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/infinite-query-fixes.test.tsx#L45) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 11 | `TQ-QUERY-002` | [packages/openapi-typesafe-react-query/test/query-key-headers-merge.test.tsx:226](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-key-headers-merge.test.tsx#L226) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 12 | `TQ-QUERY-002` | [packages/openapi-typesafe-react-query/test/query-method.test.tsx:26](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-method.test.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 13 | `TQ-QUERY-003` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 14 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 16 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 17 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/index.test.tsx:290](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L290) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 19 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-008` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 24 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 26 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 34 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/index.test.tsx:290](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L290) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 35 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 36 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 38 | `TQ-QUERY-014` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 40 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 41 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 42 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/src/index.ts:628](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L628) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 43 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/index.test.tsx:290](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L290) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 45 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 46 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-015` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 49 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 50 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 51 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 52 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 53 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/index.test.tsx:290](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L290) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 54 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 55 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 56 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-016` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 58 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 59 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/src/index.ts:600](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L600) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 60 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 61 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 62 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/index.test.tsx:290](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L290) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 63 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 64 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 65 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 66 | `TQ-QUERY-017` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 67 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/src/index.ts:595](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L595) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 68 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/src/index.ts:609](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/src/index.ts#L609) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 69 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/test/index.test.tsx:137](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/index.test.tsx#L137) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 70 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:39](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L39) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 71 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/test/initial-data.test.ts:43](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/initial-data.test.ts#L43) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 72 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:250](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L250) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 73 | `TQ-QUERY-019` | [packages/openapi-typesafe-react-query/test/query-cache.test.tsx:276](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-react-query/test/query-cache.test.tsx#L276) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 74 | `VUE-005` | [packages/openapi-typesafe-fetch/examples/vue-3/src/main.ts:6](https://github.com/openapi-typesafe/openapi-typesafe/blob/84d1bc8eb6a6e4d82a186984231b3112a5e1382a/packages/openapi-typesafe-fetch/examples/vue-3/src/main.ts#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 261 | 0 | 6 |
| `@tanstack/react-query` | 5.106.1 | 0 | 72 | 71 | 0 |
| `zod` | 4.6.7 | 0 | 111 | 0 | 0 |
| `next` | 16.4.5 | 0 | 9 | 2 | 24 |
| `openapi-fetch` | 0.17.0 | 0 | 5 | 0 | 9 |
| `axios` | 1.21.0 | 0 | 8 | 0 | 3 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 6 | 0 | 1 |
| `vitest` | 5.1.0 | 0 | 5 | 0 | 0 |
| `vue` | 3.5.45 | 0 | 2 | 1 | 0 |
| `express` | 5.3.0 | 0 | 2 | 0 | 0 |
| `react` | 19.3.1 | 0 | 2 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| `@sveltejs/kit` | 3.1.1 | 0 | 0 | 0 | 0 |
| `openapi-react-query` | 0.5.4 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **484** | **74** | **43** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 5 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 5 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 2 | 1 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 3 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 49 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 49 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 5 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 48 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 44 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-013`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 49 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 5 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 6 | 5 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 40 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 10 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 9 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 7 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 16 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 62 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@sveltejs/kit`, `openapi-react-query`, `react-dom`, `svelte` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `openapi-fetch`, `openapi-react-query`, `react`, `react-dom`, `vitest`, so their rules did not run.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@playwright/test`, `@redocly/openapi-core`, `@size-limit/preset-small-lib`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@tsconfig/node22`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/yargs-parser`, `@typescript/typescript6`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vue/tsconfig`, `ansi-colors`, `change-case`, `degit`, `dependency-cruiser`, `execa`, `fast-check`, `feature-fetch`, `jsdom`, `lefthook`, `linkinator`, `msw`, `node-forge`, `openapi-typescript`, `openapi-typescript-fetch`, `parse-json`, `prettier`, `publint`, `react-error-boundary`, `scule`, `size-limit`, `strip-ansi`, `supports-color`, `svelte-check`, `turbo`, `typescript`, `typescript-5.4`, `typescript-5.9`, `typescript-6.0`, `typescript-7.0`, `typescript-7.1-beta`, `unbuild`, `undici`, `vite-node`, `vitepress`, `vitepress-plugin-llms`, `vue-tsc`, `yaml`, `yargs-parser`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/openapi-typesafe/openapi-typesafe.git
cd openapi-typesafe
git checkout 84d1bc8eb6a6e4d82a186984231b3112a5e1382a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
