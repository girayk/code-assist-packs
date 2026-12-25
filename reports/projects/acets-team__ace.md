# acets-team/ace

The scan reported no problems. 32 of the 51 checks stayed open.

| | |
|---|---|
| Project | [acets-team/ace](https://github.com/acets-team/ace), "Our Mission: 🌎 Unite industry leaders, to provide optimal web fundamentals, in a performant, typesafe and beautifully documented library! 🙏" |
| Commit | [`571febb`](https://github.com/acets-team/ace/tree/571febb142927f08f35f82ce60623e680ebc3e7e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 162 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 51 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **51** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [acets-team__ace.csv](acets-team__ace.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/fundamentals/vParse.ts:33](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vParse.ts#L33) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [src/api/a.ts:35](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/api/a.ts#L35) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/fundamentals/vBool.ts:18](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vBool.ts#L18) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/fundamentals/vDate.ts:29](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L29) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/fundamentals/vDate.ts:33](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L33) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/fundamentals/vDate.ts:34](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L34) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/fundamentals/vDate.ts:35](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L35) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/fundamentals/vEmail.ts:17](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vEmail.ts#L17) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/fundamentals/vNum.ts:26](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L26) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/fundamentals/vNum.ts:36](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L36) | A condition decides whether valibot#pipe runs |
| 11 | `VALIBOT-007` | [src/fundamentals/vString.ts:16](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vString.ts#L16) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-008` | [src/api/a.ts:35](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/api/a.ts#L35) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/fundamentals/vBool.ts:18](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vBool.ts#L18) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/fundamentals/vDate.ts:29](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L29) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/fundamentals/vDate.ts:33](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L33) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/fundamentals/vDate.ts:34](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L34) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/fundamentals/vDate.ts:35](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L35) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [src/fundamentals/vEmail.ts:17](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vEmail.ts#L17) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [src/fundamentals/vNum.ts:26](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L26) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [src/fundamentals/vNum.ts:36](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L36) | A condition decides whether valibot#pipe runs |
| 21 | `VALIBOT-008` | [src/fundamentals/vString.ts:16](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vString.ts#L16) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-009` | [src/fundamentals/vBool.ts:20](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vBool.ts#L20) | Unresolved argument of valibot#regex |
| 23 | `VALIBOT-009` | [src/fundamentals/vNum.ts:29](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L29) | Unresolved argument of valibot#regex |
| 24 | `VALIBOT-011` | [src/fundamentals/vEnums.ts:36](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vEnums.ts#L36) | Unresolved argument of valibot#union |
| 25 | `VALIBOT-011` | [src/fundamentals/vNum.ts:36](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L36) | A condition decides whether valibot#picklist runs |
| 26 | `VALIBOT-013` | [src/fundamentals/vNum.ts:28](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L28) | Unresolved argument of valibot#transform |
| 27 | `VALIBOT-013` | [src/fundamentals/vNum.ts:30](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L30) | Unresolved argument of valibot#transform |
| 28 | `VALIBOT-015` | [src/fundamentals/vBool.ts:24](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vBool.ts#L24) | Cannot verify valibot#nonNullish ~run |
| 29 | `VALIBOT-015` | [src/fundamentals/vDate.ts:24](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vDate.ts#L24) | Cannot verify valibot#nonNullish ~run |
| 30 | `VALIBOT-015` | [src/fundamentals/vEmail.ts:16](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vEmail.ts#L16) | Cannot verify valibot#nonNullish ~run |
| 31 | `VALIBOT-015` | [src/fundamentals/vNum.ts:34](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vNum.ts#L34) | Cannot verify valibot#nonNullish ~run |
| 32 | `VALIBOT-015` | [src/fundamentals/vString.ts:15](https://github.com/acets-team/ace/blob/571febb142927f08f35f82ce60623e680ebc3e7e/src/fundamentals/vString.ts#L15) | Cannot verify valibot#nonNullish ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 14 | 32 | 0 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 3 |
| `zod` | 4.1.12 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **16** | **32** | **3** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 3 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 10 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 10 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 2 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 5 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.7 (rules cover 0.x).
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@libsql/client`, `@solidjs/meta`, `@solidjs/router`, `@solidjs/start`, `@types/markdown-it`, `@types/node`, `ag-grid-community`, `chart.js`, `highlight.js`, `solid-js`, `tsconfck`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/acets-team/ace.git
cd ace
git checkout 571febb142927f08f35f82ce60623e680ebc3e7e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
