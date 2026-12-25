# Rules for express

This page shows the evidence for each of the 22 rules for `express`. The rules were reviewed for release 5.3.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 15 |
| Catches known mistakes, no decision in real code | 7 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`EXPRESS-001`](#express-001) | Error | Catches known mistakes, decides in real code | 222 | 58 | 0 | 0 | 0 | 12 of 12 |
| [`EXPRESS-002`](#express-002) | Warning | Catches known mistakes, decides in real code | 210 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`EXPRESS-003`](#express-003) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`EXPRESS-004`](#express-004) | Error | Catches known mistakes, decides in real code | 1 | 4 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-005`](#express-005) | Error | Catches known mistakes, decides in real code | 2,431 | 2,130 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-006`](#express-006) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`EXPRESS-007`](#express-007) | Error | Catches known mistakes, decides in real code | 4,179 | 1,490 | 0 | 0 | 0 | 15 of 15 |
| [`EXPRESS-008`](#express-008) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-009`](#express-009) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 27 of 27 |
| [`EXPRESS-010`](#express-010) | Error | Catches known mistakes, decides in real code | 6 | 70 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-011`](#express-011) | Error | Catches known mistakes, no decision in real code | 0 | 70 | 0 | 0 | 0 | 6 of 6 |
| [`EXPRESS-012`](#express-012) | Error | Catches known mistakes, decides in real code | 17 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`EXPRESS-013`](#express-013) | Error | Catches known mistakes, decides in real code | 15 | 260 | 0 | 0 | 0 | 6 of 6 |
| [`EXPRESS-014`](#express-014) | Error | Catches known mistakes, decides in real code | 3 | 47 | 0 | 0 | 0 | 15 of 15 |
| [`EXPRESS-015`](#express-015) | Error | Catches known mistakes, decides in real code | 95 | 104 | 0 | 0 | 0 | 24 of 24 |
| [`EXPRESS-016`](#express-016) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`EXPRESS-017`](#express-017) | Error | Catches known mistakes, decides in real code | 422 | 34 | 0 | 0 | 0 | 30 of 30 |
| [`EXPRESS-018`](#express-018) | Error | Catches known mistakes, decides in real code | 138 | 14 | 0 | 0 | 0 | 12 of 12 |
| [`EXPRESS-019`](#express-019) | Error | Catches known mistakes, decides in real code | 62 | 75 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-020`](#express-020) | Warning | Catches known mistakes, decides in real code | 10 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`EXPRESS-021`](#express-021) | Error | Catches known mistakes, no decision in real code | 0 | 50 | 0 | 0 | 0 | 15 of 15 |
| [`EXPRESS-022`](#express-022) | Error | Catches known mistakes, decides in real code | 8,687 | 3,926 | 0 | 0 | 0 | 78 of 78 |

## EXPRESS-001

express.static() requires a root path; it throws a TypeError when the root is missing or not a string. ([source](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 222 checks passed and 58 stayed open. The rule reached a decision in 113 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 4 of 4).

## EXPRESS-002

The consumer Node.js engine declaration must overlap the range supported by Express. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 210 checks passed and 0 stayed open. The rule reached a decision in 148 repositories.
- **New projects:** 20 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 1 of 1, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 1 of 1).

## EXPRESS-003

Express 5 removed app.del(); use app.delete() instead. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L280-L280))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 1 of 1, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 1 of 1).

## EXPRESS-004

app.engine(ext, callback) requires a callback function. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L294-L297))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 4 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-005

app.use() needs a middleware function; without one, or with only undefined or null, it throws TypeError: app.use() requires a middleware function. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,431 checks passed and 2,130 stayed open. The rule reached a decision in 195 repositories.
- **New projects:** 187 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-006

Express 5 removed the express.query() middleware export. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L289-L289))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 2 of 2).

## EXPRESS-007

res.status() requires an integer HTTP status code between 100 and 999; Express 5 throws a TypeError for non-integers and a RangeError outside the range. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,179 checks passed and 1,490 stayed open. The rule reached a decision in 136 repositories.
- **New projects:** 224 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 5 of 5, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 5 of 5).

## EXPRESS-008

Express 5 removed the lowercase res.sendfile() alias; the response object no longer defines it. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L288-L288))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-009

