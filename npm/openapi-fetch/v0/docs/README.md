# openapi-fetch v0 code-assist pack

Pinned package: **openapi-fetch@0.17.0** (npm, TypeScript-first fetch client).
Upstream repository `openapi-ts/openapi-typescript`, pinned commit
`5709d33a5977c4908b9e331f01cd0f9e181b1c37`. The package lives in
`packages/openapi-fetch` inside that monorepo, so every source citation below
points at `packages/openapi-fetch/src/`, `packages/openapi-fetch/test/`,
`packages/openapi-fetch/CHANGELOG.md` or `docs/openapi-fetch/*.md` at that
commit.

This pack teaches an assistant to write correct code against the openapi-fetch
0.17 **fetch client** - creating the typed client from a generated `paths`
schema, calling the request methods, serializing path/query/header parameters,
choosing `parseAs` and body serializers, branching on the `{ data, error,
response }` envelope instead of throwing, registering middleware for auth and
error handling, keeping secrets out of the browser, and testing with an injected
`fetch` spy or MSW. It ships deterministic AST rules for the contracts provable
in the pinned source, plus 25 best-practice entries organised into 5 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory. TanStack Query hooks (`useQuery`, `useMutation`, `queryOptions`,
`useSuspenseQuery`) belong to the sibling `openapi-react-query` pack and are
deliberately out of scope here.

## Deterministic rules

11 rules: 3 pre-existing (shipped before the advisory policy and preserved
byte-identically, so they carry no `advisory` flag) and 8 advisory. Advisory
rules are real, verified SDK contracts, but they never fail a build.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| OPENAPI-FETCH-001 | call argumentContract (`wrapAsPathBasedClient`) | pre-existing (preserved) | `wrapAsPathBasedClient()` requires the client it should wrap; `new Proxy(undefined, ...)` throws otherwise. |
| OPENAPI-FETCH-002 | call argumentContract (`createFinalURL`) | pre-existing (preserved) | `createFinalURL()` requires the options object that provides `baseUrl` and the serializers. |
| OPENAPI-FETCH-003 | call argumentContract (`removeTrailingSlash`) | pre-existing (preserved) | `removeTrailingSlash()` requires a URL string; `url.endsWith()` throws otherwise. |
| OPENAPI-FETCH-004 | instance requireAwait (`GET`/`POST`/`PUT`/`PATCH`/`DELETE`/`HEAD`/`OPTIONS`/`TRACE`) | advisory | The request methods are async wrappers around `coreFetch` and resolve to `{ data, error, response }`; a discarded call (`api.GET('/pets');`) never observes the result. |
| OPENAPI-FETCH-005 | call checks (`createClient` / `createPathBasedClient` options) | advisory | The `fetch` option must be a function; `coreFetch` calls it for every request and a non-function throws `TypeError` on the first one. |
| OPENAPI-FETCH-006 | call checks (`createClient` options) | advisory | `bodySerializer` must be a function `(body, headers) => any`; it is called for every request that defines a body. |
| OPENAPI-FETCH-007 | call checks (`createClient` options) | advisory | `querySerializer` must be a function or a `{ array, object, allowReserved }` options object; any other value is silently ignored by `createQuerySerializer()`. |
| OPENAPI-FETCH-008 | call argumentContract (`createClient`, `createPathBasedClient`) | advisory | The single argument must be an options object; other values are spread into `{}` so `createClient('API_BASE_URL')` silently keeps `baseUrl: ""`. `createClient()` and `createClient(null)` are valid. |
| OPENAPI-FETCH-009 | instance checks (`client.use`) | advisory | `use()` requires a middleware object with at least one of `onRequest`, `onResponse` or `onError`; anything else throws `Middleware must be an object with one of ...`. A bare `use()` is a valid no-op. |
| OPENAPI-FETCH-010 | instance prohibit (`use`/`eject` on a path-based client) | advisory | A path-based client answers every property through the Proxy URL forwarder, so `use()`/`eject()` on `createPathBasedClient()`/`wrapAsPathBasedClient()` output throw at runtime; register middleware on the core client first. |
| OPENAPI-FETCH-011 | call argumentContract (`serializePrimitiveParam`) | advisory | The value argument must be a primitive; an object throws `Deeply-nested arrays/objects aren't supported. Provide your own querySerializer()...`. |

Rule sources:

- The three preserved rules cite the pinned implementation of the helpers they
  guard, `src/index.js` L386-L388, L639-L641 and L684-L688.
- Rule 004 cites the returned method table ([index.js L281-L312](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312)); rules 005-008 cite the `createClient`
  option destructuring ([index.js L24-L37](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37)); rule 009 cites `use()` ([index.js L314-L324](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324));
  rule 010 cites the Proxy handler and `wrapAsPathBasedClient` ([index.js L374-L405](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L374-L405)); rule 011 cites `serializePrimitiveParam` ([index.js L422-L432](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L422-L432)).
- No new rule carries a `test` permalink: the upstream suite contains no test
  that asserts any of these throws (`Middleware must be`, `Deeply-nested`,
  `must return new Request` and `toThrow` all grep to zero hits in
  `packages/openapi-fetch/test/`), so every new rule stays advisory.
- `openapi-fetch@0.17.0` publishes no `engines` field, so this pack adds no
  manifest rule.

## Best practices

25 entries (`OPENAPI-FETCH-BP-001` ... `OPENAPI-FETCH-BP-025`), every one with
the full 13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 5 |
| `typed-requests-and-params` | 5 |
| `error-handling-and-bodies` | 5 |
| `middleware-and-auth` | 6 |
| `serialization-and-testing` | 4 |
| **total** | **25** |

### How `core` renders

The 5 `core` entries render inline in the main guide produced by
`renderGuide(pack)`, together with every deterministic rule ID (pre-existing and
advisory) and an index of the other topics. The four non-core topics render as
separate topic guides through `renderTopicGuides(pack)`:
`typed-requests-and-params`, `error-handling-and-bodies`, `middleware-and-auth`
and `serialization-and-testing`. Each topic guide contains its own entries with
their guidance, avoid/prefer pairs, checklists, examples and citations.

## Files in this pack

- `pack.json` - catalog entry: preserved manifest/evidence/selectors plus the 8
  appended selectors and the 25 best practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, manual verification notes,
  zero-false-positive probe log, deliberate omissions and best-practice coverage.
- `docs/sdk-contracts.md` - 40 numbered contracts (throws, API/serializer
  behaviour, type constraints and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at commit
`5709d33a5977c4908b9e331f01cd0f9e181b1c37` with an in-range line anchor
(`packages/openapi-fetch/**` and `docs/openapi-fetch/**`), or an archived
English page of the official documentation (`openapi-ts.dev/openapi-fetch/*`,
`openapi-ts.dev/introduction`, `openapi-ts.dev/advanced`). No localized
(`ja`, `zh`) page is cited. Package metadata is also published at
https://registry.npmjs.org/openapi-fetch/0.17.0.
