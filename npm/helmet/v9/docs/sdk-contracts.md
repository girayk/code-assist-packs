# Helmet 9.0.0 SDK & runtime contracts (38 contracts)

An **engine-independent** inventory of the runtime contracts `helmet` 9.0.0 enforces,
independent of what the deterministic engine can express today. Every row carries a real
code pattern, the failure it produces, and a permalink pinned to `helmetjs/helmet` commit
`53ad221cd2c9e888b44ce5bc550c3b208fa02bed`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception while the middleware is being constructed |
| `next(err)` | the library reports the error through the middleware callback instead of throwing |
| `silent` | no error; the header is wrong, missing or quietly ignored |
| `breaking` | API removed or behaviour tightened in Helmet 9 |

**Total: 38 contracts** — 9 factory and option-shape, 6 Content-Security-Policy, 5
cross-origin, 10 header values, 8 removed or legacy surface.

## Factory and option shape

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 1 | `helmet()` with no arguments is valid | `app.use(helmet())` | works; identical headers to `helmet({})` | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L353-L358), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L49-L52) |
| 2 | `helmet({})` and `helmet(Object.create(null))` are valid | `helmet(Object.create(null))` | works | [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L50-L51) |
| 3 | Passing the factory instead of calling it fails | `app.use(helmet)` | `throws` inside each request (Express answers 500), not at startup: `It appears you have done something like \`app.use(helmet)\`, but it should be \`app.use(helmet())\`.` | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L354-L358), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L88-L97) |
| 4 | A legacy name plus its header-named replacement throws | `helmet({ hsts: true, strictTransportSecurity: true })` | `throws` `<Header> option was specified twice. Remove the \`hsts\` option to fix this error.` | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L327-L371) |
| 5 | Option-less middlewares reject objects and `null` | `helmet({ xPoweredBy: { setTo: "x" } })`, `helmet({ noSniff: null })` | `throws` `<Header> does not take options. Remove the property to silence this warning.` | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L316-L327), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L99-L157) |
| 6 | `false` disables a header, `true` is a no-op | `helmet({ contentSecurityPolicy: false })`, `helmet({ xFrameOptions: true })` | works | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L113-L123), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L54-L61) |
| 7 | Every default middleware can be disabled at once | all fourteen `false` options | works; no Helmet header is sent and `X-Powered-By` is kept | [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L63-L86) |
| 8 | Default middleware list and default header values | `helmet()` | `silent` if a header is expected that Helmet never enables (only COEP is off) | [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L27-L52) |
| 9 | A middleware that calls `next(err)` is propagated | CSP directive function that throws | `next(err)` reaches the Express error handler; a directive function that returns `undefined` or a promise throws a `TypeError` out of the middleware instead | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L369-L382), [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L242-L267) |

