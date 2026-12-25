# UrielCh/remote-droid

The scan reported no problems. 19 of the 198 checks stayed open.

| | |
|---|---|
| Project | [UrielCh/remote-droid](https://github.com/UrielCh/remote-droid), "OpenAPI to control your android devices" |
| Commit | [`ac83d5a`](https://github.com/UrielCh/remote-droid/tree/ac83d5adf48772924f906b1493f0d378d4f8e81b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 118 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 198 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 170 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **198** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [UrielCh__remote-droid.csv](UrielCh__remote-droid.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-JWT-006` | [src/auth/auth.module.ts:8](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/auth/auth.module.ts#L8) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 2 | `NEST-PASSPORT-001` | [src/auth/strategy/jwt.strategy.ts:9](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/auth/strategy/jwt.strategy.ts#L9) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 3 | `NEST-PIPE-002` | [src/main.ts:42](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/main.ts#L42) | Unproven argument context |
| 4 | `SUPERTEST-007` | [src/app.spec.ts:208](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L208) | A condition decides whether supertest#default runs |
| 5 | `SUPERTEST-007` | [src/app.spec.ts:214](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L214) | A condition decides whether supertest#default runs |
| 6 | `SUPERTEST-007` | [src/app.spec.ts:215](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L215) | A condition decides whether supertest#default runs |
| 7 | `SUPERTEST-007` | [src/app.spec.ts:216](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L216) | A condition decides whether supertest#default runs |
| 8 | `SUPERTEST-007` | [src/app.spec.ts:217](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L217) | A condition decides whether supertest#default runs |
| 9 | `SUPERTEST-007` | [src/app.spec.ts:219](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L219) | A condition decides whether supertest#default runs |
| 10 | `SUPERTEST-007` | [src/app.spec.ts:223](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L223) | A condition decides whether supertest#default runs |
| 11 | `SUPERTEST-007` | [src/app.spec.ts:226](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L226) | A condition decides whether supertest#default runs |
| 12 | `SUPERTEST-009` | [src/app.spec.ts:208](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L208) | A condition decides whether supertest#default runs |
| 13 | `SUPERTEST-009` | [src/app.spec.ts:214](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L214) | A condition decides whether supertest#default runs |
| 14 | `SUPERTEST-009` | [src/app.spec.ts:215](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L215) | A condition decides whether supertest#default runs |
| 15 | `SUPERTEST-009` | [src/app.spec.ts:216](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L216) | A condition decides whether supertest#default runs |
| 16 | `SUPERTEST-009` | [src/app.spec.ts:217](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L217) | A condition decides whether supertest#default runs |
| 17 | `SUPERTEST-009` | [src/app.spec.ts:219](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L219) | A condition decides whether supertest#default runs |
| 18 | `SUPERTEST-009` | [src/app.spec.ts:223](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L223) | A condition decides whether supertest#default runs |
| 19 | `SUPERTEST-009` | [src/app.spec.ts:226](https://github.com/UrielCh/remote-droid/blob/ac83d5adf48772924f906b1493f0d378d4f8e81b/src/app.spec.ts#L226) | A condition decides whether supertest#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 145 | 16 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 10 | 1 | 0 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 6 |
| `@nestjs/swagger` | 12.1.3 | 0 | 3 | 0 | 2 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 1 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **170** | **19** | **9** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 2 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 31 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 67 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 23 | 8 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 23 | 8 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `redis` 4.7.1 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/serve-static`, `@nestjs/terminus`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@types/throttle-debounce`, `@types/ws`, `@u4/adbkit`, `@u4/minicap-prebuilt`, `@yume-chan/adb`, `@yume-chan/adb-credential-nodejs`, `@yume-chan/adb-daemon-webusb`, `argon2`, `class-transformer`, `class-validator`, `commander`, `concurrently`, `csv-reader`, `dotenv-cli`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `import-meta-resolve`, `jest`, `lru-cache`, `npm-run-all2`, `p-timeout`, `pactum`, `passport-jwt`, `picocolors`, `preact`, `preact-render-to-string`, `prettier`, `promise-status-async`, `redis-om`, `reflect-metadata`, `rimraf`, `sharp`, `source-map-support`, `throttle-debounce`, `ts-jest`, `ts-loader`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `undici`, `usb`, `webpack`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/UrielCh/remote-droid.git
cd remote-droid
git checkout ac83d5adf48772924f906b1493f0d378d4f8e81b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
