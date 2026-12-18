# cookie-parser

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/cookie-parser/1.4.7) at [the upstream commit](https://github.com/expressjs/cookie-parser/commit/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78).

This pack checks the required first argument of the exported `JSONCookies()` and `signedCookies()` helpers. The middleware factory itself accepts an optional secret and optional options object, so no required argument is declared.

See the [release evidence and synthetic examples](evidence.md).
