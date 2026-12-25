# S-kkipie/ccapi

The scan reported no problems. 9 of the 44 checks stayed open.

| | |
|---|---|
| Project | [S-kkipie/ccapi](https://github.com/S-kkipie/ccapi), "Use your Claude Code subscription as a local Anthropic-compatible API: native tools, streaming, images." |
| Commit | [`8664229`](https://github.com/S-kkipie/ccapi/tree/8664229fbca2ee364f4a0b64d323fdb48a7775da) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 44 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **44** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [S-kkipie__ccapi.csv](S-kkipie__ccapi.csv).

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
| 1 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:21](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L21) | Cannot verify @anthropic-ai/sdk#default model |
| 2 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:40](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L40) | Cannot verify @anthropic-ai/sdk#default model |
| 3 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:46](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L46) | Cannot verify @anthropic-ai/sdk#default model |
| 4 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:61](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L61) | Cannot verify @anthropic-ai/sdk#default model |
| 5 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:80](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L80) | Cannot verify @anthropic-ai/sdk#default model |
| 6 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:83](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L83) | Cannot verify @anthropic-ai/sdk#default model |
| 7 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:106](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L106) | Cannot verify @anthropic-ai/sdk#default model |
| 8 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:123](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L123) | Cannot verify @anthropic-ai/sdk#default model |
| 9 | `ANTHROPIC-003` | [e2e/\_\_tests\_\_/anthropic.test.ts:135](https://github.com/S-kkipie/ccapi/blob/8664229fbca2ee364f4a0b64d323fdb48a7775da/e2e/__tests__/anthropic.test.ts#L135) | Cannot verify @anthropic-ai/sdk#default model |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 29 | 9 | 0 |
| `openai` | 7.43.0 | 0 | 2 | 0 | 4 |
| **Total** | | **0** | **31** | **9** | **4** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 9 | 0 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 9 | 0 | 0 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 9 | 0 | 0 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 9 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **No rule pack.** 2 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bun`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/S-kkipie/ccapi.git
cd ccapi
git checkout 8664229fbca2ee364f4a0b64d323fdb48a7775da
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
