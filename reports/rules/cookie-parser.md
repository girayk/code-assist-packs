# Rules for cookie-parser

This page shows the evidence for each of the 5 rules for `cookie-parser`. The rules were reviewed for release 1.4.7. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`COOKIE-PARSER-001`](#cookie-parser-001) | Error | Catches known mistakes, decides in real code | 3 | 4 | 0 | 0 | 0 | 9 of 9 |
| [`COOKIE-PARSER-002`](#cookie-parser-002) | Error | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 9 of 9 |
| [`COOKIE-PARSER-003`](#cookie-parser-003) | Warning | Catches known mistakes, decides in real code | 57 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`COOKIE-PARSER-004`](#cookie-parser-004) | Warning | Catches known mistakes, decides in real code | 2 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`COOKIE-PARSER-005`](#cookie-parser-005) | Warning | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 6 of 6 |

## COOKIE-PARSER-001

JSONCookies() reads the keys of its argument and throws a TypeError without it. ([source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L103-L104))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 4 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 1.4.7: 3 of 3, [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 1.4.5: 3 of 3, [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) with release 1.4.7: 3 of 3).

## COOKIE-PARSER-002

signedCookies() reads the keys of its first argument and throws a TypeError without it. ([source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L164))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 1.4.7: 3 of 3, [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 1.4.5: 3 of 3, [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) with release 1.4.7: 3 of 3).

## COOKIE-PARSER-003

The consumer Node.js engine declaration must overlap the range cookie-parser 1.4.7 supports (engines.node ">= 0.8.0"). ([source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 0 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 1.4.7: 1 of 1, [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 1.4.5: 1 of 1, [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) with release 1.4.7: 1 of 1).

## COOKIE-PARSER-004

signedCookie(str, secret) needs the signing secret to unsign anything: without it the secret list is empty, the loop never runs and every `s:` cookie is reported as a signature failure (false). ([source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L129-L151))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 3 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 1.4.7: 2 of 2, [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 1.4.5: 2 of 2, [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) with release 1.4.7: 2 of 2).

## COOKIE-PARSER-005

signedCookies(cookies, secret) cannot verify any cookie when the secret is omitted: signedCookie(val, undefined) returns false for every signed value (prefix s:), so each signed cookie comes back as false and is deleted from the input. ([source](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L163-L181))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Banshraj1/techedu](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) with release 1.4.7: 2 of 2, [alirezanasseh/typescript-express-mongodb-multilingual-boilerplate](https://github.com/alirezanasseh/typescript-express-mongodb-multilingual-boilerplate/tree/e4675a30d6e0fc9cbdac63dc84ce8c03afadb74d) with release 1.4.5: 2 of 2, [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) with release 1.4.7: 2 of 2).

[All rules](../rules.md)
