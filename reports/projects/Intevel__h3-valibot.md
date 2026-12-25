# Intevel/h3-valibot

The scan reported no problems. 30 of the 51 checks stayed open.

| | |
|---|---|
| Project | [Intevel/h3-valibot](https://github.com/Intevel/h3-valibot), "🤖 Schema validation for h3 using Valibot" |
| Commit | [`e902c7f`](https://github.com/Intevel/h3-valibot/tree/e902c7f191bbce2a82e98d1de1479a23d5a715d3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 51 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **51** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Intevel__h3-valibot.csv](Intevel__h3-valibot.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/core/parsers.ts:63](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L63) | Cannot verify valibot#parseAsync ~run |
| 2 | `VALIBOT-006` | [src/core/parsers.ts:86](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L86) | Cannot verify valibot#safeParseAsync ~run |
| 3 | `VALIBOT-006` | [src/core/parsers.ts:106](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L106) | Cannot verify valibot#parseAsync ~run |
| 4 | `VALIBOT-006` | [src/core/parsers.ts:130](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L130) | Cannot verify valibot#safeParseAsync ~run |
| 5 | `VALIBOT-006` | [src/core/parsers.ts:146](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L146) | Cannot verify valibot#parseAsync ~run |
| 6 | `VALIBOT-006` | [src/core/parsers.ts:166](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L166) | Cannot verify valibot#safeParseAsync ~run |
| 7 | `VALIBOT-006` | [src/core/parsers.ts:185](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L185) | Cannot verify valibot#parseAsync ~run |
| 8 | `VALIBOT-006` | [src/core/parsers.ts:208](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/parsers.ts#L208) | Cannot verify valibot#safeParseAsync ~run |
| 9 | `VALIBOT-007` | [src/core/helpers.ts:12](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L12) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/core/helpers.ts:27](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L27) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/core/helpers.ts:40](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L40) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/core/helpers.ts:54](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L54) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/core/helpers.ts:69](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L69) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/core/helpers.ts:71](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L71) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/core/helpers.ts:75](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L75) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/core/helpers.ts:89](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L89) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/core/helpers.ts:100](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L100) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-008` | [src/core/helpers.ts:12](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L12) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [src/core/helpers.ts:27](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L27) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [src/core/helpers.ts:40](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L40) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [src/core/helpers.ts:54](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L54) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [src/core/helpers.ts:69](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L69) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [src/core/helpers.ts:71](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L71) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [src/core/helpers.ts:75](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L75) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [src/core/helpers.ts:89](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L89) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/core/helpers.ts:100](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L100) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-009` | [src/core/helpers.ts:14](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L14) | Unresolved argument of valibot#regex |
| 28 | `VALIBOT-013` | [src/core/helpers.ts:42](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L42) | Unresolved argument of valibot#transform |
| 29 | `VALIBOT-013` | [src/core/helpers.ts:57](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L57) | Unresolved argument of valibot#transform |
| 30 | `VALIBOT-015` | [src/core/helpers.ts:27](https://github.com/Intevel/h3-valibot/blob/e902c7f191bbce2a82e98d1de1479a23d5a715d3/src/core/helpers.ts#L27) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 13 | 30 | 0 |
| `supertest` | 7.1.4 | 0 | 4 | 0 | 0 |
| `vitest` | 4.0.14 | 0 | 0 | 0 | 4 |
| `vite` | 7.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **17** | **30** | **4** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 4 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 8 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 9 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 9 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 3 | 2 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 8 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.2.4 (rules cover 8.x), `vitest` 4.0.14 (rules cover 5.x).
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@types/node`, `@types/serve-handler`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `changelogen`, `confbox`, `eslint`, `h3`, `typescript`, `unbuild`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Intevel/h3-valibot.git
cd h3-valibot
git checkout e902c7f191bbce2a82e98d1de1479a23d5a715d3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
