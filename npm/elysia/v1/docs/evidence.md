# Release evidence for 1.4.33

The [npm release metadata](https://registry.npmjs.org/elysia/1.4.33) reports `gitHead`
`e3e1697659c4cd8a0559bdea91acb8da0987834b`, which is the
[upstream commit](https://github.com/elysiajs/elysia/commit/e3e1697659c4cd8a0559bdea91acb8da0987834b)
pinned here. Every link below points at that commit.

Status legend:

- **Reproduced (blocking)** — the failure was reproduced with the published package in Node.js and Bun for every reported form; the rule blocks.
- **Test (advisory)** — a paired upstream test exists but the rule is authored as advisory.
- **Document (advisory)** — the throw/behaviour is documented by the pinned source, no dedicated upstream rejection test, authored as advisory.

## Per-rule evidence

| Rule | Status | Evidence | Pinned source / test |
| --- | --- | --- | --- |
| ELYSIA-001 | Reproduced (blocking) | `Elysia` is declared as `export default class Elysia<…>` and also re-exported as the named `Elysia`; calling a class without `new` throws a native `TypeError` before any Elysia code runs, so the prohibition is a language-level contract rather than a documented Elysia throw. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L196-L196). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L196-L196 |
| ELYSIA-002 | Test (advisory) | `sse()` returns a payload whose `toSSE()` rejects `!Number.isSafeInteger(retry) \|\| retry < 0` with `TypeError('SSE retry must be a non-negative safe integer')`. The upstream test loops over `[-1, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]` expecting a throw and asserts `retry: 0` serialises to `retry: 0\ndata: …`. The selector checks argument 0 field `retry` (`expect: number`, `min: 0`, `integer: true`, `allowMissing: true`, `objectOnly: true`). [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) and [upstream test](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/test/response/stream.test.ts#L405-L417). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/test/response/stream.test.ts#L405-L417 |
| ELYSIA-003 | Reproduced (blocking) | `signCookie(val, secret)` throws `TypeError('Secret key must be provided')` when `secret` is `null` or `undefined` (the guard is `if (secret === null \|\| secret === undefined)`). Authored as an `argumentContract` on argument 1 with a `nonNullish` test, so only omitted/`null` secrets are flagged. `signCookie(v, '')` also fails (`Zero-length key is not supported`) but is not reported. No dedicated upstream rejection test. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710 |
| ELYSIA-004 | Test (advisory) | In `encodeCookie()`, when `cookieMeta?.sign` is set, an empty-string secret throws ``Error(`cookie secret can't be an empty string at (${method}) ${path}`)`` and a missing secret throws ``Error(`cookie secret must be defined (${method}) ${path}`)`` at route compilation. The selector checks argument 0 field `cookie.secrets` as `anyOf: [nonEmptyString, array]` gated on `cookie.sign` being present, so `sign` absent and `secrets: ['a']` remain valid. The error appears only for a route that uses cookies; with `aot: false` there is no error and the cookie is not signed. The upstream plugin-config test exercises the signed-cookie policy surviving nested plugins (AOT on and off) and the 400 status for a forged signature. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664), [related guard at request time](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/cookies.ts#L401-L405) and [upstream test](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/test/cookie/plugin-config.test.ts#L8-L30). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/test/cookie/plugin-config.test.ts#L8-L30 |
| ELYSIA-005 | Reproduced (blocking) | The 1.1 changelog lists the breaking rename `Rename onResponse to onAfterResponse`. The instance method exists today as `onAfterResponse()` and the identifier `onResponse` does not occur anywhere in `src/`, so `app.onResponse(...)` resolves to `undefined` and throws a `TypeError` at registration time. `allowDeferred: true` also checks calls inside functions, and `fluent` follows a chain of methods that return the same instance. `use` is not in that list because `use(fn)` returns what the function returns. [Changelog](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L1121-L1121) and [current hook](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2865-L2868). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L1121-L1121 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L2865-L2868 |
| ELYSIA-006 | Document (advisory) | The changelog lists `remove as('plugin') in favor of as('scoped')`. The published 1.2.25 still maps `'plugin'` to `'scoped'`, and 1.3.0 no longer does, so `since` is 1.3.0. `as()` forwards its argument to `promoteEvent`, which special-cases only the literal `'scoped'` and sets every other provided scope to `'global'`, so `as('plugin')` is silently promoted to global scope. A missing argument means `'scoped'` and is allowed. The rule is a `oneOf ['global', 'scoped']` argument contract on argument 0 and is `allowDeferred: true`. [Changelog](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678), [promoteEvent](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1099-L1114) and [as()](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L3792-L3793). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678 , https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1099-L1114 |
| ELYSIA-007 | Reproduced (blocking) | `replaceSchemaTypeFromOption()` throws `Error("Can't set both rootOnly and excludeRoot")` when both options are truthy (the throw is at line 57 inside the block cited by the selector). Authored as an `exclusiveTruthy` test over the `rootOnly` / `excludeRoot` fields of argument 1; no upstream rejection test. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L52-L58). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L52-L58 |
| ELYSIA-008 | Reproduced (blocking) | Same function throws `Error("Can't set both rootOnly and onlyFirst")` when `rootOnly` and `onlyFirst` are both truthy (throw at line 60). Authored as `exclusiveTruthy` over `rootOnly` / `onlyFirst`; no upstream rejection test. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L59-L61). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L59-L61 |
| ELYSIA-009 | Reproduced (blocking) | Same function throws `Error("Can't set both rootOnly and untilObjectFound")` when `rootOnly` and `untilObjectFound` are both truthy (throw at line 63). Authored as `exclusiveTruthy` over `rootOnly` / `untilObjectFound`; no upstream rejection test. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L62-L64). | https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/replace-schema.ts#L62-L64 |

