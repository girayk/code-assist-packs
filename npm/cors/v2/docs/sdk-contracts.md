# cors 2.8.6 SDK & runtime contracts (30 contracts)

An **engine-independent** inventory of the runtime contracts `cors` 2.8.6 enforces,
independent of what the deterministic engine can express today. Every row carries a real
code pattern, the failure it produces, and a permalink pinned to `expressjs/cors` commit
`f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception; cors 2.8.6 has no `throw` statement, but a preflight throws for `methods: undefined` or `null` |
| `next(err)` | the error is handed to Express instead of being thrown |
| `silent` | no error; a header is wrong, reflected or missing |
| `browser-blocks` | the response is sent but the browser refuses to expose it |

**Total: 30 contracts** — 8 option plumbing, 9 origin resolution, 8 header emission, 5
preflight (the last row of that table is the package engine floor).

## Option plumbing

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 1 | `cors()` with no arguments is valid | `app.use(cors())` | `silent`; the four defaults apply | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L192-L233) |
| 2 | Default configuration | `{ origin: '*', methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', preflightContinue: false, optionsSuccessStatus: 204 }` | `silent`; every origin may read | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L8-L13), [README.md](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/README.md#L237-L246) |
| 3 | Caller options win over defaults | `cors({ origin: 'https://a.example.com' })` | `silent` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) |
| 4 | Options are copied, never mutated | `cors(Object.freeze(options))` | works; frozen options are safe since 2.8.2 | [HISTORY.md](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/HISTORY.md#L22-L27) |
| 5 | Unknown option keys are ignored | `cors({ origins: ['https://a.example.com'] })` | `silent`; the typo is never read | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) |
| 6 | `headers` is an undocumented alias for `allowedHeaders` | `cors({ headers: 'Content-Type' })` | `silent`; works but is not in the README | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L94-L95) |
| 7 | An options delegate is evaluated per request | `cors((req, cb) => cb(null, options))` | `silent` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L195-L201) |
| 8 | A delegate that reports an error calls `next(err)` | `cors((req, cb) => cb(new Error('x')))` | `next(err)` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L204-L207) |

## Origin resolution

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 9 | `origin: '*'` writes a literal asterisk | `cors({ origin: '*' })` | `silent`; no `Vary: Origin` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) |
| 10 | A fixed string origin is copied verbatim | `cors({ origin: 'https://a.example.com' })` | `silent`; `Vary: Origin` is added; a trailing slash can never match | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L47-L56) |
| 11 | `origin: false` disables CORS entirely | `cors({ origin: false })` | `silent`; `next()` runs with no CORS header | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L210-L229) |
| 12 | `origin: true` reflects the request origin | `cors({ origin: true })` | `silent`; `Vary: Origin` is added | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L19-L34) |
| 13 | An origin array accepts strings and RegExps | `cors({ origin: ['https://a.example.com', /\.b\.com$/] })` | `silent`; first match wins | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L19-L34) |
| 14 | A RegExp origin is tested against the request origin | `cors({ origin: /example\.com$/ })` | `silent`; `Vary: Origin` is added | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L57-L68) |
| 15 | A non-matching origin emits no allow-origin header | `cors({ origin: ['https://a.example.com'] })` with another `Origin` | `browser-blocks`; the header value `false` is skipped | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L57-L68) |
| 16 | An origin function receives the request origin | `cors({ origin(origin, cb) { cb(null, 'https://a.example.com'); } })` | `silent` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L210-L216) |
| 17 | A falsy origin from the callback means "no CORS header" | `cb(null, false)` | `silent`; `next()` with no header | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L218-L229) |

## Header emission

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 18 | `credentials: true` adds `Access-Control-Allow-Credentials: true` | `cors({ origin: 'https://a.example.com', credentials: true })` | `silent`; with `*` the browser blocks a request that is sent with credentials (`browser-blocks`) | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L84-L92) |
| 19 | `methods` accepts a string or an array | `cors({ methods: ['GET', 'POST'] })` | `silent`; arrays are joined with commas. An explicit `undefined` or `null` replaces the default and throws in the preflight | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L73-L82) |
| 20 | Missing `allowedHeaders` reflects the request headers | preflight with `Access-Control-Request-Headers` | `silent`; any requested header is allowed | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L94-L115) |
| 21 | `exposedHeaders` is opt-in | `cors({ exposedHeaders: ['X-Request-Id'] })` | `silent`; without it only safelisted headers are readable | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L117-L131) |
| 22 | `maxAge` is stringified, including `0` | `cors({ maxAge: 0 })` | `silent`; `Access-Control-Max-Age: 0` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L133-L142), [HISTORY.md](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/HISTORY.md#L7-L10) |
| 23 | `Vary` is appended, never overwritten | `cors({ origin: ['https://a.example.com'] })` | `silent`; uses the `vary` package | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L144-L157) |
| 24 | Falsy header values are skipped | `origin` not allowed -> `Access-Control-Allow-Origin: false` | `silent`; no header is written | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L152-L154) |
| 25 | The actual response only gets origin, credentials and expose headers | `GET` through `cors()` | `silent`; `methods`, `maxAge` and `allowedHeaders` are preflight-only | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L182-L189) |

## Preflight

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 26 | `OPTIONS` is treated as a preflight | any `OPTIONS` request | `silent` | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L161-L163) |
| 27 | The preflight ends with `204` and `Content-Length: 0` | `app.options('/x', cors())` | `silent`; a Safari work-around | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L173-L181) |
| 28 | `preflightContinue: true` defers to the next handler | `cors({ preflightContinue: true })` | `silent`; `optionsSuccessStatus` is then unused | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L173-L175) |
| 29 | `optionsSuccessStatus` replaces `204` | `cors({ optionsSuccessStatus: 200 })` | `silent`; intended for IE11 and old SmartTVs | [lib/index.js](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L178-L179), [README.md](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/README.md#L235-L235) |
| 30 | Runtime floor | `engines.node: ">= 0.10"` | `silent`; older Node is unsupported | [package.json](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) |
