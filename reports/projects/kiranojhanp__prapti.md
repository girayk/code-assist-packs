# kiranojhanp/prapti

The scan reported no problems.

| | |
|---|---|
| Project | [kiranojhanp/prapti](https://github.com/kiranojhanp/prapti), "Type-safe HTTP client with runtime schema validation support for Zod, Valibot, Yup, and more" |
| Commit | [`eccfaa8`](https://github.com/kiranojhanp/prapti/tree/eccfaa8df7b238508b3bad1a8344c0cc2c8045d8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 20 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 238 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 236 | The rule does not concern this place or the installed version |
| **Total** | **238** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kiranojhanp__prapti.csv](kiranojhanp__prapti.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.28 | 0 | 0 | 0 | 236 |
| `valibot` | 1.2.0 | 0 | 2 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **236** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 82 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 146 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.28 (rules cover 4.x).
- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@size-limit/preset-small-lib`, `@types/bun`, `bun-plugin-dts`, `size-limit`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kiranojhanp/prapti.git
cd prapti
git checkout eccfaa8df7b238508b3bad1a8344c0cc2c8045d8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
