# cookie-parser 1.4.7 SDK & runtime contracts (22 contracts)

An **engine-independent** inventory of the runtime contracts `cookie-parser` 1.4.7 enforces,
independent of what the deterministic engine can express today. Every row carries a real
code pattern, the failure it produces, and a permalink pinned to `expressjs/cookie-parser`
commit `5d61e1e2f3f18efe8f94e5fad2886b48864d6c78`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception |
| `silent` | no error; a cookie is missing, mis-parsed or mis-classified |
| `insecure` | no error; the data is client-controlled and must not be trusted |

**Total: 22 contracts** — 9 middleware flow, 4 JSON cookies, 8 signed cookies, plus the
package surface.

## Middleware flow

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 1 | The default export is the factory with helpers attached | `cookieParser.JSONCookies`, `cookieParser.signedCookies` | `silent` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L23-L27) |
| 2 | `cookieParser()` with no arguments is valid | `app.use(cookieParser())` | `silent`; unsigned cookies only | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L39-L42) |
| 3 | A string secret is wrapped in a one-element array | `cookieParser('secret')` | `silent` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L40-L42) |
| 4 | A non-array, non-string secret is wrapped too | `cookieParser(1234)` | `silent`; the number becomes the secret | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L40-L42) |
| 5 | The first secret is published as `req.secret` | `req.secret` | `silent`; `undefined` without a secret | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L51-L51) |
| 6 | `req.cookies` and `req.signedCookies` start prototype-less | `req.cookies.hasOwnProperty` | `throws` `TypeError` on a request with no `Cookie` header | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L52-L58) |
| 7 | A request without a `Cookie` header passes through | no cookies sent | `silent`; empty objects | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L56-L58) |
| 8 | `options` is forwarded to `cookie.parse` | `cookieParser(secret, { decode })` | `silent`; only `decode` is documented | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L60-L60) |
| 9 | A second parser does nothing | `app.use(cookieParser())` then `app.use(cookieParser(secret))` | `silent`; `req.signedCookies` stays empty | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L45-L47) |

## JSON cookies

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 10 | `j:` prefixed values are JSON-parsed | `name=j:{"a":1}` | `silent`; `req.cookies.name` becomes an object | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L83-L93) |
| 11 | A non-`j:` value is left alone | `name=plain` | `silent`; `JSONCookie` returns `undefined` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L84-L86) |
| 12 | A malformed JSON cookie keeps its raw string | `name=j:{oops` | `silent`; `JSON.parse` throws and `undefined` is returned | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L88-L92) |
| 13 | `JSONCookies` mutates and returns the same object | `JSONCookies(req.cookies) === req.cookies` | `insecure`; an unsigned `j:` cookie is fully client-controlled | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L118) |

## Signed cookies

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 14 | Signed parsing only runs when a secret exists | `cookieParser()` + `s:` cookie | `silent`; `req.signedCookies` stays empty, `req.cookies` keeps the `s:` prefix | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L63-L66) |
| 15 | A valid signature moves the pair to `req.signedCookies` | `s:value.sig` with the right secret | `silent` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L170-L179) |
| 16 | A bad signature yields `false` | tampered `s:` value | `silent`; `req.signedCookies.name === false` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L142-L150) |
| 17 | `signedCookie` returns `undefined` for a non-string | `signedCookie(undefined, secret)` | `silent` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L130-L132) |
| 18 | `signedCookie` passes unsigned values through | `signedCookie('plain', secret)` | `silent`; the value is returned unchanged | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L134-L136) |
| 19 | An array of secrets is tried in order | `cookieParser([new, old])` | `silent`; the first match wins | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L138-L148) |
| 20 | A missing secret invalidates every signed value | `signedCookie('s:v.sig')` | `silent`; returns `false` | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L138-L141) |
| 21 | `signedCookies` returns a new prototype-less object | `signedCookies(req.cookies, secret)` | `silent`; the input object is mutated | [index.js](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L181) |

## Package surface

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 22 | Runtime floor and pinned dependencies | `engines.node: ">= 0.8.0"`, `cookie@0.7.2`, `cookie-signature@1.0.6` | `silent`; those versions define parse and sign behaviour | [package.json](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L15-L38), [HISTORY.md](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/HISTORY.md#L1-L26) |
