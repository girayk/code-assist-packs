# Rules for axios

This page shows the evidence for each of the 13 rules for `axios`. The rules were reviewed for release 1.22.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 9 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`AXIOS-001`](#axios-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`AXIOS-002`](#axios-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`AXIOS-003`](#axios-003) | Warning | Confirmed in real code | 2,163 | 0 | 5 | 0 | 0 | 72 of 72 |
| [`AXIOS-004`](#axios-004) | Warning | Confirmed in real code | 5,713 | 0 | 1 | 0 | 0 | 72 of 72 |
| [`AXIOS-005`](#axios-005) | Warning | Catches known mistakes, decides in real code | 415 | 67 | 0 | 0 | 0 | 42 of 42 |
| [`AXIOS-006`](#axios-006) | Warning | Catches known mistakes, decides in real code | 922 | 106 | 0 | 0 | 0 | 48 of 48 |
| [`AXIOS-007`](#axios-007) | Warning | Catches known mistakes, decides in real code | 935 | 156 | 0 | 0 | 0 | 84 of 84 |
| [`AXIOS-008`](#axios-008) | Warning | Catches known mistakes, decides in real code | 370 | 66 | 0 | 0 | 0 | 147 of 147 |
| [`AXIOS-009`](#axios-009) | Error | Catches known mistakes, decides in real code | 629 | 106 | 0 | 0 | 0 | 171 of 171 |
| [`AXIOS-010`](#axios-010) | Error | Catches known mistakes, decides in real code | 529 | 156 | 0 | 0 | 0 | 297 of 297 |
| [`AXIOS-011`](#axios-011) | Warning | Catches known mistakes, decides in real code | 50 | 64 | 0 | 0 | 0 | 21 of 21 |
| [`AXIOS-012`](#axios-012) | Warning | Catches known mistakes, decides in real code | 151 | 106 | 0 | 0 | 0 | 24 of 24 |
| [`AXIOS-013`](#axios-013) | Warning | Catches known mistakes, decides in real code | 166 | 156 | 0 | 0 | 0 | 42 of 42 |

## AXIOS-001

AxiosHeaders is a class and must be constructed with new; calling it as a function throws a TypeError. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/AxiosHeaders.js#L211-L214))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 4 of 4, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 4 of 4).

## AXIOS-002

CancelToken is a class and must be constructed with new; calling it as a function throws a TypeError. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/cancel/CancelToken.js#L12-L16))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 3 of 3, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 3 of 3).

## AXIOS-003

Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request(). Used as a bare statement the promise is discarded, so neither the response nor a rejection ever reaches the caller. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365))

- **Verdict:** Confirmed in real code.
- **Real code:** 2,163 checks passed and 0 stayed open. The rule reached a decision in 152 repositories.
- **Findings:** 5 right.
- **New projects:** 426 decisions, no findings.
- **Known mistakes:** 72 of 72 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 24 of 24, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 24 of 24, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 24 of 24).

## AXIOS-004

An instance returned by axios.create(config) exposes the same async request methods as the default object (each alias awaits/returns this.request()). Called as a bare statement the returned promise is discarded, so a failed request becomes an unhandled rejection and the data is never read. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44))

- **Verdict:** Confirmed in real code.
- **Real code:** 5,713 checks passed and 0 stayed open. The rule reached a decision in 85 repositories.
- **Findings:** 1 right.
- **New projects:** 1,001 decisions, no findings.
- **Known mistakes:** 72 of 72 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 24 of 24, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 24 of 24, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 24 of 24).

## AXIOS-005

axios.create(config), axios(config) and axios.request(config) accept the whole request config, but baseUrl and withXsrfToken are not config keys: axios only console.warns that they are likely misspellings of baseURL / withXSRFToken and then ignores the value, so the request is built without the base URL or XSRF setting you meant to pass. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 415 checks passed and 67 stayed open. The rule reached a decision in 149 repositories.
- **New projects:** 41 decisions, no findings.
- **Known mistakes:** 42 of 42 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 14 of 14, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 14 of 14, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 14 of 14).

## AXIOS-006

The config argument of axios.get/delete/head/options is checked for spelling on dispatch: baseUrl and withXsrfToken only produce a console warning ('baseUrl is likely a misspelling of baseURL') and are otherwise ignored, so the per-request base URL or XSRF setting never reaches the request. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 922 checks passed and 106 stayed open. The rule reached a decision in 110 repositories.
- **New projects:** 201 decisions, no findings.
- **Known mistakes:** 48 of 48 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 16 of 16, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 16 of 16, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 16 of 16).

## AXIOS-007

The config argument of axios.post/put/patch/query/postForm/putForm/patchForm is checked for spelling on dispatch: baseUrl and withXsrfToken only produce a console warning and are otherwise ignored, so the per-request base URL or XSRF setting silently has no effect. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 935 checks passed and 156 stayed open. The rule reached a decision in 106 repositories.
- **New projects:** 169 decisions, no findings.
- **Known mistakes:** 84 of 84 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 28 of 28, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 28 of 28, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 28 of 28).

## AXIOS-008

Every transitional option is validated with validators.boolean when a request is dispatched (assertOptions without allowUnknown). A non-boolean value such as the string 'true' or the number 1 throws AxiosError 'option &lt;key> must be a boolean' with code ERR_BAD_OPTION_VALUE. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 370 checks passed and 66 stayed open. The rule reached a decision in 147 repositories.
- **New projects:** 40 decisions, no findings.
- **Known mistakes:** 147 of 147 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 49 of 49, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 49 of 49, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 49 of 49).

## AXIOS-009

A per-request transitional object is validated with validators.boolean on dispatch, so a non-boolean value such as 'false' or 0 throws AxiosError 'option &lt;key> must be a boolean' with code ERR_BAD_OPTION_VALUE before the request is sent. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 629 checks passed and 106 stayed open. The rule reached a decision in 88 repositories.
- **New projects:** 135 decisions, no findings.
- **Known mistakes:** 171 of 171 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 57 of 57, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 57 of 57, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 57 of 57).

