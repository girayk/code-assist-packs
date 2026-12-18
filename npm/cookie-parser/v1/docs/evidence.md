# Release evidence for 1.4.7

The [npm release metadata](https://registry.npmjs.org/cookie-parser/1.4.7) records `gitHead` `5d61e1e2f3f18efe8f94e5fad2886b48864d6c78`, and the tag [`1.4.7`](https://github.com/expressjs/cookie-parser/tree/1.4.7) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| COOKIE-PARSER-001 | Advisory | `JSONCookies()` enumerates the keys of its first argument, which throws for a missing object. Upstream tests only call it with objects. [Source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104). |
| COOKIE-PARSER-002 | Advisory | `signedCookies()` enumerates the keys of its first argument, which throws for a missing object. Upstream tests only call it with objects. [Source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L164). |

### Scope and examples

The snippets import the CommonJS export from `cookie-parser`. `condition` stands for an unknown boolean and `cookies` for a parsed cookie object.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| JSONCookies | `JSONCookies()` | `JSONCookies(cookies)` | `JSONCookies(condition ? cookies : undefined)` |
| signedCookies | `signedCookies()` | `signedCookies(cookies, secret)` | `signedCookies(condition ? cookies : undefined, secret)` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Non-string first argument to `cookieParser()` | A number or object is silently wrapped as a signing secret instead of being rejected; the contract would need to express a union or a negation of a type. |
| `cookieParser(options)` misuse | Passing the options object as the first argument silently treats it as a secret. Expressing "reject an object here" is not possible with the current positive type tests. |
| Middleware request contract | The returned middleware requires `req.headers`, `res` and `next`; these are parameters of a returned function, not of the factory call. |
| Node engine range | The manifest declares `>= 0.8.0`, which does not express a meaningful modern runtime constraint, so no engine rule is emitted. |
