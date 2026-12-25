# purerosefallen/nicot

The scan reported no problems. 13 of the 241 checks stayed open.

| | |
|---|---|
| Project | [purerosefallen/nicot](https://github.com/purerosefallen/nicot), "Nest.js interacting with class-validator + OpenAPI + TypeORM for Nest.js Restful API development." |
| Commit | [`f070218`](https://github.com/purerosefallen/nicot/tree/f0702186676b6203929ac7feaa30a47d666a526f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 241 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 26 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 202 | The rule does not concern this place or the installed version |
| **Total** | **241** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [purerosefallen__nicot.csv](purerosefallen__nicot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-INT-001` | [tests/transactional.spec.ts:39](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/transactional.spec.ts#L39) | Unresolved callable member intercept |
| 2 | `TYPEORM-007` | [src/crud-base.ts:1046](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/src/crud-base.ts#L1046) | Cannot verify typeorm#Repository where |
| 3 | `TYPEORM-007` | [tests/binding.spec.ts:480](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/binding.spec.ts#L480) | Cannot verify typeorm#Repository where |
| 4 | `TYPEORM-007` | [tests/binding.spec.ts:618](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/binding.spec.ts#L618) | Cannot verify typeorm#Repository where |
| 5 | `TYPEORM-007` | [tests/binding.spec.ts:639](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/binding.spec.ts#L639) | Cannot verify typeorm#Repository where |
| 6 | `TYPEORM-007` | [tests/binding.spec.ts:655](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/binding.spec.ts#L655) | Cannot verify typeorm#Repository where |
| 7 | `TYPEORM-007` | [tests/binding.spec.ts:670](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/binding.spec.ts#L670) | Cannot verify typeorm#Repository where |
| 8 | `TYPEORM-007` | [tests/transactional.spec.ts:71](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/transactional.spec.ts#L71) | Cannot verify typeorm#Repository where |
| 9 | `TYPEORM-007` | [tests/upsert.spec.ts:398](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/upsert.spec.ts#L398) | Cannot verify typeorm#Repository where |
| 10 | `TYPEORM-007` | [tests/upsert.spec.ts:418](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/tests/upsert.spec.ts#L418) | Cannot verify typeorm#Repository where |
| 11 | `TYPEORM-009` | [src/crud-base.ts:689](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/src/crud-base.ts#L689) | Unresolved argument of typeorm#Repository |
| 12 | `TYPEORM-009` | [src/crud-base.ts:838](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/src/crud-base.ts#L838) | Unresolved argument of typeorm#Repository |
| 13 | `TYPEORM-009` | [src/crud-base.ts:1094](https://github.com/purerosefallen/nicot/blob/f0702186676b6203929ac7feaa30a47d666a526f/src/crud-base.ts#L1094) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.3.4 | 0 | 0 | 0 | 191 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 11 | 0 | 10 |
| `typeorm` | 1.1.1 | 0 | 1 | 12 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 9 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 2 | 1 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 1 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **26** | **13** | **202** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 9 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 10 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 10 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 30 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 85 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 30 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 45 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 9 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `supertest` 6.3.4 (rules cover 7.x).
- **No matching code.** The rules for `@nestjs/config`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-node`, `@types/lodash`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `class-validator`, `esbuild`, `esbuild-register`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `lodash`, `nesties`, `nfkit`, `p-queue`, `prettier`, `reflect-metadata`, `superjson`, `typed-reflector`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/purerosefallen/nicot.git
cd nicot
git checkout f0702186676b6203929ac7feaa30a47d666a526f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
