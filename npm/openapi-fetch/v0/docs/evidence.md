# openapi-fetch v0 - evidence ledger

Pinned package: `openapi-fetch@0.17.0`. Upstream repository
`openapi-ts/openapi-typescript` at commit
`5709d33a5977c4908b9e331f01cd0f9e181b1c37`, package directory
`packages/openapi-fetch` (so every source citation below is
`.../blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/<path>`,
and documentation citations are `.../docs/openapi-fetch/<page>.md`). The npm
manifest publishes no `gitHead`, so the commit is resolved from the annotated
upstream tag `openapi-fetch@0.17.0`; `packages/openapi-fetch/package.json` at that
commit declares version `0.17.0`, and the archive `manifest.json` has
`engines: null`. Every line range below was checked with the archive line printer
against that commit.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `OPENAPI-FETCH-001` (preserved) | [index.js L386-L388](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L386-L388) | none asserts the failure | `wrapAsPathBasedClient(coreClient)` builds `new Proxy(coreClient, handler)`; a missing argument raises `TypeError: Cannot create proxy with a non-object as target or handler` before any request is made. |
| `OPENAPI-FETCH-002` (preserved) | [index.js L639-L641](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L639-L641) | none asserts the failure | `createFinalURL(pathname, options)` reads `options.baseUrl` on its second statement, so a missing options object throws `TypeError: Cannot read properties of undefined (reading 'baseUrl')`. |
| `OPENAPI-FETCH-003` (preserved) | [index.js L684-L688](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L684-L688) | none asserts the failure | `removeTrailingSlash(url)` calls `url.endsWith("/")`; a missing (or non-string) value throws immediately. |
| `OPENAPI-FETCH-004` (advisory) | [index.js L281-L312](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312), async core at [index.js L45](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L45) | none (the specs only assert the resolved shape) | Every returned method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`, `TRACE`) is `return coreFetch(url, { ...init, method })` and `coreFetch` is `async`, so each call yields a Promise of `{ data, error, response }`; a bare expression statement discards it, and a non-2xx never throws. |
| `OPENAPI-FETCH-005` (advisory) | [index.js L24-L37](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) (option at L28, call site at [L171](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L171)) | none | `fetch` is destructured from the options object and invoked as `await fetch(request, requestInitExt)`; a non-function value (`fetch: "x"`, `fetch: {}`) throws `TypeError: fetch is not a function` on the first request. Documented type is `fetch` ([api.md L21](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L21)). |
| `OPENAPI-FETCH-006` (advisory) | [index.js L24-L37](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) (option at L30, call at [L81-L92](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L81-L92)) | none | `bodySerializer = globalBodySerializer ?? defaultBodySerializer` is called as a function for any request with `body !== undefined`; a non-function value throws `TypeError: bodySerializer is not a function`. |
| `OPENAPI-FETCH-007` (advisory) | [index.js L24-L37](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) (resolution at [L65-L77](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L65-L77)) | none | `querySerializer` is used directly when it is a function, otherwise handed to `createQuerySerializer(options)` which only reads `options?.array`, `options?.object` and `options?.allowReserved`. A string/array value therefore does not throw: it silently leaves the default `form`/`deepObject` serialization in place. Documented shape: `QuerySerializerOptions` ([index.d.ts L44-L67](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L44-L67)). |
| `OPENAPI-FETCH-008` (advisory) | [index.js L24-L35](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | none | The only parameter is destructured from `{ ...clientOptions }`. Spreading a string, number or boolean succeeds and yields no `baseUrl`/`fetch`/serializer keys, so `createClient("API_BASE_URL")` silently produces a client with `baseUrl: ""` instead of throwing. `createClient()` and `createClient(null)` are valid (defaults apply). |
| `OPENAPI-FETCH-009` (advisory) | [index.js L314-L324](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | [middleware.test.ts L455-L462](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/middleware/middleware.test.ts#L455-L462) (type-level only) | `use()` skips falsy values and rejects anything else where `typeof m !== "object"` or none of `onRequest` / `onResponse` / `onError` is an own-or-inherited key: `Error: Middleware must be an object with one of \`onRequest()\`, \`onResponse() or \`onError()\``. The upstream test only proves the *type* `Middleware` is not `{}`; it does not assert the throw, so the rule stays advisory. `client.use()` with no argument is a valid no-op. |
| `OPENAPI-FETCH-010` (blocking) | [index.js L374-L405](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L374-L405) | none | `wrapAsPathBasedClient` puts a `Proxy` (get trap at L375-L379) on the prototype chain of the returned object; any property access, including `use` and `eject`, is answered with a `PathCallForwarder` instead of a client method, so `createPathBasedClient(opts).use(mw)` throws `TypeError: ... is not a function` and registers nothing. Documented in [api.md L78-L93](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L78-L93). Reproduced with the published release. |
| `OPENAPI-FETCH-011` (blocking) | [index.js L422-L432](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L422-L432) | none | `serializePrimitiveParam(name, value, options)` throws `Error: Deeply-nested arrays/objects aren't supported. Provide your own \`querySerializer()\` to handle these.` when `typeof value === "object"`; `null`/`undefined` return `""` and primitives are encoded (or kept verbatim with `allowReserved: true`). Reproduced with the published release. |

