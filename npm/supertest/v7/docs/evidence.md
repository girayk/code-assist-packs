# supertest v7 - evidence ledger

Pinned package: `supertest@7.3.2`. The pack's preserved block (four evidence
URLs, the manifest declaration and the two selectors `SUPERTEST-001` and
`SUPERTEST-002`) cites the 7.3.2 commit
`aff97e7c8eed2ff88d650f6b451f04a321790f88`, which the [npm release
metadata](https://registry.npmjs.org/supertest/7.3.2) records as `gitHead` and
the annotated tag `v7.3.2` resolves to. The offline archive pins the same commit
(`archiveFetchedAt` 2026-12-18, `repositoryDirectory` null - the package root is
the repository root), so every line range below is a file in that single tree
and was checked against the archive checkout with the archive line printer. The
archive holds one documentation page: the repository `README.md`, whose
canonical URL is the pinned `README.md` blob, so no web documentation URL
exists for this package.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `SUPERTEST-001` (blocking) | [index.js L26-L31](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | n/a (preserved) | Preserved. `request()` needs the app, server or URL: `app` is passed through to every verb helper. |
| `SUPERTEST-002` (blocking) | [lib/agent.js L26-L30](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | n/a (preserved) | Preserved. The agent stores the target on `this.app` and forwards it to each request. |
| `SUPERTEST-003` (manifest, advisory) | [package.json L28-L30](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | n/a (published manifest) | Preserved. `engines.node: ">=14.18.0"`; the check compares declared semver ranges. |
| `SUPERTEST-004` (advisory) | [lib/test.js L372-L397](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397), termination overloads [lib/test.js L328-L335](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L328-L335) | none | `Test extends Request` (a thenable) and `end()` is the only other trigger; a chain written as a bare statement never sends. `typeof b === 'function'` / `typeof c === 'function'` make `.expect(200, done)` call `this.end(done)`, which is why the rule carries `requireAwaitUnlessCallback`. A step on a stored request passes when a later statement ends it with `.end(callback)`. |
| `SUPERTEST-005` (blocking) | [index.js L43-L56](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L43-L56) | none | `request()` fills a plain object with one helper per HTTP method from the `methods` package plus `obj.del = obj.delete`; it has no `expect`, `send`, `set`, `end`, `then`, `agent` or `cookies`, so calling one of those is a `TypeError`. |
| `SUPERTEST-006` (advisory) | [lib/agent.js L71-L88](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | none | The agent verb helper builds `new Test(this.app, METHOD, url)`, wires cookie listeners and returns the Test; nothing is sent until the Test settles. |
| `SUPERTEST-007` (blocking) | [index.js L44-L49](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49), URL build [lib/test.js L161-L163](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L161-L163) and [lib/test.js L297-L309](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L297-L309) | none | The verb helper's first parameter is the path; without it the call throws a `TypeError` before a request is sent. |
| `SUPERTEST-008` (advisory) | [lib/cookies/assertion.js L489-L495](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/cookies/assertion.js#L489-L495), method list [README.md L442-L454](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L442-L454) | none (see note) | `Assertion.not(method, ...rest)` does `Assertion[method].apply(Assertion, args)`. The negation-capable assertions are `set`, `reset`, `new`, `renew` and `contain`; any other name throws `TypeError: Assertion[method] is not a function` at chain-build time. Every upstream `.not()` call uses one of those five names. |
| `SUPERTEST-009` (advisory) | [lib/test.js L359-L362](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362), overload list [lib/test.js L311-L363](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L311-L363) | none | `expect()` is fully driven by its arguments; with no argument every branch is skipped and `_assertBody(undefined, res)` is registered, so the assertion passes only when `res.text` is itself `undefined`. |

### Which rules block

A rule blocks only when the code certainly fails with the pinned release. An
upstream rejection test is cited when there is one; this package has none for
these shapes, so the failures were run with the published 7.3.2 package.

* `SUPERTEST-003` only compares declared version ranges, so it is advisory.
* `SUPERTEST-001` and `SUPERTEST-002` block: without a target every request
  throws `Cannot read properties of undefined (reading 'address')`.
* `SUPERTEST-005` blocks: none of the listed members exists on the object that
  `request()` returns, so the call throws `is not a function`.
* `SUPERTEST-007` blocks: a missing path throws `The "urlObject" argument must
  be one of type object or string` before the request is built.
* The other rules are advisory:
  * The pinned `test/` tree contains no `rejects`/`rejectedWith` assertion at all
    (`grep -rn "rejects\|rejectedWith" test/` - zero hits) and exactly one
    `should.throw` (the environment-dependent http2 test below).
  * `SUPERTEST-004`, `SUPERTEST-006` and `SUPERTEST-009` describe code that runs
    but silently does nothing (a discarded Test) or asserts the wrong thing.
  * `SUPERTEST-008` is a real synchronous `TypeError`, but the upstream cookie
    suite only exercises the five valid method names
    (`grep -n "\.not(" test/cookies.js` - 16 hits, all `set`, `reset`, `new`,
    `renew` or `contain`). It stays advisory because a few other names, such as
    `expects` with a callback, also run. The `.throw()` assertions in
    `test/cookies.js` assert the failure text of the cookie assertion functions
    (for example `expected: alpha cookie to be set`), not the call shape.
* supertest has no `CHANGELOG.md` in the archived tree, so there is no upstream
  list of removed symbols: no `prohibit` rule is offered for removed symbols and `del` is
  still a live alias of `delete`.

## 2. Manual verification notes

* **Files read in full** - `repo/index.js` (72 lines), `repo/lib/agent.js`
  (100), `repo/lib/test.js` (629), `repo/lib/cookies/index.js` (32),
  `repo/lib/cookies/assertion.js` (500), `repo/README.md` (473),
  `repo/package.json` (57) and `repo/test/issue-fixes.js` (361). `repo/test/`
  contains four files: `cookies.js` (1310), `issue-fixes.js` (361),
  `supertest.js` (1531) and `throwError.js` (10); the two large files were
  grepped, not read line by line.
* **Only three ways to send a request** - `end()` (lib/test.js L372-L397) is the
  only explicit trigger; the thenable path comes from `Test extends Request`
  (lib/test.js L136). `write()` (L238-L262) and `pipe()` (L273-L286) forward to
  `superagent` but return a boolean and the destination stream respectively, so
  neither is a Test method that can be awaited. That is why `write`, `pipe` and
  `query` are listed in the rule's `fluent` list but not in its `members` list:
  a chain may pass through them, but a bare `test.write('x')` (the shape used by
  `test/issue-fixes.js` L305) and a bare `request(server).get('/').pipe(dest)`
  (`test/issue-fixes.js` L358) must stay clean.
* **The verb set is Node-version dependent** - `index.js` L6 imports the
  `methods` package (`^1.1.2`), which returns lower-cased `http.METHODS` when
  available. On Node.js 24 `http.METHODS` also lists `QUERY`, so
  `request(app).query('/x')` is a verb there and `undefined` on Node 14-20.
  `query` is therefore excluded from every `members` list, and `lib/agent.js`
  L56/L65-L69/L92 (`query` is deliberately skipped and restored) is the reason
  it is excluded from the agent selectors as well.
* **Why the agent rule lists only verbs** - `TestAgent.prototype` inherits
  superagent's `Agent.prototype`, which carries the default-setters
  (`set`, `unset`, `type`, `accept`, `auth`, `query`, TLS helpers) that return
  the agent, and supertest adds its own chainable `host()` (lib/agent.js
  L59-L62). A bare `agent.set('X-Api-Key', 'k')` or `agent.host('example.test')`
  statement is legitimate configuration, so `SUPERTEST-006` restricts `members`
  and `fluent` to the nine verb names; `agent(app).get('/x')` is the shape that
  builds a Test and drops it. The smoke case "agent default setter statement"
  pins that behaviour.
* **Why `SUPERTEST-005` cannot false-positive** - the object returned by
  `request()` is built from `methods` (L43-L51) plus `del` (L54). Every name in
  the rule's `members` list is a Test method, an agent/module property or a
  promise method, and none of them is an HTTP method on any Node.js version, so
  no real verb helper is ever reported. Because `fluent` contains only those
  same names, any chain that starts with a verb is filtered out before the check
  (verified by the smoke case "proper verb-then-assert chain").
* **`requireAwaitUnlessCallback` behaviour** - probed with the real engine (see
  section 6). `request(app).get('/x').expect(200);` and
  `request(app).get('/x');` fire; `await`, `return`, `const p = chain; await p`,
  `.end(function (...) {})`, `.then(...)`, `void` and the README mocha form
  `request(app).get('/user').set('Accept', 'application/json').expect('Content-Type', /json/).expect(200, done);`
  do not. `.expect(200, done)` and `.expect(200, cb)` with a function *variable*
  produce an `unknown` evaluation instead of a finding, because the last
  argument cannot be resolved statically.
* **`SUPERTEST-004` fires once per chain** - `isUnhandledCallStatement` only
  accepts a call that is the direct expression of an `ExpressionStatement`, so a
  chain reports on its terminal call, never on an intermediate one.
* **`.expect()` on the request object is flagged twice when both calls are
  invalid** - `request(app).set('a', 'b').expect(200)` reports `SUPERTEST-005`
  once per invalid property access. That is intended: both calls are
  `TypeError`s.
* **Engine probe results, byte-identity** - the pack was spliced once with
  `splice.py`: `selectors 2->8, bestPractices 0->10, preserved selector blocks
  verbatim=2`. `gates.mjs` then reported `supertest: version/requires/evidence/manifest + 2 preserved selectors identical to HEAD; total selectors 8`,
  `rules=9 blocking=3 BPs=10` (before
  `SUPERTEST-003` became advisory) and `new rules: 6`.
* **Scope** - `deepwiki.md`, `best-practices.md` and `verification.md` in the
  archive root were read for orientation only and are not cited; every citation
  in this pack is a primary file in the pinned tree.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **`{ http2: true }` throw** (`index.js` L30-L36, `lib/agent.js` L34-L40).
   An upstream rejection test does exist -
   `test/supertest.js` L1524-L1527 uses `proxyquire` to mock `http2` as `null`
   and asserts `should.throw('supertest: this version of Node.js does not
   support http2')` - but the rule is not encoded: the throw depends on an optional runtime module
   being unavailable, which the AST engine cannot know, and on every Node.js
   release the package supports (`>=14.18.0`) `require('http2')` succeeds, so
   the call is correct code. Encoding it would flag every legitimate
   `request(app, { http2: true })` from README L70. Documented as contract row 2
   and in `SUPERTEST-BP-004`.
2. **The agent chain beyond the verb call** - `agent(app).get('/x').expect(200);`
   is not reported by `SUPERTEST-006`, because a `members` list that includes
   `expect`/`set`/`send` would also match the agent's own default setters and
   report valid `agent.set(...)` configuration. Only the verb statement is
   checked. `SUPERTEST-BP-001` carries the general advice.
3. **Double `.end()` and reuse of a settled Test** (lib/test.js L372-L385).
   Decidable only by counting calls across statements, which the AST engine
   cannot do. Documented as contract row 28, `SUPERTEST-BP-008` and `README.md`
   L208-L222.
4. **Un-awaited chains through `.expect(fn)`** - `.expect(fn)` does not end the
   request (L330-L333) but `SUPERTEST-004` cannot report it as a terminating
   mistake, because `requireAwaitUnlessCallback` treats a callback-shaped last
   argument as a possible termination. That exemption is required to keep
   `.expect(200, done)` clean (README L98). Documented as contract row 12.
5. **`.expect('Content-Type')` is a body assertion** (L353-L362). A rule would
   need to compare the single string argument against header names, which no
   argument test expresses; `{kind:"notString"}` would fire on the documented
   `.expect('Some body')` form (README L295-L298). Documented as contract row 13
   and `SUPERTEST-BP-010`.
6. **Status code as a string** - `.expect('200')` is a body assertion, not a
   status assertion, because `typeof a === 'number'` gates the status branch
   (L338). The engine has no string-content matcher, so a rule cannot tell
   `'200'` from `'Some body'`. Documented as contract row 13.
7. **`.expect([200, 404])` argument shape** (L348-L351) - `.expect([])` and
   `.expect(['200','404'])` silently become body assertions. `{kind:"array"}`
   would be satisfied by both, and element-type tests are not exposed on
   `argumentContract`. Documented as contract row 14.
8. **`.expect(200, undefined)`** (L341-L343) - `arguments.length > 1` registers a
   body assertion for an explicit `undefined`. Not expressible: `present` does
   not fire for an argument that is present but undefined in the middle of the
   argument list. Documented as contract row 16.
9. **Cookie assertion internals** - `.renew()` without `expires`/`max-age`
   (`assertion.js` L377-L379), the empty-option-list throw (L36-L57), the
   `res argument must be object` guard (L123-L124) and `cookies.not('not', ...)`
   recursing (L489-L495) are all real throws or behaviours, but each one depends
   on the *content* of a plain-object argument, not on a key being absent or
   present. Only the `cookies.not()` method name (`SUPERTEST-008`) is a scalar
   argument and therefore encodable. Documented as contract rows 32-37.
10. **Server ownership** - whether a server is caller-started (`lib/test.js`
    L174-L189), whether it is shared across requests (L87-L134) and whether it is
    restarted after being closed (L90-L101) are runtime object-identity facts
    about a value the AST never sees. `SUPERTEST-BP-004` covers the advice.
11. **Redirects are disabled by default** (`this.redirects(0)`, lib/test.js
    L157) and the response is buffered (`this.buffer()`, L158). A rule cannot
    know whether a 3xx expectation is intended. Documented as contract row 24.
12. **Agent verb helpers ignore a callback argument** (lib/agent.js L71) -
    `agent.get('/user', done)` silently returns the Test; a rule would need to
    know that the second argument is a callback, and the engine's
    `requireAwaitUnlessCallback` is tuned for the Test methods, not for the
    agent's verb signature. Documented as contract row 8.
13. **The `methods` package dependency** - the verb set is resolved at require
    time from `http.METHODS`, so it differs between Node.js versions. The pack
    lists only the nine verbs that exist on every supported release. Documented
    as contract row 6.
14. **CommonJS `require('supertest')` consumers** - the AST engine resolves
    module origins from ES `import` bindings only: with
    `const request = require('supertest')` no origin is produced and *no*
    supertest rule fires (verified with the preserved `SUPERTEST-001` rule as
    well as the new ones). This is an engine-wide limitation, not a pack
    decision; the same limitation applies to `request.cookies.not()` when
    `cookies` is a local `const` copy of `request.cookies`.

## 4. Best-practice coverage

10 entries, `SUPERTEST-BP-001` .. `SUPERTEST-BP-010`, all 13 required fields
populated, one topic.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 10 | [lib/test.js L372-L397](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397), [lib/test.js L407-L443](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L407-L443), [lib/test.js L238-L262](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L238-L262), [lib/test.js L565-L573](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L565-L573), [lib/test.js L430-L433](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L430-L433), [lib/agent.js L71-L88](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88), [index.js L26-L41](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L41), [README.md L118-L120](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L118-L120), [README.md L122-L141](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L122-L141), [README.md L143-L173](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L143-L173), [README.md L224-L260](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L224-L260), [README.md L304-L318](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L304-L318) |

Examples are JavaScript for the pinned v7 surface (`import request from
'supertest'`, `express` apps, mocha-style `it()`). No best practice repeats a
deterministic rule: the rules carry the exact call shapes (`SUPERTEST-004` to
`SUPERTEST-009`) and the best practices carry the test-suite architecture —
starting the chain, failing on `.end()` errors, handing the promise to the
runner, server ownership, agent state, assertion shaping and streaming.

## 5. Probe scripts

The probe scripts live in the session work directory, not in the pack:

* `probe1.mjs` - 16 source snippets against the real engine, used to pick the
  `members`/`fluent` lists of `SUPERTEST-004`. It proved that a bare chain fires
  on its terminal call only, that `await` / `return` / `const p = chain; await p`
  / `.end(fn)` / `.then()` / `void` / `.pipe(dest)` / `test.write(...)` and the
  README mocha `.expect(200, done)` form stay clean, and that a `done` parameter
  in the last argument slot is exempted.
* `p3.mjs` - call-shape probes: an `it()` body, an arrow body, a function
  parameter in the callback slot (yields `unknown`), and `import * as st` versus
  a named import.
* `p4.mjs` and `p5.mjs` - confirmation that `require('supertest')` produces no
  origin with the preserved rule either, and first-pass probes for the
  `prohibit`, agent, verb-argument, `cookies.not` and empty-`expect` shapes.
* `smoke.mjs` - the gate 4 script: it loads the compiled `pack.js` and
  `engine.js`, parses the real `pack.json`, and runs 40 consumer snippets (in a
  `test/app.test.js` file with a lockfileVersion 3 lock) asserting four cases per
  rule: violation, valid neighbour, documented edge cases, and an unresolved
  input that must produce an `unknown` evaluation instead of a finding. Result:
  `40 cases, 0 failed`.
