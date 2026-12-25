# aminya/mikro-typebox

The scan reported 71 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [aminya/mikro-typebox](https://github.com/aminya/mikro-typebox), "Generate validation schemas from Mikro-ORM entities. Supports TypeBox, Zod, Valibot, ArkType, Effect, io-ts, Yup, and more." |
| Commit | [`a2c75cc`](https://github.com/aminya/mikro-typebox/tree/a2c75cc350ff7482ace3a268f9a97dd044e52cfb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 29 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 71 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 71 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **71** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aminya__mikro-typebox.csv](aminya__mikro-typebox.csv).

## Findings

### 1. Warning: `MIKRO-016`, 71 places

| | |
|---|---|
| Rule | `MIKRO-016` ([source](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@mikro-orm/core` 7.2.8 |
| Review | Confirmed by a script: 58, Confirmed by reading the code: 13 |

**Problem.** MikroORM 7 has no decorators in @mikro-orm/core and the driver packages. The import fails, or the decorator is not a function.

**Fix.** Install @mikro-orm/decorators in the version of @mikro-orm/core and import the decorator from @mikro-orm/decorators/legacy, or from @mikro-orm/decorators/es for ES decorators.

<details>
<summary>The first 50 of 71 places</summary>

- [test/readme-entitites/Book.ts:4](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/Book.ts#L4)
- [test/readme-entitites/Book.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/Book.ts#L6)
- [test/readme-entitites/Book.ts:9](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/Book.ts#L9)
- [test/readme-entitites/Book.ts:12](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/Book.ts#L12)
- [test/readme-entitites/User.ts:4](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/User.ts#L4)
- [test/readme-entitites/User.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/User.ts#L6)
- [test/readme-entitites/User.ts:9](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/User.ts#L9)
- [test/readme-entitites/User.ts:12](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/User.ts#L12)
- [test/readme-entitites/User.ts:15](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/readme-entitites/User.ts#L15)
- [test/test-entities-2/Comment.ts:5](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L5)
- [test/test-entities-2/Comment.ts:7](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L7)
- [test/test-entities-2/Comment.ts:10](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L10)
- [test/test-entities-2/Comment.ts:13](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L13)
- [test/test-entities-2/Comment.ts:16](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L16)
- [test/test-entities-2/Comment.ts:19](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Comment.ts#L19)
- [test/test-entities-2/Post.ts:5](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L5)
- [test/test-entities-2/Post.ts:7](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L7)
- [test/test-entities-2/Post.ts:10](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L10)
- [test/test-entities-2/Post.ts:13](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L13)
- [test/test-entities-2/Post.ts:16](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L16)
- [test/test-entities-2/Post.ts:19](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L19)
- [test/test-entities-2/Post.ts:22](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/Post.ts#L22)
- [test/test-entities-2/User.ts:4](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L4)
- [test/test-entities-2/User.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L6)
- [test/test-entities-2/User.ts:9](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L9)
- [test/test-entities-2/User.ts:12](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L12)
- [test/test-entities-2/User.ts:15](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L15)
- [test/test-entities-2/User.ts:18](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-2/User.ts#L18)
- [test/test-entities-relations/Alpha.ts:4](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Alpha.ts#L4)
- [test/test-entities-relations/Alpha.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Alpha.ts#L6)
- [test/test-entities-relations/Alpha.ts:9](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Alpha.ts#L9)
- [test/test-entities-relations/Beta.ts:5](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Beta.ts#L5)
- [test/test-entities-relations/Beta.ts:7](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Beta.ts#L7)
- [test/test-entities-relations/Beta.ts:10](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Beta.ts#L10)
- [test/test-entities-relations/Beta.ts:13](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Beta.ts#L13)
- [test/test-entities-relations/Beta.ts:16](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Beta.ts#L16)
- [test/test-entities-relations/Delta.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Delta.ts#L6)
- [test/test-entities-relations/Delta.ts:8](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Delta.ts#L8)
- [test/test-entities-relations/Delta.ts:11](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Delta.ts#L11)
- [test/test-entities-relations/Delta.ts:14](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Delta.ts#L14)
- [test/test-entities-relations/Delta.ts:17](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Delta.ts#L17)
- [test/test-entities-relations/Epsilon.ts:5](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Epsilon.ts#L5)
- [test/test-entities-relations/Epsilon.ts:7](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Epsilon.ts#L7)
- [test/test-entities-relations/Epsilon.ts:10](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Epsilon.ts#L10)
- [test/test-entities-relations/Epsilon.ts:13](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Epsilon.ts#L13)
- [test/test-entities-relations/Gamma.ts:6](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Gamma.ts#L6)
- [test/test-entities-relations/Gamma.ts:8](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Gamma.ts#L8)
- [test/test-entities-relations/Gamma.ts:11](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Gamma.ts#L11)
- [test/test-entities-relations/Gamma.ts:14](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Gamma.ts#L14)
- [test/test-entities-relations/Gamma.ts:17](https://github.com/aminya/mikro-typebox/blob/a2c75cc350ff7482ace3a268f9a97dd044e52cfb/test/test-entities-relations/Gamma.ts#L17)

The list of checks contains all of them.

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.2.8 | 71 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **71** | **0** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-016`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L49-L65) | 71 | 0 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sinclair/typebox`, `@sinclair/typebox-codegen`, `@tsconfig/strictest`, `@types/bun`, `commander`, `prettier-config-atomic`, `shx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aminya/mikro-typebox.git
cd mikro-typebox
git checkout a2c75cc350ff7482ace3a268f9a97dd044e52cfb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
