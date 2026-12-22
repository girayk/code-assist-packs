# cookie-parser

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/cookie-parser/1.4.7) at [the upstream commit](https://github.com/expressjs/cookie-parser/commit/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78). It checks for a Node.js range that overlaps `engines.node: ">= 0.8.0"`, checks the required arguments of the exported `JSONCookies()`, `signedCookies()` and `signedCookie()` helpers, and adds nine inline best practices for signed cookies, secret rotation and middleware order.

The middleware factory itself accepts an optional secret and an optional options object, so no required argument is declared for `cookieParser()`.

The [release evidence and synthetic examples](evidence.md) record the upstream lines and the contracts the engine cannot express. The [SDK contracts](sdk-contracts.md) inventory the runtime behaviour of 1.4.7, including parts the deterministic engine does not cover.

## Rules

| Rule | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| COOKIE-PARSER-001 | `argumentContract` (present) | yes | `JSONCookies()` enumerates the keys of its first argument, which throws for a missing object. |
| COOKIE-PARSER-002 | `argumentContract` (present) | yes | `signedCookies()` enumerates the keys of its first argument, which throws for a missing object. |
| COOKIE-PARSER-003 | manifest `engines.node` | no | Consumer Node range must overlap `>=0.8.0`. |
| COOKIE-PARSER-004 | `argumentContract` (present) | no | `signedCookie(str, secret)` reports every signed cookie as invalid when the secret argument is missing. |
| COOKIE-PARSER-005 | `argumentContract` (present) | no | `signedCookies(cookies, secret)` returns `false` for every signed cookie and deletes it from the input when the secret argument is missing. |

`COOKIE-PARSER-001` and `COOKIE-PARSER-002` block because the call throws every time without its first argument. `COOKIE-PARSER-003` only compares declared version ranges. `COOKIE-PARSER-004` and `COOKIE-PARSER-005` are advisory because the call runs and reports the signed cookies as invalid.

## Best practices

9 inline entries (`topic: "core"`), rendered directly in the generated guide.

| Range | Subject |
| --- | --- |
| COOKIE-PARSER-BP-001..002 | Passing a secret so `req.signedCookies` is populated, and treating `false` as a tampered cookie. |
| COOKIE-PARSER-BP-003..005 | Secret rotation with an array, middleware order before routes/CSRF, and the single-mount rule. |
| COOKIE-PARSER-BP-006..009 | Prototype-less cookie objects, `cookie.parse` options, signing vs. reading, JSON cookies. |
