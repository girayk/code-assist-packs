# Trungnc273/Tiem_cua_may_be

The scan reported no problems. 14 of the 160 checks stayed open.

| | |
|---|---|
| Project | [Trungnc273/Tiem_cua_may_be](https://github.com/Trungnc273/Tiem_cua_may_be) |
| Commit | [`97d3d4a`](https://github.com/Trungnc273/Tiem_cua_may_be/tree/97d3d4a6f6c8c7af7885eba7d381177036a4993b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 160 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 141 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **160** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Trungnc273__Tiem_cua_may_be.csv](Trungnc273__Tiem_cua_may_be.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `AWS-S3-004` | [src/product-media-storage.ts:42](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L42) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/product-media-storage.ts:43](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L43) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/product-media-storage.ts:44](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L44) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/product-media-storage.ts:45](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L45) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-005` | [src/product-media-storage.ts:42](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L42) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 6 | `AWS-S3-005` | [src/product-media-storage.ts:43](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L43) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `AWS-S3-005` | [src/product-media-storage.ts:44](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L44) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 8 | `AWS-S3-005` | [src/product-media-storage.ts:45](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/product-media-storage.ts#L45) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `FASTIFY-014` | [src/app.ts:41](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L41) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/app.ts:42](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L42) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-016` | [src/app.ts:41](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L41) | Cannot verify fastify#default bodyLimit |
| 12 | `FASTIFY-016` | [src/app.ts:42](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L42) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-021` | [src/app.ts:41](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L41) | Cannot verify fastify#default schema.body |
| 14 | `FASTIFY-021` | [src/app.ts:42](https://github.com/Trungnc273/Tiem_cua_may_be/blob/97d3d4a6f6c8c7af7885eba7d381177036a4993b/src/app.ts#L42) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 118 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 16 | 0 | 0 |
| `fastify` | 5.12.5 | 0 | 4 | 6 | 4 |
| `@aws-sdk/client-s3` | 3.1144.0 | 0 | 2 | 8 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **141** | **14** | **5** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 4 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 81 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@types/node`, `@types/pg`, `dotenv`, `eslint`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Trungnc273/Tiem_cua_may_be.git
cd Tiem_cua_may_be
git checkout 97d3d4a6f6c8c7af7885eba7d381177036a4993b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
