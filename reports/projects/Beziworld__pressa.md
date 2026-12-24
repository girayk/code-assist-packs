# Beziworld/pressa

The scan reported 7 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Beziworld/pressa](https://github.com/Beziworld/pressa), "A CMS built on Astro: themes, plugins, hooks, custom fields, media, menus and a full admin panel." |
| Commit | [`2326600`](https://github.com/Beziworld/pressa/tree/2326600f634e83985f3b64ceb49ae5b019e729e2) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 703 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 338 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 55 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 242 | The rule does not concern this place or the installed version |
| **Total** | **338** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Beziworld__pressa.csv](Beziworld__pressa.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 3 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `MYSQL2-004`, 2 places

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.27.0 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `GRAPHQL-016`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-016` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Not reviewed |

**Problem.** `maxTokens` is a deprecated alias of the `maxLexicalTokens` parser option (removed in v18); when both are set `maxLexicalTokens` wins, so the alias is dead weight.

**Fix.** Rename `maxTokens` to `maxLexicalTokens` in the parse options object (the same option is accepted by graphql(), graphqlSync() and buildSchema()).

<details>
<summary>The place</summary>

- [src/core/graphql.ts:117](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/src/core/graphql.ts#L117)

</details>

### 4. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Not reviewed |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [src/core/graphql.ts:27](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/src/core/graphql.ts#L27)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-021` | [src/core/graphql.ts:127](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/src/core/graphql.ts#L127) | Cannot verify graphql#execute schema, document |
| 2 | `MYSQL2-002` | [tests/setup.ts:31](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L31) | Cannot verify mysql2/promise#default.createConnection ssl |
| 3 | `MYSQL2-002` | [tests/upgrade.test.ts:36](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L36) | Cannot verify mysql2/promise#default.createConnection ssl |
| 4 | `MYSQL2-003` | [tests/setup.ts:31](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L31) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 5 | `MYSQL2-003` | [tests/upgrade.test.ts:36](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L36) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 6 | `MYSQL2-004` | [tests/upgrade.test.ts:37](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L37) | Unresolved argument of mysql2/promise#default.createConnection |
| 7 | `MYSQL2-004` | [tests/upgrade.test.ts:38](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L38) | Unresolved argument of mysql2/promise#default.createConnection |
| 8 | `MYSQL2-004` | [tests/upgrade.test.ts:39](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L39) | Unresolved argument of mysql2/promise#default.createConnection |
| 9 | `MYSQL2-004` | [tests/upgrade.test.ts:40](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L40) | Unresolved argument of mysql2/promise#default.createConnection |
| 10 | `NODEMAILER-003` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport SES.ses |
| 11 | `NODEMAILER-004` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 12 | `NODEMAILER-007` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport pool |
| 13 | `NODEMAILER-008` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 14 | `NODEMAILER-009` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport secure |
| 15 | `NODEMAILER-010` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport tls |
| 16 | `NODEMAILER-011` | [plugins/smtp/plugin.ts:51](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/plugins/smtp/plugin.ts#L51) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 17 | `NODEMAILER-011` | [src/core/mail.ts:15](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/src/core/mail.ts#L15) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 18 | `PG-004` | [tests/setup.ts:22](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L22) | Unresolved condition argument of pg#default.Client |
| 19 | `PG-004` | [tests/upgrade.test.ts:44](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L44) | Unresolved condition argument of pg#default.Client |
| 20 | `PG-004` | [tests/upgrade.test.ts:45](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L45) | Unresolved condition argument of pg#default.Client |
| 21 | `PG-004` | [tests/upgrade.test.ts:49](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L49) | Unresolved condition argument of pg#default.Client |
| 22 | `PG-006` | [tests/upgrade.test.ts:49](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L49) | Unresolved argument of pg#default.Client |
| 23 | `PG-008` | [tests/setup.ts:22](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L22) | Cannot verify pg#default.Client text |
| 24 | `PG-008` | [tests/upgrade.test.ts:44](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L44) | Cannot verify pg#default.Client text |
| 25 | `PG-008` | [tests/upgrade.test.ts:45](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L45) | Cannot verify pg#default.Client text |
| 26 | `PG-008` | [tests/upgrade.test.ts:49](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L49) | Cannot verify pg#default.Client text |
| 27 | `PG-010` | [tests/setup.ts:22](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L22) | Unresolved condition argument of pg#default.Client |
| 28 | `PG-010` | [tests/upgrade.test.ts:44](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L44) | Unresolved condition argument of pg#default.Client |
| 29 | `PG-010` | [tests/upgrade.test.ts:45](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L45) | Unresolved condition argument of pg#default.Client |
| 30 | `PG-010` | [tests/upgrade.test.ts:49](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L49) | Unresolved condition argument of pg#default.Client |
| 31 | `PG-011` | [tests/setup.ts:20](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/setup.ts#L20) | Cannot verify pg#default.Client sslnegotiation |
| 32 | `PG-011` | [tests/upgrade.test.ts:42](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L42) | Cannot verify pg#default.Client sslnegotiation |
| 33 | `PG-011` | [tests/upgrade.test.ts:47](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L47) | Cannot verify pg#default.Client sslnegotiation |
| 34 | `PG-014` | [tests/upgrade.test.ts:47](https://github.com/Beziworld/pressa/blob/2326600f634e83985f3b64ceb49ae5b019e729e2/tests/upgrade.test.ts#L47) | Cannot verify pg#default.Client ssl |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 237 |
| `pg` | 8.23.1 | 3 | 19 | 17 | 2 |
| `mysql2` | 3.27.0 | 2 | 13 | 8 | 0 |
| `nodemailer` | 10.6.10 | 0 | 8 | 8 | 3 |
| `graphql` | 17.1.0 | 2 | 10 | 1 | 0 |
| `astro` | 7.5.3 | 0 | 5 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **55** | **34** | **242** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-008`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67) | 0 | 2 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 1 | 0 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 0 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 2 | 2 | 4 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 10 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 2 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 4 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 4 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 3 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 4 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 4 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 3 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 4 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 29 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 192 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 13 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/node`, `@fontsource-variable/archivo`, `@fontsource-variable/atkinson-hyperlegible-next`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/figtree`, `@fontsource-variable/fraunces`, `@fontsource-variable/literata`, `@fontsource-variable/lora`, `@fontsource-variable/manrope`, `@fontsource-variable/newsreader`, `@fontsource-variable/nunito`, `@fontsource-variable/onest`, `@fontsource-variable/playfair-display`, `@fontsource-variable/schibsted-grotesk`, `@fontsource-variable/source-serif-4`, `@node-saml/node-saml`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-collaboration`, `@tiptap/extension-collaboration-caret`, `@tiptap/extension-image`, `@tiptap/extension-table`, `@tiptap/extensions`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/y-tiptap`, `@types/leaflet`, `@types/node`, `@types/nodemailer`, `@types/pdfkit`, `@types/pg`, `@types/sanitize-html`, `@types/ssh2`, `bcryptjs`, `fast-xml-parser`, `highlight.js`, `htmlparser2`, `imapflow`, `leaflet`, `lucide`, `marked`, `pdfkit`, `playwright-core`, `postal-mime`, `rolldown`, `sanitize-html`, `sharp`, `ssh2`, `temml`, `typescript`, `unpdf`, `uqr`, `y-protocols`, `yjs`, `zapier-platform-core`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Beziworld/pressa.git
cd pressa
git checkout 2326600f634e83985f3b64ceb49ae5b019e729e2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
