# szerintedmi/callsitter

The scan reported no problems. 8 of the 318 checks stayed open.

| | |
|---|---|
| Project | [szerintedmi/callsitter](https://github.com/szerintedmi/callsitter) |
| Commit | [`fa55f04`](https://github.com/szerintedmi/callsitter/tree/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 151 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 318 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 305 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **318** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [szerintedmi__callsitter.csv](szerintedmi__callsitter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAI-006` | [evals/judge.ts:27](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/evals/judge.ts#L27) | Cannot verify openai#default timeout |
| 2 | `OPENAI-006` | [scripts/direct-sip.ts:69](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/scripts/direct-sip.ts#L69) | Cannot verify openai#default timeout |
| 3 | `OPENAI-006` | [scripts/setup-sip.ts:52](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/scripts/setup-sip.ts#L52) | Cannot verify openai#default timeout |
| 4 | `OPENAI-006` | [src/adapters/luna/agent.ts:141](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/src/adapters/luna/agent.ts#L141) | Cannot verify openai#default timeout |
| 5 | `OPENAI-006` | [src/adapters/luna/agent.ts:185](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/src/adapters/luna/agent.ts#L185) | Cannot verify openai#default timeout |
| 6 | `OPENAI-006` | [src/adapters/luna/agent.ts:211](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/src/adapters/luna/agent.ts#L211) | Cannot verify openai#default timeout |
| 7 | `OPENAI-010` | [scripts/direct-sip.ts:69](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/scripts/direct-sip.ts#L69) | Cannot verify openai#default after, before, limit, order, purpose, page |
| 8 | `OPENAI-010` | [scripts/setup-sip.ts:52](https://github.com/szerintedmi/callsitter/blob/fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32/scripts/setup-sip.ts#L52) | Cannot verify openai#default after, before, limit, order, purpose, page |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 276 | 0 | 0 |
| `openai` | 7.79.0 | 0 | 16 | 8 | 5 |
| `hono` | 5.0.3 | 0 | 8 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 5 | 0 | 0 |
| **Total** | | **0** | **305** | **8** | **5** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 5 | 0 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 8 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 8 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 8 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 6 | 3 |
| [`OPENAI-007`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/resources/webhooks/webhooks.ts#L198-L245) | 0 | 0 | 0 | 1 |
| [`OPENAI-010`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72) | 0 | 0 | 2 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 46 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 15 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 184 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/bun`, `@types/bun`, `@types/three`, `@typesafe-ai/sdk`, `drizzle-kit`, `playwright-core`, `three`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/szerintedmi/callsitter.git
cd callsitter
git checkout fa55f04dfc10d0e16f34cd8db6aaf6fe97628f32
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