Express 5 removed req.acceptsCharset(), req.acceptsEncoding() and req.acceptsLanguage(); only the plural forms remain. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/History.md#L281-L283))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 27 of 27 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 9 of 9, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 9 of 9, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 9 of 9).

## EXPRESS-010

app.set('etag', value) accepts only 'weak', 'strong', a boolean or a custom function; compileETag throws for any other value. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 70 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-011

app.set('query parser', value) accepts only 'simple', 'extended', a boolean or a custom function; compileQueryParser throws for any other value. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 70 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 2 of 2).

## EXPRESS-012

res.vary(field) requires a field argument; calling it with no argument throws a TypeError (field argument is required). ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L878-L882))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 4 of 4).

## EXPRESS-013

res.set('Content-Type', value) throws TypeError: Content-Type cannot be set to an Array when the value is an array. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 260 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 2 of 2).
- **Not counted:** 18 tries, because res.set() accepts true as a content type and does not throw, only a list throws.

## EXPRESS-014

res.sendFile(path) requires a non-empty string path; a missing or non-string path throws a TypeError (path argument is required to res.sendFile / path must be a string to res.sendFile). ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 47 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 15 of 15 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 5 of 5, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 5 of 5).

## EXPRESS-015

req.get(name) / req.header(name) require a non-empty string header name; a missing or non-string name throws a TypeError (name argument is required to req.get / name must be a string to req.get). ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 95 checks passed and 104 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 24 of 24 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 8 of 8, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 8 of 8).

## EXPRESS-016

Express 5 removed the one-argument app.param(fn) signature: the function is taken as the parameter name and throws TypeError: argument name must be a string. ([source](https://github.com/pillarjs/router/blob/d4f4d863778a4db895b71c55aa8c26d45f61cf03/index.js#L121-L123))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 2 of 2).

## EXPRESS-017

The verify option of express.json/urlencoded/text/raw must be a function; creating the parser with another truthy value throws TypeError: option verify must be function. ([source](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 422 checks passed and 34 stayed open. The rule reached a decision in 140 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 10 of 10, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 10 of 10, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 10 of 10).

## EXPRESS-018

express.urlencoded({ parameterLimit }) must be a number of at least 1; 0, a negative number, null or a text that is not a number throws TypeError: option parameterLimit must be a positive number. ([source](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 138 checks passed and 14 stayed open. The rule reached a decision in 84 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 4 of 4).

## EXPRESS-019

express.static(root, options) requires options.setHeaders to be a function; any other truthy value throws TypeError: option setHeaders must be function. ([source](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 62 checks passed and 75 stayed open. The rule reached a decision in 43 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-020

res.cookie(name, value, { signed: true }) requires req.secret, which cookie-parser provides; without it Express throws Error: cookieParser("secret") required for signed cookies. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L753-L755))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 5 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 3 of 3).

## EXPRESS-021

res.sendFile(path, options) throws TypeError: path must be absolute or specify root to res.sendFile when a relative path is used without options.root. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 50 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 5 of 5, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 5 of 5).

## EXPRESS-022

app.METHOD(path, handler, ...) requires handler functions; passing a literal non-function throws TypeError: argument handler must be a function. ([source](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8,687 checks passed and 3,926 stayed open. The rule reached a decision in 193 repositories.
- **New projects:** 361 decisions, no findings.
- **Known mistakes:** 78 of 78 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 5.3.0: 26 of 26, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 5.2.1: 26 of 26, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 5.3.0: 26 of 26).

[All rules](../rules.md)
