# Release evidence for 1.22.0

The [npm release metadata](https://registry.npmjs.org/axios/1.22.0) reports `gitHead` `c3ce6ee3de8fe82bed2141f14846e2722021865a`, which is the [upstream commit](https://github.com/axios/axios/commit/c3ce6ee3de8fe82bed2141f14846e2722021865a) pinned here.

The release manifest has no `engines` field, so this pack has no Node.js compatibility rule.

| Rule | Status | Evidence |
| --- | --- | --- |
| AXIOS-001 | Document | `AxiosHeaders` is an ES class. Calling a class as a function throws a native `TypeError`; there is no upstream rejection test, so the rule is advisory. [Source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosHeaders.js#L211-L214). |
| AXIOS-002 | Document | `CancelToken` is an ES class whose constructor also rejects a non-function executor. Calling it without `new` throws before that check can help. There is no upstream test for the call form, so the rule is advisory. [Source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/CancelToken.js#L12-L16). |

### Scope and examples

The snippets use default and named imports from `axios`. Both classes accept any constructor argument, so only the call form is checked.

| API | Invalid input | Valid neighbor | No call |
| --- | --- | --- | --- |
| Headers | `axios.AxiosHeaders({})` | `new axios.AxiosHeaders({})` | `const Headers = axios.AxiosHeaders` |
| Cancel token | `axios.CancelToken(executor)` | `new axios.CancelToken(executor)` | `const Token = axios.CancelToken` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Nullish request URL | `axios.get(undefined)` rejects with `ERR_INVALID_URL` only when no `baseURL`, `socketPath` or custom adapter is configured. A rule needs to inspect a sibling config argument, which a single-argument contract cannot do. See [assertValidRequestUrl](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/assertValidRequestUrl.js#L33-L61). |
| Config shape | `axios(config)` and `axios.create(config)` accept any value and coerce it, so there is no rejected shape to check. |
