# supertest v7 code-assist pack

Pinned package: **supertest@7.3.2** (npm, the `supertest` package). The pack
pins the 7.3.2 release metadata (`gitHead`
`aff97e7c8eed2ff88d650f6b451f04a321790f88`, the commit the annotated tag
`v7.3.2` resolves to) and preserves the four evidence URLs and the manifest
declaration recorded with that release. The package root is the repository
root, so every citation points at `index.js`, `lib/**`, `test/**`,
`package.json` or `README.md` in that commit; the archive commit and the pinned
commit are the same tree.

This pack teaches an assistant to write correct code against supertest 7, the
superagent-based HTTP assertion layer for Node.js test suites:

* the request model - `request(app)` returns an object with one verb helper per
  HTTP method (`del` included) and nothing else, and each verb call builds a new
  `Test` (a `superagent` `Request` subclass) that is only sent when it is
  awaited, returned or terminated with `.end(fn)`;
* the `.expect()` overload family - status, status array, status + body, body
  alone, header field + value, and custom assertion functions that must throw to
  fail - and which of those forms also end the request;
* server ownership - an application function is wrapped in `http.createServer`
  and bound to an ephemeral `127.0.0.1` port that supertest shares across
  requests, closes after the last pending request and restarts on demand, while
  a server the caller already started is left alone;
* streaming (`write()`, `pipe()`) and the fact that the response is buffered and
  redirects are disabled by default;
* `request.agent(app)` for cookie/session continuity, `agent.host()`, and the
  `request.cookies` assertion API (`set`, `reset`, `new`, `renew`, `contain`,
  `not`) including its `Assertion[method]` dispatch;
* Node.js `>=14.18.0` and the `{ http2: true }` option, which throws only when
  the optional `http2` module is unavailable.

It ships 9 deterministic AST rules for the contracts that are provable in the
pinned source, plus 10 best-practice entries in a single `core` topic; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

9 rules: **2 blocking** (`SUPERTEST-001` and `SUPERTEST-002`) and **7 advisory**
(the `SUPERTEST-003` manifest rule and `SUPERTEST-004` to `SUPERTEST-009`). The two
preserved selector rules are blocking because each one guards the argument
`request()`/`agent()` cannot work without. The manifest rule is advisory
because it only compares declared `engines.node` ranges. The six new rules are advisory because the
pinned `test/` tree contains no upstream `throws`/`rejects` test for any of the
call shapes they describe, so a match is advice, not a proven runtime failure.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| SUPERTEST-001 | call argumentContract | blocking | `request()` requires the application, server or URL it should test against. |
| SUPERTEST-002 | call argumentContract | blocking | `agent()` requires the application, server or URL the agent should keep state for. |
| SUPERTEST-003 | manifest `engines.node` | advisory | Consumer Node.js engine range must overlap the published `engines.node` range `>=14.18.0`. |
| SUPERTEST-004 | instance requireAwait | advisory | A `request(app)` chain is only sent when the Test is awaited, returned or ended; a bare chain statement (`request(app).get('/x').expect(200);`) discards it. A callback in the last argument position (`.end(fn)`, `.expect(200, done)`) keeps the chain clean. |
| SUPERTEST-005 | instance prohibit | advisory | The object returned by `request()` only carries the HTTP verb helpers and `del`; calling a Test method on it (`request(app).expect(200)`) is a `TypeError`. |
| SUPERTEST-006 | instance requireAwait | advisory | An agent verb call (`agent.get('/x')`) builds and returns a Test without sending it; a bare statement never issues the request. |
| SUPERTEST-007 | instance argumentContract | advisory | The HTTP verb helper needs the request path as its first argument; without it the call throws a `TypeError` before a request is sent. |
| SUPERTEST-008 | call argumentContract | advisory | `cookies.not(method, expects)` dispatches to `Assertion[method]`; the first argument must be one of `set`, `reset`, `new`, `renew`, `contain` or the call throws a `TypeError`. |
| SUPERTEST-009 | instance argumentContract | advisory | `expect()` picks its assertion from the first argument; an empty `expect()` falls through to the body assertion with an `undefined` expectation. |

Rule sources:

- `SUPERTEST-001` cites the preserved entry point at the 7.3.2 commit,
  [index.js L26-L31](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31);
  `SUPERTEST-002` cites the preserved agent constructor at
  [lib/agent.js L26-L30](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30).
- `SUPERTEST-003` cites the published manifest block at
  [package.json L28-L30](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30).
- `SUPERTEST-004` cites `end()` (the only trigger besides the thenable) at
  [lib/test.js L372-L397](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397);
  the `.expect(status, fn)` termination path is
  [lib/test.js L328-L335](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L328-L335).
- `SUPERTEST-005` cites the object literal built by `request()` at
  [index.js L43-L56](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L43-L56)
  (one helper per HTTP method plus `obj.del = obj.delete`).
- `SUPERTEST-006` cites the agent verb helper at
  [lib/agent.js L71-L88](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88);
  the agent also carries superagent's default setters (`set`, `query`, `host`),
  which is why the rule only lists the verb names.
- `SUPERTEST-007` cites the verb helper signature at
  [index.js L44-L49](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49);
  the URL concatenation is
  [lib/test.js L161-L163](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L161-L163) and
  [lib/test.js L297-L309](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L297-L309).
- `SUPERTEST-008` cites `Assertion.not` at
  [lib/cookies/assertion.js L489-L495](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/cookies/assertion.js#L489-L495);
  the documented method list is
  [README.md L442-L454](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/README.md#L442-L454).
- `SUPERTEST-009` cites the final overload branch of `expect()` at
  [lib/test.js L359-L362](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362);
  the full overload list is
  [lib/test.js L311-L363](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L311-L363).

## Best practices

10 entries (`SUPERTEST-BP-001` ... `SUPERTEST-BP-010`), every one with the full
13-field shape, all in the `core` topic.

| Topic | Entries |
| --- | --- |
| `core` | 10 |
| **total** | **10** |

### How `core` renders

All 10 entries carry `topic: "core"`. `renderGuide(pack)` keeps them inline in
the main guide because the pack has 10 entries (the inline threshold is 12
entries) and no non-`core` topic, and `renderTopicGuides(pack)` returns an empty
map: there is no `<pack>/<topic>.md` file to render. The inline guide carries
every deterministic rule ID (blocking and advisory) followed by the 10 best
practices with guidance, avoid/prefer pairs, checklists, examples and
citations.

## Files in this pack

- `pack.json` - catalog entry: the preserved 7.3.2 evidence, manifest
  declaration and two selectors, the six appended selectors, and the 10 best
  practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why only two rules are
  blocking, manual verification notes, engine gaps / deliberate omissions and
  best-practice coverage.
- `docs/sdk-contracts.md` - 40 numbered contracts (throws, API shapes, argument
  constraints, behavioural surprises and one manifest constraint) with pinned
  citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the 7.3.2 commit
`aff97e7c8eed2ff88d650f6b451f04a321790f88` with an in-range line anchor, or a
release-identity URL (`https://registry.npmjs.org/supertest/7.3.2`,
`https://github.com/ladjs/supertest/commit/aff97e7c8eed2ff88d650f6b451f04a321790f88`,
`https://github.com/ladjs/supertest/tree/v7.3.2`). The offline archive holds one
documentation page (the repository `README.md`, whose canonical source is the
pinned `README.md` blob); every prose link to it therefore uses the blob form.
