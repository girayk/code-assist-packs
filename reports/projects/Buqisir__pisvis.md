# Buqisir/pisvis

The scan reported no problems. 60 of the 93 checks stayed open.

| | |
|---|---|
| Project | [Buqisir/pisvis](https://github.com/Buqisir/pisvis), "A small, original 2D physics visualization kernel for teaching and agents." |
| Commit | [`76a6f7b`](https://github.com/Buqisir/pisvis/tree/76a6f7baff0176f0d92538952ff1678a2f19ad6c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 93 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 33 | The code follows the rule |
| Open | 60 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **93** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Buqisir__pisvis.csv](Buqisir__pisvis.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 60 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **60** | |

<details>
<summary>All 60 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/agent/api.ts:121](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L121) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-006` | [tests/speed-graph.test.mjs:31](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/speed-graph.test.mjs#L31) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [tests/speed-graph.test.mjs:32](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/speed-graph.test.mjs#L32) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-007` | [src/agent/api.ts:165](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L165) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/agent/api.ts:167](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L167) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/agent/api.ts:168](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L168) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/agent/api.ts:172](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L172) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/agent/api.ts:179](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L179) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/agent/api.ts:180](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L180) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/agent/api.ts:182](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L182) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/agent/api.ts:195](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L195) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/agent/capabilities/fields.ts:8](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/fields.ts#L8) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/agent/capabilities/fields.ts:11](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/fields.ts#L11) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/agent/capabilities/horizontal-projectile.ts:15](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L15) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/agent/capabilities/horizontal-projectile.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L16) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/agent/capabilities/horizontal-projectile.ts:17](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L17) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/agent/capabilities/horizontal-projectile.ts:19](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L19) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/mcp/server.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L16) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/mcp/server.ts:36](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L36) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/mcp/server.ts:46](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L46) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [tests/agent.test.mjs:244](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/agent.test.mjs#L244) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [tests/agent.test.mjs:244](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/agent.test.mjs#L244) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [tests/mcp.test.mjs:125](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/mcp.test.mjs#L125) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [tests/mcp.test.mjs:125](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/mcp.test.mjs#L125) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-008` | [src/agent/api.ts:165](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L165) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/agent/api.ts:167](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L167) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [src/agent/api.ts:168](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L168) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [src/agent/api.ts:172](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L172) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [src/agent/api.ts:179](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L179) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [src/agent/api.ts:180](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L180) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [src/agent/api.ts:182](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L182) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/agent/api.ts:195](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L195) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/agent/capabilities/fields.ts:8](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/fields.ts#L8) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/agent/capabilities/fields.ts:11](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/fields.ts#L11) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/agent/capabilities/horizontal-projectile.ts:15](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L15) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [src/agent/capabilities/horizontal-projectile.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L16) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [src/agent/capabilities/horizontal-projectile.ts:17](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L17) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [src/agent/capabilities/horizontal-projectile.ts:19](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L19) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/mcp/server.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L16) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/mcp/server.ts:36](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L36) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/mcp/server.ts:46](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L46) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [tests/agent.test.mjs:244](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/agent.test.mjs#L244) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [tests/agent.test.mjs:244](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/agent.test.mjs#L244) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [tests/mcp.test.mjs:125](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/mcp.test.mjs#L125) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [tests/mcp.test.mjs:125](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/tests/mcp.test.mjs#L125) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-009` | [src/agent/api.ts:165](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/api.ts#L165) | Unresolved argument of valibot#regex |
| 47 | `VALIBOT-009` | [src/mcp/server.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L16) | Unresolved argument of valibot#regex |
| 48 | `VALIBOT-015` | [src/agent/capabilities/arrow.ts:13](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/arrow.ts#L13) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [src/agent/capabilities/horizontal-projectile.ts:19](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/horizontal-projectile.ts#L19) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [src/agent/capabilities/vector-add.ts:13](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/vector-add.ts#L13) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [src/agent/capabilities/vector-add.ts:14](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/vector-add.ts#L14) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/agent/capabilities/vector-add.ts:15](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/vector-add.ts#L15) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/agent/capabilities/vector-add.ts:16](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/vector-add.ts#L16) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/agent/capabilities/vector-decompose.ts:12](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/agent/capabilities/vector-decompose.ts#L12) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/mcp/server.ts:26](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L26) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [src/mcp/server.ts:27](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L27) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/mcp/server.ts:48](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L48) | Cannot verify valibot#optional ~run |
| 58 | `VALIBOT-015` | [src/mcp/server.ts:49](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L49) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [src/mcp/server.ts:66](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L66) | Cannot verify valibot#array ~run |
| 60 | `VALIBOT-015` | [src/mcp/server.ts:66](https://github.com/Buqisir/pisvis/blob/76a6f7baff0176f0d92538952ff1678a2f19ad6c/src/mcp/server.ts#L66) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 32 | 60 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **33** | **60** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 21 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 21 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 13 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 28 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@playwright/test`, `@types/katex`, `@types/node`, `@valibot/to-json-schema`, `katex`, `motion`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Buqisir/pisvis.git
cd pisvis
git checkout 76a6f7baff0176f0d92538952ff1678a2f19ad6c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