### Which rules block

A rule blocks only when the code certainly fails with the pinned release. An
upstream rejection test is cited when there is one; the other failures were run
with the published package.

* `OPENAPI-FETCH-001`, `-002` and `-003` block: the exported helpers throw
  synchronously without their argument.
* `OPENAPI-FETCH-010` and `-011` block: `use()` and `eject()` on a path-based
  client and an object passed to `serializePrimitiveParam()` throw every time.
* `OPENAPI-FETCH-004` to `-009` are advisory: the code runs, or fails only for
  some requests or values.

Notes on the evidence:

* **No manifest rule.** `openapi-fetch@0.17.0` publishes no `engines` field
  (`manifest.json` has `engines: null`); the docs mention "Node >= 18.0.0" only
  as a support table in prose ([index.md L194-L200](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/index.md#L194-L200)),
  which is not a machine-readable range, so no engine rule is allowed.
* **No removed symbol.** Grepped `CHANGELOG.md`: the breaking entries describe
  behaviour changes (0.14.0 dropped the minified build, 0.15.x/0.16.0/0.17.0
  added request-level middleware, `pathSerializer`, text-first JSON parsing and
  `readOnly`/`writeOnly` markers). No exported symbol was removed or renamed, so
  no `prohibit` rule can name a dead API.
* **No paired rejection test.** Grepped `packages/openapi-fetch/test/` for
  `Middleware must be`, `Deeply-nested`, `must return new Request` and
  `toThrow`: zero hits. No upstream test asserts any of these throws.

## 2. Manual verification notes

* **`createClient` option handling** - read `repo/packages/openapi-fetch/src/index.js`
  lines 24-38: the parameter is destructured from `{ ...clientOptions }`,
  `baseUrl` defaults to `""` and is passed through `removeTrailingSlash()`,
  `requestInitExt` is gated by `supportsRequestInitExt()` (lines 4-10). Confirms
  rules 005-008 and the "non-object argument is silently dropped" contract.
* **Request pipeline** - read `index.js` lines 45-131 (`coreFetch`: per-request
  option resolution, `mergeHeaders` ordering, `Content-Type` injection,
  middleware concatenation, `new Request(createFinalURL(...))`, extra-key copy)
  and 133-236 (middleware loops, `onError`/`onResponse` order and throw guards).
* **Response pipeline** - read `index.js` lines 238-274: empty-content guard
  (204 / HEAD / `Content-Length: 0` without `chunked`), `parseAs === "stream"`,
  the text-first JSON fallback and the text/JSON error parser.
* **Returned client surface** - read `index.js` lines 277-334: the eight HTTP
  methods plus `request()`, `use()` and `eject()` (rule 004, 009, and the
  `eject`-by-identity contract).
* **Path-based client** - read `index.js` lines 337-414: `PathCallForwarder`,
  `PathClientProxyHandler.get`, the prototype-chain wiring in
  `wrapAsPathBasedClient` and `createPathBasedClient` delegating to it (rule 010).
* **Serializers** - read `index.js` lines 422-525 (`serializePrimitiveParam`,
  `serializeObjectParam`, `serializeArrayParam`), 531-570
  (`createQuerySerializer`), 577-613 (`defaultPathSerializer`), 619-633
  (`defaultBodySerializer`), 639-688 (`createFinalURL`, `mergeHeaders`,
  `removeTrailingSlash`).
* **Types** - read `repo/packages/openapi-fetch/src/index.d.ts` in full: 345
  lines covering `ClientOptions` (L16-L33), `HeadersOptions` (L35-L37),
  `QuerySerializerOptions` (L44-L67), `ParseAs`/`BodyType` (L73-L85),
  `ParamsOption` (L93-L99), `FetchResponse` (L112-L122), `RequestOptions`
  (L124-L134), `Middleware` (L145-L190), `Client` (L207-L252),
  `createClient`/`wrapAsPathBasedClient`/`createPathBasedClient` (L267-L282) and
  the helper declarations (L283-L345).
* **Already-verified membership** - probed the real engine with the working
  selectors: `names: ["default", "createClient", "createPathBasedClient"]` tracks
  the objects returned by `createClient()` **and** `createPathBasedClient()` for
  both default and named imports, so rules 004, 008 and 009 are expressible. The
  earlier pack note that "the instance selector cannot express them" predated
  factory tracking in the engine and has been corrected here.
* **Tests read for the ledger** - `test/common/create-client.test.ts` L8-L58
  (baseUrl, trailing slash, per-request baseUrl) and L60-L137 (content-type
  matrix); `test/common/request.test.ts` L13-L93 (headers),
  L269-L296 (urlencoded, cookie header), L298-L360 (custom `Request`, copied
  properties); `test/common/response.test.ts` L116-L238 (default error, response
  object, parseAs, chunked/Content-Length); `test/http-methods/get.test.ts`
  L44-L93; `test/http-methods/head.test.ts` L17-L27;
  `test/middleware/middleware.test.ts` L99-L525; `test/common/params.test.ts`
  L149-L194 (path escaping).
* **Docs read** - `docs/openapi-fetch/api.md` (createClient + fetch options +
  serializers + middleware/eject), `middleware-auth.md` (ordering, skipping,
  early response, throwing, error handling, statefulness, auth),
  `testing.md` (fetch spy + MSW) and `index.md` (setup, basic usage, response
  table, path-property style). No claim in this pack cites a translated page.
* **Not blocklisted by mistake** - the package still exports
  `defaultBodySerializer`, `defaultPathSerializer`, `createQuerySerializer`,
  `serializePrimitiveParam`, `serializeObjectParam`, `serializeArrayParam`,
  `mergeHeaders`, `createFinalURL`, `removeTrailingSlash`, `randomID`,
  `wrapAsPathBasedClient` and `createPathBasedClient` (see the `export` keywords
  in `index.js`), so nothing qualifies for a `prohibit` on removed API.

### Zero-false-positive probe log (new rules)

Each new rule was probed with the real engine against the violating form, the
valid neighbour, `undefined` / `null` / empty values, an options object passed
through a variable or a spread, a function call result and unrelated calls.

| Rule | Fires on | Stays silent on |
| --- | --- | --- |
| `004` | `api.GET('/pets')` and `api.POST(...)` as bare statements, for default and named imports | `await api.GET(...)`, `const p = api.DELETE(...)`, `return api.HEAD(...)`, an unrelated `cache.GET('/x')`, `client['/path'].GET()` (element access), a client built from a non-literal options variable |
| `005` | `fetch: "not-a-function"`, `fetch: 42`, `fetch: {}` inside an inline options literal | `fetch: mockFetch`, `fetch: async () => ...`, `fetch: globalThis.fetch`, `fetch: undefined`, no `fetch` key, options via a variable, `{ ...spread }` literal, `createClient()` |
| `006` | `bodySerializer: "json"` inside the literal | function literal, function identifier, `headers: {...}` only, options via a variable |
| `007` | `querySerializer: "pipeDelimited"` | options object (`{ array: {...} }`), function literal, function expression, absent key, options via a variable |
| `008` | `createClient("API_BASE_URL")`, `createPathBasedClient("API_BASE_URL")`, `createClient(42)`, `createClient(true)` | `createClient({...})`, `createClient()`, `createClient(undefined)`, `createClient(null)`, `declare const opts: any`, an object variable, a call result, a spread literal |
| `009` | `api.use({})`, `api.use({ log() {} })` | `{ onRequest }`, `{ onResponse }`, `{ onError }`, `api.use()`, `api.use(mw)` variable, `api.use(...list)`, a bare arrow function (stays silent - see omissions) |
| `010` | `createPathBasedClient(opts).use(mw)`, `wrapAsPathBasedClient(core).eject(mw)` | `core.use(mw)`, `core.eject(mw)`, `pathClient['/pets'].GET()`, an unrelated object with `use`/`eject` |
| `011` | `serializePrimitiveParam("id", { role: "admin" })` | string, number, boolean, `null`, `any`-typed variable, function call result, `[1, 2]` (arrays are not plain objects), 1-argument calls |

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree that are **not** encoded as deterministic
rules:

1. **`baseUrl` must be a string** ([index.js L37](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L37),
   [L684-L688](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L684-L688)).
   The `checks` predicate `notString` means "the value must NOT be a string"
   (verified by probe: it fires on a string literal and stays silent on numbers),
   which is the inverse of what is needed; `nonEmptyString` would fire on the
   legal `baseUrl: ""` default. Covered by `OPENAPI-FETCH-BP-003` and contract
   row 3.
2. **Missing `baseUrl` fails in Node only**
   ([index.js L120-L123](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L120-L123)).
   The failure depends on the runtime (browsers resolve relative URLs), and
   `createClient()` with no argument is documented as valid, so no rule may
   require `baseUrl`. Contract row 6 + `BP-003`.
3. **`requestInitExt` is ignored outside Node >= 18 with undici**
   ([index.js L4-L10](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L4-L10),
   [L36](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L36)).
   Purely environment-dependent. Contract row 7.
4. **`parseAs` is a closed union of five strings**
   ([index.js L250-L263](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L250-L263),
   [index.d.ts L73-L80](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L73-L80)).
   The engine has no string-literal matcher, and `parseAs` lives on the
   per-request options object. Contract row 15 + `BP-015`.
5. **`params.cookie` is typed but never serialized**
   ([index.d.ts L145-L150](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L145-L150);
   no `cookie` reference anywhere in `src/index.js`,
   [grep of `repo/packages/openapi-fetch/src`]). A `checks` rule with
   `expect: "absent"` on `params.cookie` *is* expressible, but it was deliberately
   not shipped: the field is part of the generated `params` type when the OpenAPI
   document declares a cookie parameter, and the original `params` object is
   handed to `onRequest` middleware ([index.js L150](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L150)),
   so a middleware may legitimately serialize it into a `Cookie` header. A rule
   would fire on working, type-correct code. Covered by `BP-006` and contract
   row 25.
6. **`client.use(fn)` (a function instead of an object)**
   ([index.js L319-L321](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L319-L321)).
   `atLeastOnePresent` cannot see fields of a function and stays silent, and a
   `notFunction` argument contract would touch only argument 0 of `use` while
   rules 009/010 already use `checks`/`prohibit` on that member (and
   `argumentContract` cannot be combined with `checks` in one selector).
   Documented in row 28 and `BP-016`.
7. **Path-based element access is invisible to `requireAwait`** -
   `client['/pets'].GET()` is an element-access callee, so the instance tracker
   for `names: ["createPathBasedClient"]` does not resolve it (confirmed by
   probe; kept as a smoke case asserting no finding). Documented in `BP-024`.
8. **`parseAs: "response"` / wrong `parseAs`, `body: null`, `POST` with a body on
   a `GET` operation, missing path-param placeholders, header precedence and
   middleware ordering** are all real contracts, but none of them is a
   *call-shape* violation the engine can decide without evaluating values
   (string literals, nested header keys, runtime objects). They live in
   `sdk-contracts.md` rows 12-31 and in the best practices instead.
9. **`serializeObjectParam` / `serializeArrayParam` missing the third argument**
   ([index.js L438-L448](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L438-L448),
   [L485-L492](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L485-L492))
   was verified (a `present` contract on argument 2 probes clean) but not
   shipped: these two helpers are internal serializers that the public API
   reaches through `defaultPathSerializer`/`createQuerySerializer`, and
   `OPENAPI-FETCH-002`/`-003` already cover the two exported helpers a user is
   expected to call directly. Contract row 37.
10. **`x-www-form-urlencoded` auto-encoding, `FormData` header removal, `HEAD`
    parsing skip and the 0.17.0 chunked fix** depend on header values and
    response headers at runtime; `sdk-contracts.md` rows 12, 13, 19 and 20 plus
    `BP-014`/`BP-015`.

## 4. Best-practices coverage

25 entries, `OPENAPI-FETCH-BP-001` .. `OPENAPI-FETCH-BP-025`, all 13 required
fields populated.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 5 | [index.md L102-L137](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/index.md#L102-L137), [index.md L61-L100](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/index.md#L61-L100), [index.md L138-L152](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/index.md#L138-L152), [index.md L159-L172](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/index.md#L159-L172), [api.md L8-L24](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L8-L24), [index.d.ts L267-L269](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L267-L269), [index.js L238-L274](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L238-L274), [openapi-ts.dev/introduction](https://openapi-ts.dev/introduction) |
| `typed-requests-and-params` | 5 | [index.d.ts L93-L99](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L93-L99), [api.md L25-L45](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L25-L45), [api.md L83-L164](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L83-L164), [api.md L213-L251](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L213-L251), [index.js L577-L613](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L577-L613), [index.js L658-L678](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L658-L678), [request.test.ts L24-L62](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/common/request.test.ts#L24-L62) |
| `error-handling-and-bodies` | 5 | [index.js L238-L274](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L238-L274), [index.js L267-L274](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L267-L274), [index.js L619-L633](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L619-L633), [index.d.ts L112-L122](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.d.ts#L112-L122), [api.md L166-L211](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L166-L211), [get.test.ts L44-L72](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/http-methods/get.test.ts#L44-L72), [response.test.ts L138-L240](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/common/response.test.ts#L138-L206) |
| `middleware-and-auth` | 6 | [middleware-auth.md L9-L48](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/middleware-auth.md#L9-L48), [L65-L96](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/middleware-auth.md#L65-L96), [L110-L146](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/middleware-auth.md#L110-L146), [L164-L183](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/middleware-auth.md#L164-L183), [L184-L227](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/middleware-auth.md#L184-L227), [index.js L107-L236](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L107-L236), [middleware.test.ts L99-L525](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/middleware/middleware.test.ts#L99-L525), [api.md L46-L82](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L46-L82) |
| `serialization-and-testing` | 4 | [testing.md L9-L36](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/testing.md#L9-L36), [testing.md L38-L90](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/testing.md#L38-L90), [api.md L46-L82](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/docs/openapi-fetch/api.md#L46-L82), [path-based-client.test.ts L25-L80](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/test/path-based-client/path-based-client.test.ts#L25-L80), [index.js L639-L688](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L639-L688) |

Examples are TypeScript against the pinned 0.17 surface (`createClient<paths>`,
`params: { path, query, header }`, `{ data, error, response }`, `parseAs`,
`bodySerializer`, `Middleware` with `onRequest`/`onResponse`/`onError`, MSW) and
one JSON snippet for the tsconfig/CI guidance. No best practice repeats a
deterministic rule's wiring instruction: the rules carry the exact call-shape
contracts (await the call, pass an options object, register a handler, do not
call `use()` on a path-based client, keep `serializePrimitiveParam` values
primitive), while the best practices carry architecture, typing, error-branch,
middleware-lifecycle, secret-boundary and testing decisions. TanStack Query
hooks (`useQuery`, `useMutation`, `queryOptions`, `useSuspenseQuery`) are out of
scope for this pack and are covered by the sibling `openapi-react-query` pack.
