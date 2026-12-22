# Release evidence for 1.4.7

The [npm release metadata](https://registry.npmjs.org/cookie-parser/1.4.7) records `gitHead` `5d61e1e2f3f18efe8f94e5fad2886b48864d6c78`, and the tag [`1.4.7`](https://github.com/expressjs/cookie-parser/tree/1.4.7) resolves to the same commit. `package.json` at that commit declares version 1.4.7 and `engines.node` `">= 0.8.0"`.

| Rule | Status | Evidence |
| --- | --- | --- |
| COOKIE-PARSER-001 | Blocking | `JSONCookies()` enumerates the keys of its first argument, which throws for a missing object. Upstream tests only call it with objects. [Source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104). Reproduced with the published release. |
| COOKIE-PARSER-002 | Blocking | `signedCookies()` enumerates the keys of its first argument, which throws for a missing object. Upstream tests only call it with objects. [Source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L164). Reproduced with the published release. |
| COOKIE-PARSER-003 | Manifest (advisory) | [`package.json`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) declares `engines.node: ">= 0.8.0"`. Manifest-declared runtime requirement; the check compares the consumer range with semver `intersects`. |
| COOKIE-PARSER-004 | Advisory | [`signedCookie`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L129-L151) normalises a missing secret to an empty list, so the unsign loop never runs and every `s:` value is reported as `false`. No upstream test calls `signedCookie()` without a secret and no code path throws, so the rule does not meet the blocking bar. |
| COOKIE-PARSER-005 | Advisory | [`signedCookies`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L181) has the same empty-secret list, so every signed (`s:`) cookie comes back as `false` and is deleted from the input. Advisory for the same reason. |

### Scope and examples

The snippets import the CommonJS export from `cookie-parser`. `condition` stands for an unknown boolean, `cookies` for a parsed cookie object and `secret` for a configured secret.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| JSONCookies | `JSONCookies()` | `JSONCookies(cookies)` | `JSONCookies(condition ? cookies : undefined)` |
| signedCookies | `signedCookies()` | `signedCookies(cookies, secret)` | `signedCookies(condition ? cookies : undefined, secret)` |
| signedCookies (secret) | `signedCookies(cookies)` | `signedCookies(cookies, secret)` | `signedCookies(cookies, condition ? secret : undefined)` |
| signedCookie (secret) | `signedCookie("s:abc.sig")` | `signedCookie("s:abc.sig", secret)` | `signedCookie("s:abc.sig", condition ? secret : undefined)` |
| manifest `engines.node` | `"<0.8"` | `">=18"` | a range semver cannot parse |

All of the above were executed against the real engine: 13 smoke cases covering the two pre-existing rules, the manifest range and the two new helper contracts.

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Non-string first argument to `cookieParser()` | A number or object is silently wrapped as a signing secret instead of being rejected; the contract would need to express a union or a negation of a type. |
| `cookieParser(options)` misuse | Passing the options object as the first argument silently treats it as a secret. Expressing "reject an object here" is not possible with the current positive type tests. |
| Middleware request contract | The returned middleware requires `req.headers`, `res` and `next`; these are parameters of a returned function, not of the factory call. |
| `{"s": ...}` first argument to `signedCookie` | `signedCookie(123, secret)` returns `undefined` instead of throwing; the argument vocabulary has no "must be a string" rejection for a numeric literal. |
| Duplicate or tampered `req.cookies` | The middleware skips itself when `req.cookies` already exists, but the engine cannot see a request object mutated by an earlier middleware. |
