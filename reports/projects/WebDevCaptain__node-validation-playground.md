# WebDevCaptain/node-validation-playground

The scan reported no problems. 14 of the 43 checks stayed open.

| | |
|---|---|
| Project | [WebDevCaptain/node-validation-playground](https://github.com/WebDevCaptain/node-validation-playground), "Exploring Node.js validation libraries through advanced patterns ensures runtime security and type integrity, complemented by a 70% bundle reduction via Rspack’s Rust-based tree-shaking." |
| Commit | [`0799448`](https://github.com/WebDevCaptain/node-validation-playground/tree/0799448365e51a982ad0a6ea19ec1deaaa45ac14) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 43 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **43** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WebDevCaptain__node-validation-playground.csv](WebDevCaptain__node-validation-playground.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [bench/valibot.ts:7](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L7) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-006` | [src/05-valibot-modular.ts:16](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L16) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-007` | [bench/valibot.ts:3](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L3) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [bench/valibot.ts:4](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L4) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [bench/valibot.ts:5](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L5) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/05-valibot-modular.ts:5](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L5) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/05-valibot-modular.ts:6](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L6) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/05-valibot-modular.ts:8](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L8) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-008` | [bench/valibot.ts:3](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L3) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [bench/valibot.ts:4](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L4) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [bench/valibot.ts:5](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/bench/valibot.ts#L5) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/05-valibot-modular.ts:5](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L5) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/05-valibot-modular.ts:6](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L6) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/05-valibot-modular.ts:8](https://github.com/WebDevCaptain/node-validation-playground/blob/0799448365e51a982ad0a6ea19ec1deaaa45ac14/src/05-valibot-modular.ts#L8) | Unresolved argument of valibot#pipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.6 | 0 | 25 | 0 | 0 |
| `valibot` | 1.3.1 | 0 | 4 | 14 | 0 |
| **Total** | | **0** | **29** | **14** | **0** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 6 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 6 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 2 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@rspack/cli`, `@rspack/core`, `@swc/cli`, `@swc/core`, `@types/joi`, `@types/node`, `ajv`, `ajv-formats`, `esbuild`, `joi`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WebDevCaptain/node-validation-playground.git
cd node-validation-playground
git checkout 0799448365e51a982ad0a6ea19ec1deaaa45ac14
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
