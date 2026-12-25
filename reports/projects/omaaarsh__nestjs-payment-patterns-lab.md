# omaaarsh/nestjs-payment-patterns-lab

The scan reported no problems. 22 of the 71 checks stayed open.

| | |
|---|---|
| Project | [omaaarsh/nestjs-payment-patterns-lab](https://github.com/omaaarsh/nestjs-payment-patterns-lab), "A small NestJS lab showing how Strategy, Factory, Adapter and Dependency Injection work together in a payment integration." |
| Commit | [`25a8c98`](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 71 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 46 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **71** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [omaaarsh__nestjs-payment-patterns-lab.csv](omaaarsh__nestjs-payment-patterns-lab.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-001` | [src/payments/providers/payment-provider.factory.ts:27](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/providers/payment-provider.factory.ts#L27) | unavailable value ConfigService at src/payments/providers/payment-provider.factory.ts:27 |
| 2 | `NEST-DI-006` | [src/payments/providers/payment-provider.factory.ts:27](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/providers/payment-provider.factory.ts#L27) | unavailable value ConfigService at src/payments/providers/payment-provider.factory.ts:27 |
| 3 | `NEST-DI-006` | [src/payments/repositories/payment.repository.ts:20](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/repositories/payment.repository.ts#L20) | Unsupported or implicit key |
| 4 | `NEST-DI-009` | [src/payments/providers/payment-provider.factory.ts:27](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/providers/payment-provider.factory.ts#L27) | unavailable value ConfigService at src/payments/providers/payment-provider.factory.ts:27 |
| 5 | `NEST-DI-009` | [src/payments/repositories/payment.repository.ts:20](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/repositories/payment.repository.ts#L20) | Unsupported or implicit key |
| 6 | `NEST-MOD-001` | [src/app.module.ts:10](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L10) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [src/app.module.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L11) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [src/payments/payments.module.ts:16](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/payments.module.ts#L16) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/app.module.ts:10](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L10) | Unresolved import marker |
| 10 | `NEST-MOD-002` | [src/app.module.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L11) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [src/payments/payments.module.ts:16](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/payments.module.ts#L16) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/app.module.ts:10](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L10) | Unresolved import marker |
| 13 | `NEST-MOD-003` | [src/app.module.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L11) | Unresolved import marker |
| 14 | `NEST-MOD-003` | [src/payments/payments.module.ts:16](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/payments.module.ts#L16) | Unresolved import marker |
| 15 | `NEST-MOD-004` | [src/app.module.ts:10](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L10) | Unresolved collection entry |
| 16 | `NEST-MOD-004` | [src/app.module.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L11) | Unresolved collection entry |
| 17 | `NEST-MOD-004` | [src/payments/payments.module.ts:16](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/payments.module.ts#L16) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/app.module.ts:10](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L10) | Unresolved collection entry |
| 19 | `NEST-MOD-005` | [src/app.module.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/app.module.ts#L11) | Unresolved collection entry |
| 20 | `NEST-MOD-005` | [src/payments/payments.module.ts:16](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/payments/payments.module.ts#L16) | Unresolved collection entry |
| 21 | `NEST-PIPE-002` | [src/main.ts:11](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/main.ts#L11) | Unresolved callable member transform |
| 22 | `TYPEORM-013` | [src/database/data-source.ts:6](https://github.com/omaaarsh/nestjs-payment-patterns-lab/blob/25a8c98663e3b5bffba654866586bbb7bca39294/src/database/data-source.ts#L6) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 36 | 21 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `typeorm` | 1.1.2 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.1.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **46** | **22** | **3** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 7 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 7 | 2 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/testing`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/omaaarsh/nestjs-payment-patterns-lab.git
cd nestjs-payment-patterns-lab
git checkout 25a8c98663e3b5bffba654866586bbb7bca39294
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
