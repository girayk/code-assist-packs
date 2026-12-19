# openapi-react-query v0 code-assist pack

Pinned package: **openapi-react-query@0.5.4** (npm, TanStack Query wrapper for
openapi-fetch). Upstream repository `openapi-ts/openapi-typescript`, pinned
commit `5709d33a5977c4908b9e331f01cd0f9e181b1c37`. The package lives in
`packages/openapi-react-query` inside that monorepo, so source citations point
at `packages/openapi-react-query/...` and documentation citations point at
`docs/openapi-react-query/...` (or the archived `openapi-ts.dev` pages) in the
same commit.

This pack teaches an assistant to write correct code against the **TanStack
Query wrapper** returned by `createClient(fetchClient)`: the five members
(`queryOptions`, `useQuery`, `useSuspenseQuery`, `useInfiniteQuery`,
`useMutation`), the positional argument contract every member shares, the
`[method, path, init]` query-key / `[method, path]` mutation-key derivation,
invalidation and cache updates, Suspense and error boundaries, error typing from
the schema's error responses, and server-side prefetching/hydration. Low-level
fetch-client behaviour (request serialization, middleware, `createFinalURL`, the
`{ data, error }` envelope) is the sibling `openapi-fetch` pack's job and is not
duplicated here; the two packages only share the upstream repository and docs
tree. The pack ships 9 deterministic AST rules for the contracts provable in the
pinned source, plus 22 best-practice entries organised into 4 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

9 rules: 1 blocking (`OPENAPI-RQ-001`, the pre-existing `createClient()`
argument-presence contract preserved from HEAD) and 8 advisory. The new rules
are real, verified contracts, but none of them meets this pack's blocking bar -
the package declares no `engines`, has removed no exported symbol, and the
upstream suite contains no rejection test asserting the same failure for the same
argument condition - so they are advisory and never fail a build.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| OPENAPI-RQ-001 | call `argumentContract` (`createClient`, `default`) | blocking | `createClient()` requires the openapi-fetch client it wraps as argument 0. |
| OPENAPI-RQ-002 | instance `useQuery` `argumentContract` | advisory | `useQuery()` takes the HTTP method as a non-empty string in argument 0; nothing, `undefined`, `""` or a TanStack-style options object all fail the contract. |
| OPENAPI-RQ-003 | instance `useSuspenseQuery` `argumentContract` | advisory | `useSuspenseQuery()` takes the HTTP method as argument 0, exactly like `useQuery()`. |
| OPENAPI-RQ-004 | instance `useInfiniteQuery` `argumentContract` | advisory | `useInfiniteQuery()` takes the HTTP method as argument 0; the key is built from that literal. |
| OPENAPI-RQ-005 | instance `useMutation` `argumentContract` | advisory | `useMutation()` takes the HTTP method as argument 0 and builds `mutationKey` `[method, path]` from it. |
| OPENAPI-RQ-006 | instance `queryOptions` `argumentContract` | advisory | `queryOptions()` takes the HTTP method as argument 0; it becomes the first element of the generated `queryKey`. |
| OPENAPI-RQ-007 | instance `useInfiniteQuery` `argumentContract` (argument 3) | advisory | `useInfiniteQuery()` destructures its 4th argument unconditionally, so a call without the infinite-query options object throws a `TypeError`. |
| OPENAPI-RQ-008 | instance `queryOptions` `checks` (`expect: "absent"`) | advisory | `queryKey`/`queryFn` inside the passthrough options object are spread last and silently replace the generated key and fetcher. |
| OPENAPI-RQ-009 | instance `useMutation` `checks` (`expect: "absent"`) | advisory | `mutationKey`/`mutationFn` inside the `useMutation` options object are spread last and silently replace the wrapper's fetcher and key. |

Rule sources:

* `OPENAPI-RQ-001` cites [index.ts L191-L195](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) (the preserved HEAD
  evidence URL) - `createClient(client: FetchClient<Paths, Media>)` declares the
  fetch client as a required parameter.
* `OPENAPI-RQ-002`..`006` cite the per-member implementation lines
  ([L223-L224](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224), [L225-L226](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L225-L226), [L227-L229](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L229),
  [L259-L260](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260), [L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219)).
* `OPENAPI-RQ-007` cites the unconditional destructure at [L228](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L228-L228).
* `OPENAPI-RQ-008` / `OPENAPI-RQ-009` cite the option spreads at
  [L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) and [L259-L276](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276).
* No new rule carries a `test` permalink: the upstream suite has no rejection
  test asserting these failures (its checks are happy-path runs plus
  `@ts-expect-error` type assertions at [index.test.tsx L81-L92](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L81-L92) and
  [L458-L468](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L458-L468)). The one runtime `TypeError` (rule 007) is only
  ever exercised with four arguments upstream ([L911-L995](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L911-L995)).

## Best practices

22 entries (`OPENAPI-RQ-BP-001` ... `OPENAPI-RQ-BP-022`), every one with the full
13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 5 |
| `queries-and-suspense` | 8 |
| `mutations-and-invalidation` | 4 |
| `ssr-and-error-typing` | 5 |
| **total** | **22** |

### How `core` renders

The 5 `core` entries (module-scope wrapper, literal method/path, generated
`paths` types, init vs. TanStack-options slots, no untyped wrapper) render
inline in the main guide produced by `renderGuide(pack)`, together with every
deterministic rule ID (blocking and advisory) and an index of the other topics.
The three non-core topics render as separate topic guides through
`renderTopicGuides(pack)`: `queries-and-suspense`, `mutations-and-invalidation`
and `ssr-and-error-typing`. Each topic guide contains its own entries with their
guidance, avoid/prefer pairs, checklists, examples and citations.

## Files in this pack

* `pack.json` - catalog entry: preserved evidence list, 9 selectors and 22 best
  practices.
* `docs/README.md` - this overview.
* `docs/evidence.md` - per-rule evidence ledger, the blocking-bar reasoning, the
  correction to the previous "cannot express" deferral, manual verification
  notes, deliberate omissions and best-practice coverage.
* `docs/sdk-contracts.md` - 41 numbered contracts (throws, API-error paths, type
  constraints, key-shape and spread-order surprises and the absence of removed
  symbols) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at commit
`5709d33a5977c4908b9e331f01cd0f9e181b1c37` with an in-range line anchor
(`packages/openapi-react-query/...`, `docs/...`) or an archived English page of
the official documentation site (`openapi-ts.dev/openapi-react-query/*` and
`openapi-ts.dev/*` pages, e.g. <https://openapi-ts.dev/openapi-react-query/query-options>).
Localized pages under `docs/ja/` and
`docs/zh/` are not cited. Package metadata is also published at
<https://registry.npmjs.org/openapi-react-query/0.5.4>.
