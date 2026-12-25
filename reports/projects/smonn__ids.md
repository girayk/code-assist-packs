# smonn/ids

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [smonn/ids](https://github.com/smonn/ids) |
| Commit | [`8238cd0`](https://github.com/smonn/ids/tree/8238cd08899966c0f9383bccb86320e8c2d8b99b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 205 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 395 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 196 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 177 | The rule does not concern this place or the installed version |
| **Total** | **395** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [smonn__ids.csv](smonn__ids.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.0.2 |
| Review | Confirmed by reading the code |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [src/adapters/graphql.ts:46](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L46)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-022` | [src/adapters/express.test.ts:629](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/express.test.ts#L629) | Unresolved argument of express#default |
| 2 | `EXPRESS-022` | [src/adapters/express.test.ts:632](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/express.test.ts#L632) | Unresolved argument of express#default |
| 3 | `EXPRESS-022` | [src/adapters/express.test.ts:635](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/express.test.ts#L635) | Unresolved argument of express#default |
| 4 | `GRAPHQL-014` | [src/adapters/graphql.ts:58](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L58) | A condition decides whether graphql#GraphQLError runs |
| 5 | `GRAPHQL-014` | [src/adapters/graphql.ts:129](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L129) | A condition decides whether graphql#GraphQLError runs |
| 6 | `GRAPHQL-014` | [src/adapters/graphql.ts:149](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L149) | A condition decides whether graphql#GraphQLError runs |
| 7 | `GRAPHQL-015` | [src/adapters/graphql.ts:58](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L58) | A condition decides whether graphql#GraphQLError runs |
| 8 | `GRAPHQL-015` | [src/adapters/graphql.ts:129](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L129) | A condition decides whether graphql#GraphQLError runs |
| 9 | `GRAPHQL-015` | [src/adapters/graphql.ts:149](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.ts#L149) | A condition decides whether graphql#GraphQLError runs |
| 10 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:238](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L238) | Cannot verify graphql#graphql schema, source |
| 11 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:249](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L249) | Cannot verify graphql#graphql schema, source |
| 12 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:255](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L255) | Cannot verify graphql#graphql schema, source |
| 13 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:265](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L265) | Cannot verify graphql#graphql schema, source |
| 14 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:288](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L288) | Cannot verify graphql#graphql schema, source |
| 15 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:311](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L311) | Cannot verify graphql#graphql schema, source |
| 16 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:343](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L343) | Cannot verify graphql#graphql schema, source |
| 17 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:607](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L607) | Cannot verify graphql#graphql schema, source |
| 18 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:613](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L613) | Cannot verify graphql#graphql schema, source |
| 19 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:644](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L644) | Cannot verify graphql#graphql schema, source |
| 20 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:650](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L650) | Cannot verify graphql#graphql schema, source |
| 21 | `GRAPHQL-023` | [src/adapters/graphql.test.ts:673](https://github.com/smonn/ids/blob/8238cd08899966c0f9383bccb86320e8c2d8b99b/src/adapters/graphql.test.ts#L673) | Cannot verify graphql#graphql schema, source |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.10.0 | 0 | 130 | 0 | 58 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 118 |
| `graphql` | 17.0.2 | 1 | 17 | 18 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 33 | 0 | 0 |
| `kysely` | 0.29.3 | 0 | 8 | 0 | 0 |
| `express` | 5.2.1 | 0 | 2 | 3 | 0 |
| `astro` | 7.0.9 | 0 | 3 | 0 | 0 |
| `@mikro-orm/core` | 7.1.5 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.8.0 | 0 | 1 | 0 | 0 |
| `hono` | 4.12.29 | 0 | 0 | 0 | 1 |
| `typeorm` | 1.0.0 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **196** | **21** | **177** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 3 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 14 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 29 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 29 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 29 | 0 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 29 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 29 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 29 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 2 | 3 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 2 | 3 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 12 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 0 | 0 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 12 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 6 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 35 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 82 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.12.29 (rules cover 5.x), `vitest` 4.1.9 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `@nestjs/testing`, so their rules did not run.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@astrojs/check`, `@astrojs/preact`, `@astrojs/starlight`, `@changesets/cli`, `@cyclonedx/cdxgen`, `@nestjs/common`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@total-typescript/shoehorn`, `@types/better-sqlite3`, `@types/express`, `@types/node`, `@vitest/coverage-v8`, `better-sqlite3`, `dependency-cruiser`, `fast-check`, `husky`, `knip`, `lint-staged`, `mitata`, `oxfmt`, `oxlint`, `preact`, `publint`, `reflect-metadata`, `starlight-typedoc`, `tsdown`, `tslib`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/smonn/ids.git
cd ids
git checkout 8238cd08899966c0f9383bccb86320e8c2d8b99b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
