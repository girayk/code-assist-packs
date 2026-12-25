# CSenshi/nestjs-redis

The scan reported no problems. 20 of the 121 checks stayed open.

| | |
|---|---|
| Project | [CSenshi/nestjs-redis](https://github.com/CSenshi/nestjs-redis) |
| Commit | [`124a914`](https://github.com/CSenshi/nestjs-redis/tree/124a9149737744cadaad498116cdc58509bdae39) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 93 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 43 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 58 | The rule does not concern this place or the installed version |
| **Total** | **121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CSenshi__nestjs-redis.csv](CSenshi__nestjs-redis.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-REFLECTOR-002` | [packages/schedule/src/lib/schedule-metadata.accessor.ts:47](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/schedule/src/lib/schedule-metadata.accessor.ts#L47) | Unresolved argument of @nestjs/core#Reflector |
| 2 | `REDIS-002` | [packages/client/src/lib/module.ts:88](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L88) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 3 | `REDIS-002` | [packages/client/src/lib/module.ts:90](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L90) | Cannot verify redis#createCluster unstableResp3, unstableResp3Modules |
| 4 | `REDIS-002` | [packages/client/src/lib/module.ts:92](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L92) | Cannot verify redis#createSentinel unstableResp3, unstableResp3Modules |
| 5 | `REDIS-002` | [packages/streams-transporter/src/lib/streams-transporter.client.ts:41](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.client.ts#L41) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 6 | `REDIS-002` | [packages/streams-transporter/src/lib/streams-transporter.server.ts:36](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.server.ts#L36) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 7 | `REDIS-003` | [packages/client/src/lib/module.ts:88](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L88) | Cannot verify redis#createClient RESP |
| 8 | `REDIS-003` | [packages/streams-transporter/src/lib/streams-transporter.client.ts:41](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.client.ts#L41) | Cannot verify redis#createClient RESP |
| 9 | `REDIS-003` | [packages/streams-transporter/src/lib/streams-transporter.server.ts:36](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.server.ts#L36) | Cannot verify redis#createClient RESP |
| 10 | `REDIS-004` | [packages/client/src/lib/module.ts:90](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L90) | Cannot verify redis#createCluster RESP |
| 11 | `REDIS-005` | [packages/client/src/lib/module.ts:92](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L92) | Cannot verify redis#createSentinel RESP |
| 12 | `REDIS-006` | [packages/client/src/lib/module.ts:88](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L88) | Cannot verify redis#createClient RESP |
| 13 | `REDIS-006` | [packages/streams-transporter/src/lib/streams-transporter.client.ts:41](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.client.ts#L41) | Cannot verify redis#createClient RESP |
| 14 | `REDIS-006` | [packages/streams-transporter/src/lib/streams-transporter.server.ts:36](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.server.ts#L36) | Cannot verify redis#createClient RESP |
| 15 | `REDIS-007` | [packages/client/src/lib/module.ts:88](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L88) | Cannot verify redis#createClient emitInvalidate |
| 16 | `REDIS-007` | [packages/streams-transporter/src/lib/streams-transporter.client.ts:41](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.client.ts#L41) | Cannot verify redis#createClient emitInvalidate |
| 17 | `REDIS-007` | [packages/streams-transporter/src/lib/streams-transporter.server.ts:36](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.server.ts#L36) | Cannot verify redis#createClient emitInvalidate |
| 18 | `REDIS-008` | [packages/client/src/lib/module.ts:88](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/client/src/lib/module.ts#L88) | Cannot verify redis#createClient RESP |
| 19 | `REDIS-008` | [packages/streams-transporter/src/lib/streams-transporter.client.ts:41](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.client.ts#L41) | Cannot verify redis#createClient RESP |
| 20 | `REDIS-008` | [packages/streams-transporter/src/lib/streams-transporter.server.ts:36](https://github.com/CSenshi/nestjs-redis/blob/124a9149737744cadaad498116cdc58509bdae39/packages/streams-transporter/src/lib/streams-transporter.server.ts#L36) | Cannot verify redis#createClient RESP |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `redis` | 6.4.0 | 0 | 27 | 19 | 58 |
| `@nestjs/testing` | 12.6.3 | 0 | 13 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 3 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **43** | **20** | **58** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 3 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 13 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 7 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 16 | 5 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 3 | 14 |
| [`REDIS-004`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/cluster/cluster-slots.ts#L277-L281) | 0 | 0 | 1 | 2 |
| [`REDIS-005`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/sentinel/index.ts#L929-L933) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 3 | 14 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 3 | 14 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 3 | 14 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config`, `@nestjs/microservices`, `@nestjs/terminus`, `@nestjs/throttler`, `@nestjs/websockets`, `rxjs`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/microservices`, `@nestjs/testing`, `@nestjs/throttler`, so their rules did not run.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@redis-kit/lock`, `@release-it/bumper`, `@socket.io/redis-adapter`, `@swc/core`, `@swc/helpers`, `@types/node`, `cron-parser`, `oxfmt`, `oxlint`, `reflect-metadata`, `release-it`, `socket.io-client`, `tslib`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CSenshi/nestjs-redis.git
cd nestjs-redis
git checkout 124a9149737744cadaad498116cdc58509bdae39
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
