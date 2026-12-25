# Rules for cors

This page shows the evidence for each of the 3 rules for `cors`. The rules were reviewed for release 2.8.6. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`CORS-001`](#cors-001) | Warning | Catches known mistakes, decides in real code | 87 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`CORS-002`](#cors-002) | Warning | Confirmed in real code | 32 | 82 | 0 | 0 | 0 | 3 of 3 |
| [`CORS-003`](#cors-003) | Warning | Catches known mistakes, decides in real code | 113 | 48 | 0 | 0 | 0 | 3 of 3 |

## CORS-001

The consumer Node.js engine declaration must overlap the range cors 2.8.6 supports (engines.node ">= 0.10"). ([source](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 87 checks passed and 0 stayed open. The rule reached a decision in 79 repositories.
- **New projects:** 15 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 2.8.5: 1 of 1, [braposo/figma-graphql](https://github.com/braposo/figma-graphql/tree/b59d4fd16cb1961c17222ff3865e71e3b5107d10) with release 2.8.5: 1 of 1, [caosrc/geovistoriasob](https://github.com/caosrc/geovistoriasob/tree/2ae8fc546efcf231c5de09f3f027a6317a71ce44) with release 2.8.6: 1 of 1).

## CORS-002

With `credentials: true` and `origin: '*'` (also the default for a missing `origin`), cors writes `Access-Control-Allow-Origin: *` next to `Access-Control-Allow-Credentials: true`. Browsers then block every request that is sent with credentials. With `origin: undefined` or `null` cors writes no CORS header at all. ([source](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46))

- **Verdict:** Confirmed in real code.
- **Real code:** 32 checks passed and 82 stayed open. The rule reached a decision in 30 repositories.
- **New projects:** 14 decisions, 1 finding: 1 right.
- **Known mistakes:** 3 of 3 caught ([alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 2.8.5: 1 of 1, [braposo/figma-graphql](https://github.com/braposo/figma-graphql/tree/b59d4fd16cb1961c17222ff3865e71e3b5107d10) with release 2.8.5: 1 of 1, [caosrc/geovistoriasob](https://github.com/caosrc/geovistoriasob/tree/2ae8fc546efcf231c5de09f3f027a6317a71ce44) with release 2.8.6: 1 of 1).

## CORS-003

cors copies the caller's object over its defaults and reads only the documented options, so a mistyped key (origins, credential, allowedHeader, ...) is silently ignored instead of throwing. ([source](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 113 checks passed and 48 stayed open. The rule reached a decision in 89 repositories.
- **New projects:** 30 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 2.8.5: 1 of 1, [braposo/figma-graphql](https://github.com/braposo/figma-graphql/tree/b59d4fd16cb1961c17222ff3865e71e3b5107d10) with release 2.8.5: 1 of 1, [caosrc/geovistoriasob](https://github.com/caosrc/geovistoriasob/tree/2ae8fc546efcf231c5de09f3f027a6317a71ce44) with release 2.8.6: 1 of 1).

[All rules](../rules.md)
