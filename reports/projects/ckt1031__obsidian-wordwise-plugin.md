# ckt1031/obsidian-wordwise-plugin

The scan reported no problems. 71 of the 115 checks stayed open.

| | |
|---|---|
| Project | [ckt1031/obsidian-wordwise-plugin](https://github.com/ckt1031/obsidian-wordwise-plugin), "Writing companion for AI content generation." |
| Commit | [`a377e22`](https://github.com/ckt1031/obsidian-wordwise-plugin/tree/a377e22afe040b234a4632e5474990af22b05456) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 115 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 71 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **115** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ckt1031__obsidian-wordwise-plugin.csv](ckt1031__obsidian-wordwise-plugin.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **71** | |

<details>
<summary>All 71 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [src/provider/base.ts:83](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/base.ts#L83) | A condition decides whether ai#streamText runs |
| 2 | `AI-SDK-009` | [src/provider/base.ts:95](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/base.ts#L95) | Cannot verify ai#generateText prompt, messages |
| 3 | `VALIBOT-006` | [src/main.ts:273](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/main.ts#L273) | Cannot verify valibot#safeParseAsync ~run |
| 4 | `VALIBOT-006` | [src/prompt.ts:126](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/prompt.ts#L126) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-006` | [src/provider/anthropic.ts:35](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/anthropic.ts#L35) | Cannot verify valibot#parseAsync ~run |
| 6 | `VALIBOT-006` | [src/provider/github.ts:36](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/github.ts#L36) | Cannot verify valibot#parseAsync ~run |
| 7 | `VALIBOT-006` | [src/provider/google-ai.ts:26](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/google-ai.ts#L26) | Cannot verify valibot#parseAsync ~run |
| 8 | `VALIBOT-006` | [src/provider/mistral.ts:35](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/mistral.ts#L35) | Cannot verify valibot#parseAsync ~run |
| 9 | `VALIBOT-006` | [src/provider/ollama.ts:33](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/ollama.ts#L33) | Cannot verify valibot#parseAsync ~run |
| 10 | `VALIBOT-006` | [src/provider/openai.ts:41](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/provider/openai.ts#L41) | Cannot verify valibot#parseAsync ~run |
| 11 | `VALIBOT-006` | [src/utils/storage.ts:16](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L16) | Cannot verify valibot#safeParseAsync ~run |
| 12 | `VALIBOT-006` | [src/utils/storage.ts:27](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L27) | Cannot verify valibot#safeParseAsync ~run |
| 13 | `VALIBOT-006` | [src/utils/storage.ts:39](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L39) | Cannot verify valibot#safeParseAsync ~run |
| 14 | `VALIBOT-006` | [src/utils/storage.ts:48](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L48) | Cannot verify valibot#safeParseAsync ~run |
| 15 | `VALIBOT-006` | [src/utils/storage.ts:63](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L63) | Cannot verify valibot#safeParseAsync ~run |
| 16 | `VALIBOT-006` | [src/utils/storage.ts:77](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L77) | Cannot verify valibot#safeParseAsync ~run |
| 17 | `VALIBOT-006` | [src/utils/storage.ts:95](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L95) | Cannot verify valibot#safeParseAsync ~run |
| 18 | `VALIBOT-006` | [src/utils/storage.ts:101](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L101) | Cannot verify valibot#safeParseAsync ~run |
| 19 | `VALIBOT-007` | [src/schemas/logging.ts:3](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/logging.ts#L3) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-008` | [src/schemas/logging.ts:3](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/logging.ts#L3) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-012` | [src/schemas/prompt.ts:12](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L12) | Unresolved argument of valibot#enum_ |
| 22 | `VALIBOT-012` | [src/schemas/prompt.ts:25](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L25) | Unresolved argument of valibot#enum_ |
| 23 | `VALIBOT-012` | [src/schemas/prompt.ts:37](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L37) | Unresolved argument of valibot#enum_ |
| 24 | `VALIBOT-012` | [src/schemas/settings.ts:63](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L63) | Unresolved argument of valibot#enum_ |
| 25 | `VALIBOT-015` | [src/schemas/logging.ts:12](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/logging.ts#L12) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [src/schemas/logging.ts:18](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/logging.ts#L18) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [src/schemas/logging.ts:19](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/logging.ts#L19) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [src/schemas/models.ts:4](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L4) | Cannot verify valibot#array ~run |
| 29 | `VALIBOT-015` | [src/schemas/models.ts:7](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L7) | Cannot verify valibot#optional ~run |
| 30 | `VALIBOT-015` | [src/schemas/models.ts:13](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L13) | Cannot verify valibot#array ~run |
| 31 | `VALIBOT-015` | [src/schemas/models.ts:24](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L24) | Cannot verify valibot#array ~run |
| 32 | `VALIBOT-015` | [src/schemas/models.ts:33](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L33) | Cannot verify valibot#array ~run |
| 33 | `VALIBOT-015` | [src/schemas/models.ts:36](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L36) | Cannot verify valibot#array ~run |
| 34 | `VALIBOT-015` | [src/schemas/models.ts:46](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L46) | Cannot verify valibot#array ~run |
| 35 | `VALIBOT-015` | [src/schemas/models.ts:50](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L50) | Cannot verify valibot#array ~run |
| 36 | `VALIBOT-015` | [src/schemas/models.ts:56](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L56) | Cannot verify valibot#array ~run |
| 37 | `VALIBOT-015` | [src/schemas/models.ts:66](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L66) | Cannot verify valibot#array ~run |
| 38 | `VALIBOT-015` | [src/schemas/models.ts:73](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/models.ts#L73) | Cannot verify valibot#array ~run |
| 39 | `VALIBOT-015` | [src/schemas/prompt.ts:10](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L10) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [src/schemas/prompt.ts:11](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L11) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [src/schemas/prompt.ts:12](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L12) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [src/schemas/prompt.ts:17](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L17) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [src/schemas/prompt.ts:18](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L18) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [src/schemas/prompt.ts:19](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L19) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [src/schemas/prompt.ts:20](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L20) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [src/schemas/prompt.ts:30](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L30) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [src/schemas/prompt.ts:31](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L31) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [src/schemas/prompt.ts:33](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L33) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [src/schemas/prompt.ts:34](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L34) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [src/schemas/prompt.ts:37](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L37) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [src/schemas/prompt.ts:38](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L38) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/schemas/prompt.ts:41](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L41) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/schemas/prompt.ts:44](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L44) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/schemas/prompt.ts:45](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L45) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/schemas/prompt.ts:46](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L46) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [src/schemas/prompt.ts:47](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/prompt.ts#L47) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/schemas/settings.ts:14](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L14) | Cannot verify valibot#record ~run |
| 58 | `VALIBOT-015` | [src/schemas/settings.ts:22](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L22) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [src/schemas/settings.ts:23](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L23) | Cannot verify valibot#optional ~run |
| 60 | `VALIBOT-015` | [src/schemas/settings.ts:24](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L24) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [src/schemas/settings.ts:25](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L25) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [src/schemas/settings.ts:26](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L26) | Cannot verify valibot#optional ~run |
| 63 | `VALIBOT-015` | [src/schemas/settings.ts:28](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L28) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [src/schemas/settings.ts:29](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L29) | Cannot verify valibot#optional ~run |
| 65 | `VALIBOT-015` | [src/schemas/settings.ts:47](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/schemas/settings.ts#L47) | Cannot verify valibot#array ~run |
| 66 | `VALIBOT-015` | [src/utils/storage.ts:18](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L18) | Cannot verify valibot#array ~run |
| 67 | `VALIBOT-015` | [src/utils/storage.ts:27](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L27) | Cannot verify valibot#array ~run |
| 68 | `VALIBOT-015` | [src/utils/storage.ts:41](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L41) | Cannot verify valibot#array ~run |
| 69 | `VALIBOT-015` | [src/utils/storage.ts:49](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L49) | Cannot verify valibot#array ~run |
| 70 | `VALIBOT-015` | [src/utils/storage.ts:65](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L65) | Cannot verify valibot#array ~run |
| 71 | `VALIBOT-015` | [src/utils/storage.ts:77](https://github.com/ckt1031/obsidian-wordwise-plugin/blob/a377e22afe040b234a4632e5474990af22b05456/src/utils/storage.ts#L77) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 43 | 69 | 0 |
| `ai` | 7.0.22 | 0 | 1 | 2 | 0 |
| `vite` | 8.1.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **44** | **71** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 2 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 16 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-012`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/enum/enum.ts#L120-L134) | 0 | 0 | 4 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 15 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 47 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.9 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/mistral`, `@ai-sdk/openai`, `@ai-sdk/provider`, `@biomejs/biome`, `@openrouter/ai-sdk-provider`, `@types/mustache`, `@types/node`, `ai-sdk-ollama`, `builtin-modules`, `codemirror`, `esbuild`, `front-matter`, `fuse.js`, `husky`, `lint-staged`, `localforage`, `mustache`, `nanoid`, `obsidian`, `slugify`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ckt1031/obsidian-wordwise-plugin.git
cd obsidian-wordwise-plugin
git checkout a377e22afe040b234a4632e5474990af22b05456
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
