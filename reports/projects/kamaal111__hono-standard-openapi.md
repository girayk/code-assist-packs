# kamaal111/hono-standard-openapi

The scan reported no problems. 10 of the 206 checks stayed open.

| | |
|---|---|
| Project | [kamaal111/hono-standard-openapi](https://github.com/kamaal111/hono-standard-openapi), "Generate OpenAPI documents from any Standard Schema library, for Hono." |
| Commit | [`ace1f7b`](https://github.com/kamaal111/hono-standard-openapi/tree/ace1f7bebe447e825fff4fae3ed81859c6f68967) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 206 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 196 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **206** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kamaal111__hono-standard-openapi.csv](kamaal111__hono-standard-openapi.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [test/app.test.ts:73](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/app.test.ts#L73) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [test/base-path.test.ts:44](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/base-path.test.ts#L44) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [test/schema-libraries.ts:116](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/schema-libraries.ts#L116) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [test/schema-libraries.ts:141](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/schema-libraries.ts#L141) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-008` | [test/app.test.ts:73](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/app.test.ts#L73) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-008` | [test/base-path.test.ts:44](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/base-path.test.ts#L44) | Unresolved argument of valibot#pipe |
| 7 | `VALIBOT-008` | [test/schema-libraries.ts:116](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/schema-libraries.ts#L116) | Unresolved argument of valibot#pipe |
| 8 | `VALIBOT-008` | [test/schema-libraries.ts:141](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/schema-libraries.ts#L141) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-015` | [test/schema-libraries.ts:154](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/schema-libraries.ts#L154) | Cannot verify valibot#nullable ~run |
| 10 | `ZOD-027` | [test/path-templates.test.ts:44](https://github.com/kamaal111/hono-standard-openapi/blob/ace1f7bebe447e825fff4fae3ed81859c6f68967/test/path-templates.test.ts#L44) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 173 | 1 | 0 |
| `valibot` | 1.6.0 | 0 | 22 | 9 | 0 |
| `hono` | 5.0.0 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **196** | **10** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 4 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 4 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 21 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 82 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 86 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/standard-validator`, `@kamaal111/kamaal-quality-config`, `@standard-schema/spec`, `@types/node`, `@valibot/to-json-schema`, `@vinejs/vine`, `@vitest/coverage-v8`, `arktype`, `husky`, `lint-staged`, `openapi3-ts`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `sury`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kamaal111/hono-standard-openapi.git
cd hono-standard-openapi
git checkout ace1f7bebe447e825fff4fae3ed81859c6f68967
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