## Deferred (needs engine support)

Candidates the coordinator identified as real defects that the current selector language cannot
express without false positives. They are documented here instead of shipped as rules.

| Candidate | Throw / behaviour | Remaining work |
| --- | --- | --- |
| `app.macro('name')` with no macro object | `Error('Macro function is required')` when the first argument is a string and the second is absent. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5518-L5521). | A rule keyed on "first argument is a string literal and no second argument" is not expressible: gating on the string form needs an argument-literal-type test, and any whole-call check would false-positive on the valid object form `macro({ ... })`, which is the common usage. Needs a string-literal-first-argument guard plus arity condition. |
| `unsignCookie(input, secret)` with a non-string `input` | `TypeError('Signed cookie string must be provided.')`. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L738-L740). | The guard is `typeof input !== 'string'`, but the empty string is a legitimate cookie value, so `nonEmptyString` would false-positive on valid calls; the engine has no plain `string` field test that accepts `''`. Needs an allow-empty string test. |
| SSE `id` / `event` containing newlines | `TypeError('SSE id must not contain newlines')` / `TypeError('SSE event must not contain newlines')`. [Source](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1258-L1270). | Validation is a regex (`/[\r\n]/`) on the stringified value. The engine has no substring/pattern test for string arguments, and templated values are usually dynamic. Needs a pattern/not-containing test. |
| `app.mount(handle)` / `app.mount(path, handle)` with a non-handler | `Error('Invalid handler')` thrown by the fallthrough IIFE when neither branch matches. [First branch](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5671-L5673), [second branch](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L5698-L5700). | The valid argument is `function \| Elysia`; the engine has no "function or instance" union argument test, so any check would flag the other valid overload (path-first vs handle-first). The same call shape also accepts a `Request`-returning function that the engine cannot distinguish from a plain function. |

## Skipped (runtime-only / silent / false-positive risk)

Deliberate zero-false-positive omissions. Each was checked against the pinned source.

