# self1027/tt-junglegaming-backend

The scan reported no problems.

| | |
|---|---|
| Project | [self1027/tt-junglegaming-backend](https://github.com/self1027/tt-junglegaming-backend) |
| Commit | [`1a46d91`](https://github.com/self1027/tt-junglegaming-backend/tree/1a46d91baf5a2fa4cb53c686601ffa9ee2420f0a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 166 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 20 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **20** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [self1027__tt-junglegaming-backend.csv](self1027__tt-junglegaming-backend.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.5 | 0 | 8 | 0 | 1 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 5 | 0 | 0 |
| `@nestjs/testing` | 11.2.8 | 0 | 0 | 0 | 4 |
| `@nestjs/core` | 11.2.8 | 0 | 0 | 0 | 2 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **0** | **7** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 0 | 0 | 1 |
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 6 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 2 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 5 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.8 (rules cover 12.x), `@nestjs/testing` 11.2.8 (rules cover 12.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sqs`, `@eslint/js`, `@mikro-orm/cli`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/platform-express`, `@types/bun`, `dependency-cruiser`, `eslint`, `eslint-config-prettier`, `prettier`, `reflect-metadata`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/self1027/tt-junglegaming-backend.git
cd tt-junglegaming-backend
git checkout 1a46d91baf5a2fa4cb53c686601ffa9ee2420f0a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
