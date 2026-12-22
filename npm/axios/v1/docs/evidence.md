# axios v1 - evidence ledger

Pinned package: `axios@1.22.0`. Upstream `axios/axios` at commit
`c3ce6ee3de8fe82bed2141f14846e2722021865a`. The package root is the repository
root, so `lib/`, `index.d.ts`, `docs/pages/`, `tests/` and `package.json` are all
in the same tree. Every line range below was checked with the archive line
printer against that commit, and every selector shape was probed against the real
engine before it was written.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `AXIOS-001` (blocking) | [AxiosHeaders.js L211-L214](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosHeaders.js#L211-L214) | none asserts this call shape | Reproduced: `AxiosHeaders({...})`, `axios.AxiosHeaders()` and the CommonJS form throw `TypeError: Class constructor AxiosHeaders cannot be invoked without 'new'`. `new AxiosHeaders()`, `AxiosHeaders.from()` and a subclass work and stay silent. |
| `AXIOS-002` (blocking) | [CancelToken.js L12-L16](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/CancelToken.js#L12-L16) | none asserts this call shape | Reproduced: `axios.CancelToken(fn)` throws `TypeError: Class constructor CancelToken cannot be invoked without 'new'`. `new CancelToken(fn)` and `CancelToken.source()` work and stay silent. The constructor also throws `TypeError: executor must be a function.` for a non-function argument, which this rule does not check. |
| `AXIOS-003` (advisory, `kind: call`, `requireAwait`) | [Axios.js L326-L365](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | none asserts a dropped `await` | Every alias is generated as `async function (url, ...) { return this.request(...) }` and `Axios#request` is `async request(...)`, so each call returns a promise. Probed: a bare `axios.get('/x');` fires; `await`, `return`, assignment, `.then()` chains, `void`, optional chaining, dynamic `axios[m]()`, destructured `const { get } = axios` and `axios.all([...])` stay silent. |
| `AXIOS-004` (advisory, `kind: instance`, `requireAwait`, `allowDeferred`) | [axios.js L28-L44](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | none asserts a dropped `await` | `createInstance()` binds `Axios.prototype.request` and copies every prototype method onto the instance, and `instance.create = (cfg) => createInstance(mergeConfig(defaultConfig, cfg))`, so `axios.create()` instances expose the same async methods. Probed: bare `api.post(...)` / `api.postForm(...)` fire; awaited, returned, class-field, `Promise.all(map)`, destructured and unknown-parameter receivers stay silent. |
| `AXIOS-005` (advisory, `kind: call`, `checks` argument 0) | [Axios.js L187-L194](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | [options.browser.test.js L148-L162](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/browser/options.browser.test.js#L148-L162) | `validator.assertOptions(config, { baseUrl: validators.spelling('baseURL'), withXsrfToken: validators.spelling('withXSRFToken') }, true)` runs at dispatch. `validators.spelling` only `console.warn`s and returns `true` ([validator.js L63-L69](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/validator.js#L63-L69)), so the misspelled key is never read. The upstream test asserts the warning and that the request URL stays `/foo`. Probed on `axios.create(config)`, `axios.request(config)` and `axios(config)`. |
| `AXIOS-006` (advisory, `kind: call`, `checks` argument 1) | [Axios.js L187-L194](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | no dedicated test (same assertion covers every call shape) | The same spelling assertion runs on the merged config of any request, so the config argument of `axios.get/delete/head/options` has the same two ignored keys. Argument 0 of those aliases is the URL, so the check cannot fire on it (a string value makes the check inactive); probed. |
| `AXIOS-007` (advisory, `kind: call`, `checks` argument 2) | [Axios.js L187-L194](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | no dedicated test | The same assertion for the config argument of `axios.post/put/patch/query/postForm/putForm/patchForm` ([Axios.js L340-L365](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L340-L365) registers those methods with `(url, data, config)` and the data-carrying family includes `query`). Probed with a request body that itself contains a `baseUrl` key: the rule stays silent because it only reads argument 2. |
| `AXIOS-008` (advisory, `kind: call`, `checks` argument 0) | [Axios.js L142-L156](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | [validator.test.js L37-L66](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/helpers/validator.test.js#L37-L66) | Every `transitional` option is declared with `validators.transitional(validators.boolean)` and `assertOptions(..., false)` refuses unknown keys. A non-boolean value throws `AxiosError: option <key> must be a boolean` (`ERR_BAD_OPTION_VALUE`, [validator.js L26-L61](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/validator.js#L26-L61)); the upstream test asserts exactly that message and code for `assertOptions`. The check uses dotted field paths for the seven documented keys, `allowMissing` and `objectOnly`, so a missing key, an empty object, an unresolved `transitional: variable` and `axios(url)` stay silent. Advisory: `axios.create()` itself works and a request can override the value. |
| `AXIOS-009` (blocking, `kind: call`, `checks` argument 1) | [Axios.js L142-L156](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | none for this call shape | Reproduced for all seven keys on `axios.get/delete/head/options` with `'false'`, `''`, `0`, `1`, `null`, `[]` and `{}`: `AxiosError: option silentJSONParsing must be a boolean` (`ERR_BAD_OPTION_VALUE`), also with a custom adapter, an aborted signal or an interceptor. `true`, `false` and `undefined` work. |
| `AXIOS-010` (blocking, `kind: call`, `checks` argument 2) | [Axios.js L142-L156](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | none for this call shape | Reproduced: the same boolean assertion for the `transitional` object of the config argument of the data-carrying methods. A body that looks like a config and `axios.post(url, data, null)` stay silent. |
| `AXIOS-011` (advisory, `kind: call`, `checks` argument 0) | [settle.js L14-L26](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | none | `settle()` evaluates `!response.status \|\| !validateStatus \|\| validateStatus(response.status)`, so any truthy non-function is invoked: `TypeError: validateStatus is not a function`, uncaught with the Node.js http adapter and a rejection with the fetch adapter. Advisory: a custom adapter that does not call `settle()` works, and a request can override the value of an instance. The check expects a function with `allowMissing` and `allowNull`, so an absent key, `undefined` and `null` (all accepted by axios) stay silent; arrow functions and identifiers are accepted. Probed for `axios.create`, `axios.request` and `axios(config)`. |
| `AXIOS-012` (advisory, `kind: call`, `checks` argument 1) | [settle.js L14-L26](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | none | The same `validateStatus` check for the config argument of `axios.get/delete/head/options`. |
| `AXIOS-013` (advisory, `kind: call`, `checks` argument 2) | [settle.js L14-L26](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | none | The same `validateStatus` check for the config argument of the data-carrying methods. |

The selector `feature` names are `axiosHeadersConstruction`,
`cancelTokenConstruction`, `defaultInstanceRequestAwait`, `instanceRequestAwait`,
`requestConfigConstructionChecks`, `urlConfigArgumentChecks` and
`dataMethodConfigArgumentChecks`.

### Which rules block

* axios publishes **no `engines` field** (`manifest.json` has `engines: null`), so
  no `manifest` rule is permitted for this pack.
* `AXIOS-001`, `AXIOS-002`, `AXIOS-009` and `AXIOS-010` block: every reported call
  fails with `axios@1.22.0`. No upstream test calls either class as a function;
  the failures were reproduced with the package.
* The other rules are advisory because some reported code works. A discarded promise
  is harmless while the server answers 2xx; with a rejection Node.js exits. A
  misspelled key is only ignored. A value given to `axios.create()` can be
  overridden by the request. A custom adapter does not have to call
  `validateStatus`.
* `AXIOS-005` carries a `test` permalink, but
  [options.browser.test.js L148-L162](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/browser/options.browser.test.js#L148-L162)
  asserts a `console.warn` and the resulting request URL - it is not a rejection
  test, so it does not meet the blocking bar. `AXIOS-008` cites
  [validator.test.js L37-L66](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/helpers/validator.test.js#L37-L66),
  which proves the `assertOptions` message and code but exercises the helper
  directly rather than an axios call.

## 2. Manual verification notes

* **Rule sources** - read `repo/lib/core/Axios.js` in full (367 lines): the class,
  `request`/`_request` (L75-L314), the `transitional` assertion (L142-L156), the
  `paramsSerializer` normalisation (L158-L173), `allowAbsoluteUrls` (L175-L185),
  the spelling assertion (L187-L194), the header-bucket flattening (L203-L220),
  interceptor chain construction (L222-L241) and the alias generators
  (L326-L365). Read `repo/lib/axios.js` in full (89 lines) for `createInstance`
  (L28-L44) and the public exports (L46-L89).
* **Validator** - read `repo/lib/helpers/validator.js` in full (112 lines):
  `validators.transitional` (L26-L61), `validators.spelling` (L63-L69) and
  `assertOptions` (L81-L107). Grepped `repo/tests` for `Unknown option`,
  `must be an object` and `misspelling`: the paired tests are
  `tests/unit/helpers/validator.test.js` (L6-L35, L37-L66, L68-L79) and
  `tests/browser/options.browser.test.js` (L148-L162).
* **Settlement** - read `repo/lib/core/settle.js` in full (27 lines); confirmed
  by grep that `validateStatus` is read in exactly one place (`settle.js` L15) and
  that the default validator lives in `lib/defaults/index.js` L162-L164.
* **Defaults and transitions** - read `repo/lib/defaults/index.js` in full (178
  lines) for the adapter list (L42), the default `transformRequest` (L44-L107),
  the default `transformResponse` (L110-L142), `timeout: 0`, `maxContentLength`
  and `maxBodyLength` at `-1` (L149-L155) and `validateStatus` (L162-L164); read
  `repo/lib/defaults/transitional.js` (11 lines) for the seven transitional
  defaults.
* **Config merging** - read `repo/lib/core/mergeConfig.js` in full (237 lines):
  the merge strategy table (L156-L188) shows which keys are request-only, and
  L224-L234 is the `validateStatusUndefinedResolves` branch.
* **Headers** - read `repo/lib/core/AxiosHeaders.js` in full (488 lines) for the
  class shape, `set`/`get`/`has`/`delete`/`clear`, `normalize` (L361-L386),
  `toJSON`/`getSetCookie` (L392-L417), `from`/`concat` (L423-L437) and the
  accessor list (L465-L473).
* **Interceptors and dispatch** - read `repo/lib/core/InterceptorManager.js` in
  full (187 lines) for the id allocation and ejection rules, and
  `repo/lib/core/dispatchRequest.js` in full (136 lines) for the form-urlencoded
  fallback content type (L80-L82) and the adapter/URL assertions (L84-L87).
* **Adapters** - read the option validation paths of
  `repo/lib/adapters/http.js` (1749 lines, read the regions L160-L200, L520-L560,
  L660-L700, L780-L880, L1155-L1330, L1344-L1362, L1641-L1680 and grepped
  `AxiosError`, `maxContentLength`, `maxBodyLength`, `ERROR_*`),
  `repo/lib/adapters/fetch.js` (818 lines, response-type resolvers L209-L231 and
  the request-stream guard L482-L503), `repo/lib/adapters/xhr.js` (384 lines,
  error handlers L196-L240 and L296-L315) and `repo/lib/adapters/adapters.js`
  (153 lines) for `getAdapter`.
* **Errors and cancellation** - read `repo/lib/core/AxiosError.js` in full (278
  lines), `repo/lib/cancel/CanceledError.js` (21 lines),
  `repo/lib/cancel/isCancel.js` (6 lines), `repo/lib/helpers/isAxiosError.js` (14
  lines) and the head of `repo/lib/cancel/CancelToken.js` (L1-L40).
* **URL and params helpers** - read `repo/lib/core/buildFullPath.js` in full (76
  lines), `repo/lib/core/assertValidRequestUrl.js` in full (62 lines),
  `repo/lib/core/assertParamsAcyclic.js` in full (49 lines),
  `repo/lib/helpers/buildURL.js` in full (69 lines),
  `repo/lib/helpers/resolveConfig.js` in full (120 lines),
  `repo/lib/helpers/toFormData.js` depth guard (L150-L165) and
  `repo/lib/core/methodList.js` (17 lines, confirming `query` is a method).
* **Documentation** - read the archived English pages under `repo/docs/pages/`:
  `advanced/create-an-instance.md`, `advanced/config-defaults.md`,
  `advanced/request-config.md` (640 lines), `advanced/interceptors.md`,
  `advanced/error-handling.md`, `advanced/cancellation.md`,
  `advanced/response-schema.md`, `advanced/retry.md`, `advanced/promises.md`,
  `advanced/authentication.md`, `advanced/http2.md`, `advanced/api-reference.md`,
  `advanced/headers.md`, `advanced/file-posting.md`,
  `advanced/x-www-form-urlencoded-format.md`,
  `advanced/multipart-form-data-format.md` (head),
  `advanced/testing.md` (head), `misc/security.md` and
  `getting-started/upgrade-guide.md`. No page under `docs/fr/`, `docs/es/` or
  `docs/zh/` was opened or cited.
* **Engine probes** - three probe runs before the pack was written: the selector
  shapes, then 44 cases covering the violating form, the valid neighbour,
  unresolved variables, dynamic property access and the `axios.all`/`.then()`
  forms. A fourth probe confirmed `names: ["default"]` matches a direct
  `axios(config)` call and `names: ["create","default.create"]` matches
  `axios.create(config)` instances.

## 3. Engine gaps / deliberate omissions

Contracts that were verified in the pinned tree but deliberately NOT encoded as
deterministic rules:

1. **Unknown keys inside `transitional`** throw `AxiosError: Unknown option <key>`
   with `ERR_BAD_OPTION` before the request is sent
   ([Axios.js L142-L156](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156),
   [validator.js L81-L107](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/validator.js#L81-L107),
   [validator.test.js L6-L35](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/helpers/validator.test.js#L6-L35)).
   `checks[].expect: "allowedKeys"` inspects the keys of the object it is given,
   and there is no way to point it at a nested `transitional` object, so the
   closed set of seven keys cannot be expressed. Only the *value types* are
   encoded (`AXIOS-008` .. `AXIOS-010`). Contract row 4.
2. **A non-object `transitional` value** (`transitional: true`) throws
   `options must be an object`
   ([validator.js L81-L84](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/validator.js#L81-L84),
   [validator.test.js L68-L79](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/helpers/validator.test.js#L68-L79)).
   It would need a `plainObject` check on the `transitional` field itself; the
   value is not a realistic mistake and the dotted-path reads of the boolean
   checks return "unknown" for it, so nothing fires. Contract row 6.
3. **`paramsSerializer` shapes** - a non-object, non-function value throws
   `options must be an object`, and `encode`/`serialize` must be functions
   ([Axios.js L158-L173](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L158-L173),
   [validator.js L81-L107](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/validator.js#L81-L107)).
   Encodable only as two more `checks` per argument position, and the mistake is
   rare; the function form is valid and must not fire. Contract rows 11-12 and
   `AXIOS-BP-030`.
4. **`httpVersion` must be 1 or 2**
   ([http.js L808-L832](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L808-L832)).
   The adapter coerces with `+httpVersion`, so the string `'2'` is valid; a
   `oneOf: [1, 2]` check cannot distinguish `2` from `'2'` and would fire on
   working code, so the contract is documented instead. Contract row 38 and
   `AXIOS-BP-026`.
5. **`sensitiveHeaders` must be an array of strings**
   ([http.js L1286-L1311](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L1286-L1311)).
   Checked only inside the redirect branch of the Node.js http adapter (skipped
   for `maxRedirects: 0` and a custom `transport`) and Node-only; left as a
   documented contract. Contract row 41 and `AXIOS-BP-027`.
6. **`socketPath` type and the `allowedSocketPaths` allowlist**
   ([http.js L1167-L1197](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L1167-L1197)).
   The allowlist compares a filesystem-normalised path (`path.resolve`), which a
   call-shape contract cannot evaluate. Contract row 40 and `AXIOS-BP-025`.
7. **A nullish `url` with no `baseURL`** throws `ERR_INVALID_URL`
   ([assertValidRequestUrl L33-L61](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/assertValidRequestUrl.js#L33-L61)).
   "The URL argument must be present" would fire on every instance call whose
   `baseURL` comes from `axios.create({ baseURL })` or `axios.defaults.baseURL`,
   i.e. on valid code. Contract row 17.
8. **Malformed `https:example.com` style URLs** (missing `//`) reject with
   `ERR_INVALID_URL`
   ([buildFullPath.js L45-L56](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/buildFullPath.js#L45-L56)).
   The engine has no string-literal content matcher, so the URL text cannot be
   inspected. Contract row 16 and `AXIOS-BP-025`.
9. **Circular `params`** reject with `ERR_BAD_OPTION_VALUE`
   ([assertParamsAcyclic.js L6-L24](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/assertParamsAcyclic.js#L6-L24),
   [paramsMerge.test.js L120-L135](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/core/paramsMerge.test.js#L120-L135)).
   Depends on the runtime object graph, not on the call shape. Contract row 15.
10. **Numeric config sanity** - `timeout` accepts numbers *and* numeric strings
    (`parseInt('30', 10)`) and rejects objects with `ERR_BAD_OPTION_VALUE`
    ([http.js L1344-L1362](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L1344-L1362)); a negative
    value fails immediately. `maxContentLength` / `maxBodyLength` are compared
    numerically with `-1` meaning unlimited. An `expect: "number"` check would
    false-positive on the accepted string form, so none of these is a rule.
    Contract rows 18-22.
11. **Instance-level config checks** - `AXIOS-005` .. `AXIOS-013` cover the three
    config argument positions of the default `axios` object (which includes
    `axios.create(config)`). The same mistakes inside `api.get('/x', { baseUrl })`
    on an `axios.create()` instance are **not** covered: `kind: "instance"`
    checks need one rule id per `member`/`argument` pair, so adding the instance
    variants would add six near-duplicate rules for one contract. The create-time
    config - where these keys are usually written - is covered.
12. **Interceptor handler arguments** - `use()` does not validate its arguments
    ([InterceptorManager.js L77-L107](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/InterceptorManager.js#L77-L107));
    a non-function `fulfilled` only fails later as a `TypeError` inside the
    promise chain, and the nested `interceptors.request.use` member path is not
    part of any selector here. Documented as contract row 36 and
    `AXIOS-BP-007` / `AXIOS-BP-009`.
13. **Runtime-dependent adapter limits** - `formSerializer.maxDepth` (default
    100) throws `ERR_FORM_DATA_DEPTH_EXCEEDED` only for deeply nested payloads
    ([toFormData.js L150-L165](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/toFormData.js#L150-L165)),
    `auth` Basic encoding failures depend on the credential characters
    ([resolveConfig.js L52-L76](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/resolveConfig.js#L52-L76)),
    an invalid `proxy.auth` object needs a non-empty `username`/`password`
    ([http.js L526-L541](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L526-L541)), and a `responseType`
    the fetch runtime cannot resolve fails only at runtime
    ([fetch.js L209-L231](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/fetch.js#L209-L231)). Contract rows 24, 43, 44.
14. **`axios.all` deprecation** -
    [api-reference.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/api-reference.md)
    marks `axios.all` deprecated in favour of `Promise.all`, but it still exists
    and works, so a `prohibit` would block valid code; it is covered by
    `AXIOS-BP-002` and mentioned in `sdk-contracts.md`.

## 4. Best-practices coverage

30 entries, `AXIOS-BP-001` .. `AXIOS-BP-030`, all 13 required fields populated.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [create-an-instance.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/create-an-instance.md), [config-defaults.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/config-defaults.md), [promises.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/promises.md), [upgrade-guide.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/getting-started/upgrade-guide.md), [request-config.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/request-config.md), [response-schema.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/response-schema.md), [mergeConfig.js L156-L188](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/mergeConfig.js#L156-L188), [defaults/index.js L145-L149](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/defaults/index.js#L145-L149), [http.js L1344-L1361](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L1344-L1361), [axios.js L46-L89](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L46-L89) |
| `instances-and-interceptors` | 6 | [interceptors.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/interceptors.md), [error-handling.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/error-handling.md), [InterceptorManager.js L77-L152](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/InterceptorManager.js#L77-L152), [Axios.js L222-L241](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L222-L241), [Axios.js L222-L304](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L222-L304), [transitional.js L3-L11](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/defaults/transitional.js#L3-L11), [create-an-instance.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/create-an-instance.md) |
| `errors-and-cancellation` | 6 | [error-handling.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/error-handling.md), [cancellation.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/cancellation.md), [api-reference.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/api-reference.md), [request-config.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/request-config.md), [settle.js L14-L26](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26), [AxiosError.js L230-L259](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosError.js#L230-L259), [AxiosError.js L263-L276](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosError.js#L263-L276), [CanceledError.js L15-L19](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/CanceledError.js#L15-L19), [isCancel.js L3-L5](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/isCancel.js#L3-L5) |
| `retries-and-timeouts` | 5 | [retry.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/retry.md), [error-handling.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/error-handling.md), [request-config.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/request-config.md), [response-schema.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/response-schema.md), [http.js L860-L874](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L860-L874), [transitional.js L3-L11](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/defaults/transitional.js#L3-L11) |
| `security-and-serialization` | 7 | [security.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/misc/security.md), [request-config.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/request-config.md), [authentication.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/authentication.md), [http2.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/http2.md), [error-handling.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/error-handling.md), [upgrade-guide.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/getting-started/upgrade-guide.md), [x-www-form-urlencoded-format.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/x-www-form-urlencoded-format.md), [multipart-form-data-format.md](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/docs/pages/advanced/multipart-form-data-format.md), [resolveConfig.js L97-L115](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/helpers/resolveConfig.js#L97-L115), [AxiosError.js L230-L259](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosError.js#L230-L259), [http.js L1239-L1248](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/adapters/http.js#L1239-L1248) |

Examples are TypeScript for the pinned 1.x surface (`import axios from 'axios'`,
`axios.create()`, `InternalAxiosRequestConfig`-shaped interceptor callbacks,
`AbortController` signals and `error.code` unions). No best practice duplicates a
deterministic rule's wiring advice: the rules carry the exact ignored-key,
boolean and function call shapes, while the best practices carry architecture
(one instance per service, root-relative limits), lifecycle (interceptor
registration, ejection and ordering), security boundaries (untrusted config
keys, proxies, `redact`, size caps) and cross-cutting decisions (retry budget,
timeout code contract, serialization ownership). Third-party retry helpers are
deliberately not cited: the official `retry` page implements retries with a
response interceptor on the instance itself.

## Post-audit adjustment

- Added `when: { field: "validateStatus", truthy: true }` to `AXIOS-011..013` so `validateStatus: false` (which disables status rejection at `lib/core/settle.js#L16`) is not flagged.
- Added `objectOnly: true` to `AXIOS-008..013`, so a text or `null` argument (`axios(url)`, `axios.post(url, data, null)`) is not reported.