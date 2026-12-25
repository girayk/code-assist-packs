# finom/standard-tool

The scan reported no problems.

| | |
|---|---|
| Project | [finom/standard-tool](https://github.com/finom/standard-tool), "Reference implementation of StandardToolV0 — one type for an LLM tool, portable across providers, SDKs, and frameworks. Zero dependencies, built on Standard Schema." |
| Commit | [`96a62d1`](https://github.com/finom/standard-tool/tree/96a62d1ea68c56101c2c2ab275e58fac2025d968) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 48 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **48** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [finom__standard-tool.csv](finom__standard-tool.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 27 | 0 | 0 |
| `@trpc/server` | 11.36.3 | 0 | 16 | 0 | 4 |
| `valibot` | 1.6.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **44** | **0** | **4** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 4 | 0 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 4 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 4 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 4 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 4 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@orpc/server`, `@types/node`, `@valibot/to-json-schema`, `arktype`, `fast-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/finom/standard-tool.git
cd standard-tool
git checkout 96a62d1ea68c56101c2c2ab275e58fac2025d968
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
