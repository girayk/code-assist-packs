# cellajs/cella-cli

The scan reported no problems. 10 of the 751 checks stayed open.

| | |
|---|---|
| Project | [cellajs/cella-cli](https://github.com/cellajs/cella-cli), "CLI for apps built from the cella template." |
| Commit | [`094ef96`](https://github.com/cellajs/cella-cli/tree/094ef969bcbce97b17137e0d15368ec1d42983eb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 652 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 751 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 740 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **751** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cellajs__cella-cli.csv](cellajs__cella-cli.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `AWS-S3-004` | [src/infra/lib/deploy/boot-diagnostics.ts:19](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/boot-diagnostics.ts#L19) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/infra/lib/deploy/run-store.ts:39](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/run-store.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/infra/lib/deploy/run-store.ts:52](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/run-store.ts#L52) | Cannot verify @aws-sdk/client-s3#ListObjectVersionsCommand Bucket |
| 4 | `AWS-S3-004` | [src/infra/lib/deploy/run-store.ts:88](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/run-store.ts#L88) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 5 | `AWS-S3-004` | [src/infra/lib/deploy/run-store.ts:115](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/run-store.ts#L115) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/infra/tasks/deploy-state.ts:122](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/tasks/deploy-state.ts#L122) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/infra/tasks/ensure-state-bucket.ts:27](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/tasks/ensure-state-bucket.ts#L27) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 8 | `AWS-S3-004` | [src/infra/tasks/ensure-state-bucket.ts:43](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/tasks/ensure-state-bucket.ts#L43) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 9 | `AWS-S3-004` | [src/infra/tasks/ensure-state-bucket.ts:84](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/tasks/ensure-state-bucket.ts#L84) | Cannot verify @aws-sdk/client-s3#PutBucketVersioningCommand Bucket |
| 10 | `AWS-S3-005` | [src/infra/lib/deploy/run-store.ts:39](https://github.com/cellajs/cella-cli/blob/094ef969bcbce97b17137e0d15368ec1d42983eb/src/infra/lib/deploy/run-store.ts#L39) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 379 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 354 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 5 | 10 | 1 |
| `playwright` | 1.66.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **740** | **10** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 3 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 74 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 150 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 109 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 12 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 21 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 58 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 66 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 204 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@inquirer/checkbox`, `@inquirer/core`, `@inquirer/select`, `@mdx-js/mdx`, `@pierre/diffs`, `@pulumi/pulumi`, `@pulumiverse/scaleway`, `@tailwindcss/node`, `@types/mdast`, `@types/node`, `@types/semver`, `@typescript/typescript6`, `ajv`, `axe-core`, `commander`, `github-slugger`, `lefthook`, `mdast-util-gfm`, `mdast-util-to-markdown`, `mdast-util-to-string`, `prosemirror-commands`, `prosemirror-history`, `prosemirror-inputrules`, `prosemirror-keymap`, `prosemirror-model`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-view`, `remark-frontmatter`, `remark-gfm`, `semver`, `tsdown`, `tsx`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cellajs/cella-cli.git
cd cella-cli
git checkout 094ef969bcbce97b17137e0d15368ec1d42983eb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