- **No Node `engines` rule.** `package.json` at this commit has no `engines` field (only
  `dependencies` and `peerDependencies`;
  [package.json](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/package.json#L191-L225)),
  and the archive manifest records `engines: null`. Inventing a Node range would contradict the
  published manifest, so the pack declares no engine rule.
- **`env(model)` runtime validation.** `app.env(model)` validates the live `process.env` against the
  model and throws an `Error` joining the validation summaries only when an environment value is
  missing or wrong
  ([src/index.ts](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/index.ts#L433-L439)).
  The outcome depends on the runtime environment, not on the call shape.
- **Cookie signing at request time.** `No secret is provided to cookie plugin` and
  `InvalidCookieSignature` depend on the incoming `Cookie` header, on `cookie.sign` names and on
  merged plugin cookie config
  ([src/cookies.ts](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/cookies.ts#L401-L412)).
  A static check would false-positive on valid apps whose signing policy is contributed by a guard,
  plugin or `t.Cookie(..., { secrets })` rather than the local call.
- **Standard Schema async validation.** `Error('Async validation is not supported in non-dynamic
  schema')` is raised only when a Standard Schema validator returns a `Promise` in a non-dynamic
  schema
  ([src/schema.ts](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/schema.ts#L927-L930),
  [second site](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/schema.ts#L1032-L1035)).
  Whether the validator is async is a property of the user's schema implementation, not of the
  call shape.
- **Deprecated `response` in `mapResponse` / `afterResponse`.** The 1.4.0 changelog records a
  deprecation notice pointing at `responseValue`
  ([CHANGELOG.md](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L404-L404)).
  Destructuring `{ response }` is still valid JavaScript and is not a throw or a removed member, so
  prohibiting it would be a false positive.
- **Duplicate model names.** The validation guide states that duplicate model names throw, but no
  such throw exists in `src/` at this commit (no `Duplicate`/`already exists` error), so the claim
  is not modelled as a rule.
- **Body parse failures and `InvalidFileType`.** `ParseError` (400) and `InvalidFileType` (422)
  depend on the request payload and declared `t.File` type
  ([src/error.ts](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L138-L147),
  [src/error.ts](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/error.ts#L644-L656)).
- **`response`/`status` label drift in docs.** The Eden response guide still mentions an `error()`
  helper, but the 1.4.0 changelog removed the `error` function in favour of `status`
  ([CHANGELOG.md](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L403-L403))
  and the `Context` type no longer exposes it. Documentation drift is not gateable.

### Scope and examples

Synthetic call shapes for the nine rules. `dyn` stands in for an opaque runtime value; the snippets
use the named exports `Elysia` (default and named), `sse` from `elysia` and `signCookie` from
`elysia/utils`. `replaceSchemaType` is also exported from the package root.

| Rule / API | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| ELYSIA-001 `Elysia` construction | `Elysia()` | `new Elysia()` | `dyn()` (receiver unknown) |
| ELYSIA-002 `sse({ retry })` | `sse({ retry: -1 })`, `sse({ retry: 1.5 })` | `sse({ retry: 0 })`, `sse({ data: 'hi' })` | `sse({ retry: dyn })` |
| ELYSIA-003 `signCookie(value, secret)` | `signCookie('v', null)`, `signCookie('v')` | `signCookie('v', 'secret')` | `signCookie('v', dyn)` |
| ELYSIA-004 `cookie.sign` without secrets | `new Elysia({ cookie: { sign: ['session'] } })` | `new Elysia({ cookie: { sign: ['session'], secrets: 'sec' } })` | `new Elysia({ cookie: { sign: dyn } })` |
| ELYSIA-005 removed `onResponse` | `app.onResponse(fn)` | `app.onAfterResponse(fn)` | `dyn.onResponse(fn)` (not checked) |
| ELYSIA-006 `as(type)` | `app.as('plugin')` | `app.as('scoped')`, `app.as('global')` | `app.as(dyn)` |
| ELYSIA-007 `replaceSchemaType` options | `replaceSchemaType(s, { rootOnly: true, excludeRoot: true })` | `replaceSchemaType(s, { rootOnly: true })` | `replaceSchemaType(s, opts)` |
| ELYSIA-008 `replaceSchemaType` options | `replaceSchemaType(s, { rootOnly: true, onlyFirst: 'object' })` | `replaceSchemaType(s, { excludeRoot: true, onlyFirst: 'object' })` | `replaceSchemaType(s, opts)` |
| ELYSIA-009 `replaceSchemaType` options | `replaceSchemaType(s, { rootOnly: true, untilObjectFound: true })` | `replaceSchemaType(s, { untilObjectFound: true })` | `replaceSchemaType(s, opts)` |

ELYSIA-005 and ELYSIA-006 are declared `allowDeferred: true`, so a call inside a function is checked
too. An argument that is not statically resolvable gives `unknown`, a receiver that is known only by
its type is not checked. ELYSIA-002 is a field check scoped to object literals (`objectOnly: true`),
so other arguments stay silent.

## Post-audit adjustment

- Tightened `ELYSIA-004` `when` condition from `present: true` to `truthy: true` so `new Elysia({ cookie: { sign: false } })` is not flagged.