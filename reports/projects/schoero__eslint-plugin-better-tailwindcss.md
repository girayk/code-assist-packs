# schoero/eslint-plugin-better-tailwindcss

The scan reported no problems. 229 of the 302 checks stayed open.

| | |
|---|---|
| Project | [schoero/eslint-plugin-better-tailwindcss](https://github.com/schoero/eslint-plugin-better-tailwindcss), "auto-wraps tailwind classes after a certain print width or class count into multiple lines to improve readability." |
| Commit | [`4917493`](https://github.com/schoero/eslint-plugin-better-tailwindcss/tree/491749335717f970825679b8792fae0afc50b193) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 197 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 302 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 73 | The code follows the rule |
| Open | 229 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **302** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [schoero__eslint-plugin-better-tailwindcss.csv](schoero__eslint-plugin-better-tailwindcss.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 228 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **229** | |

<details>
<summary>All 229 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/utils/rule.ts:156](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/utils/rule.ts#L156) | Cannot verify valibot#is ~run |
| 2 | `VALIBOT-007` | [src/options/schemas/attributes.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L21) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/options/schemas/attributes.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L23) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/options/schemas/attributes.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L27) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/options/schemas/attributes.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L43) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/options/schemas/attributes.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L50) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/options/schemas/callees.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L21) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/options/schemas/callees.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L23) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/options/schemas/callees.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L27) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/options/schemas/callees.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L43) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/options/schemas/callees.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L50) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/options/schemas/common.ts:20](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L20) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/options/schemas/common.ts:32](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L32) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/options/schemas/common.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L44) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/options/schemas/common.ts:56](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L56) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/options/schemas/common.ts:74](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L74) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/options/schemas/common.ts:86](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L86) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/options/schemas/common.ts:98](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L98) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/options/schemas/matchers.ts:7](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L7) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/options/schemas/matchers.ts:14](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L14) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/options/schemas/matchers.ts:18](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L18) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/options/schemas/matchers.ts:25](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L25) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/options/schemas/matchers.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L29) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/options/schemas/selectors.ts:20](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L20) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/options/schemas/selectors.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L27) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/options/schemas/selectors.ts:31](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L31) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/options/schemas/selectors.ts:38](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L38) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/options/schemas/selectors.ts:42](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L42) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/options/schemas/selectors.ts:49](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L49) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/options/schemas/selectors.ts:57](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L57) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/options/schemas/selectors.ts:64](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L64) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/options/schemas/selectors.ts:78](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L78) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/options/schemas/selectors.ts:83](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L83) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/options/schemas/selectors.ts:88](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L88) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/options/schemas/selectors.ts:102](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L102) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/options/schemas/selectors.ts:107](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L107) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/options/schemas/selectors.ts:112](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L112) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [src/options/schemas/selectors.ts:125](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L125) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [src/options/schemas/selectors.ts:136](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L136) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [src/options/schemas/selectors.ts:148](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L148) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [src/options/schemas/selectors.ts:162](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L162) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [src/options/schemas/selectors.ts:171](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L171) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [src/options/schemas/selectors.ts:182](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L182) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [src/options/schemas/selectors.ts:205](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L205) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [src/options/schemas/selectors.ts:213](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L213) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [src/options/schemas/selectors.ts:221](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L221) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [src/options/schemas/tags.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L21) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [src/options/schemas/tags.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L23) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [src/options/schemas/tags.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L27) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [src/options/schemas/tags.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L43) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [src/options/schemas/tags.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L50) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [src/options/schemas/variables.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L21) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [src/options/schemas/variables.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L23) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [src/options/schemas/variables.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L27) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [src/options/schemas/variables.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L43) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [src/options/schemas/variables.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L50) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [src/rules/enforce-canonical-classes.ts:33](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L33) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [src/rules/enforce-canonical-classes.ts:40](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L40) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [src/rules/enforce-canonical-classes.ts:49](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L49) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [src/rules/enforce-consistent-class-order.ts:34](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L34) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [src/rules/enforce-consistent-class-order.ts:45](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L45) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [src/rules/enforce-consistent-class-order.ts:55](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L55) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [src/rules/enforce-consistent-class-order.ts:67](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L67) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [src/rules/enforce-consistent-class-order.ts:78](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L78) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [src/rules/enforce-consistent-important-position.ts:25](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-important-position.ts#L25) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L44) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:52](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L52) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L63) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:66](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L66) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:73](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L73) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:82](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L82) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:90](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L90) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:98](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L98) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:108](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L108) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/rules/enforce-consistent-line-wrapping.ts:116](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L116) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [src/rules/enforce-consistent-variable-syntax.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-variable-syntax.ts#L29) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [src/rules/enforce-logical-properties.ts:26](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-logical-properties.ts#L26) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [src/rules/no-restricted-classes.ts:34](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L34) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [src/rules/no-restricted-classes.ts:40](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L40) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [src/rules/no-restricted-classes.ts:45](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L45) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [src/rules/no-unknown-classes.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unknown-classes.ts#L43) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-007` | [src/rules/no-unnecessary-whitespace.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unnecessary-whitespace.ts#L23) | Cannot verify valibot#pipe ~run |
| 83 | `VALIBOT-008` | [src/options/schemas/attributes.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L21) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/options/schemas/attributes.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L23) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/options/schemas/attributes.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L27) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/options/schemas/attributes.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L43) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/options/schemas/attributes.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L50) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [src/options/schemas/callees.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L21) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [src/options/schemas/callees.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L23) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [src/options/schemas/callees.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L27) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [src/options/schemas/callees.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L43) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [src/options/schemas/callees.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L50) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [src/options/schemas/common.ts:20](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L20) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [src/options/schemas/common.ts:32](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L32) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [src/options/schemas/common.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L44) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [src/options/schemas/common.ts:56](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L56) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [src/options/schemas/common.ts:74](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L74) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [src/options/schemas/common.ts:86](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L86) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [src/options/schemas/common.ts:98](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L98) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [src/options/schemas/matchers.ts:7](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L7) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [src/options/schemas/matchers.ts:14](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L14) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [src/options/schemas/matchers.ts:18](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L18) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [src/options/schemas/matchers.ts:25](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L25) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [src/options/schemas/matchers.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L29) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [src/options/schemas/selectors.ts:20](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L20) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [src/options/schemas/selectors.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L27) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [src/options/schemas/selectors.ts:31](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L31) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [src/options/schemas/selectors.ts:38](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L38) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [src/options/schemas/selectors.ts:42](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L42) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [src/options/schemas/selectors.ts:49](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L49) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-008` | [src/options/schemas/selectors.ts:57](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L57) | Unresolved argument of valibot#pipe |
| 112 | `VALIBOT-008` | [src/options/schemas/selectors.ts:64](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L64) | Unresolved argument of valibot#pipe |
| 113 | `VALIBOT-008` | [src/options/schemas/selectors.ts:78](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L78) | Unresolved argument of valibot#pipe |
| 114 | `VALIBOT-008` | [src/options/schemas/selectors.ts:83](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L83) | Unresolved argument of valibot#pipe |
| 115 | `VALIBOT-008` | [src/options/schemas/selectors.ts:88](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L88) | Unresolved argument of valibot#pipe |
| 116 | `VALIBOT-008` | [src/options/schemas/selectors.ts:102](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L102) | Unresolved argument of valibot#pipe |
| 117 | `VALIBOT-008` | [src/options/schemas/selectors.ts:107](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L107) | Unresolved argument of valibot#pipe |
| 118 | `VALIBOT-008` | [src/options/schemas/selectors.ts:112](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L112) | Unresolved argument of valibot#pipe |
| 119 | `VALIBOT-008` | [src/options/schemas/selectors.ts:125](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L125) | Unresolved argument of valibot#pipe |
| 120 | `VALIBOT-008` | [src/options/schemas/selectors.ts:136](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L136) | Unresolved argument of valibot#pipe |
| 121 | `VALIBOT-008` | [src/options/schemas/selectors.ts:148](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L148) | Unresolved argument of valibot#pipe |
| 122 | `VALIBOT-008` | [src/options/schemas/selectors.ts:162](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L162) | Unresolved argument of valibot#pipe |
| 123 | `VALIBOT-008` | [src/options/schemas/selectors.ts:171](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L171) | Unresolved argument of valibot#pipe |
| 124 | `VALIBOT-008` | [src/options/schemas/selectors.ts:182](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L182) | Unresolved argument of valibot#pipe |
| 125 | `VALIBOT-008` | [src/options/schemas/selectors.ts:205](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L205) | Unresolved argument of valibot#pipe |
| 126 | `VALIBOT-008` | [src/options/schemas/selectors.ts:213](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L213) | Unresolved argument of valibot#pipe |
| 127 | `VALIBOT-008` | [src/options/schemas/selectors.ts:221](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L221) | Unresolved argument of valibot#pipe |
| 128 | `VALIBOT-008` | [src/options/schemas/tags.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L21) | Unresolved argument of valibot#pipe |
| 129 | `VALIBOT-008` | [src/options/schemas/tags.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L23) | Unresolved argument of valibot#pipe |
| 130 | `VALIBOT-008` | [src/options/schemas/tags.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L27) | Unresolved argument of valibot#pipe |
| 131 | `VALIBOT-008` | [src/options/schemas/tags.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L43) | Unresolved argument of valibot#pipe |
| 132 | `VALIBOT-008` | [src/options/schemas/tags.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L50) | Unresolved argument of valibot#pipe |
| 133 | `VALIBOT-008` | [src/options/schemas/variables.ts:21](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L21) | Unresolved argument of valibot#pipe |
| 134 | `VALIBOT-008` | [src/options/schemas/variables.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L23) | Unresolved argument of valibot#pipe |
| 135 | `VALIBOT-008` | [src/options/schemas/variables.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L27) | Unresolved argument of valibot#pipe |
| 136 | `VALIBOT-008` | [src/options/schemas/variables.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L43) | Unresolved argument of valibot#pipe |
| 137 | `VALIBOT-008` | [src/options/schemas/variables.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L50) | Unresolved argument of valibot#pipe |
| 138 | `VALIBOT-008` | [src/rules/enforce-canonical-classes.ts:33](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L33) | Unresolved argument of valibot#pipe |
| 139 | `VALIBOT-008` | [src/rules/enforce-canonical-classes.ts:40](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L40) | Unresolved argument of valibot#pipe |
| 140 | `VALIBOT-008` | [src/rules/enforce-canonical-classes.ts:49](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L49) | Unresolved argument of valibot#pipe |
| 141 | `VALIBOT-008` | [src/rules/enforce-consistent-class-order.ts:34](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L34) | Unresolved argument of valibot#pipe |
| 142 | `VALIBOT-008` | [src/rules/enforce-consistent-class-order.ts:45](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L45) | Unresolved argument of valibot#pipe |
| 143 | `VALIBOT-008` | [src/rules/enforce-consistent-class-order.ts:55](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L55) | Unresolved argument of valibot#pipe |
| 144 | `VALIBOT-008` | [src/rules/enforce-consistent-class-order.ts:67](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L67) | Unresolved argument of valibot#pipe |
| 145 | `VALIBOT-008` | [src/rules/enforce-consistent-class-order.ts:78](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L78) | Unresolved argument of valibot#pipe |
| 146 | `VALIBOT-008` | [src/rules/enforce-consistent-important-position.ts:25](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-important-position.ts#L25) | Unresolved argument of valibot#pipe |
| 147 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L44) | Unresolved argument of valibot#pipe |
| 148 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:52](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L52) | Unresolved argument of valibot#pipe |
| 149 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L63) | Unresolved argument of valibot#pipe |
| 150 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:66](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L66) | Unresolved argument of valibot#pipe |
| 151 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:73](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L73) | Unresolved argument of valibot#pipe |
| 152 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:82](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L82) | Unresolved argument of valibot#pipe |
| 153 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:90](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L90) | Unresolved argument of valibot#pipe |
| 154 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:98](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L98) | Unresolved argument of valibot#pipe |
| 155 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:108](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L108) | Unresolved argument of valibot#pipe |
| 156 | `VALIBOT-008` | [src/rules/enforce-consistent-line-wrapping.ts:116](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L116) | Unresolved argument of valibot#pipe |
| 157 | `VALIBOT-008` | [src/rules/enforce-consistent-variable-syntax.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-variable-syntax.ts#L29) | Unresolved argument of valibot#pipe |
| 158 | `VALIBOT-008` | [src/rules/enforce-logical-properties.ts:26](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-logical-properties.ts#L26) | Unresolved argument of valibot#pipe |
| 159 | `VALIBOT-008` | [src/rules/no-restricted-classes.ts:34](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L34) | Unresolved argument of valibot#pipe |
| 160 | `VALIBOT-008` | [src/rules/no-restricted-classes.ts:40](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L40) | Unresolved argument of valibot#pipe |
| 161 | `VALIBOT-008` | [src/rules/no-restricted-classes.ts:45](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L45) | Unresolved argument of valibot#pipe |
| 162 | `VALIBOT-008` | [src/rules/no-unknown-classes.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unknown-classes.ts#L43) | Unresolved argument of valibot#pipe |
| 163 | `VALIBOT-008` | [src/rules/no-unnecessary-whitespace.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unnecessary-whitespace.ts#L23) | Unresolved argument of valibot#pipe |
| 164 | `VALIBOT-015` | [src/options/schemas/attributes.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L28) | Cannot verify valibot#array ~run |
| 165 | `VALIBOT-015` | [src/options/schemas/attributes.ts:51](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L51) | Cannot verify valibot#array ~run |
| 166 | `VALIBOT-015` | [src/options/schemas/attributes.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/attributes.ts#L63) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/options/schemas/callees.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L28) | Cannot verify valibot#array ~run |
| 168 | `VALIBOT-015` | [src/options/schemas/callees.ts:51](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L51) | Cannot verify valibot#array ~run |
| 169 | `VALIBOT-015` | [src/options/schemas/callees.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/callees.ts#L63) | Cannot verify valibot#optional ~run |
| 170 | `VALIBOT-015` | [src/options/schemas/common.ts:19](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L19) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [src/options/schemas/common.ts:31](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L31) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [src/options/schemas/common.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L43) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [src/options/schemas/common.ts:55](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L55) | Cannot verify valibot#optional ~run |
| 174 | `VALIBOT-015` | [src/options/schemas/common.ts:73](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L73) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [src/options/schemas/common.ts:85](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L85) | Cannot verify valibot#optional ~run |
| 176 | `VALIBOT-015` | [src/options/schemas/common.ts:97](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/common.ts#L97) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [src/options/schemas/matchers.ts:18](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L18) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [src/options/schemas/matchers.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/matchers.ts#L29) | Cannot verify valibot#optional ~run |
| 179 | `VALIBOT-015` | [src/options/schemas/selectors.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L27) | Cannot verify valibot#optional ~run |
| 180 | `VALIBOT-015` | [src/options/schemas/selectors.ts:38](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L38) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [src/options/schemas/selectors.ts:50](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L50) | Cannot verify valibot#array ~run |
| 182 | `VALIBOT-015` | [src/options/schemas/selectors.ts:65](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L65) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [src/options/schemas/selectors.ts:66](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L66) | Cannot verify valibot#array ~run |
| 184 | `VALIBOT-015` | [src/options/schemas/selectors.ts:93](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L93) | Cannot verify valibot#optional ~run |
| 185 | `VALIBOT-015` | [src/options/schemas/selectors.ts:113](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L113) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [src/options/schemas/selectors.ts:142](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L142) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [src/options/schemas/selectors.ts:153](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L153) | Cannot verify valibot#optional ~run |
| 188 | `VALIBOT-015` | [src/options/schemas/selectors.ts:168](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L168) | Cannot verify valibot#optional ~run |
| 189 | `VALIBOT-015` | [src/options/schemas/selectors.ts:176](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L176) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [src/options/schemas/selectors.ts:206](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L206) | Cannot verify valibot#array ~run |
| 191 | `VALIBOT-015` | [src/options/schemas/selectors.ts:214](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L214) | Cannot verify valibot#array ~run |
| 192 | `VALIBOT-015` | [src/options/schemas/selectors.ts:220](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/selectors.ts#L220) | Cannot verify valibot#optional ~run |
| 193 | `VALIBOT-015` | [src/options/schemas/tags.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L28) | Cannot verify valibot#array ~run |
| 194 | `VALIBOT-015` | [src/options/schemas/tags.ts:51](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L51) | Cannot verify valibot#array ~run |
| 195 | `VALIBOT-015` | [src/options/schemas/tags.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/tags.ts#L63) | Cannot verify valibot#optional ~run |
| 196 | `VALIBOT-015` | [src/options/schemas/variables.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L28) | Cannot verify valibot#array ~run |
| 197 | `VALIBOT-015` | [src/options/schemas/variables.ts:51](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L51) | Cannot verify valibot#array ~run |
| 198 | `VALIBOT-015` | [src/options/schemas/variables.ts:63](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/options/schemas/variables.ts#L63) | Cannot verify valibot#optional ~run |
| 199 | `VALIBOT-015` | [src/rules/enforce-canonical-classes.ts:32](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L32) | Cannot verify valibot#optional ~run |
| 200 | `VALIBOT-015` | [src/rules/enforce-canonical-classes.ts:39](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L39) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [src/rules/enforce-canonical-classes.ts:41](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L41) | Cannot verify valibot#array ~run |
| 202 | `VALIBOT-015` | [src/rules/enforce-canonical-classes.ts:48](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-canonical-classes.ts#L48) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [src/rules/enforce-consistent-class-order.ts:33](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L33) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [src/rules/enforce-consistent-class-order.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L44) | Cannot verify valibot#optional ~run |
| 205 | `VALIBOT-015` | [src/rules/enforce-consistent-class-order.ts:54](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L54) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [src/rules/enforce-consistent-class-order.ts:66](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L66) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [src/rules/enforce-consistent-class-order.ts:77](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-class-order.ts#L77) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-015` | [src/rules/enforce-consistent-important-position.ts:24](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-important-position.ts#L24) | Cannot verify valibot#optional ~run |
| 209 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:43](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L43) | Cannot verify valibot#optional ~run |
| 210 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:51](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L51) | Cannot verify valibot#optional ~run |
| 211 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:62](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L62) | Cannot verify valibot#optional ~run |
| 212 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:72](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L72) | Cannot verify valibot#optional ~run |
| 213 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:81](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L81) | Cannot verify valibot#optional ~run |
| 214 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:89](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L89) | Cannot verify valibot#optional ~run |
| 215 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:97](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L97) | Cannot verify valibot#optional ~run |
| 216 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:107](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L107) | Cannot verify valibot#optional ~run |
| 217 | `VALIBOT-015` | [src/rules/enforce-consistent-line-wrapping.ts:115](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-line-wrapping.ts#L115) | Cannot verify valibot#optional ~run |
| 218 | `VALIBOT-015` | [src/rules/enforce-consistent-variable-syntax.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-consistent-variable-syntax.ts#L28) | Cannot verify valibot#optional ~run |
| 219 | `VALIBOT-015` | [src/rules/enforce-logical-properties.ts:25](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-logical-properties.ts#L25) | Cannot verify valibot#optional ~run |
| 220 | `VALIBOT-015` | [src/rules/enforce-logical-properties.ts:27](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/enforce-logical-properties.ts#L27) | Cannot verify valibot#array ~run |
| 221 | `VALIBOT-015` | [src/rules/no-restricted-classes.ts:28](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L28) | Cannot verify valibot#optional ~run |
| 222 | `VALIBOT-015` | [src/rules/no-restricted-classes.ts:29](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L29) | Cannot verify valibot#array ~run |
| 223 | `VALIBOT-015` | [src/rules/no-restricted-classes.ts:33](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L33) | Cannot verify valibot#optional ~run |
| 224 | `VALIBOT-015` | [src/rules/no-restricted-classes.ts:39](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-restricted-classes.ts#L39) | Cannot verify valibot#optional ~run |
| 225 | `VALIBOT-015` | [src/rules/no-unknown-classes.ts:42](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unknown-classes.ts#L42) | Cannot verify valibot#optional ~run |
| 226 | `VALIBOT-015` | [src/rules/no-unknown-classes.ts:44](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unknown-classes.ts#L44) | Cannot verify valibot#array ~run |
| 227 | `VALIBOT-015` | [src/rules/no-unnecessary-whitespace.ts:23](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/rules/no-unnecessary-whitespace.ts#L23) | Cannot verify valibot#optional ~run |
| 228 | `VALIBOT-017` | [src/utils/rule.ts:117](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/utils/rule.ts#L117) | Cannot verify valibot#getDefaults ~run |
| 229 | `VALIBOT-017` | [src/utils/rule.ts:118](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/491749335717f970825679b8792fae0afc50b193/src/utils/rule.ts#L118) | A condition decides whether valibot#getDefaults runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 67 | 229 | 0 |
| `vitest` | 5.1.0 | 0 | 5 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **73** | **229** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 81 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 81 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 29 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 64 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 38 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-eslint/template-parser`, `@angular/compiler`, `@eslint/css`, `@eslint/css-tree`, `@html-eslint/parser`, `@oxc-node/core`, `@schoero/configs`, `@types/estree`, `@types/estree-jsx`, `@types/node`, `@typescript-eslint/parser`, `@valibot/to-json-schema`, `astro-eslint-parser`, `changelogen`, `cspell`, `daisyui`, `enhanced-resolve`, `es-html-parser`, `eslint`, `eslint9`, `espree`, `jiti`, `json-schema`, `markdownlint`, `markdownlint-cli2`, `npm-check-updates`, `oxlint`, `prettier`, `svelte-eslint-parser`, `synckit`, `tailwind-csstree`, `tsc-alias`, `typescript`, `vite-node`, `vue-eslint-parser`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/schoero/eslint-plugin-better-tailwindcss.git
cd eslint-plugin-better-tailwindcss
git checkout 491749335717f970825679b8792fae0afc50b193
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
