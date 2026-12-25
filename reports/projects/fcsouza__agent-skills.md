# fcsouza/agent-skills

The scan reported no problems. 23 of the 73 checks stayed open.

| | |
|---|---|
| Project | [fcsouza/agent-skills](https://github.com/fcsouza/agent-skills) |
| Commit | [`8504c4a`](https://github.com/fcsouza/agent-skills/tree/8504c4a26faeba7f513fed63ced2237a8226ea73) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 126 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 73 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 39 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **73** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fcsouza__agent-skills.csv](fcsouza__agent-skills.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [skills/bullmq-game-queues/boilerplate/queues.ts:31](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L31) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [skills/bullmq-game-queues/boilerplate/queues.ts:42](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L42) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [skills/bullmq-game-queues/boilerplate/queues.ts:53](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L53) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [skills/bullmq-game-queues/boilerplate/queues.ts:64](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L64) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [skills/bullmq-game-queues/boilerplate/queues.ts:75](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L75) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-003` | [skills/bullmq-game-queues/boilerplate/workers.ts:48](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/workers.ts#L48) | Unresolved argument of bullmq#Worker |
| 7 | `BULLMQ-003` | [skills/bullmq-game-queues/boilerplate/workers.ts:99](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/workers.ts#L99) | Unresolved argument of bullmq#Worker |
| 8 | `BULLMQ-003` | [skills/bullmq-game-queues/boilerplate/workers.ts:139](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/workers.ts#L139) | Unresolved argument of bullmq#Worker |
| 9 | `BULLMQ-003` | [skills/bullmq-game-queues/boilerplate/workers.ts:193](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/workers.ts#L193) | Unresolved argument of bullmq#Worker |
| 10 | `BULLMQ-003` | [skills/bullmq-game-queues/boilerplate/workers.ts:233](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/workers.ts#L233) | Unresolved argument of bullmq#Worker |
| 11 | `BULLMQ-004` | [skills/bullmq-game-queues/boilerplate/queues.ts:87](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/bullmq-game-queues/boilerplate/queues.ts#L87) | Unresolved argument of bullmq#QueueEvents |
| 12 | `BULLMQ-005` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 13 | `BULLMQ-005` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |
| 14 | `BULLMQ-006` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 15 | `BULLMQ-006` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |
| 16 | `BULLMQ-007` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 17 | `BULLMQ-007` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |
| 18 | `BULLMQ-008` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 19 | `BULLMQ-008` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |
| 20 | `BULLMQ-016` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 21 | `BULLMQ-016` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |
| 22 | `BULLMQ-017` | [skills/matchmaking-system/boilerplate/matchmaker.ts:424](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L424) | A condition decides whether bullmq#Queue runs |
| 23 | `BULLMQ-017` | [skills/matchmaking-system/boilerplate/matchmaker.ts:436](https://github.com/fcsouza/agent-skills/blob/8504c4a26faeba7f513fed63ced2237a8226ea73/skills/matchmaking-system/boilerplate/matchmaker.ts#L436) | A condition decides whether bullmq#Queue runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `bullmq` | 6.7.16 | 0 | 15 | 23 | 8 |
| `drizzle-orm` | 0.45.4 | 0 | 24 | 0 | 0 |
| `elysia` | 1.4.33 | 0 | 0 | 0 | 3 |
| `better-auth` | 1.7.31 | 0 | 0 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 0 | 0 | 0 |
| `stripe` | 23.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **39** | **23** | **11** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 5 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 5 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 2 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 2 | 2 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 3 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 3 | 0 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 3 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 24 | 0 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **No matching code.** The rules for `better-auth`, `ioredis`, `stripe` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@elevenlabs/elevenlabs-js`, `@elysia/cors`, `@google-cloud/aiplatform`, `@neondatabase/serverless`, `@types/bun`, `drizzle-kit`, `less`, `postgres`, `typescript`, `ultracite`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fcsouza/agent-skills.git
cd agent-skills
git checkout 8504c4a26faeba7f513fed63ced2237a8226ea73
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
