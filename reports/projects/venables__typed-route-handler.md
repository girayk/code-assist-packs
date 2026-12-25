# venables/typed-route-handler

The scan reported no problems. 13 of the 52 checks stayed open.

| | |
|---|---|
| Project | [venables/typed-route-handler](https://github.com/venables/typed-route-handler), "Type-safe route handlers for Next.js" |
| Commit | [`4f91354`](https://github.com/venables/typed-route-handler/tree/4f9135400197f4c6c4e40a059617a654116ef458) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [venables__typed-route-handler.csv](venables__typed-route-handler.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [src/parsers.valibot.test.ts:18](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/parsers.valibot.test.ts#L18) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [src/typed-route-handler.test.ts:76](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L76) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/typed-route-handler.test.ts:78](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L78) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/typed-route-handler.test.ts:209](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L209) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/typed-route-handler.test.ts:210](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L210) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-008` | [src/parsers.valibot.test.ts:18](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/parsers.valibot.test.ts#L18) | Unresolved argument of valibot#pipe |
| 7 | `VALIBOT-008` | [src/typed-route-handler.test.ts:76](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L76) | Unresolved argument of valibot#pipe |
| 8 | `VALIBOT-008` | [src/typed-route-handler.test.ts:78](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L78) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [src/typed-route-handler.test.ts:209](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L209) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [src/typed-route-handler.test.ts:210](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L210) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-013` | [src/parsers.valibot.test.ts:18](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/parsers.valibot.test.ts#L18) | Unresolved argument of valibot#transform |
| 12 | `VALIBOT-013` | [src/typed-route-handler.test.ts:210](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L210) | Unresolved argument of valibot#transform |
| 13 | `VALIBOT-015` | [src/typed-route-handler.test.ts:77](https://github.com/venables/typed-route-handler/blob/4f9135400197f4c6c4e40a059617a654116ef458/src/typed-route-handler.test.ts#L77) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.4.4 | 0 | 0 | 0 | 18 |
| `valibot` | 1.1.0 | 0 | 5 | 13 | 0 |
| `zod` | 4.0.13 | 0 | 16 | 0 | 0 |
| **Total** | | **0** | **21** | **13** | **18** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 9 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 9 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 5 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 5 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@prettier/plugin-oxc`, `@types/bun`, `eslint`, `eslint-config-flat-gitignore`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `prettier`, `prettier-plugin-packagejson`, `standard-parse`, `tsdown`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/venables/typed-route-handler.git
cd typed-route-handler
git checkout 4f9135400197f4c6c4e40a059617a654116ef458
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
