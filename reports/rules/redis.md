# Rules for redis

This page shows the evidence for each of the 10 rules for `redis`. The rules were reviewed for release 6.4.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 6 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`REDIS-001`](#redis-001) | Warning | Catches known mistakes, decides in real code | 55 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`REDIS-002`](#redis-002) | Warning | Catches known mistakes, decides in real code | 139 | 41 | 0 | 0 | 0 | 24 of 24 |
| [`REDIS-003`](#redis-003) | Error | Catches known mistakes, decides in real code | 1 | 37 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-004`](#redis-004) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-005`](#redis-005) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-006`](#redis-006) | Error | Catches known mistakes, no decision in real code | 0 | 34 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-007`](#redis-007) | Error | Catches known mistakes, decides in real code | 1 | 37 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-008`](#redis-008) | Error | Catches known mistakes, no decision in real code | 0 | 34 | 0 | 0 | 0 | 6 of 6 |
| [`REDIS-009`](#redis-009) | Warning | Catches known mistakes, decides in real code | 5 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`REDIS-010`](#redis-010) | Warning | Catches known mistakes, decides in real code | 227 | 0 | 0 | 0 | 0 | 132 of 132 |

## REDIS-001

The declared Node.js range must overlap the range supported by this release of redis (node-redis). ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 55 checks passed and 0 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 1 of 1, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 1 of 1, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 1 of 1).

## REDIS-002

unstableResp3 and unstableResp3Modules were removed in 6.0; the RESP3 transforms they gated are now stable and both options are absent from every options type. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 139 checks passed and 41 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 8 of 8, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 8 of 8, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 8 of 8).

## REDIS-003

createClient() throws "Client Side Caching is only supported with RESP3" when clientSideCache is enabled and RESP is set to anything other than 3. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 37 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-004

createCluster() throws "Client Side Caching is only supported with RESP3" when clientSideCache is enabled and RESP is set to anything other than 3. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/cluster/cluster-slots.ts#L277-L281))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-005

createSentinel() throws "Client Side Caching is only supported with RESP3" when clientSideCache is enabled and RESP is set to anything other than 3. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/sentinel/index.ts#L929-L933))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-006

createClient() throws "emitInvalidate is only supported with RESP3" when emitInvalidate is enabled together with RESP: 2. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 34 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-007

createClient() throws "emitInvalidate is not supported (or necessary) when clientSideCache is enabled" when both options are set. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 37 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-008

createClient() throws "Graceful Maintenance is only supported with RESP3" when maintNotifications is set to anything but "disabled" and RESP is not 3. The default is "disabled" with RESP: 2. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 34 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 2 of 2, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 2 of 2, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 2 of 2).

## REDIS-009

multi() only queues commands; without a final exec() (or execAsPipeline()) the batch is never sent to the server. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 12 of 12 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 4 of 4, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 4 of 4, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 4 of 4).

## REDIS-010

Every node-redis command returns a promise; a bare statement leaves the rejection unhandled and the client state unknown. ([source](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 227 checks passed and 0 stayed open. The rule reached a decision in 42 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 132 of 132 caught ([MarkNjunge/nest-boilerplate](https://github.com/MarkNjunge/nest-boilerplate/tree/2afe8dca21cb8041adf4ebc55f4ac3c69a28c2bb) with release 6.3.0: 44 of 44, [Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.4.0: 44 of 44, [JeffTads2025/Codewear-nestjs-refactor](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) with release 6.4.0: 44 of 44).

[All rules](../rules.md)
