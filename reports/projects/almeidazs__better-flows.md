# almeidazs/better-flows

The scan reported no problems. 12 of the 13 checks stayed open.

| | |
|---|---|
| Project | [almeidazs/better-flows](https://github.com/almeidazs/better-flows), "A TypeScript-native workflow framework." |
| Commit | [`22f353a`](https://github.com/almeidazs/better-flows/tree/22f353afc6e684784557418547ae2bb0f8b466af) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 28 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 13 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **13** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [almeidazs__better-flows.csv](almeidazs__better-flows.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/runtimes/bullmq/index.ts:93](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L93) | A condition decides whether bullmq#Queue runs |
| 2 | `BULLMQ-002` | [src/runtimes/bullmq/index.ts:98](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L98) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-003` | [src/runtimes/bullmq/index.ts:223](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L223) | A condition decides whether bullmq#Worker runs |
| 4 | `BULLMQ-003` | [src/runtimes/bullmq/index.ts:229](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L229) | Unresolved argument of bullmq#Worker |
| 5 | `BULLMQ-004` | [src/runtimes/bullmq/index.ts:159](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L159) | A condition decides whether bullmq#QueueEvents runs |
| 6 | `BULLMQ-004` | [src/runtimes/bullmq/index.ts:164](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L164) | Unresolved argument of bullmq#QueueEvents |
| 7 | `BULLMQ-005` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue debounce |
| 8 | `BULLMQ-006` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 9 | `BULLMQ-007` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue priority |
| 10 | `BULLMQ-008` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue repeat |
| 11 | `BULLMQ-016` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 12 | `BULLMQ-017` | [src/runtimes/bullmq/index.ts:105](https://github.com/almeidazs/better-flows/blob/22f353afc6e684784557418547ae2bb0f8b466af/src/runtimes/bullmq/index.ts#L105) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `bullmq` | 6.3.4 | 0 | 1 | 12 | 0 |
| **Total** | | **0** | **1** | **12** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `pg`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@standard-schema/spec`, `@types/bun`, `croner`, `lefthook`, `publint`, `tsdown`, `typescript`, `unrun`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/almeidazs/better-flows.git
cd better-flows
git checkout 22f353afc6e684784557418547ae2bb0f8b466af
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
