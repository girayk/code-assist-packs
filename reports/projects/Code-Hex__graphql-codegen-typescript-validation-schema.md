# Code-Hex/graphql-codegen-typescript-validation-schema

The scan reported no problems. 50 of the 156 checks stayed open.

| | |
|---|---|
| Project | [Code-Hex/graphql-codegen-typescript-validation-schema](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema), "GraphQL Code Generator plugin to generate form validation schema from your GraphQL schema" |
| Commit | [`bb812f1`](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/tree/bb812f1a134eb3932d5773acc99dff8852b7afa5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 34 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 156 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 105 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **156** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Code-Hex__graphql-codegen-typescript-validation-schema.csv](Code-Hex__graphql-codegen-typescript-validation-schema.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [example/valibot/schemas.ts:52](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L52) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [example/valibot/schemas.ts:53](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L53) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-008` | [example/valibot/schemas.ts:52](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L52) | Unresolved argument of valibot#pipe |
| 4 | `VALIBOT-008` | [example/valibot/schemas.ts:53](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L53) | Unresolved argument of valibot#pipe |
| 5 | `VALIBOT-009` | [example/valibot/schemas.ts:53](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L53) | Unresolved argument of valibot#regex |
| 6 | `VALIBOT-012` | [example/valibot/schemas.ts:4](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L4) | Unresolved argument of valibot#enum_ |
| 7 | `VALIBOT-012` | [example/valibot/schemas.ts:6](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L6) | Unresolved argument of valibot#enum_ |
| 8 | `VALIBOT-012` | [example/valibot/schemas.ts:8](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L8) | Unresolved argument of valibot#enum_ |
| 9 | `VALIBOT-012` | [example/valibot/schemas.ts:10](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L10) | Unresolved argument of valibot#enum_ |
| 10 | `VALIBOT-015` | [example/valibot/schemas.ts:14](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L14) | Cannot verify valibot#optional ~run |
| 11 | `VALIBOT-015` | [example/valibot/schemas.ts:15](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L15) | Cannot verify valibot#nullish ~run |
| 12 | `VALIBOT-015` | [example/valibot/schemas.ts:21](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L21) | Cannot verify valibot#nullish ~run |
| 13 | `VALIBOT-015` | [example/valibot/schemas.ts:22](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L22) | Cannot verify valibot#nullish ~run |
| 14 | `VALIBOT-015` | [example/valibot/schemas.ts:28](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L28) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [example/valibot/schemas.ts:29](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L29) | Cannot verify valibot#array ~run |
| 16 | `VALIBOT-015` | [example/valibot/schemas.ts:29](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L29) | Cannot verify valibot#nullish ~run |
| 17 | `VALIBOT-015` | [example/valibot/schemas.ts:35](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L35) | Cannot verify valibot#nullish ~run |
| 18 | `VALIBOT-015` | [example/valibot/schemas.ts:36](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L36) | Cannot verify valibot#array ~run |
| 19 | `VALIBOT-015` | [example/valibot/schemas.ts:36](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L36) | Cannot verify valibot#nullish ~run |
| 20 | `VALIBOT-015` | [example/valibot/schemas.ts:36](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L36) | Cannot verify valibot#nullable ~run |
| 21 | `VALIBOT-015` | [example/valibot/schemas.ts:37](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L37) | Cannot verify valibot#nullish ~run |
| 22 | `VALIBOT-015` | [example/valibot/schemas.ts:45](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L45) | Cannot verify valibot#nullish ~run |
| 23 | `VALIBOT-015` | [example/valibot/schemas.ts:59](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L59) | Cannot verify valibot#array ~run |
| 24 | `VALIBOT-015` | [example/valibot/schemas.ts:60](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L60) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-015` | [example/valibot/schemas.ts:60](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L60) | Cannot verify valibot#nullish ~run |
| 26 | `VALIBOT-015` | [example/valibot/schemas.ts:66](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L66) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [example/valibot/schemas.ts:67](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L67) | Cannot verify valibot#nullish ~run |
| 28 | `VALIBOT-015` | [example/valibot/schemas.ts:73](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L73) | Cannot verify valibot#nullish ~run |
| 29 | `VALIBOT-015` | [example/valibot/schemas.ts:80](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L80) | Cannot verify valibot#nullish ~run |
| 30 | `VALIBOT-015` | [example/valibot/schemas.ts:86](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L86) | Cannot verify valibot#optional ~run |
| 31 | `VALIBOT-015` | [example/valibot/schemas.ts:87](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L87) | Cannot verify valibot#nullish ~run |
| 32 | `VALIBOT-015` | [example/valibot/schemas.ts:93](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L93) | Cannot verify valibot#nullish ~run |
| 33 | `VALIBOT-015` | [example/valibot/schemas.ts:95](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L95) | Cannot verify valibot#nullish ~run |
| 34 | `VALIBOT-015` | [example/valibot/schemas.ts:102](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L102) | Cannot verify valibot#nullish ~run |
| 35 | `VALIBOT-015` | [example/valibot/schemas.ts:108](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L108) | Cannot verify valibot#array ~run |
| 36 | `VALIBOT-015` | [example/valibot/schemas.ts:108](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L108) | Cannot verify valibot#nullish ~run |
| 37 | `VALIBOT-015` | [example/valibot/schemas.ts:109](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L109) | Cannot verify valibot#nullish ~run |
| 38 | `VALIBOT-015` | [example/valibot/schemas.ts:114](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L114) | Cannot verify valibot#array ~run |
| 39 | `VALIBOT-015` | [example/valibot/schemas.ts:114](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L114) | Cannot verify valibot#nullish ~run |
| 40 | `VALIBOT-015` | [example/valibot/schemas.ts:116](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L116) | Cannot verify valibot#array ~run |
| 41 | `VALIBOT-015` | [example/valibot/schemas.ts:116](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L116) | Cannot verify valibot#nullish ~run |
| 42 | `VALIBOT-015` | [example/valibot/schemas.ts:116](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L116) | Cannot verify valibot#nullable ~run |
| 43 | `VALIBOT-015` | [example/valibot/schemas.ts:124](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L124) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [example/valibot/schemas.ts:125](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L125) | Cannot verify valibot#nullish ~run |
| 45 | `VALIBOT-015` | [example/valibot/schemas.ts:126](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L126) | Cannot verify valibot#nullish ~run |
| 46 | `VALIBOT-015` | [example/valibot/schemas.ts:127](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L127) | Cannot verify valibot#nullish ~run |
| 47 | `VALIBOT-015` | [example/valibot/schemas.ts:128](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L128) | Cannot verify valibot#nullish ~run |
| 48 | `VALIBOT-015` | [example/valibot/schemas.ts:129](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L129) | Cannot verify valibot#nullish ~run |
| 49 | `VALIBOT-015` | [example/valibot/schemas.ts:130](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L130) | Cannot verify valibot#nullish ~run |
| 50 | `VALIBOT-015` | [example/valibot/schemas.ts:131](https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema/blob/bb812f1a134eb3932d5773acc99dff8852b7afa5/example/valibot/schemas.ts#L131) | Cannot verify valibot#nullish ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 17 | 50 | 0 |
| `zod` | 4.6.7 | 0 | 60 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 27 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 1 | 0 | 1 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **105** | **50** | **1** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 9 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 9 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 9 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-012`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/enum/enum.ts#L120-L134) | 0 | 0 | 4 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 41 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 15 | 0 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 1 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 1 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 11 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@graphql-codegen/cli`, `@graphql-codegen/plugin-helpers`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typescript`, `@graphql-codegen/visitor-plugin-common`, `@graphql-tools/utils`, `@tsconfig/recommended`, `@types/graphlib`, `@types/node`, `eslint`, `graphlib`, `jest`, `myzod`, `npm-run-all2`, `ts-dedent`, `ts-jest`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Code-Hex/graphql-codegen-typescript-validation-schema.git
cd graphql-codegen-typescript-validation-schema
git checkout bb812f1a134eb3932d5773acc99dff8852b7afa5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
