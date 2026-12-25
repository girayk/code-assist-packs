# mikro-orm/nestjs

The scan reported no problems. 4 of the 63 checks stayed open.

| | |
|---|---|
| Project | [mikro-orm/nestjs](https://github.com/mikro-orm/nestjs), "NestJS module for MikroORM" |
| Commit | [`77a1c0a`](https://github.com/mikro-orm/nestjs/tree/77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 20 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 63 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 59 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **63** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mikro-orm__nestjs.csv](mikro-orm__nestjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-004` | [src/mikro-orm.middleware.ts:10](https://github.com/mikro-orm/nestjs/blob/77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f/src/mikro-orm.middleware.ts#L10) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 2 | `MIKRO-004` | [src/multiple-mikro-orm.middleware.ts:10](https://github.com/mikro-orm/nestjs/blob/77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f/src/multiple-mikro-orm.middleware.ts#L10) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 3 | `MIKRO-008` | [src/mikro-orm.providers.ts:52](https://github.com/mikro-orm/nestjs/blob/77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f/src/mikro-orm.providers.ts#L52) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 4 | `MIKRO-009` | [src/mikro-orm.providers.ts:52](https://github.com/mikro-orm/nestjs/blob/77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f/src/mikro-orm.providers.ts#L52) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/testing` | 12.0.1 | 0 | 27 | 0 | 0 |
| `supertest` | 7.1.4 | 0 | 16 | 0 | 0 |
| `@mikro-orm/core` | 7.0.0-dev.109 | 0 | 5 | 4 | 0 |
| `vitest` | 5.0.0 | 0 | 9 | 0 | 0 |
| `@nestjs/core` | 12.0.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **59** | **4** | **0** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 1 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 2 | 0 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 0 | 2 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 1 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 1 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 27 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mikro-orm/decorators`, `@mikro-orm/sqlite`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `conventional-changelog`, `conventional-changelog-cli`, `jsr`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `reflect-metadata`, `rimraf`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mikro-orm/nestjs.git
cd nestjs
git checkout 77a1c0a7f548eb3c026dfa6e9660bb84efa8aa7f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