## Content-Security-Policy

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 10 | Default directive set | `helmet()` | `silent`; the header is exactly the eleven default directives | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L60-L75) |
| 11 | camelCase directive keys are dashified | `directives: { defaultSrc: ["'self'"] }` | works | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L77-L89) |
| 12 | Two spellings of the same directive throw | `{ defaultSrc: [], "default-src": [] }` | `throws` `received a duplicate directive` | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L145-L153) |
| 13 | Directive values must be string, array or `Set` | `directives: { scriptSrc: new Map() }` | `throws` `received an invalid directive value` (breaking in 9.0.0) | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L180-L188), [middlewares/content-security-policy/CHANGELOG.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/CHANGELOG.md#L3-L7) |
| 14 | `null` deletes a directive; `default-src: null` throws | `{ "style-src": null }`, `{ "default-src": null }` | works / `throws` `needs a default-src but it was set to \`null\`` | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L158-L165) |
| 15 | A policy with no directives throws | `{ useDefaults: false, directives: {} }` | `throws` `has no directives. Either set some or disable the header` | [content-security-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/content-security-policy/index.ts#L201-L210) |

## Cross-origin policy middleware

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 16 | Cross-Origin-Embedder-Policy is off by default | `helmet()` | `silent`; no `cross-origin-embedder-policy` header unless asked | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L125-L135), [CHANGELOG.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L71-L75) |
| 17 | COEP accepts `require-corp`, `credentialless`, `unsafe-none` | `crossOriginEmbedderPolicy: true` writes `require-corp` | `throws` `Cross-Origin-Embedder-Policy does not support ...` for anything else | [cross-origin-embedder-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-embedder-policy/index.ts#L13-L22), [test](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/cross-origin-embedder-policy.test.ts#L36-L55) |
| 18 | Cross-Origin-Opener-Policy defaults to `same-origin` | `helmet()` | `silent`; four supported values including `noopener-allow-popups` | [cross-origin-opener-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-opener-policy/index.ts#L11-L27), [test](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/cross-origin-opener-policy.test.ts#L34-L50) |
| 19 | Cross-Origin-Resource-Policy defaults to `same-origin` | `helmet()` | `silent`; `same-site` and `cross-origin` are the other values | [cross-origin-resource-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-resource-policy/index.ts#L7-L18), [test](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/cross-origin-resource-policy.test.ts#L32-L49) |
| 20 | X-Permitted-Cross-Domain-Policies defaults to `none` | `helmet()` | `silent`; `master-only`, `by-content-type`, `all` also accepted, `by-ftp-type` is not | [x-permitted-cross-domain-policies/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-permitted-cross-domain-policies/index.ts#L7-L23), [README](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-permitted-cross-domain-policies/README.md#L20-L20) |

## Header values

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 21 | Origin-Agent-Cluster is `?1` and takes no options | `originAgentCluster: { option: "foo" }` | `throws` `Origin-Agent-Cluster does not take options.` | [origin-agent-cluster/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/origin-agent-cluster/index.ts#L3-L8), [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) |
| 22 | Referrer-Policy defaults to `no-referrer`; arrays join with commas | `{ policy: ["origin", "unsafe-url"] }` | `silent`; emits `origin,unsafe-url` | [referrer-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/referrer-policy/index.ts#L28-L56) |
| 23 | Referrer-Policy rejects unknown, empty and duplicate tokens | `{ policy: "" }`, `{ policy: [] }`, `{ policy: ["origin", "origin"] }` | `throws` `received an unexpected policy token` / `no policy tokens` / `a duplicate policy token` | [referrer-policy/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/referrer-policy/index.ts#L33-L54), [test](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/referrer-policy.test.ts#L71-L80) |
| 24 | Referrer-Policy `""` was removed in 9.0.0 | `{ policy: "" }` | `throws`; breaking change | [CHANGELOG.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L14-L14) |
| 25 | HSTS defaults to 365 days with `includeSubDomains` | `helmet()` | `silent`; `max-age=31536000; includeSubDomains` | [strict-transport-security/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L3-L5), [README](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/README.md#L20-L29) |
| 26 | HSTS `maxAge` must be a finite number in range | `{ maxAge: -1 }`, `{ maxAge: Infinity }`, `{ maxAge: "123" }` | `throws` `is not a valid value for maxAge. Choose a number between 0 and 3153600000 seconds.` | [strict-transport-security/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L13-L22), [test](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/strict-transport-security.test.ts#L68-L109) |
| 27 | HSTS fractional `maxAge` is floored | `{ maxAge: 123.4 }` | `silent`; emits `max-age=123` | [strict-transport-security.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/strict-transport-security.test.ts#L40-L47) |
| 28 | HSTS `maxage` / `includeSubdomains` typos throw | `{ maxage: 1234 }`, `{ includeSubdomains: false }` | `throws` `unsupported property, \`maxage\`` / `should use \`includeSubDomains\`` | [strict-transport-security/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L27-L36) |
| 29 | X-Frame-Options only accepts deny/sameorigin in any letter case, also written `same-origin` | `{ action: "allow-from" }` | `throws` `X-Frame-Options received an invalid action` | [x-frame-options/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-frame-options/index.ts#L7-L24) |
| 30 | X-Content-Type-Options is `nosniff` with no options | `xContentTypeOptions: { option: "foo" }` | `throws` `X-Content-Type-Options does not take options.` | [x-content-type-options/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-content-type-options/index.ts#L3-L8) |

## Removed and legacy surface

| # | Contract | Pattern | Failure | Evidence |
| --- | --- | --- | --- | --- |
| 31 | `helmet.expectCt` is gone | `helmet.expectCt({ maxAge: 30 })` | `throws` `TypeError: helmet.expectCt is not a function` | [CHANGELOG.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L80-L80) |
| 32 | `helmet.featurePolicy`, `hpkp`, `noCache` are gone | `helmet.featurePolicy({})` | `throws` `TypeError` | [CHANGELOG.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L303-L305) |
| 33 | `hidePoweredBy`, `ieNoOpen`, `xssFilter` still exist | `helmet({ xssFilter: false })` | works; they are aliases, not removals | [index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L403-L411) |
| 34 | Legacy aliases are the very same functions | `helmet.hsts === helmet.strictTransportSecurity` | `silent`; identity holds | [index.test.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/test/index.test.ts#L373-L385) |
| 35 | X-DNS-Prefetch-Control maps `allow` to on/off | `{ allow: true }` writes `on` | `silent` | [x-dns-prefetch-control/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-dns-prefetch-control/index.ts#L7-L10) |
| 36 | X-Download-Options sets `noopen` with no options | `xDownloadOptions: { option: "foo" }` | `throws` `X-Download-Options does not take options.` | [x-download-options/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-download-options/index.ts#L3-L8) |
| 37 | X-Powered-By is removed, not set | `helmet()` | `silent`; the README shows `app.disable("x-powered-by")` together with `xPoweredBy: false` as a replacement | [x-powered-by/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-powered-by/index.ts#L3-L8), [README.md](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/README.md#L663-L683) |
| 38 | X-XSS-Protection is forced to `0` | `helmet()` | `silent`; re-enabling the filter is not configurable | [x-xss-protection/index.ts](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-xss-protection/index.ts#L3-L8), [README](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-xss-protection/README.md#L3-L14) |
