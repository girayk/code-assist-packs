# akiomik/zod-nostr

The scan reported no problems. 25 of the 68 checks stayed open.

| | |
|---|---|
| Project | [akiomik/zod-nostr](https://github.com/akiomik/zod-nostr), "Spec-faithful, tunable Zod schemas & codecs for Nostr — strict by default, loosen deliberately. Classic + zod/mini." |
| Commit | [`1a3d14b`](https://github.com/akiomik/zod-nostr/tree/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 68 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 43 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **68** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [akiomik__zod-nostr.csv](akiomik__zod-nostr.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ZOD-007` | [src/classic.ts:30](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L30) | Cannot verify zod#z.codec decode, encode |
| 2 | `ZOD-015` | [src/classic.ts:222](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L222) | Unresolved argument of zod#z.union |
| 3 | `ZOD-015` | [src/classic.ts:259](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L259) | Unresolved argument of zod#z.union |
| 4 | `ZOD-015` | [src/classic.ts:505](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L505) | Unresolved argument of zod#z.union |
| 5 | `ZOD-015` | [src/classic.ts:741](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L741) | Unresolved argument of zod#z.union |
| 6 | `ZOD-017` | [src/classic.ts:199](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L199) | Unresolved argument of zod#z.tuple |
| 7 | `ZOD-017` | [src/classic.ts:206](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L206) | Unresolved argument of zod#z.tuple |
| 8 | `ZOD-017` | [src/classic.ts:209](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L209) | Unresolved argument of zod#z.tuple |
| 9 | `ZOD-017` | [src/classic.ts:216](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L216) | Unresolved argument of zod#z.tuple |
| 10 | `ZOD-017` | [src/classic.ts:219](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L219) | Unresolved argument of zod#z.tuple |
| 11 | `ZOD-017` | [src/classic.ts:243](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L243) | Unresolved argument of zod#z.tuple |
| 12 | `ZOD-017` | [src/classic.ts:250](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L250) | Unresolved argument of zod#z.tuple |
| 13 | `ZOD-017` | [src/classic.ts:256](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L256) | Unresolved argument of zod#z.tuple |
| 14 | `ZOD-017` | [src/classic.ts:496](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L496) | Unresolved argument of zod#z.tuple |
| 15 | `ZOD-017` | [src/classic.ts:553](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L553) | Unresolved argument of zod#z.tuple |
| 16 | `ZOD-017` | [src/classic.ts:587](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L587) | Unresolved argument of zod#z.tuple |
| 17 | `ZOD-017` | [src/classic.ts:618](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L618) | Unresolved argument of zod#z.tuple |
| 18 | `ZOD-017` | [src/classic.ts:627](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L627) | Unresolved argument of zod#z.tuple |
| 19 | `ZOD-017` | [src/classic.ts:676](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L676) | Unresolved argument of zod#z.tuple |
| 20 | `ZOD-017` | [src/classic.ts:688](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L688) | Unresolved argument of zod#z.tuple |
| 21 | `ZOD-017` | [src/classic.ts:722](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L722) | Unresolved argument of zod#z.tuple |
| 22 | `ZOD-017` | [src/classic.ts:755](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L755) | Unresolved argument of zod#z.tuple |
| 23 | `ZOD-027` | [src/classic.ts:76](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L76) | Unresolved argument of zod#z.object |
| 24 | `ZOD-027` | [src/classic.ts:184](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L184) | Unresolved argument of zod#z.object |
| 25 | `ZOD-027` | [src/classic.ts:706](https://github.com/akiomik/zod-nostr/blob/1a3d14bd5db37e8d0ff2b8ea1efd15da24911041/src/classic.ts#L706) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 43 | 25 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **43** | **25** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ZOD-007`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 4 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 0 | 17 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 3 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 33 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@scure/base`, `@types/node`, `@vitest/coverage-v8`, `nostr-tools`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/akiomik/zod-nostr.git
cd zod-nostr
git checkout 1a3d14bd5db37e8d0ff2b8ea1efd15da24911041
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
