# Rules for passport

This page shows the evidence for each of the 6 rules for `passport`. The rules were reviewed for release 0.7.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PASSPORT-001`](#passport-001) | Warning | Catches known mistakes, decides in real code | 65 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`PASSPORT-002`](#passport-002) | Warning | Catches known mistakes, decides in real code | 200 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`PASSPORT-003`](#passport-003) | Error | Catches known mistakes, decides in real code | 32 | 22 | 0 | 0 | 0 | 12 of 12 |
| [`PASSPORT-004`](#passport-004) | Warning | Catches known mistakes, decides in real code | 193 | 8 | 0 | 0 | 0 | 48 of 48 |
| [`PASSPORT-005`](#passport-005) | Warning | Catches known mistakes, decides in real code | 187 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`PASSPORT-006`](#passport-006) | Warning | Catches known mistakes, decides in real code | 30 | 0 | 0 | 0 | 0 | 6 of 6 |

## PASSPORT-001

The consumer Node.js engine declaration must overlap the range supported by passport 0.7.0 (engines.node ">= 0.4.0"). ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 65 checks passed and 0 stayed open. The rule reached a decision in 63 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 1 of 1, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 1 of 1, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 1 of 1).

## PASSPORT-002

passport.authenticate(strategy, options?, callback?) needs a strategy. Without one no strategy runs and every request fails: with 401 Unauthorized, with the failureRedirect, or with a TypeError when a callback is given. ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 200 checks passed and 1 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 4 of 4, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 4 of 4, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 4 of 4).

## PASSPORT-003

passport.use(name?, strategy) needs a strategy. Without an argument or with null it throws a TypeError while reading 'name'; with undefined or null as the name of a strategy it throws Error: Authentication strategies must have a name. ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 22 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 4 of 4, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 4 of 4, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 4 of 4).

## PASSPORT-004

passport.authenticate options are read by truthiness, so a text such as session: 'false' still establishes a login session. authInfo is different: only false switches it off, so authInfo: 0 or null still sets req.authInfo. ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 193 checks passed and 8 stayed open. The rule reached a decision in 18 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 48 of 48 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 16 of 16, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 16 of 16, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 16 of 16).

## PASSPORT-005

successRedirect and failureRedirect are passed to res.redirect() when they are truthy. An empty string is ignored: a failure is answered with 401 and a success calls next(). A number or true becomes a relative URL such as 5. ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 187 checks passed and 10 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 4 of 4, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 4 of 4, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 4 of 4).

## PASSPORT-006

passport.initialize({ userProperty }) only overrides the request property when the option is truthy; an empty string is ignored silently and the user keeps being written to req.user. ([source](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 30 checks passed and 0 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 0.7.0: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 0.7.0: 2 of 2, [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) with release 0.7.0: 2 of 2).

[All rules](../rules.md)
