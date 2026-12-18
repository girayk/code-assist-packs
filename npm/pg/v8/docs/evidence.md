# Release evidence for 8.23.1

The npm release [8.23.1](https://registry.npmjs.org/pg/8.23.1) declares `gitHead` [`0980cefebe0ae461da8883703be049fe13ca96cf`](https://github.com/brianc/node-postgres/commit/0980cefebe0ae461da8883703be049fe13ca96cf), a publish commit of the monorepo.

| Rule | Status | Detail |
| --- | --- | --- |
| PG-001 | Paired | [`Client.query`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) throws a `TypeError` for a nullish query. The [upstream test](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/test/unit/client/simple-query-tests.js#L214-L234) asserts the message for `query(null, undefined)` and `query()`. The selector reports a missing or nullish first argument and accepts an opaque value. |
| PG-002 | Hold | [`Pool.query`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) forwards the first argument to `Client.query` inside a `try` block and returns the error through the callback or promise. The same nullish argument is rejected, but no upstream assertion covers the pool form, so this rule is advisory. |
| PG-003 | Manifest | [`packages/pg/package.json`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) declares Node.js 16.0.0 or newer. The check compares declared semver ranges. A missing declaration is inapplicable and an unrecognized range is unresolved. |

## Synthetic examples

The snippets import `Client` or `Pool` from `pg` and construct `const db = new Client()` or `const db = new Pool()`.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `Client.query` | `db.query()` | `db.query('SELECT 1')` | `db.query(condition ? 'SELECT 1' : undefined)` |
| `Pool.query` | `db.query()` | `db.query('SELECT 1')` | `db.query(condition ? 'SELECT 1' : undefined)` |
| Node range | `14.x` | `>=16` | `company-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Client release pairing | Require `client.release()` after `pool.connect()`. The engine matches calls but does not pair an acquired resource with its release, and [`release`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L27-L27) throws on a second release. |
| Query text assembly | Distinguish a parameterized query from string concatenation such as `client.query('SELECT ' + column)`. The raw SQL policy matches the call but cannot inspect how the text was built. |
| Optional callback arguments | Reject `client.query('SELECT $1', [1], 'notafunction')` while allowing an omitted callback. No function test with `allowMissing` exists. |
| Query configuration fields | Reject `client.query({})` without a `text` field. The engine cannot require fields on an object passed to an instance method. |
