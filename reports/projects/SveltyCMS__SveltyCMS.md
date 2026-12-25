# SveltyCMS/SveltyCMS

The scan reported 100 warnings. The review gave each of them a verdict: 99 right, 1 unclear.

| | |
|---|---|
| Project | [SveltyCMS/SveltyCMS](https://github.com/SveltyCMS/SveltyCMS), "Scaffold a new SveltyCMS headless CMS project — SvelteKit 3 + Svelte 5 + 4 databases" |
| Commit | [`852ff0b`](https://github.com/SveltyCMS/SveltyCMS/tree/852ff0b7e34263e222495b22b478d9decd679df5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,182 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,958 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 100 | Code Assist found that the code breaks the rule |
| Passed | 4,261 | The code follows the rule |
| Open | 1,548 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 49 | The rule does not concern this place or the installed version |
| **Total** | **5,958** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SveltyCMS__SveltyCMS.csv.gz](SveltyCMS__SveltyCMS.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `SVELTEKIT-010`, 98 places

| | |
|---|---|
| Rule | `SVELTEKIT-010` ([source](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186)) |
| Severity | Warning |
| Library | `@sveltejs/kit` 3.7.0 |
| Review | Confirmed by a script: 91, Confirmed by reading the code: 7 |

**Problem.** json() and text() are deprecated in SvelteKit 3.

**Fix.** Return Response.json(data, init) or new Response(text, init) from endpoints.

<details>
<summary>The first 50 of 98 places</summary>

- [src/databases/auth/saml-auth.ts:856](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L856)
- [src/databases/auth/saml-auth.ts:866](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L866)
- [src/databases/auth/saml-auth.ts:873](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L873)
- [src/databases/auth/saml-auth.ts:879](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L879)
- [src/databases/auth/saml-auth.ts:883](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L883)
- [src/databases/auth/saml-auth.ts:912](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L912)
- [src/databases/auth/saml-auth.ts:926](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L926)
- [src/databases/auth/saml-auth.ts:1152](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1152)
- [src/databases/auth/saml-auth.ts:1172](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1172)
- [src/databases/auth/saml-auth.ts:1197](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1197)
- [src/databases/auth/saml-auth.ts:1212](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1212)
- [src/databases/auth/saml-auth.ts:1223](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1223)
- [src/databases/auth/saml-auth.ts:1226](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/databases/auth/saml-auth.ts#L1226)
- [src/plugins/ab-testing/index.server.ts:436](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L436)
- [src/plugins/ab-testing/index.server.ts:441](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L441)
- [src/plugins/ab-testing/index.server.ts:446](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L446)
- [src/plugins/ab-testing/index.server.ts:450](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L450)
- [src/plugins/ab-testing/index.server.ts:462](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L462)
- [src/plugins/ab-testing/index.server.ts:468](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L468)
- [src/plugins/ab-testing/index.server.ts:492](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L492)
- [src/plugins/ab-testing/index.server.ts:539](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L539)
- [src/plugins/ab-testing/index.server.ts:557](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L557)
- [src/plugins/ab-testing/index.server.ts:563](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L563)
- [src/plugins/ab-testing/index.server.ts:568](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L568)
- [src/plugins/ab-testing/index.server.ts:572](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L572)
- [src/plugins/ab-testing/index.server.ts:576](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L576)
- [src/plugins/ab-testing/index.server.ts:584](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L584)
- [src/plugins/ab-testing/index.server.ts:596](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L596)
- [src/plugins/ab-testing/index.server.ts:602](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L602)
- [src/plugins/ab-testing/index.server.ts:605](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L605)
- [src/plugins/ab-testing/index.server.ts:614](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L614)
- [src/plugins/ab-testing/index.server.ts:618](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L618)
- [src/plugins/ab-testing/index.server.ts:629](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L629)
- [src/plugins/ab-testing/index.server.ts:664](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L664)
- [src/plugins/ab-testing/index.server.ts:669](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L669)
- [src/plugins/ab-testing/index.server.ts:676](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L676)
- [src/plugins/ab-testing/index.server.ts:685](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L685)
- [src/plugins/ab-testing/index.server.ts:707](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/ab-testing/index.server.ts#L707)
- [src/plugins/cookie-consent/index.server.ts:25](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/cookie-consent/index.server.ts#L25)
- [src/plugins/cookie-consent/index.server.ts:29](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/cookie-consent/index.server.ts#L29)
- [src/plugins/cookie-consent/index.server.ts:33](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/cookie-consent/index.server.ts#L33)
- [src/plugins/search/search.server.ts:321](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/search/search.server.ts#L321)
- [src/plugins/search/search.server.ts:336](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/search/search.server.ts#L336)
- [src/plugins/search/search.server.ts:358](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/search/search.server.ts#L358)
- [src/plugins/search/search.server.ts:368](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/plugins/search/search.server.ts#L368)
- [src/routes/api/\[...path\]/+server.ts:264](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/%5B...path%5D/%2Bserver.ts#L264)
- [src/routes/api/\[...path\]/+server.ts:469](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/%5B...path%5D/%2Bserver.ts#L469)
- [src/routes/api/\[...path\]/handlers/scim.ts:87](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/%5B...path%5D/handlers/scim.ts#L87)
- [src/routes/api/\[...path\]/handlers/scim.ts:100](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/%5B...path%5D/handlers/scim.ts#L100)
- [src/routes/api/\[...path\]/handlers/scim.ts:141](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/%5B...path%5D/handlers/scim.ts#L141)

The list of checks contains all of them.

</details>

### 2. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Unclear |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [src/routes/api/graphql/resolvers/data-operations.ts:52](https://github.com/SveltyCMS/SveltyCMS/blob/852ff0b7e34263e222495b22b478d9decd679df5/src/routes/api/graphql/resolvers/data-operations.ts#L52)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1,404 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 144 | It is added in a way that the source does not show completely. |
| **Total** | **1,548** | |

To see all 1,548 open checks, filter [SveltyCMS__SveltyCMS.csv.gz](SveltyCMS__SveltyCMS.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 3,507 | 3 | 0 |
| `valibot` | 1.6.0 | 0 | 424 | 1,398 | 0 |
| `@sveltejs/kit` | 3.7.0 | 98 | 103 | 48 | 0 |
| `drizzle-orm` | 0.45.4 | 1 | 114 | 37 | 0 |
| `mongoose` | 9.13.6 | 0 | 42 | 32 | 0 |
| `graphql` | 17.1.0 | 1 | 55 | 10 | 0 |
| `svelte` | 5.63.0 | 0 | 8 | 9 | 48 |
| `mysql2` | 3.27.0 | 0 | 4 | 11 | 0 |
| `@aws-sdk/client-s3` | 3.1196.0 | 0 | 1 | 0 | 0 |
| `nodemailer` | 11.1.0 | 0 | 0 | 0 | 1 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 0 |
| `stripe` | 23.4.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **100** | **4,261** | **1,548** | **49** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 30 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 32 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 50 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 2 | 32 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 5 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 5 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 12 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 9 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 9 | 0 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 0 | 0 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 41 | 32 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 5 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 5 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 0 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 0 | 0 | 48 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 9 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 7 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 71 | 32 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 23 | 16 | 0 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 98 | 0 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 4 | 0 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 4 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 290 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 289 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 289 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 1 | 25 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 208 | 16 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 49 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 41 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 488 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 125 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 356 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1,385 | 2 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 298 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1,385 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 82 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 11.1.0 (rules cover 10.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@better-svelte-email/components`, `@better-svelte-email/preview`, `@better-svelte-email/server`, `@envelop/graphql-jit`, `@googlemaps/js-api-loader`, `@hyzyla/pdfium`, `@inlang/paraglide-js`, `@mcp-b/webmcp-polyfill`, `@node-saml/node-saml`, `@playwright/test`, `@smithy/node-http-handler`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@thisux/sveltednd`, `@tiptap/core`, `@tiptap/extension-character-count`, `@tiptap/extension-color`, `@tiptap/extension-font-family`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-underline`, `@tiptap/extension-youtube`, `@tiptap/pm`, `@tiptap/starter-kit`, `@types/bun`, `@types/google.maps`, `@types/node`, `@types/nodemailer`, `@types/sanitize-html`, `@types/ws`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vitest/ui`, `@xmldom/xmldom`, `argon2`, `ast-v8-to-istanbul`, `cloudinary`, `devalue`, `dompurify`, `esbuild`, `fast-check`, `google-auth-library`, `graphql-yoga`, `hls.js`, `iconify-icon`, `jsdom`, `lib0`, `lint-staged`, `maplibre-gl`, `ollama`, `oxfmt`, `oxlint`, `sanitize-html`, `sharp`, `shiki`, `svedit`, `svelte-adapter-bun`, `svelte-awesome-color-picker`, `svelte-canvas`, `svelte-check`, `ts-morph`, `typescript`, `undici`, `uqr`, `ws`, `y-protocols`, `yaml`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SveltyCMS/SveltyCMS.git
cd SveltyCMS
git checkout 852ff0b7e34263e222495b22b478d9decd679df5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