## AXIOS-010

A per-request transitional object on a data-carrying method is validated with validators.boolean on dispatch, so a non-boolean value such as 'true' throws AxiosError 'option &lt;key> must be a boolean' with code ERR_BAD_OPTION_VALUE. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 529 checks passed and 156 stayed open. The rule reached a decision in 88 repositories.
- **New projects:** 91 decisions, no findings.
- **Known mistakes:** 297 of 297 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 99 of 99, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 99 of 99, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 99 of 99).

## AXIOS-011

validateStatus must be a function (or null/undefined). settle() only skips the call when the value is falsy, so any other truthy value such as true, a status number or an array is called as a function. With the Node.js http adapter this TypeError is an uncaught exception that ends the process and that try/catch around the request does not see; with the fetch adapter the request rejects with it. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 50 checks passed and 64 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 21 of 21 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 7 of 7, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 7 of 7, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 7 of 7).

## AXIOS-012

A per-request validateStatus is called as a function by settle() whenever it is truthy. A non-function such as true, 200 or [200, 201] throws a TypeError when the response arrives: with the Node.js http adapter as an uncaught exception that ends the process, with the fetch adapter as a rejection that is no AxiosError. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 151 checks passed and 106 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 24 of 24 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 8 of 8, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 8 of 8).

## AXIOS-013

A per-request validateStatus on a data-carrying method is called as a function by settle() whenever it is truthy. A non-function such as true or 200 throws a TypeError when the response arrives: with the Node.js http adapter as an uncaught exception that ends the process, with the fetch adapter as a rejection that is no AxiosError. ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 166 checks passed and 156 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 42 of 42 caught ([qdrant/demo-code-search](https://github.com/qdrant/demo-code-search/tree/5d136d31039b34702c4ae061ca0e8b9c53916849) with release 1.20.0: 14 of 14, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 1.19.0: 14 of 14, [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) with release 1.23.0: 14 of 14).

Every finding with its verdict is listed in [axios.csv](axios.csv).

[All rules](../rules.md)
