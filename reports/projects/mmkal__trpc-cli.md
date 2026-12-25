# mmkal/trpc-cli

The scan reported no problems. 65 of the 1,190 checks stayed open.

| | |
|---|---|
| Project | [mmkal/trpc-cli](https://github.com/mmkal/trpc-cli), "Turn a tRPC router into a type-safe, fully-functional, documented CLI" |
| Commit | [`9fe8aef`](https://github.com/mmkal/trpc-cli/tree/9fe8aef8858e45e9cb17cf86574327336876d340) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 836 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,190 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,093 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 32 | The rule does not concern this place or the installed version |
| **Total** | **1,190** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mmkal__trpc-cli.csv](mmkal__trpc-cli.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TRPC-003` | [src/proxify.ts:51](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/src/proxify.ts#L51) | Unresolved argument of @trpc/server#initTRPC.create |
| 2 | `VALIBOT-007` | [test/valibot.test.ts:87](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L87) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [test/valibot.test.ts:102](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L102) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [test/valibot.test.ts:103](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L103) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [test/valibot.test.ts:155](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L155) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [test/valibot.test.ts:303](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L303) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [test/valibot.test.ts:304](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L304) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [test/valibot.test.ts:355](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L355) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [test/valibot.test.ts:618](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L618) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [test/valibot.test.ts:642](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L642) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [test/valibot.test.ts:664](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L664) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [test/valibot.test.ts:680](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L680) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [test/valibot.test.ts:714](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L714) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [test/valibot.test.ts:722](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L722) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [test/valibot.test.ts:732](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L732) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [test/valibot.test.ts:735](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L735) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [test/valibot.test.ts:760](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L760) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [test/valibot.test.ts:780](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L780) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [test/valibot.test.ts:781](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L781) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-008` | [test/valibot.test.ts:87](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L87) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [test/valibot.test.ts:102](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L102) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [test/valibot.test.ts:103](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L103) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [test/valibot.test.ts:155](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L155) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [test/valibot.test.ts:303](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L303) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [test/valibot.test.ts:304](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L304) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [test/valibot.test.ts:355](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L355) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [test/valibot.test.ts:618](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L618) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [test/valibot.test.ts:642](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L642) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [test/valibot.test.ts:664](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L664) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [test/valibot.test.ts:680](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L680) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [test/valibot.test.ts:714](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L714) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [test/valibot.test.ts:722](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L722) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [test/valibot.test.ts:732](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L732) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [test/valibot.test.ts:735](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L735) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [test/valibot.test.ts:760](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L760) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [test/valibot.test.ts:780](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L780) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [test/valibot.test.ts:781](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L781) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-009` | [test/valibot.test.ts:155](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L155) | Unresolved argument of valibot#regex |
| 39 | `VALIBOT-009` | [test/valibot.test.ts:714](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L714) | Unresolved argument of valibot#regex |
| 40 | `VALIBOT-015` | [test/valibot.test.ts:133](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L133) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [test/valibot.test.ts:318](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L318) | Cannot verify valibot#record ~run |
| 42 | `VALIBOT-015` | [test/valibot.test.ts:328](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L328) | Cannot verify valibot#array ~run |
| 43 | `VALIBOT-015` | [test/valibot.test.ts:339](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L339) | Cannot verify valibot#array ~run |
| 44 | `VALIBOT-015` | [test/valibot.test.ts:355](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L355) | Cannot verify valibot#array ~run |
| 45 | `VALIBOT-015` | [test/valibot.test.ts:368](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L368) | Cannot verify valibot#array ~run |
| 46 | `VALIBOT-015` | [test/valibot.test.ts:384](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L384) | Cannot verify valibot#array ~run |
| 47 | `VALIBOT-015` | [test/valibot.test.ts:395](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L395) | Cannot verify valibot#array ~run |
| 48 | `VALIBOT-015` | [test/valibot.test.ts:405](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L405) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [test/valibot.test.ts:427](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L427) | Cannot verify valibot#record ~run |
| 50 | `VALIBOT-015` | [test/valibot.test.ts:427](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L427) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [test/valibot.test.ts:451](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L451) | Cannot verify valibot#array ~run |
| 52 | `VALIBOT-015` | [test/valibot.test.ts:451](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L451) | Cannot verify valibot#nullable ~run |
| 53 | `VALIBOT-015` | [test/valibot.test.ts:453](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L453) | Cannot verify valibot#array ~run |
| 54 | `VALIBOT-015` | [test/valibot.test.ts:453](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L453) | Cannot verify valibot#nullable ~run |
| 55 | `VALIBOT-015` | [test/valibot.test.ts:487](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L487) | Cannot verify valibot#array ~run |
| 56 | `VALIBOT-015` | [test/valibot.test.ts:488](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L488) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [test/valibot.test.ts:509](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L509) | Cannot verify valibot#array ~run |
| 58 | `VALIBOT-015` | [test/valibot.test.ts:510](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L510) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [test/valibot.test.ts:533](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L533) | Cannot verify valibot#optional ~run |
| 60 | `VALIBOT-015` | [test/valibot.test.ts:536](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L536) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [test/valibot.test.ts:539](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L539) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [test/valibot.test.ts:548](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L548) | Cannot verify valibot#array ~run |
| 63 | `VALIBOT-015` | [test/valibot.test.ts:607](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L607) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [test/valibot.test.ts:700](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L700) | Cannot verify valibot#optional ~run |
| 65 | `VALIBOT-015` | [test/valibot.test.ts:759](https://github.com/mmkal/trpc-cli/blob/9fe8aef8858e45e9cb17cf86574327336876d340/test/valibot.test.ts#L759) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 580 | 0 | 0 |
| `@trpc/server` | 11.4.3 | 0 | 468 | 1 | 27 |
| `valibot` | 1.2.0 | 0 | 45 | 64 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 5 |
| **Total** | | **0** | **1,093** | **65** | **32** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 205 | 1 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 6 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 21 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 6 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 21 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 6 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 21 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 206 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 18 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 18 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 16 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 4 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 26 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 25 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 16 | 0 | 0 |
| [`ZOD-018`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 34 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 130 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 16 | 0 | 0 |
| [`ZOD-049`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 323 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clack/prompts`, `@inquirer/prompts`, `@orpc/client`, `@orpc/contract`, `@orpc/server`, `@trpc/client`, `@types/json-schema`, `@types/node`, `@types/omelette`, `@types/prompts`, `@valibot/to-json-schema`, `arktype`, `commander`, `effect`, `enquirer`, `eslint`, `eslint-plugin-mmkal`, `execa`, `expect-type`, `fs-syncer`, `np`, `pkg-pr-new`, `prompts`, `strip-ansi`, `trpcserver10`, `trpcserver11`, `tsx`, `typebox`, `typescript`, `yaml`, `zod-to-json-schema`, `zod3`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mmkal/trpc-cli.git
cd trpc-cli
git checkout 9fe8aef8858e45e9cb17cf86574327336876d340
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
