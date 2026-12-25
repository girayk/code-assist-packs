# Manuel-Antunes/mikro-orm-neo4j

The scan reported no problems. 1 of the 68 checks stayed open.

| | |
|---|---|
| Project | [Manuel-Antunes/mikro-orm-neo4j](https://github.com/Manuel-Antunes/mikro-orm-neo4j), "Neo4j driver for MikroORM (OGM-style graph support)" |
| Commit | [`c8efe15`](https://github.com/Manuel-Antunes/mikro-orm-neo4j/tree/c8efe150aa58dd5c9ce2b769bfdf1103ecca0d3c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 123 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 68 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 61 | The rule does not concern this place or the installed version |
| **Total** | **68** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Manuel-Antunes__mikro-orm-neo4j.csv](Manuel-Antunes__mikro-orm-neo4j.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-003` | [src/defineNeo4jEntity.ts:137](https://github.com/Manuel-Antunes/mikro-orm-neo4j/blob/c8efe150aa58dd5c9ce2b769bfdf1103ecca0d3c/src/defineNeo4jEntity.ts#L137) | Cannot verify @mikro-orm/core#defineEntity properties |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.2.4 | 0 | 0 | 0 | 56 |
| `supertest` | 7.2.2 | 0 | 5 | 0 | 0 |
| `@mikro-orm/core` | 7.1.6 | 0 | 1 | 1 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/core` | 11.2.3 | 0 | 0 | 0 | 1 |
| `@nestjs/graphql` | 13.4.5 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 11.2.3 | 0 | 0 | 0 | 1 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 0 | 0 | 0 |
| `react` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **1** | **61** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 46 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/core` 11.2.3 (rules cover 12.x), `@nestjs/graphql` 13.4.5 (rules cover 14.x), `@nestjs/testing` 11.2.3 (rules cover 12.x), `graphql` 16.14.2 (rules cover 17.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@commitlint/cli`, `@commitlint/config-conventional`, `@docusaurus/core`, `@docusaurus/faster`, `@docusaurus/module-type-aliases`, `@docusaurus/preset-classic`, `@docusaurus/remark-plugin-npm2yarn`, `@docusaurus/tsconfig`, `@docusaurus/types`, `@easyops-cn/docusaurus-search-local`, `@mdx-js/react`, `@mikro-orm/decorators`, `@mikro-orm/reflection`, `@neo4j/cypher-builder`, `@neo4j/graphql`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@types/debug`, `@types/node`, `@types/pluralize`, `@types/react`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `camelcase`, `clsx`, `debug`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `husky`, `lint-staged`, `neo4j-driver`, `pluralize`, `prettier`, `prism-react-renderer`, `reflect-metadata`, `testcontainers`, `tslib`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Manuel-Antunes/mikro-orm-neo4j.git
cd mikro-orm-neo4j
git checkout c8efe150aa58dd5c9ce2b769bfdf1103ecca0d3c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
