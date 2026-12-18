# Release evidence for 5.3.0

The [npm release metadata](https://registry.npmjs.org/express/5.3.0) reports `gitHead` `cf6722bf89a86905281d9160b6482e08166b5ef0`, which is the [upstream commit](https://github.com/expressjs/express/commit/cf6722bf89a86905281d9160b6482e08166b5ef0) pinned here.

| Rule | Status | Evidence |
| --- | --- | --- |
| EXPRESS-001 | Test | `express.static` is the `serve-static` export. The upstream test asserts that a missing root and a non-string root throw a `TypeError`. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/express.js#L79-L79) and [upstream test](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/test/express.static.js#L22-L27). |
| EXPRESS-002 | Manifest | The release manifest declares `engines.node` as `>= 18`. The check compares declared semver ranges. [Source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84). |

### Scope and examples

The snippets use default, named and namespace imports from `express`. Aliased named imports and namespace property access resolve to the same origin as the default property access. `readValue()` stands in for an opaque application value.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Static root | `express.static()` | `express.static('public')` | `express.static(readValue() ? 'public' : undefined)` |
| Node range | `16.x` | `>=18` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Removed response and application APIs | Express 5 removed `res.redirect('back')`, `res.json(obj, status)`, `req.param()`, `app.del()` and non-integer `res.status()` arguments. See [History.md](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L99-L108) and the [overload removals](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L213-L285). These are methods on objects returned by `express()` or `express.Router()`; the engine cannot bind those returned instances, and a `prohibit` rule is not available on the `instance` kind. |
| Route path syntax | Express 5 uses the new `path-to-regexp` syntax: named wildcards, brace-delimited optional groups and no string regular expressions. Recognizing invalid patterns needs route-pattern parsing rather than an argument-shape check. |
| Static options | `serve-static` accepts `null` and any object-like options value, so a `plainObject` rule would reject the accepted `null`. The engine has no "object or null" argument test. |
