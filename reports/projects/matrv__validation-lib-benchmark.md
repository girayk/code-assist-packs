# matrv/validation-lib-benchmark

The scan reported no problems. 7 of the 25 checks stayed open.

| | |
|---|---|
| Project | [matrv/validation-lib-benchmark](https://github.com/matrv/validation-lib-benchmark) |
| Commit | [`5ee841b`](https://github.com/matrv/validation-lib-benchmark/tree/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [matrv__validation-lib-benchmark.csv](matrv__validation-lib-benchmark.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [valibot.ts:33](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L33) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [valibot.ts:6](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L6) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [valibot.ts:13](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L13) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-008` | [valibot.ts:6](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L6) | Unresolved argument of valibot#pipe |
| 5 | `VALIBOT-008` | [valibot.ts:13](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L13) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-015` | [valibot.ts:11](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L11) | Cannot verify valibot#array ~run |
| 7 | `VALIBOT-015` | [valibot.ts:18](https://github.com/matrv/validation-lib-benchmark/blob/5ee841b23e0a67031a21e0965d9d6b4da2f39f6c/valibot.ts#L18) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.24.2 | 0 | 0 | 0 | 14 |
| `valibot` | 1.0.0-rc.3 | 0 | 4 | 7 | 0 |
| **Total** | | **0** | **4** | **7** | **14** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 9 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.24.2 (rules cover 4.x).
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bun`, `arktype`, `rolldown`, `tinybench`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/matrv/validation-lib-benchmark.git
cd validation-lib-benchmark
git checkout 5ee841b23e0a67031a21e0965d9d6b4da2f39f6c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
