# Ekinkaratas/patipasaport-backend

The scan reported no problems. 9 of the 30 checks stayed open.

| | |
|---|---|
| Project | [Ekinkaratas/patipasaport-backend](https://github.com/Ekinkaratas/patipasaport-backend) |
| Commit | [`f3ae775`](https://github.com/Ekinkaratas/patipasaport-backend/tree/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 360 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 30 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **30** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ekinkaratas__patipasaport-backend.csv](Ekinkaratas__patipasaport-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [libs/e2e-utils/src/lib/storage.ts:27](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L27) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 2 | `AWS-S3-004` | [libs/e2e-utils/src/lib/storage.ts:42](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L42) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 3 | `AWS-S3-004` | [libs/e2e-utils/src/lib/storage.ts:49](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L49) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [libs/e2e-utils/src/lib/storage.ts:60](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L60) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-005` | [libs/e2e-utils/src/lib/storage.ts:27](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L27) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 6 | `AWS-S3-005` | [libs/e2e-utils/src/lib/storage.ts:49](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L49) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [libs/e2e-utils/src/lib/storage.ts:60](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/storage.ts#L60) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 8 | `PG-011` | [libs/e2e-utils/src/lib/databases.ts:34](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/databases.ts#L34) | Cannot verify pg#Client sslnegotiation |
| 9 | `PG-014` | [libs/e2e-utils/src/lib/databases.ts:34](https://github.com/Ekinkaratas/patipasaport-backend/blob/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a/libs/e2e-utils/src/lib/databases.ts#L34) | Cannot verify pg#Client ssl |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 6 | 0 | 8 |
| `@aws-sdk/client-s3` | 3.1156.0 | 0 | 5 | 7 | 1 |
| `pg` | 8.23.1 | 0 | 1 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/core` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **12** | **9** | **9** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 4 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 2 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 2 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 2 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.2.8 (rules cover 12.x), `@nestjs/microservices` 11.2.8 (rules cover 12.x), `@nestjs/testing` 11.2.8 (rules cover 12.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/config`, `@nestjs/jwt`, `@nestjs/throttler`, `@prisma/client`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bufbuild/buf`, `@eslint/js`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@prisma/adapter-pg`, `@swc/helpers`, `@types/jest`, `@types/node`, `@types/pg`, `amqp-connection-manager`, `amqplib`, `argon2`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `jest`, `jest-environment-node`, `jest-util`, `jsonc-eslint-parser`, `nest-winston`, `nx`, `prettier`, `prisma`, `reflect-metadata`, `ts-jest`, `ts-node`, `ts-proto`, `tsdown`, `tslib`, `typescript`, `typescript-eslint`, `unrun`, `webpack`, `webpack-cli`, `webpack-dev-server`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ekinkaratas/patipasaport-backend.git
cd patipasaport-backend
git checkout f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
