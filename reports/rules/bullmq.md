# Rules for bullmq

This page shows the evidence for each of the 17 rules for `bullmq`. The rules were reviewed for release 6.7.16. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 13 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`BULLMQ-001`](#bullmq-001) | Warning | Catches known mistakes, decides in real code | 85 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`BULLMQ-002`](#bullmq-002) | Error | Catches known mistakes, decides in real code | 182 | 201 | 0 | 0 | 0 | 9 of 9 |
| [`BULLMQ-003`](#bullmq-003) | Error | Catches known mistakes, decides in real code | 96 | 115 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-004`](#bullmq-004) | Error | Catches known mistakes, decides in real code | 10 | 27 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-005`](#bullmq-005) | Error | Catches known mistakes, decides in real code | 61 | 228 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-006`](#bullmq-006) | Error | Catches known mistakes, decides in real code | 17 | 228 | 0 | 0 | 0 | 12 of 12 |
| [`BULLMQ-007`](#bullmq-007) | Error | Catches known mistakes, decides in real code | 9 | 231 | 0 | 0 | 0 | 9 of 9 |
| [`BULLMQ-008`](#bullmq-008) | Warning | Catches known mistakes, decides in real code | 61 | 228 | 0 | 0 | 0 | 3 of 3 |
| [`BULLMQ-009`](#bullmq-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`BULLMQ-010`](#bullmq-010) | Warning | Confirmed in real code | 0 | 0 | 2 | 0 | 0 | 3 of 3 |
| [`BULLMQ-011`](#bullmq-011) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-012`](#bullmq-012) | Error | Catches known mistakes, decides in real code | 13 | 24 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-013`](#bullmq-013) | Error | Catches known mistakes, decides in real code | 9 | 28 | 0 | 0 | 0 | 9 of 9 |
| [`BULLMQ-014`](#bullmq-014) | Error | Catches known mistakes, decides in real code | 13 | 24 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-015`](#bullmq-015) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`BULLMQ-016`](#bullmq-016) | Error | Catches known mistakes, decides in real code | 17 | 228 | 0 | 0 | 0 | 9 of 9 |
| [`BULLMQ-017`](#bullmq-017) | Error | Catches known mistakes, decides in real code | 17 | 228 | 0 | 0 | 0 | 6 of 6 |

## BULLMQ-001

The declared Node.js engine range must overlap the range supported by this bullmq release (>=14.18.0). ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 85 checks passed and 0 stayed open. The rule reached a decision in 59 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 1 of 1).

## BULLMQ-002

new Queue() requires a queue name: an empty or missing name throws 'Queue name must be provided'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 182 checks passed and 201 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 3 of 3).

## BULLMQ-003

new Worker() requires the same non-empty queue name as the Queue it consumes; an empty name throws 'Queue name must be provided' from the shared QueueBase constructor. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 96 checks passed and 115 stayed open. The rule reached a decision in 25 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-004

new QueueEvents() requires a non-empty queue name; an empty name throws 'Queue name must be provided' from the shared QueueBase constructor. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 27 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-005

The deprecated debounce job option was removed in BullMQ v6; passing it throws 'Debounce option has been removed. Use deduplication option instead'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 61 checks passed and 228 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-006

removeDependencyOnFailure, failParentOnFailure, continueParentOnFailure and ignoreDependencyOnFailure cannot be combined; more than one throws 'The following options cannot be used together'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 228 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 4 of 4, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 4 of 4, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 4 of 4).

## BULLMQ-007

priority must be an integer between 0 and 2097151 (PRIORITY_LIMIT); floats throw 'Priority should not be float' and larger values throw 'Priority should be between 0 and 2097151'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 231 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 3 of 3).

## BULLMQ-008

The legacy repeat option on Queue#add was removed in BullMQ v6 together with the Repeat class and the repeatable-jobs APIs; recurring jobs must use Job Schedulers. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 61 checks passed and 228 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 1 of 1).

## BULLMQ-009

The legacy repeatable-jobs methods getRepeatableJobs, removeRepeatable and removeRepeatableByKey were removed in BullMQ v6; the Queue#client, redisVersion, databaseType and Worker#blockingClient property removals are documented in docs/sdk-contracts.md. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L437-L438))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 5 of 5, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 5 of 5, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 5 of 5).

## BULLMQ-010

Worker#resume() became asynchronous in BullMQ v6 and returns Promise&lt;void>; a non-awaited call does not wait for the worker to resume processing. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L440-L440))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 2 right.
- **Known mistakes:** 3 of 3 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 1 of 1).

## BULLMQ-011

The Repeat class was removed in BullMQ v6, so 'new Repeat(...)' is no longer exported. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-012

A job scheduler cannot define both pattern (cron) and every (fixed interval); both throw 'Both .pattern and .every options are defined for this repeatable job'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 13 checks passed and 24 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-013

A job scheduler requires either pattern or every; omitting both throws 'Either .pattern or .every options must be defined for this repeatable job'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 9 checks passed and 28 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 3 of 3).

## BULLMQ-014

immediately and startDate cannot be combined in job scheduler repeat options; both throw 'Both .immediately and .startDate options are defined for this repeatable job'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 13 checks passed and 24 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-015

Job#discard() was removed from the Node.js API in BullMQ v6. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L447-L447))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

## BULLMQ-016

removeDependencyOnFailure, failParentOnFailure, continueParentOnFailure and ignoreDependencyOnFailure cannot be combined; more than one throws 'The following options cannot be used together'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 228 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 3 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 3 of 3, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 3 of 3).

## BULLMQ-017

removeDependencyOnFailure, failParentOnFailure, continueParentOnFailure and ignoreDependencyOnFailure cannot be combined; more than one throws 'The following options cannot be used together'. ([source](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 228 stayed open. The rule reached a decision in 7 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 6.3.9: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 6.3.12: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 6.7.15: 2 of 2).

Every finding with its verdict is listed in [bullmq.csv](bullmq.csv).

[All rules](../rules.md)
