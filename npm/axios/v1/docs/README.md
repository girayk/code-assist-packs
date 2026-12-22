# axios v1 code-assist pack

Pinned package: **axios@1.22.0** (npm, promise-based HTTP client for browsers and Node.js). Upstream repository `axios/axios`, pinned commit `c3ce6ee3de8fe82bed2141f14846e2722021865a`. The package root is the repository root, so every source citation below points at `lib/`, `index.d.ts`, `docs/pages/` or `tests/` in that commit.

This pack teaches an assistant to write correct code against axios v1 - the default `axios` object and configured `axios.create()` instances, request config and config merging, the `AxiosHeaders` API, interceptors and their ordering, `AxiosError` handling and `AbortController` cancellation, timeouts and the fact that retries must be built yourself, and the security and serialization boundaries (`maxContentLength`/`maxBodyLength`, `socketPath`/`baseURL`, proxies, `redact`, `transformRequest`/`transformResponse`, `paramsSerializer`, FormData). It ships deterministic AST rules for the call shapes and config assertions that are provable in the pinned source, plus 30 best-practice entries organised into 5 topics; see `evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract inventory.

## Deterministic rules

13 rules: 4 blocking and 9 advisory. A rule blocks only when every call that it reports fails with `axios@1.22.0`:

- axios publishes **no `engines` field**, so a `manifest` `engines.node` rule is not allowed.
- `AXIOS-001` and `AXIOS-002` block: `AxiosHeaders` and `CancelToken` are classes, and a call without `new` always throws a `TypeError`.
- `AXIOS-009` and `AXIOS-010` block: the `transitional` object of the request config wins over all defaults and is checked before interceptors and adapter run, so a value that is no boolean always rejects the request.
- The other rules are advisory because some reported code works: a discarded promise is harmless while the server answers 2xx (`AXIOS-003`, `AXIOS-004`), a misspelled key is only ignored (`AXIOS-005` to `AXIOS-007`), a value given to `axios.create()` can be overridden by the request (`AXIOS-008`, `AXIOS-011`), and a custom adapter does not have to call `validateStatus` (`AXIOS-011` to `AXIOS-013`). `AXIOS-005` has a paired upstream test ([options.browser.test.js L148-L162](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/browser/options.browser.test.js#L148-L162)) but that test asserts a console warning and the request URL, not a rejection, so it does not meet the blocking bar either.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| AXIOS-001 | call `prohibit` | blocking | `AxiosHeaders` is a class: calling `axios.AxiosHeaders(...)` without `new` throws a `TypeError`. |
| AXIOS-002 | call `prohibit` | blocking | `CancelToken` is a class: calling `axios.CancelToken(...)` without `new` throws a `TypeError`. |
| AXIOS-003 | call `requireAwait` | advisory | `axios.get/post/put/patch/delete/head/options/query/postForm/putForm/patchForm` and `axios.request` return promises; a bare statement discards the promise, so the response and its rejection are never observed. |
| AXIOS-004 | instance `requireAwait` | advisory | Every request method of an `axios.create(...)` instance is async and returns a promise; a bare statement discards it (deferred use via `await`, `return` or assignment is allowed). |
| AXIOS-005 | call `checks` (argument 0) | advisory | `axios.create(config)`, `axios(config)` and `axios.request(config)` accept the full config, but `baseUrl` and `withXsrfToken` are only `console.warn`ed about and then ignored - the real keys are `baseURL` and `withXSRFToken`. |
| AXIOS-006 | call `checks` (argument 1) | advisory | The config argument of `axios.get/delete/head/options` is subject to the same spelling guard: `baseUrl` and `withXsrfToken` are ignored, so the per-request base URL or XSRF setting never reaches the request. |
| AXIOS-007 | call `checks` (argument 2) | advisory | The config argument of `axios.post/put/patch/query/postForm/putForm/patchForm` has the same ignored `baseUrl` and `withXsrfToken` keys. |
| AXIOS-008 | call `checks` (argument 0) | advisory | `transitional` values are validated with `validators.boolean` at dispatch; a non-boolean such as `'true'` or `1` throws `AxiosError: option <key> must be a boolean` (`ERR_BAD_OPTION_VALUE`). |
| AXIOS-009 | call `checks` (argument 1) | blocking | The same boolean assertion for a `transitional` object in the config argument of `axios.get/delete/head/options`. |
| AXIOS-010 | call `checks` (argument 2) | blocking | The same boolean assertion for a `transitional` object in the config argument of the data-carrying methods. |
| AXIOS-011 | call `checks` (argument 0) | advisory | `validateStatus` must be a function, `null` or absent; `settle()` calls any other truthy value as a function. The `TypeError` is an uncaught exception with the Node.js http adapter and a rejection with the fetch adapter. |
| AXIOS-012 | call `checks` (argument 1) | advisory | The same `validateStatus` check for the config argument of `axios.get/delete/head/options`. |
| AXIOS-013 | call `checks` (argument 2) | advisory | The same `validateStatus` check for the config argument of the data-carrying methods. |

Rule sources:

- `AXIOS-001` cites [AxiosHeaders.js L211-L214](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosHeaders.js#L211-L214) and `AXIOS-002` cites [CancelToken.js L12-L16](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/CancelToken.js#L12-L16) (both pre-existing).
- `AXIOS-003` cites the async method-alias generator [Axios.js L326-L365](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365); `AXIOS-004` cites the instance factory [axios.js L28-L44](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44).
- `AXIOS-005` / `AXIOS-006` / `AXIOS-007` cite the spelling assertion [Axios.js L187-L194](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194); `AXIOS-005` also carries the paired test [options.browser.test.js L148-L162](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/browser/options.browser.test.js#L148-L162).
- `AXIOS-008` / `AXIOS-009` / `AXIOS-010` cite the transitional assertion [Axios.js L142-L156](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156); `AXIOS-008` also carries [validator.test.js L37-L66](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/tests/unit/helpers/validator.test.js#L37-L66), which asserts the `option <key> must be a boolean` message and `ERR_BAD_OPTION_VALUE` code for `assertOptions`.
- `AXIOS-011` / `AXIOS-012` / `AXIOS-013` cite the status settlement [settle.js L14-L26](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26).

## Best practices

30 entries (`AXIOS-BP-001` ... `AXIOS-BP-030`), every one with the full 13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `instances-and-interceptors` | 6 |
| `errors-and-cancellation` | 6 |
| `retries-and-timeouts` | 5 |
| `security-and-serialization` | 7 |
| **total** | **30** |

### How `core` renders

The 6 `core` entries render inline in the main guide produced by `renderGuide(pack)`, together with every deterministic rule ID (both blocking and advisory) and an index of the other topics. The four non-core topics render as separate topic guides through `renderTopicGuides(pack)`: `instances-and-interceptors`, `errors-and-cancellation`, `retries-and-timeouts`, `security-and-serialization`. Each topic guide contains its own entries with their guidance, avoid/prefer pairs, checklists, examples and citations.

## Files in this pack

- `pack.json` - catalog entry: selectors, evidence list and best practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, manual verification notes, deliberate omissions and best-practice coverage.
- `docs/sdk-contracts.md` - 44 numbered contracts (throws, dispatch-time assertions, limits, behavioural surprises and deprecated surface) with pinned citations.

## Citations

Every URL in this pack is a pinned GitHub blob at commit `c3ce6ee3de8fe82bed2141f14846e2722021865a` with an in-range line anchor where a line range is given, or one of the archived English documentation pages in `docs/pages/**` at that same commit. No translated page under `docs/fr/`, `docs/es/` or `docs/zh/` is cited. The release metadata is also published at [the npm registry](https://registry.npmjs.org/axios/1.22.0).