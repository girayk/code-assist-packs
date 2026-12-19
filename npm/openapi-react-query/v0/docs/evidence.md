# openapi-react-query 0.5.4 - evidence ledger

Pinned package: `openapi-react-query@0.5.4`. Upstream repository
`openapi-ts/openapi-typescript` at commit
`5709d33a5977c4908b9e331f01cd0f9e181b1c37`, package directory
`packages/openapi-react-query`. The runtime surface is one file,
[`src/index.ts`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts) (278 lines), with a single test file
[`test/index.test.tsx`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx) (1229 lines). Every line range below was checked
with the archive line printer against that commit.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `OPENAPI-RQ-001` (preserved, blocking) | [index.ts L191-L195](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | none asserts the failure (the client argument is only ever type-checked) | `createClient(client: FetchClient<Paths, Media>)` declares the fetch client as a required parameter and every member closes over it; the rule requires argument 0 to be present on `createClient`/`default` calls. |
| `OPENAPI-RQ-002` (advisory, instance `useQuery`) | [index.ts L223-L224](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224) | [index.test.tsx L81-L92](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L81-L92) covers the sibling method/path type errors only | `useQuery: (method, path, ...[init, options, queryClient]) => useQuery(queryOptions(method, path, ...), queryClient)`. Argument 0 is the HTTP method: it is uppercased in `queryFn` ([L198](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L198-L198)) and kept in the query key ([L212](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L212-L212)). The selector requires a non-empty string in argument 0. |
| `OPENAPI-RQ-003` (advisory, instance `useSuspenseQuery`) | [index.ts L225-L226](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L225-L226) | same, type-level only | `useSuspenseQuery: (method, path, ...[init, options, queryClient]) => useSuspenseQuery(...)`; identical positional contract to `useQuery`. |
| `OPENAPI-RQ-004` (advisory, instance `useInfiniteQuery`) | [index.ts L227-L229](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L229) | [index.test.tsx L911-L995](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L911-L995) (happy path always passes literals) | `useInfiniteQuery: (method, path, init, options, queryClient) => {...}`; argument 0 is the method, argument 1 the path, and the key is built through `queryOptions(method, path, init)` ([L229](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L229-L229)). |
| `OPENAPI-RQ-005` (advisory, instance `useMutation`) | [index.ts L259-L260](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260) | [index.test.tsx L649-L673](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L649-L673) (two-argument happy path) | `useMutation: (method, path, options, queryClient) => useMutation({ mutationKey: [method, path], mutationFn, ...options }, queryClient)`; argument 0 is the method. |
| `OPENAPI-RQ-006` (advisory, instance `queryOptions`) | [index.ts L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | [index.test.tsx L81-L92](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L81-L92) | `queryOptions = (method, path, ...[init, options]) => ({ queryKey: init === undefined ? [method, path] : [method, path, init], queryFn, ...options })`; argument 0 is the method and becomes the first key element. |
| `OPENAPI-RQ-007` (advisory, instance `useInfiniteQuery` argument 3) | [index.ts L228-L228](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L228-L228) | none asserts the throw | The body starts with `const { pageParamName = "cursor", ...restOptions } = options;`, and the declared parameters mark both `init` and `options` as required ([L121-L126](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L121-L126)). A call with only `(method, path, init)` throws `TypeError: Cannot read properties of undefined (reading 'pageParamName')` before TanStack Query runs. The selector requires a plain object in argument 3. |
| `OPENAPI-RQ-008` (advisory, instance `queryOptions` checks) | [index.ts L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219), spread at [L218](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L218-L218) | none asserts the override | The returned object spreads `...options` **after** the generated `queryKey`/`queryFn`, so a caller-supplied `queryKey` or `queryFn` in argument 3 silently replaces them; the type `Omit<UseQueryOptions<...>, "queryKey" \| "queryFn">` ([L45-L53](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L45-L53)) only blocks it at compile time. An overridden key breaks the `[method, path, init]` destructure in `queryFn` ([L194-L197](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L194-L197)). |
| `OPENAPI-RQ-009` (advisory, instance `useMutation` checks) | [index.ts L259-L276](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276), spread at [L273](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L273-L273) | none asserts the override | `useMutation` writes `mutationKey` and `mutationFn` first and then spreads `...options`, so a `mutationFn`/`mutationKey` in argument 2 replaces the wrapper's fetcher and key; again only the type `Omit<..., "mutationKey" \| "mutationFn">` ([L163-L166](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L163-L166)) prevents it at compile time. |

### Why only one blocking rule

`OPENAPI-RQ-001` is the pack's pre-existing rule and is preserved byte-identically
from git HEAD; its condition is a *missing required argument* on the package's
only factory, which is a hard error at runtime and has no valid neighbour.

Every new selector is `"advisory": true` on purpose. The blocking bar allows
only a manifest `engines.node` rule, an officially removed symbol
(`prohibit`), or a runtime throw with a **paired upstream rejection test**.
This package has none of those:

* `engines` is not declared in `package.json`, so there is no manifest rule
  (see the deferred table below).
* No exported symbol has been removed; the changelog for 0.2.x-0.5.x records
  additions and type/behaviour fixes only.
* **No upstream test asserts a failure for a bad call shape.** The suite is
  entirely happy-path plus type-level assertions: `@ts-expect-error` markers on
  wrong method, wrong path and missing params ([index.test.tsx L81-L92](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L81-L92),
  [L458-L468](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L458-L468)) are compile-time expectations, not runtime
  rejections. `OPENAPI-RQ-007` is a genuine `TypeError` at runtime, but the
  upstream suite never calls `useInfiniteQuery` with fewer than four arguments
  ([L911-L995](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L911-L995), [L1078-L1163](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L1078-L1163)), so it stays
  advisory.
* `OPENAPI-RQ-002`..`006` and `008`/`009` are argument-shape contracts whose
  failure mode is a compile error, a lost type or a silent override - none is a
  throw with an identical upstream rejection test.

### Correction to the previous evidence file

The previous `docs/evidence.md` deferred `useQuery()`, `useSuspenseQuery()`,
`useInfiniteQuery()`, `useMutation()` and `queryOptions()` with the claim that
"these are members of the plain object returned by `createClient()`, not of a
class instance, so the instance selector cannot express their required method
and path arguments". That claim predates factory-instance tracking: the engine's
`kind: "instance"` selector tracks objects returned by a factory call listed in
`names` (here `["createClient", "default"]` from `"openapi-react-query"`), so each
member can carry its own `argumentContract` and `checks`. `OPENAPI-RQ-002`..`009`
replace that deferred entry. The instance selectors were probed against
default imports, renamed default imports, named imports, inline
`createClient(fc).useQuery()` calls, two-client files, hand-written objects with
a `useQuery` property, TanStack's own `useQuery()`, destructured members,
optional-chained calls, spreads and dynamic arguments.

## 2. Manual verification notes

* **`src/index.ts` read in full (278 lines).** Single default export
  `createClient` ([L191-L193](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L193)); the returned object has exactly five
  members ([L221-L277](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L221-L277)) matching the `OpenapiQueryClient` interface
  ([L170-L176](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L170-L176)). Every other named export is a type
  (`QueryKey`, `QueryOptionsFunction`, `UseQueryMethod`,
  `UseInfiniteQueryMethod`, `UseSuspenseQueryMethod`, `UseMutationMethod`,
  `OpenapiQueryClient`, `MethodResponse`), so `import { createClient } from
  "openapi-react-query"` resolves to `undefined`; the selector still tracks it
  because `names` includes `createClient`, which is the documented local name.
* **Argument shapes** were read at the implementation, not in the docs:
  `useQuery`/`useSuspenseQuery` (5 positional slots, rest tuple)
  [L223-L226](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L226); `useInfiniteQuery` (5 slots, none optional in the
  type) [L121-L126](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L121-L126), [L227-L258](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L258); `useMutation`
  (4 slots with optional options) [L161-L168](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L161-L168), [L259-L276](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276);
  `queryOptions` (4 slots) [L55-L59](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L55-L59), [L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219).
* **Error handling** - read `queryFn` [L194-L209](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L194-L209): `if (error) throw
  error` ([L201-L203](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L201-L203)), `data ?? null` for `204`/zero
  `Content-Length` ([L204-L206](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L204-L206)). Grepped the test file for
  `toBeNull`/`toBeUndefined`/`toBeInstanceOf(Error)`: the 204, zero
  Content-Length, non-zero Content-Length and `null` body cases are asserted at
  [L296-L316](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L296-L316), [L318-L341](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L318-L341), [L343-L366](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L343-L366) and
  [L368-L388](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L368-L388).
* **Errors in suspense** - read [index.test.tsx L556-L586](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L556-L586): a
  mocked 500 inside `ErrorBoundary` + `Suspense` renders the parsed
  `error.message`, which is what `OPENAPI-RQ-BP-009` is based on.
* **`queryOptions` contract** - `queryKey` is `[method, path]` only when `init ===
  undefined`, otherwise `[method, path, init]` ([L212](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L212-L212)); the
  two-element case is asserted at [index.test.tsx L235-L243](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L235-L243). The
  passthrough options are spread last ([L218](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L218-L218)).
* **Infinite queries** - read [L227-L258](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L258) and both upstream tests
  ([L911-L995](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L911-L995) asserts `limit=3&cursor=0` then `cursor=1`;
  [L1078-L1163](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L1078-L1163) asserts `pageParamName: "follow_cursor"`).
* **Changelog** - grepped `CHANGELOG.md` for removals: none. The entries used in
  this pack are `queryOptions` as a building block ([L171](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L171-L171)),
  `select` inference ([L100](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L100-L100)),
  `204` handling ([L46](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L46-L46)), the
  `queryFn` narrowing ([L142](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L142-L142)),
  `MethodResponse` ([L91](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L91-L91)) and the
  falsy-data fix ([L133-L134](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L133-L134)).
* **Docs** - read the archived English pages `docs/openapi-react-query/index.md`,
  `query-options.md`, `use-query.md`, `use-suspense-query.md`,
  `use-infinite-query.md` and `use-mutation.md`; each documents `method`
  **(required)**, `path` **(required)**, the query key shape and the examples
  reused by the best practices. Localized pages under `docs/ja/` and
  `docs/zh/` were not read or cited.
* **Manifest** - no `engines` field in `package.json` or in the published
  manifest, so no manifest rule; peers are `@tanstack/react-query ^5.80.0` and
  `openapi-fetch` (`workspace:^` in the repo, `^0.17.0` published)
  ([package.json L71-L74](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/package.json#L71-L74)).

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately NOT encoded as
deterministic rules:

1. **The missing-path form `$api.useQuery("get")`** - `path` is required
   (`PathsWithMethod<Paths, Method>`, [L83-L84](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L83-L84)), but one selector
   object can only test one argument index. Encoding it needs a second selector
   per member (five more rule ids) for a form TypeScript already rejects; the
   method rule (`OPENAPI-RQ-002`..`006`) is the anchor and this stays a
   documented gap (contract rows 11 and 21 in `sdk-contracts.md`).
2. **`useQuery("get", undefined)`** - an explicit `undefined` path is neither
   missing nor a non-empty string at index 1; no rule, to avoid firing on
   optional chaining wrappers.
3. **Method casing in the cache key** - the key keeps the literal
   ([L212](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L212-L212)) while dispatch uppercases it ([L198](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L198-L198)), so
   `"GET"` and `"get"` produce different keys for the same request. The engine
   has no string-literal content matcher and the `HttpMethod` union already
   rejects upper-case literals at compile time; documented as contract rows 7
   and 10 plus `OPENAPI-RQ-BP-014`.
4. **`{}` init produces a different cache key than no init** ([L212](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L212-L212)) -
   a value-shape surprise that a call-shape contract cannot express without
   firing on every legitimate explicit init.
5. **`useQuery`/`useSuspenseQuery` passthrough overrides** - the same silent
   `queryKey`/`queryFn` override that `OPENAPI-RQ-008` catches on
   `queryOptions` also happens through the 4th argument of `useQuery`
   ([L223-L226](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L226), forwarded into `queryOptions`). Encoding it would
   need one more rule id per member; covered by `OPENAPI-RQ-BP-007` and contract
   row 12.
6. **`createClient` rebuilt inside a render** - the highest-value lifecycle
   mistake, but it is a placement rule (module scope vs component body), not a
   call-shape contract. Covered by `OPENAPI-RQ-BP-001`.
7. **Passing `useMutation`/`queryOptions` members outside a React render** - the
   hook members call TanStack hooks directly ([L221-L277](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L221-L277)); the
   engine has no "must be inside a component" check. Covered by contract row 38
   and `OPENAPI-RQ-BP-006`.
8. **Server-side cache sharing** - a module-level `QueryClient` leaks cached
   responses across requests; a global-state rule, not expressible per call.
   Covered by `OPENAPI-RQ-BP-022`.
9. **Schema-required params making `init` mandatory** - conditional on the
   generated `paths` type ([L57-L59](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L57-L59)); the AST cannot see the schema
   type, so the upstream `@ts-expect-error` at [L86-L87](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L86-L87) stays a
   compile-time contract (row 11).
10. **Removed APIs / subpath prohibitions** - nothing to prohibit: single default
    export, single entry point, no removed symbols in the changelog.
11. **Node.js engine** - `engines` is not declared, so there is no supported
    range to compare against.

## 4. Best-practices coverage

22 entries, `OPENAPI-RQ-BP-001` .. `OPENAPI-RQ-BP-022`, every one with the full
13-field shape.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 5 | [index.ts L191-L193](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L193), [index.ts L221-L277](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L221-L277), [index.ts L178-L188](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L178-L188), [index.ts L82-L102](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L82-L102), [openapi-react-query/](https://openapi-ts.dev/openapi-react-query/), [query-options](https://openapi-ts.dev/openapi-react-query/query-options), [use-query](https://openapi-ts.dev/openapi-react-query/use-query), [advanced](https://openapi-ts.dev/advanced) |
| `queries-and-suspense` | 8 | [index.ts L194-L200](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L194-L200), [index.ts L211-L219](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219), [index.ts L227-L246](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L227-L246), [index.test.tsx L40-L50](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L40-L50), [index.test.tsx L405-L436](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L405-L436), [index.test.tsx L911-L995](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L911-L995), [query-options](https://openapi-ts.dev/openapi-react-query/query-options), [use-suspense-query](https://openapi-ts.dev/openapi-react-query/use-suspense-query), [use-infinite-query](https://openapi-ts.dev/openapi-react-query/use-infinite-query) |
| `mutations-and-invalidation` | 4 | [index.ts L259-L276](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276), [index.ts L262-L262](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L262-L262), [index.test.tsx L649-L673](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L649-L673), [index.test.tsx L843-L860](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L843-L860), [use-mutation](https://openapi-ts.dev/openapi-react-query/use-mutation) |
| `ssr-and-error-typing` | 5 | [index.ts L204-L206](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L204-L206), [index.ts L86-L102](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L86-L102), [index.test.tsx L272-L294](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L272-L294), [index.test.tsx L343-L388](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/test/index.test.tsx#L343-L388), [CHANGELOG.md L171](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/CHANGELOG.md#L171-L171), [openapi-react-query/](https://openapi-ts.dev/openapi-react-query/), [query-options](https://openapi-ts.dev/openapi-react-query/query-options) |
| **total** | **22** | |

Examples are TypeScript for the pinned 0.5.x surface (`import createClient from
"openapi-react-query"`, `$api.useQuery("get", path, init, options)`,
`queryOptions` used as a TanStack Query Options object, `mutateAsync` in
try/catch). The one `bash` example is the `openapi-typescript` codegen step.
No best practice duplicates a deterministic rule's wiring advice: the rules carry
the positional-argument and passthrough-key contracts, and the best practices
carry architecture (module-scope wrapper, server/client boundary), lifecycle
placement (where the wrapper and the QueryClient are created, one QueryClient
per test) and cross-cutting decisions (which hook, what to invalidate, where
retries live).
