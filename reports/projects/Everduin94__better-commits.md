# Everduin94/better-commits

The scan reported no problems. 209 of the 328 checks stayed open.

| | |
|---|---|
| Project | [Everduin94/better-commits](https://github.com/Everduin94/better-commits), "A CLI for creating better commits following the conventional commits specification" |
| Commit | [`0b817d8`](https://github.com/Everduin94/better-commits/tree/0b817d858a937c07ab6c616c2514833b29e46445) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 328 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 37 | The code follows the rule |
| Open | 209 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 82 | The rule does not concern this place or the installed version |
| **Total** | **328** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Everduin94__better-commits.csv](Everduin94__better-commits.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 207 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **209** | |

<details>
<summary>All 209 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/branch-help.test.ts:42](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch-help.test.ts#L42) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/branch-help.test.ts:61](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch-help.test.ts#L61) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/branch-help.test.ts:77](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch-help.test.ts#L77) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/branch.test.ts:29](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.test.ts#L29) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [src/branch.ts:69](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.ts#L69) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/branch.ts:73](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.ts#L73) | A condition decides whether valibot#parse runs |
| 7 | `VALIBOT-006` | [src/index.ts:75](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/index.ts#L75) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/index.ts:79](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/index.ts#L79) | A condition decides whether valibot#parse runs |
| 9 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:92](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L92) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:97](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L97) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:130](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L130) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:139](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L139) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:190](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L190) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:197](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L197) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:222](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L222) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:229](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L229) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:251](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L251) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:258](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L258) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:302](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L302) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:308](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L308) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:333](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L333) | Cannot verify valibot#parse ~run |
| 22 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:339](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L339) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:366](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L366) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:367](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L367) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:399](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L399) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:400](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L400) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:424](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L424) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:425](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L425) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:451](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L451) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [src/prompts/branch-confirm.prompt.test.ts:454](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/branch-confirm.prompt.test.ts#L454) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [src/prompts/commit-scope.prompt.test.ts:48](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/commit-scope.prompt.test.ts#L48) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [src/prompts/commit-scope.prompt.test.ts:49](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/prompts/commit-scope.prompt.test.ts#L49) | Cannot verify valibot#parse ~run |
| 33 | `VALIBOT-006` | [src/utils.ts:102](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils.ts#L102) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [src/utils.ts:132](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils.ts#L132) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [src/utils/build-branch.test.ts:7](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/build-branch.test.ts#L7) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [src/utils/build-branch.test.ts:11](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/build-branch.test.ts#L11) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [src/utils/build-commit-string.test.ts:33](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/build-commit-string.test.ts#L33) | Cannot verify valibot#parse ~run |
| 38 | `VALIBOT-006` | [src/utils/build-commit-string.test.ts:37](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/build-commit-string.test.ts#L37) | Cannot verify valibot#parse ~run |
| 39 | `VALIBOT-006` | [src/utils/infer.test.ts:232](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/infer.test.ts#L232) | Cannot verify valibot#parse ~run |
| 40 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:7](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L7) | Cannot verify valibot#parse ~run |
| 41 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:11](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L11) | Cannot verify valibot#parse ~run |
| 42 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:19](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L19) | Cannot verify valibot#parse ~run |
| 43 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:37](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L37) | Cannot verify valibot#parse ~run |
| 44 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:53](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L53) | Cannot verify valibot#parse ~run |
| 45 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:73](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L73) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:89](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L89) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:107](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L107) | Cannot verify valibot#parse ~run |
| 48 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:126](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L126) | Cannot verify valibot#parse ~run |
| 49 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:145](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L145) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:164](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L164) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-006` | [src/utils/no-interactive-branch-validation.test.ts:182](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-branch-validation.test.ts#L182) | Cannot verify valibot#parse ~run |
| 52 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:7](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L7) | Cannot verify valibot#parse ~run |
| 53 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:11](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L11) | Cannot verify valibot#parse ~run |
| 54 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:19](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L19) | Cannot verify valibot#parse ~run |
| 55 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:36](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L36) | Cannot verify valibot#parse ~run |
| 56 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:56](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L56) | Cannot verify valibot#parse ~run |
| 57 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:78](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L78) | Cannot verify valibot#parse ~run |
| 58 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:98](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L98) | Cannot verify valibot#parse ~run |
| 59 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:117](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L117) | Cannot verify valibot#parse ~run |
| 60 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:132](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L132) | Cannot verify valibot#parse ~run |
| 61 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:148](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L148) | Cannot verify valibot#parse ~run |
| 62 | `VALIBOT-006` | [src/utils/no-interactive-validation.test.ts:164](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.test.ts#L164) | Cannot verify valibot#parse ~run |
| 63 | `VALIBOT-006` | [src/utils/render-hook-command.test.ts:7](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/render-hook-command.test.ts#L7) | Cannot verify valibot#parse ~run |
| 64 | `VALIBOT-006` | [src/valibot-state.test.ts:7](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.test.ts#L7) | Cannot verify valibot#parse ~run |
| 65 | `VALIBOT-006` | [src/valibot-state.test.ts:25](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.test.ts#L25) | Cannot verify valibot#parse ~run |
| 66 | `VALIBOT-006` | [src/valibot-state.test.ts:40](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.test.ts#L40) | Cannot verify valibot#parse ~run |
| 67 | `VALIBOT-006` | [src/valibot-state.test.ts:49](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.test.ts#L49) | Cannot verify valibot#parse ~run |
| 68 | `VALIBOT-007` | [src/branch.test.ts:188](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.test.ts#L188) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [src/utils/no-interactive-validation.ts:24](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L24) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [src/utils/no-interactive-validation.ts:129](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L129) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/valibot-state.ts:13](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L13) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/valibot-state.ts:18](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L18) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/valibot-state.ts:33](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L33) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/valibot-state.ts:66](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L66) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/valibot-state.ts:71](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L71) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [src/valibot-state.ts:145](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L145) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [src/valibot-state.ts:221](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L221) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-008` | [src/branch.test.ts:188](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.test.ts#L188) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [src/utils/no-interactive-validation.ts:24](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L24) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [src/utils/no-interactive-validation.ts:129](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L129) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [src/valibot-state.ts:13](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L13) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [src/valibot-state.ts:18](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L18) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [src/valibot-state.ts:33](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L33) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/valibot-state.ts:66](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L66) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/valibot-state.ts:71](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L71) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/valibot-state.ts:145](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L145) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/valibot-state.ts:221](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L221) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-015` | [src/branch.test.ts:133](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/branch.test.ts#L133) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [src/valibot-state.ts:14](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L14) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [src/valibot-state.ts:16](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L16) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [src/valibot-state.ts:17](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L17) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [src/valibot-state.ts:18](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L18) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [src/valibot-state.ts:19](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L19) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [src/valibot-state.ts:20](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L20) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [src/valibot-state.ts:21](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L21) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [src/valibot-state.ts:22](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L22) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [src/valibot-state.ts:26](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L26) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [src/valibot-state.ts:27](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L27) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [src/valibot-state.ts:28](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L28) | Cannot verify valibot#array ~run |
| 100 | `VALIBOT-015` | [src/valibot-state.ts:31](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L31) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [src/valibot-state.ts:32](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L32) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [src/valibot-state.ts:33](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L33) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [src/valibot-state.ts:34](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L34) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [src/valibot-state.ts:67](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L67) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/valibot-state.ts:69](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L69) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [src/valibot-state.ts:70](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L70) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [src/valibot-state.ts:71](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L71) | Cannot verify valibot#optional ~run |
| 108 | `VALIBOT-015` | [src/valibot-state.ts:72](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L72) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/valibot-state.ts:73](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L73) | Cannot verify valibot#optional ~run |
| 110 | `VALIBOT-015` | [src/valibot-state.ts:74](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L74) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/valibot-state.ts:75](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L75) | Cannot verify valibot#optional ~run |
| 112 | `VALIBOT-015` | [src/valibot-state.ts:76](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L76) | Cannot verify valibot#array ~run |
| 113 | `VALIBOT-015` | [src/valibot-state.ts:79](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L79) | Cannot verify valibot#optional ~run |
| 114 | `VALIBOT-015` | [src/valibot-state.ts:80](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L80) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [src/valibot-state.ts:121](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L121) | Cannot verify valibot#optional ~run |
| 116 | `VALIBOT-015` | [src/valibot-state.ts:122](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L122) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [src/valibot-state.ts:125](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L125) | Cannot verify valibot#optional ~run |
| 118 | `VALIBOT-015` | [src/valibot-state.ts:127](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L127) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [src/valibot-state.ts:128](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L128) | Cannot verify valibot#optional ~run |
| 120 | `VALIBOT-015` | [src/valibot-state.ts:129](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L129) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [src/valibot-state.ts:130](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L130) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [src/valibot-state.ts:131](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L131) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/valibot-state.ts:135](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L135) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [src/valibot-state.ts:136](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L136) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [src/valibot-state.ts:143](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L143) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [src/valibot-state.ts:145](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L145) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [src/valibot-state.ts:149](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L149) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [src/valibot-state.ts:151](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L151) | Cannot verify valibot#optional ~run |
| 129 | `VALIBOT-015` | [src/valibot-state.ts:152](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L152) | Cannot verify valibot#optional ~run |
| 130 | `VALIBOT-015` | [src/valibot-state.ts:153](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L153) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [src/valibot-state.ts:157](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L157) | Cannot verify valibot#optional ~run |
| 132 | `VALIBOT-015` | [src/valibot-state.ts:159](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L159) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [src/valibot-state.ts:160](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L160) | Cannot verify valibot#array ~run |
| 134 | `VALIBOT-015` | [src/valibot-state.ts:160](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L160) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [src/valibot-state.ts:161](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L161) | Cannot verify valibot#array ~run |
| 136 | `VALIBOT-015` | [src/valibot-state.ts:161](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L161) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [src/valibot-state.ts:165](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L165) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [src/valibot-state.ts:167](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L167) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [src/valibot-state.ts:171](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L171) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [src/valibot-state.ts:172](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L172) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [src/valibot-state.ts:173](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L173) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [src/valibot-state.ts:174](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L174) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [src/valibot-state.ts:175](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L175) | Cannot verify valibot#array ~run |
| 144 | `VALIBOT-015` | [src/valibot-state.ts:175](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L175) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [src/valibot-state.ts:176](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L176) | Cannot verify valibot#array ~run |
| 146 | `VALIBOT-015` | [src/valibot-state.ts:176](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L176) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [src/valibot-state.ts:177](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L177) | Cannot verify valibot#array ~run |
| 148 | `VALIBOT-015` | [src/valibot-state.ts:177](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L177) | Cannot verify valibot#optional ~run |
| 149 | `VALIBOT-015` | [src/valibot-state.ts:178](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L178) | Cannot verify valibot#array ~run |
| 150 | `VALIBOT-015` | [src/valibot-state.ts:178](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L178) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [src/valibot-state.ts:179](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L179) | Cannot verify valibot#optional ~run |
| 152 | `VALIBOT-015` | [src/valibot-state.ts:181](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L181) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [src/valibot-state.ts:182](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L182) | Cannot verify valibot#optional ~run |
| 154 | `VALIBOT-015` | [src/valibot-state.ts:183](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L183) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [src/valibot-state.ts:187](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L187) | Cannot verify valibot#optional ~run |
| 156 | `VALIBOT-015` | [src/valibot-state.ts:189](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L189) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [src/valibot-state.ts:190](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L190) | Cannot verify valibot#optional ~run |
| 158 | `VALIBOT-015` | [src/valibot-state.ts:191](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L191) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [src/valibot-state.ts:195](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L195) | Cannot verify valibot#optional ~run |
| 160 | `VALIBOT-015` | [src/valibot-state.ts:197](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L197) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [src/valibot-state.ts:198](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L198) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [src/valibot-state.ts:199](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L199) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [src/valibot-state.ts:203](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L203) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [src/valibot-state.ts:205](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L205) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [src/valibot-state.ts:206](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L206) | Cannot verify valibot#optional ~run |
| 166 | `VALIBOT-015` | [src/valibot-state.ts:207](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L207) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/valibot-state.ts:211](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L211) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [src/valibot-state.ts:213](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L213) | Cannot verify valibot#optional ~run |
| 169 | `VALIBOT-015` | [src/valibot-state.ts:214](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L214) | Cannot verify valibot#optional ~run |
| 170 | `VALIBOT-015` | [src/valibot-state.ts:215](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L215) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [src/valibot-state.ts:219](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L219) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [src/valibot-state.ts:221](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L221) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [src/valibot-state.ts:222](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L222) | Cannot verify valibot#optional ~run |
| 174 | `VALIBOT-015` | [src/valibot-state.ts:226](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L226) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [src/valibot-state.ts:227](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L227) | Cannot verify valibot#array ~run |
| 176 | `VALIBOT-015` | [src/valibot-state.ts:227](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L227) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [src/valibot-state.ts:228](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L228) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [src/valibot-state.ts:229](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L229) | Cannot verify valibot#optional ~run |
| 179 | `VALIBOT-015` | [src/valibot-state.ts:231](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L231) | Cannot verify valibot#optional ~run |
| 180 | `VALIBOT-015` | [src/valibot-state.ts:232](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L232) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [src/valibot-state.ts:233](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L233) | Cannot verify valibot#optional ~run |
| 182 | `VALIBOT-015` | [src/valibot-state.ts:240](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L240) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [src/valibot-state.ts:242](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L242) | Cannot verify valibot#optional ~run |
| 184 | `VALIBOT-015` | [src/valibot-state.ts:249](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L249) | Cannot verify valibot#optional ~run |
| 185 | `VALIBOT-015` | [src/valibot-state.ts:250](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L250) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [src/valibot-state.ts:251](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L251) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [src/valibot-state.ts:252](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L252) | Cannot verify valibot#optional ~run |
| 188 | `VALIBOT-015` | [src/valibot-state.ts:253](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L253) | Cannot verify valibot#optional ~run |
| 189 | `VALIBOT-015` | [src/valibot-state.ts:254](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L254) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [src/valibot-state.ts:255](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L255) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [src/valibot-state.ts:256](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L256) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [src/valibot-state.ts:257](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L257) | Cannot verify valibot#optional ~run |
| 193 | `VALIBOT-015` | [src/valibot-state.ts:258](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L258) | Cannot verify valibot#optional ~run |
| 194 | `VALIBOT-015` | [src/valibot-state.ts:259](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L259) | Cannot verify valibot#optional ~run |
| 195 | `VALIBOT-015` | [src/valibot-state.ts:260](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L260) | Cannot verify valibot#optional ~run |
| 196 | `VALIBOT-015` | [src/valibot-state.ts:261](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L261) | Cannot verify valibot#optional ~run |
| 197 | `VALIBOT-015` | [src/valibot-state.ts:264](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L264) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [src/valibot-state.ts:267](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L267) | Cannot verify valibot#optional ~run |
| 199 | `VALIBOT-015` | [src/valibot-state.ts:268](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L268) | Cannot verify valibot#optional ~run |
| 200 | `VALIBOT-015` | [src/valibot-state.ts:269](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L269) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [src/valibot-state.ts:270](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L270) | Cannot verify valibot#optional ~run |
| 202 | `VALIBOT-015` | [src/valibot-state.ts:271](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L271) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [src/valibot-state.ts:272](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L272) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [src/valibot-state.ts:273](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L273) | Cannot verify valibot#optional ~run |
| 205 | `VALIBOT-015` | [src/valibot-state.ts:276](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L276) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-016` | [src/utils/no-interactive-validation.ts:25](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L25) | Unresolved argument of valibot#object |
| 207 | `VALIBOT-016` | [src/utils/no-interactive-validation.ts:130](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/utils/no-interactive-validation.ts#L130) | Unresolved argument of valibot#object |
| 208 | `VALIBOT-016` | [src/valibot-state.ts:264](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L264) | Unresolved argument of valibot#object |
| 209 | `VALIBOT-016` | [src/valibot-state.ts:276](https://github.com/Everduin94/better-commits/blob/0b817d858a937c07ab6c616c2514833b29e46445/src/valibot-state.ts#L276) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.3.1 | 0 | 37 | 209 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 82 |
| **Total** | | **0** | **37** | **209** | **82** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 67 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 10 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 10 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 14 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 118 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 20 | 4 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 11 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 14 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 9 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 47 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.7 (rules cover 5.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bomb.sh/args`, `@clack/core`, `@clack/prompts`, `@eslint/js`, `@semantic-release/git`, `@types/node`, `eslint`, `globals`, `knip`, `picocolors`, `prettier`, `semantic-release`, `tsdown`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Everduin94/better-commits.git
cd better-commits
git checkout 0b817d858a937c07ab6c616c2514833b29e46445
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
