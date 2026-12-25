# Rules for @tanstack/react-query

This page shows the evidence for each of the 19 rules for `@tanstack/react-query`. The rules were reviewed for release 5.108.7. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 17 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TQ-QUERY-001`](#tq-query-001) | Error | Catches known mistakes, decides in real code | 20,233 | 6,053 | 0 | 0 | 0 | 12 of 12 |
| [`TQ-QUERY-002`](#tq-query-002) | Error | Catches known mistakes, decides in real code | 4,632 | 1,339 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-003`](#tq-query-003) | Warning | Catches known mistakes, decides in real code | 190 | 719 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-004`](#tq-query-004) | Warning | Catches known mistakes, decides in real code | 1 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-005`](#tq-query-005) | Warning | Catches known mistakes, decides in real code | 2,141 | 15 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-006`](#tq-query-006) | Warning | Catches known mistakes, decides in real code | 5,119 | 12,803 | 0 | 0 | 0 | 24 of 24 |
| [`TQ-QUERY-007`](#tq-query-007) | Error | Catches known mistakes, decides in real code | 41 | 303 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-QUERY-008`](#tq-query-008) | Warning | Catches known mistakes, decides in real code | 287 | 296 | 0 | 0 | 0 | 12 of 12 |
| [`TQ-QUERY-009`](#tq-query-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-010`](#tq-query-010) | Warning | Catches known mistakes, decides in real code | 32 | 78 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-QUERY-011`](#tq-query-011) | Error | Catches known mistakes, decides in real code | 344 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-QUERY-012`](#tq-query-012) | Error | Catches known mistakes, decides in real code | 3,542 | 11,313 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-QUERY-013`](#tq-query-013) | Warning | Catches known mistakes, decides in real code | 5,620 | 1,008 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-QUERY-014`](#tq-query-014) | Warning | Catches known mistakes, decides in real code | 9,662 | 8,258 | 0 | 0 | 0 | 54 of 54 |
| [`TQ-QUERY-015`](#tq-query-015) | Warning | Catches known mistakes, decides in real code | 16,265 | 10,930 | 0 | 0 | 0 | 15 of 15 |
| [`TQ-QUERY-016`](#tq-query-016) | Warning | Catches known mistakes, decides in real code | 9,663 | 8,259 | 0 | 0 | 0 | 24 of 24 |
| [`TQ-QUERY-017`](#tq-query-017) | Warning | Confirmed in real code | 9,663 | 8,259 | 0 | 0 | 0 | 24 of 24 |
| [`TQ-QUERY-018`](#tq-query-018) | Warning | Catches known mistakes, decides in real code | 5,971 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-QUERY-019`](#tq-query-019) | Warning | Catches known mistakes, decides in real code | 9,635 | 7,376 | 0 | 0 | 0 | 12 of 12 |

## TQ-QUERY-001

useQuery, useInfiniteQuery and useMutation take an options object as their first argument. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20,233 checks passed and 6,053 stayed open. The rule reached a decision in 278 repositories.
- **New projects:** 1,866 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 4 of 4, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 4 of 4, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 4 of 4).

## TQ-QUERY-002

QueryClientProvider requires a client prop. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,632 checks passed and 1,339 stayed open. The rule reached a decision in 203 repositories.
- **New projects:** 67 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-003

Suspense query hooks expect an options object. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 190 checks passed and 719 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-004

Prefetch query hooks expect an options object. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/usePrefetchQuery.tsx#L38-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 1 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-005

Query options helpers expect an options object. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,141 checks passed and 15 stayed open. The rule reached a decision in 91 repositories.
- **New projects:** 70 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-006

Use an array as the top-level query key. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,119 checks passed and 12,803 stayed open. The rule reached a decision in 238 repositories.
- **New projects:** 626 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 8 of 8, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 8 of 8, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 8 of 8).

## TQ-QUERY-007

Parallel query hooks require an array in the queries option. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 303 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 3 of 3, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 3 of 3).

## TQ-QUERY-008

Infinite query options require a getNextPageParam callback. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 287 checks passed and 296 stayed open. The rule reached a decision in 86 repositories.
- **Corrected:** with v2026.12.24, 68 findings were wrong. Now it is 0.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 4 of 4, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 4 of 4, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 4 of 4).

## TQ-QUERY-009

hashQueryKey was renamed to hashKey in v5. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L393-L395))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-010

Counting hooks accept a filters object when the first argument is supplied. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 78 stayed open. The rule reached a decision in 18 repositories.
- **Known mistakes:** 6 of 6 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 2 of 2, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 2 of 2).

## TQ-QUERY-011

Parallel query hooks accept an options object. ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 344 checks passed and 0 stayed open. The rule reached a decision in 74 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 3 of 3, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 3 of 3).

## TQ-QUERY-012

The enabled option must be a boolean or a callback that returns a boolean; anything else throws when the observer is created. ([source](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,542 checks passed and 11,313 stayed open. The rule reached a decision in 212 repositories.
- **New projects:** 479 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 3 of 3, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 3 of 3).

## TQ-QUERY-013

new QueryClient() reads only queryCache, mutationCache and defaultOptions from its config object. ([source](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,620 checks passed and 1,008 stayed open. The rule reached a decision in 329 repositories.
- **New projects:** 100 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 1 of 1, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 1 of 1, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 1 of 1).

## TQ-QUERY-014

Query callbacks onSuccess, onError and onSettled were removed in v5; they are never invoked on queries and are ignored at runtime. ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9,662 checks passed and 8,258 stayed open. The rule reached a decision in 264 repositories.
- **New projects:** 917 decisions, no findings.
- **Known mistakes:** 54 of 54 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 18 of 18, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 18 of 18, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 18 of 18).

## TQ-QUERY-015

The useErrorBoundary option was renamed to throwOnError in v5 and is ignored under its old name. ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 16,265 checks passed and 10,930 stayed open. The rule reached a decision in 261 repositories.
- **New projects:** 1,760 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 5 of 5, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 5 of 5, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 5 of 5).

## TQ-QUERY-016

The cacheTime option was renamed to gcTime in v5 and is ignored under its old name. ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9,663 checks passed and 8,259 stayed open. The rule reached a decision in 264 repositories.
- **New projects:** 917 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 8 of 8, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 8 of 8, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 8 of 8).

## TQ-QUERY-017

The keepPreviousData boolean option was removed in v5 in favour of placeholderData. ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5))

- **Verdict:** Confirmed in real code.
- **Real code:** 9,663 checks passed and 8,259 stayed open. The rule reached a decision in 264 repositories.
- **New projects:** 917 decisions, 3 findings: 3 right.
- **Known mistakes:** 24 of 24 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 8 of 8, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 8 of 8, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 8 of 8).

## TQ-QUERY-018

QueryClientProvider reads only client and children; the v4 context and contextSharing props no longer exist. ([source](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,971 checks passed and 0 stayed open. The rule reached a decision in 311 repositories.
- **New projects:** 104 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 1 of 1, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 1 of 1, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 1 of 1).

## TQ-QUERY-019

The isDataEqual option was removed in v5 and has no effect. ([source](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9,635 checks passed and 7,376 stayed open. The rule reached a decision in 262 repositories.
- **New projects:** 917 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.75.2: 4 of 4, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 5.80.7: 4 of 4, [HydroshieldMKII/Guardian](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) with release 5.108.9: 4 of 4).

[All rules](../rules.md)
