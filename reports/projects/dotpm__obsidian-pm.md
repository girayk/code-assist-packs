# dotpm/obsidian-pm

The scan reported no problems. 86 of the 131 checks stayed open.

| | |
|---|---|
| Project | [dotpm/obsidian-pm](https://github.com/dotpm/obsidian-pm), "Project management inside Obsidian. Table, Gantt and Kanban over plain Markdown notes, with a local API for agents and scripts." |
| Commit | [`67a64d7`](https://github.com/dotpm/obsidian-pm/tree/67a64d7f498bc27452e01a80538682ce7f9f973e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 238 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 131 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 45 | The code follows the rule |
| Open | 86 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **131** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dotpm__obsidian-pm.csv](dotpm__obsidian-pm.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 86 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **86** | |

<details>
<summary>All 86 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [packages/api/src/resources.ts:28](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L28) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [packages/api/src/mcp.ts:35](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L35) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [packages/api/src/mcp.ts:146](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L146) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [packages/api/src/mcp.ts:180](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L180) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [packages/api/src/resources.ts:106](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L106) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [packages/api/src/resources.ts:110](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L110) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [packages/api/src/resources.ts:119](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L119) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [packages/api/src/resources.ts:124](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L124) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [packages/api/src/resources.ts:130](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L130) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [packages/api/src/resources.ts:143](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L143) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [packages/api/src/resources.ts:161](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L161) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [packages/api/src/resources.ts:174](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L174) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [packages/api/src/resources.ts:199](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L199) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [packages/api/src/resources.ts:205](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L205) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [packages/api/src/resources.ts:212](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L212) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [packages/api/src/resources.ts:220](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L220) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [packages/api/src/resources.ts:233](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L233) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-008` | [packages/api/src/mcp.ts:35](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L35) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [packages/api/src/mcp.ts:146](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L146) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [packages/api/src/mcp.ts:180](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L180) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [packages/api/src/resources.ts:106](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L106) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [packages/api/src/resources.ts:110](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L110) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [packages/api/src/resources.ts:119](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L119) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [packages/api/src/resources.ts:124](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L124) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [packages/api/src/resources.ts:130](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L130) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [packages/api/src/resources.ts:143](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L143) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [packages/api/src/resources.ts:161](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L161) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [packages/api/src/resources.ts:174](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L174) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [packages/api/src/resources.ts:199](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L199) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [packages/api/src/resources.ts:205](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L205) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [packages/api/src/resources.ts:212](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L212) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [packages/api/src/resources.ts:220](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L220) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [packages/api/src/resources.ts:233](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L233) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-009` | [packages/api/src/resources.ts:214](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L214) | Unresolved argument of valibot#regex |
| 35 | `VALIBOT-015` | [packages/api/src/mcp.ts:77](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L77) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [packages/api/src/mcp.ts:93](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L93) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [packages/api/src/mcp.ts:105](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L105) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [packages/api/src/mcp.ts:118](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L118) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [packages/api/src/mcp.ts:145](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L145) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [packages/api/src/mcp.ts:162](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L162) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [packages/api/src/mcp.ts:179](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L179) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [packages/api/src/resources.ts:119](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L119) | Cannot verify valibot#array ~run |
| 43 | `VALIBOT-015` | [packages/api/src/resources.ts:135](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L135) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [packages/api/src/resources.ts:142](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L142) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [packages/api/src/resources.ts:148](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L148) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [packages/api/src/resources.ts:149](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L149) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [packages/api/src/resources.ts:150](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L150) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [packages/api/src/resources.ts:151](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L151) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [packages/api/src/resources.ts:152](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L152) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [packages/api/src/resources.ts:153](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L153) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [packages/api/src/resources.ts:154](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L154) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [packages/api/src/resources.ts:155](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L155) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [packages/api/src/resources.ts:156](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L156) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [packages/api/src/resources.ts:157](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L157) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [packages/api/src/resources.ts:158](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L158) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [packages/api/src/resources.ts:158](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L158) | Cannot verify valibot#nullable ~run |
| 57 | `VALIBOT-015` | [packages/api/src/resources.ts:159](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L159) | Cannot verify valibot#optional ~run |
| 58 | `VALIBOT-015` | [packages/api/src/resources.ts:160](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L160) | Cannot verify valibot#nullable ~run |
| 59 | `VALIBOT-015` | [packages/api/src/resources.ts:168](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L168) | Cannot verify valibot#record ~run |
| 60 | `VALIBOT-015` | [packages/api/src/resources.ts:168](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L168) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [packages/api/src/resources.ts:178](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L178) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [packages/api/src/resources.ts:178](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L178) | Cannot verify valibot#nullable ~run |
| 63 | `VALIBOT-015` | [packages/api/src/resources.ts:182](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L182) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [packages/api/src/resources.ts:182](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L182) | Cannot verify valibot#nullable ~run |
| 65 | `VALIBOT-015` | [packages/api/src/resources.ts:183](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L183) | Cannot verify valibot#optional ~run |
| 66 | `VALIBOT-015` | [packages/api/src/resources.ts:184](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L184) | Cannot verify valibot#optional ~run |
| 67 | `VALIBOT-015` | [packages/api/src/resources.ts:185](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L185) | Cannot verify valibot#optional ~run |
| 68 | `VALIBOT-015` | [packages/api/src/resources.ts:189](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L189) | Cannot verify valibot#optional ~run |
| 69 | `VALIBOT-015` | [packages/api/src/resources.ts:190](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L190) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [packages/api/src/resources.ts:191](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L191) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [packages/api/src/resources.ts:192](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L192) | Cannot verify valibot#optional ~run |
| 72 | `VALIBOT-015` | [packages/api/src/resources.ts:193](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L193) | Cannot verify valibot#optional ~run |
| 73 | `VALIBOT-015` | [packages/api/src/resources.ts:194](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L194) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [packages/api/src/resources.ts:203](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L203) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [packages/api/src/resources.ts:204](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L204) | Cannot verify valibot#optional ~run |
| 76 | `VALIBOT-015` | [packages/api/src/resources.ts:211](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L211) | Cannot verify valibot#optional ~run |
| 77 | `VALIBOT-015` | [packages/api/src/resources.ts:217](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L217) | Cannot verify valibot#optional ~run |
| 78 | `VALIBOT-015` | [packages/api/src/resources.ts:218](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L218) | Cannot verify valibot#optional ~run |
| 79 | `VALIBOT-015` | [packages/api/src/resources.ts:219](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L219) | Cannot verify valibot#nullable ~run |
| 80 | `VALIBOT-016` | [packages/api/src/mcp.ts:112](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L112) | Unresolved argument of valibot#object |
| 81 | `VALIBOT-016` | [packages/api/src/mcp.ts:130](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/mcp.ts#L130) | Unresolved argument of valibot#object |
| 82 | `VALIBOT-016` | [packages/api/src/resources.ts:228](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L228) | Unresolved argument of valibot#object |
| 83 | `VALIBOT-016` | [packages/api/src/resources.ts:230](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L230) | Unresolved argument of valibot#object |
| 84 | `VALIBOT-016` | [packages/api/src/resources.ts:231](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L231) | Unresolved argument of valibot#object |
| 85 | `VALIBOT-016` | [packages/api/src/resources.ts:234](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L234) | Unresolved argument of valibot#object |
| 86 | `VALIBOT-016` | [packages/api/src/resources.ts:242](https://github.com/dotpm/obsidian-pm/blob/67a64d7f498bc27452e01a80538682ce7f9f973e/packages/api/src/resources.ts#L242) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 21 | 86 | 0 |
| `vitest` | 5.1.2 | 0 | 22 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **45** | **86** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-011`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/docs/MIGRATION.md#L153-L153) | 0 | 1 | 0 | 0 |
| [`HONO-017`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/bearer-auth/index.ts#L85-L87) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 16 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 16 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 7 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 45 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 12 | 7 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@2bad/axiom`, `@2bad/tsconfig`, `@arethetypeswrong/cli`, `@types/node`, `@typescript-eslint/parser`, `@valibot/to-json-schema`, `@vitest/coverage-v8`, `eslint`, `eslint-plugin-obsidianmd`, `happy-dom`, `lightningcss`, `mcp-lite`, `monkey-around`, `npm-run-all2`, `obsidian`, `oxfmt`, `oxlint`, `publint`, `temporal-polyfill`, `tsdown`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dotpm/obsidian-pm.git
cd obsidian-pm
git checkout 67a64d7f498bc27452e01a80538682ce7f9f973e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
