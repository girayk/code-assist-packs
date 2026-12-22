# Release evidence for cors 2.8.6

The npm release 2.8.6 is pinned to commit `f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb`, which is the prefix of every GitHub permalink below. `package.json` at that commit declares version 2.8.6 and `engines.node` `">= 0.10"`.

cors ships a single runtime file, [`lib/index.js`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L159-L190), and it contains **no throw statement**. The misconfigurations below are silent, so no rule is blocking. Only an explicit `undefined` or `null` for `methods` or `optionsSuccessStatus` fails, and only for a preflight.

| Rule | Blocking | Detail |
| --- | --- | --- |
| CORS-001 | no | [`package.json`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) declares `engines.node: ">= 0.10"`. Manifest-declared runtime requirement; the check compares the consumer range with semver `intersects`. |
| CORS-002 | no (advisory) | [`lib/index.js`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) writes `Access-Control-Allow-Origin: *` for `'*'`, and [`lib/index.js`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L84-L92) writes `Access-Control-Allow-Credentials: true` for `credentials: true`. `middlewareWrapper` fills an omitted `origin` from [`defaults`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L8-L13), so `cors({ credentials: true })` hits the same branch. An explicit `origin: undefined` or `null` is not filled: cors calls `next()` without any CORS header. Nothing in the library rejects the combination - the browser blocks requests with credentials, and requests without credentials still work - so the rule is advisory. |
| CORS-003 | no (advisory) | [`middlewareWrapper`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) builds `corsOptions` with `assign({}, defaults, options)` and the rest of the file reads only the documented keys, so a mistyped key is dropped without a word. Because no code path throws, the rule is advisory. The undocumented `headers` alias is read at [`lib/index.js`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L94-L95) and is therefore allowed by the rule. |

## Synthetic examples

Every snippet imports the default export from `cors`. The manifest case edits `package.json` `engines.node`.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| manifest `engines.node` | `"<0.10"` | `">=18"` | a range semver cannot parse |
| `origin` + `credentials` | `cors({ origin: "*", credentials: true })`, `cors({ credentials: true })`, `const o = { origin: "*", credentials: true }; cors(o)` | `cors({ origin: "https://app.example.com", credentials: true })`, `cors({ origin: true, credentials: true })`, `cors({ origin: "*" })`, `cors()` | `cors(sharedOptions)` with an opaque value, `cors({ ...base, credentials: true })`, `const o = { origin: "*", credentials: true }; app.use(cors(o))` |
| option keys | `cors({ origins: ["https://a.example.com"] })`, `const o = { origins: [] }; cors(o)` | `cors({ origin: "https://a.example.com" })`, `cors({ headers: "Content-Type" })` | `cors(sharedOptions)` with an opaque value |
| delegate form | n/a | `cors((req, cb) => cb(null, { origin: "*" }))` is reported as unresolved, not as a violation | `cors(dynamicOptions)` |

Delegate arguments, spread options and opaque option values are reported through the engine's unresolved channel instead of being guessed at. All of the above were executed against the real engine: 17 smoke cases.

## Pack shape decisions

- **No `rawSql`, `entities`, `http`, `features`, `scope`, `participants`, `files`.** cors is one middleware factory with a single options object; it owns no SQL, entity or route projection.
- **No `manifest.packages`.** The pack pins a single dependency.
- **No `prohibit` / `argumentContract`.** `cors()` with zero arguments is valid, `cors(options)` and `cors(delegate)` are both valid, and the library never rejects an argument, so nothing is blocking beyond the engine range.

## Deferred and limits

| Candidate | Remaining work |
| --- | --- |
| `origin: "https://example.com/"` (trailing slash or path) | [`lib/index.js`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L47-L56) copies a string origin verbatim, so a trailing slash can never match the browser's `Origin` header. A check with `notPattern: "/$"` can express it for a string; no rule was added yet, so this lives in CORS-BP-010. |
| `methods` / `allowedHeaders` element types | Values may be a string or an array of strings and are joined with commas. `itemExpect: ["nonEmptyString"]` is expressible, but the same option also accepts a single string, and combining both shapes in one check needs a union the check vocabulary does not offer for arrays. |
| `maxAge` type | `maxAge` is stringified with `toString()`; any value works, including `0`. A type rule would have no upstream rejection behind it. |
| Delegate options that can never be seen statically | `cors(function (req, cb) { ... })` and `cors(loadOptions())` are per-request decisions; the engine reports the call as unresolved. |
