# Rules for ioredis

This page shows the evidence for each of the 21 rules for `ioredis`. The rules were reviewed for release 6.2.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 15 |
| Catches known mistakes, no decision in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`IOREDIS-001`](#ioredis-001) | Warning | Catches known mistakes, decides in real code | 2 | 8 | 0 | 0 | 0 | 3 of 3 |
| [`IOREDIS-002`](#ioredis-002) | Error | Catches known mistakes, decides in real code | 8 | 190 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-003`](#ioredis-003) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-004`](#ioredis-004) | Warning | Catches known mistakes, decides in real code | 137 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`IOREDIS-005`](#ioredis-005) | Error | Catches known mistakes, decides in real code | 3 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-006`](#ioredis-006) | Error | Catches known mistakes, decides in real code | 1 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-007`](#ioredis-007) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-008`](#ioredis-008) | Warning | Catches known mistakes, decides in real code | 35 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`IOREDIS-009`](#ioredis-009) | Error | Catches known mistakes, decides in real code | 1 | 644 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-010`](#ioredis-010) | Error | Catches known mistakes, no decision in real code | 0 | 645 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-011`](#ioredis-011) | Error | Catches known mistakes, no decision in real code | 0 | 458 | 0 | 0 | 0 | 12 of 12 |
| [`IOREDIS-012`](#ioredis-012) | Warning | Catches known mistakes, decides in real code | 424 | 0 | 0 | 0 | 0 | 48 of 48 |
| [`IOREDIS-013`](#ioredis-013) | Error | Catches known mistakes, decides in real code | 3 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-014`](#ioredis-014) | Error | Catches known mistakes, decides in real code | 3 | 7 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-015`](#ioredis-015) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-016`](#ioredis-016) | Warning | Catches known mistakes, decides in real code | 114 | 642 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-017`](#ioredis-017) | Warning | Catches known mistakes, decides in real code | 113 | 643 | 0 | 0 | 0 | 6 of 6 |
| [`IOREDIS-018`](#ioredis-018) | Warning | Catches known mistakes, decides in real code | 2 | 8 | 0 | 0 | 0 | 15 of 15 |
| [`IOREDIS-019`](#ioredis-019) | Error | Catches known mistakes, decides in real code | 112 | 644 | 0 | 0 | 0 | 9 of 9 |
| [`IOREDIS-020`](#ioredis-020) | Warning | Catches known mistakes, no decision in real code | 0 | 4 | 0 | 0 | 0 | 3 of 3 |
| [`IOREDIS-021`](#ioredis-021) | Error | Catches known mistakes, decides in real code | 3 | 7 | 0 | 0 | 0 | 6 of 6 |

## IOREDIS-001

new Cluster() requires a startup node list. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 8 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 1 of 1).

## IOREDIS-002

redis.call() requires a command name as its first argument. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 190 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-003

defineCommand() requires a command definition with the Lua source. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L72))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-004

The declared Node.js range must overlap the range supported by this release of ioredis. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 137 checks passed and 0 stayed open. The rule reached a decision in 109 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 1 of 1).

## IOREDIS-005

subscriberNodeRole must be "all", "master" or "slave". ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-006

cluster.nodes(role) accepts only "all", "master" or "slave"; any other role throws. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L567-L574))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 1 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-007

defineCommand() requires a lua source; a definition without lua crashes when the script hash is computed. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L81))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-008

multi() and pipeline() only queue commands; without a final .exec() the batch is never sent. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 35 checks passed and 0 stayed open. The rule reached a decision in 16 repositories.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 4 of 4, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 4 of 4, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 4 of 4).

## IOREDIS-009

replyMapping 'resp3' requires protocol 3; any other explicit protocol throws at construction. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 644 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-010

A sentinels list must contain at least one sentinel; an empty array throws "Requires at least one sentinel to connect to.". ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 645 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-011

Sentinel mode requires the master name; a missing or empty name throws "Requires the name of master.". ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 458 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 4 of 4, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 4 of 4, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 4 of 4).

## IOREDIS-012

Mutating Redis commands return a promise; a bare statement without await or a completion callback leaves rejections unhandled. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 424 checks passed and 0 stayed open. The rule reached a decision in 46 repositories.
- **New projects:** 24 decisions, no findings.
- **Known mistakes:** 48 of 48 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 16 of 16, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 16 of 16, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 16 of 16).

## IOREDIS-013

new Cluster() scaleReads must be 'master', 'slave', 'all' or a custom selector function; any other value throws. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-014

new Cluster() shardedSubscriberHealthCheckInterval must be null or a finite number of at least 1000 milliseconds. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-015

Cluster#multi() and Cluster#pipeline() reuse the Redis Pipeline implementation, and a pipeline only sends its queue from .exec(); a Cluster chain that never calls .exec() is silently never sent. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1689-L1689))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-016

On every reconnect the handler checks typeof retryStrategy === "function"; a number, string or object is not callable, so the client closes instead of reconnecting. It reports nothing: "retryStrategy is not a function" is written only with DEBUG=ioredis:*. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 114 checks passed and 642 stayed open. The rule reached a decision in 40 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-017

maxRetriesPerRequest must be null (no limit) or a non-negative number; a negative value is only logged to debug and never flushes the offline queue with MaxRetriesPerRequestError. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 113 checks passed and 643 stayed open. The rule reached a decision in 40 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

## IOREDIS-018

ClusterOptions omits retryStrategy, enableOfflineQueue, readOnly, maintNotifications and himportFieldsets from redisOptions because ConnectionPool sets them per node, so values placed in redisOptions are silently ignored. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 8 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 15 of 15 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 5 of 5, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 5 of 5, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 5 of 5).

## IOREDIS-019

himportFieldsets must be an array of { name, fields } objects; cloneHimportFieldsets() runs in the Redis constructor and throws a TypeError for any other value. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 112 checks passed and 644 stayed open. The rule reached a decision in 39 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 3 of 3).

## IOREDIS-020

Cluster cannot run multi() without a pipeline: cluster.multi({ pipeline: false }) falls back to a bare MULTI command sent to one node, so the commands that follow are not grouped in a transaction. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1407-L1407))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 4 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 1 of 1).

## IOREDIS-021

The Cluster constructor clones himportFieldsets with the same cloneHimportFieldsets() helper, which throws a TypeError unless the top-level option is an array of { name, fields } objects. ([source](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 7 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([Rukshan2000/passkey-kit](https://github.com/Rukshan2000/passkey-kit/tree/7bb6615cacdc377c3c2a2ec7b59e711abe5e14ab) with release 6.2.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.0.0: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.2.0: 2 of 2).

[All rules](../rules.md)
