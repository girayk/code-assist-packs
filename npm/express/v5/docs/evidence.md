# Release evidence for 5.3.0

The [npm release metadata](https://registry.npmjs.org/express/5.3.0) reports `gitHead` `cf6722bf89a86905281d9160b6482e08166b5ef0`, which is the [upstream commit](https://github.com/expressjs/express/commit/cf6722bf89a86905281d9160b6482e08166b5ef0) pinned here.

| Rule | Status | Evidence |
| --- | --- | --- |
| EXPRESS-001 | Test | `express.static` is the `serve-static` export. The upstream test asserts that a missing root and a non-string root (`42`) throw a `TypeError`. The `present` test flags only nullish roots, a strict subset of the rejected set, so it is false-positive-free. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/express.js#L79-L79) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/express.static.js#L22-L27). |
| EXPRESS-002 | Manifest | The release manifest declares `engines.node` as `>= 18`. The check compares declared semver ranges. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84). |
| EXPRESS-003 | Document | Express 5 removed `app.del()`, the deprecated alias of `app.delete()`. The application object returned by `express()` no longer defines it (only the `delete` operator remains in `lib/application.js`), and no upstream test asserts the removal, so the rule is advisory. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L280-L280). |
| EXPRESS-004 | Test | `app.engine(ext, fn)` throws `callback function required` when the second argument is not a function. Single signature, no overloads. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/app.engine.js#L32-L37). |
| EXPRESS-005 | Document (advisory) | `app.use()` flattens its arguments and throws `TypeError: app.use() requires a middleware function` when none remain. A missing or nullish first argument leaves no handler (`offset` becomes 1 and the tail is empty). Every upstream-accepted `use` call has a non-nullish first argument (a path or a function), so `present` is false-positive-free. The paired test exercises `app.use('/')` (a present first argument), not the nullish shape, so the rule is advisory. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/app.use.js#L259-L262). |
| EXPRESS-006 | Document (advisory) | Express 5 removed the `express.query()` middleware export; it is absent from `lib/express.js`. Calling it is a runtime `TypeError` with no upstream rejection test, so the rule is advisory. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L289-L289). |
| EXPRESS-007 | Test | `res.status(code)` throws a `TypeError` for non-integers and a `RangeError` outside 100–999. The handler `res` receiver is bound through `selector.callback` (param 1, `maxParams: 3`), so a 4-param error handler `(err, req, res, next)` never misbinds `req` as `res`. Covers `express()`, `express.Router()` and named `Router()` receivers, including fluent chains. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) and [upstream tests](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/res.status.js#L120-L203). |
| EXPRESS-008 | Document (advisory) | Express 5 removed the lowercase `res.sendfile()` alias; the response object no longer defines it (only the internal `sendfile` helper remains in `lib/response.js`). No upstream rejection test, so advisory. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L288-L288). |
| EXPRESS-009 | Document (advisory) | Express 5 removed `req.acceptsCharset()`, `req.acceptsEncoding()` and `req.acceptsLanguage()`; only the plural forms remain in `lib/request.js`. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L281-L283). |
| EXPRESS-010 | Test | `app.set('etag', val)` runs `compileETag`, which accepts a function, `true`/`false` or `'weak'`/`'strong'` and throws `unknown value` otherwise. `whenArg` guards argument 0 === `'etag'` and the `anyOf` union covers function ∪ boolean ∪ enum; the one-argument getter form stays valid. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/config.js#L42-L45). |
| EXPRESS-011 | Test | `app.set('query parser', val)` runs `compileQueryParser` (function ∪ `true`/`false` ∪ `'simple'`/`'extended'`), throwing `unknown value` otherwise. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/req.query.js#L85-L90). |

### Scope and examples

The snippets use default, named and namespace imports from `express`. Aliased named imports and namespace property access resolve to the same origin as the default property access. `readValue()` stands in for an opaque application value.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Static root | `express.static()` | `express.static('public')` | `express.static(readValue() ? 'public' : undefined)` |
| Engine callback | `app.engine('.html')` | `app.engine('.html', render)` | `app.engine('.html', engines.html)` |
| Use middleware | `app.use()` | `app.use(handler)` | `app.use(readValue() ? handler : undefined)` |
| Removed app method | `app.del('/x', handler)` | `app.delete('/x', handler)` | `app.del?.('/x', handler)` |
| Removed query middleware | `express.query()` | `express.urlencoded()` | `input()()` |
| Node range | `16.x` | `>=18` | `team-runtime` |
| Response status | `res.status('400')` | `res.status(200)` | `res.status(code)` |
| Removed sendfile | `res.sendfile('a')` | `res.sendFile('a')` | `res.sendfile?.('a')` |
| Removed req accepts | `req.acceptsCharset('utf-8')` | `req.acceptsCharsets('utf-8')` | `req.acceptsCharset?.('utf-8')` |
| ETag setting | `app.set('etag', 42)` | `app.set('etag', 'weak')` | `app.set('etag', val)` |
| Query parser setting | `app.set('query parser', 'bogus')` | `app.set('query parser', 'extended')` | `app.set('query parser', val)` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `app.use(path, ...fns)` full guard | The complete rejection is "no function anywhere in the variadic tail" (e.g. `app.use('/', 'foo')`). EXPRESS-005 only covers the nullish-first-argument subset. Needs a variadic "at least one function" test plus array flattening. |
| `app.param(fn)` | Express 5 removed the function-first overload, but `lib/application.js` has no function guard — it delegates to the external `router` package, whose rejection is not verifiable at this SHA. `notString` on argument 0 would false-positive on the valid array overload; the engine has no `notFunction` test. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L266-L266). |
| Removed response/request APIs (remaining) | `res.sendFile` (missing/non-string/relative-without-root), `res.set('Content-Type', array)`, `req.get()`/`req.get(non-string)` and `res.vary()` throw with paired tests, but their guards are multi-condition (path absoluteness + root option, header value arrays) and not yet expressible as a single zero-false-positive argument contract. `res.status`, `res.sendfile` and `req.acceptsCharset`/`acceptsEncoding`/`acceptsLanguage` are now covered by EXPRESS-007/008/009. [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L99-L108). |
| Route path syntax | Express 5 uses the new `path-to-regexp` syntax (named wildcards, brace-delimited optional groups, no string regular expressions). Recognizing invalid patterns needs route-pattern parsing, not an argument-shape check. |
| Static options | `serve-static` accepts `null` and object-like options; a `plainObject` rule would reject the accepted `null`. The engine has no "object or null" argument test. `serve-static` is external to this checkout, so its exact guard is not re-verified here. |

## Skipped (runtime-only / silent / false-positive risk)

- Silent overload removals (`res.send(body, status)`, `res.json(obj, status)`, `res.redirect('back')`, `res.clearCookie` ignoring `maxAge`/`expires`): extra arguments are ignored or reinterpreted, nothing throws, no rejection test.
- `res.cookie(..., {signed:true})` without `cookieParser('secret')`: depends on runtime `req.secret`, not statically decidable.
- `View` constructor throws (`No default engine...`, `Module ... does not provide a view engine`): `View` is not a public export and the trigger depends on app settings state.
- `express.static.mime` removal: silent undefined property; no rejection test.
- `json`/`urlencoded`/`raw`/`text` internals: re-exports of `body-parser`; their throws live in an external package, out of scope for this pin.