# haiweilian/vivy-nest-admin

The scan reported no problems. 18 of the 533 checks stayed open.

| | |
|---|---|
| Project | [haiweilian/vivy-nest-admin](https://github.com/haiweilian/vivy-nest-admin) |
| Commit | [`590f800`](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 699 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 533 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 510 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **533** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [haiweilian__vivy-nest-admin.csv](haiweilian__vivy-nest-admin.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:46](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L46) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 2 | `AWS-S3-004` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:52](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L52) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:46](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L46) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 4 | `AWS-S3-005` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:52](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L52) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 5 | `AWS-S3-007` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:24](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L24) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 6 | `AWS-S3-008` | [vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts:24](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-storage/src/adapters/s3.adapter.ts#L24) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 7 | `DATEFNS-008` | [vivy-common/vivy-common-core/src/utils/date/date.utils.ts:18](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-core/src/utils/date/date.utils.ts#L18) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [vivy-common/vivy-common-core/src/utils/date/date.utils.ts:28](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-core/src/utils/date/date.utils.ts#L28) | Unresolved argument of date-fns#format |
| 9 | `NEST-HEALTH-002` | [vivy-modules/vivy-system/src/modules/health/health.service.ts:55](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/health/health.service.ts#L55) | Unresolved unit value |
| 10 | `NEST-HEALTH-002` | [vivy-modules/vivy-system/src/modules/health/health.service.ts:62](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/health/health.service.ts#L62) | Unresolved unit value |
| 11 | `NEST-HEALTH-004` | [vivy-modules/vivy-system/src/modules/health/health.service.ts:45](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/health/health.service.ts#L45) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 12 | `NEST-HEALTH-006` | [vivy-modules/vivy-system/src/modules/health/indicators/redis.health.ts:23](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/health/indicators/redis.health.ts#L23) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 13 | `NEST-JWT-001` | [vivy-common/vivy-common-security/src/services/token.service.ts:76](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-common/vivy-common-security/src/services/token.service.ts#L76) | Unresolved payload or options |
| 14 | `REACT-002` | [vivy-react/src/components/MarkdownEditor/SimpleEditor/components/tiptap-ui-primitive/tooltip/tooltip.tsx:154](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-react/src/components/MarkdownEditor/SimpleEditor/components/tiptap-ui-primitive/tooltip/tooltip.tsx#L154) | A condition decides whether react#cloneElement runs |
| 15 | `REACT-018` | [vivy-react/src/components/MarkdownEditor/SimpleEditor/hooks/use-throttled-callback.ts:35](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-react/src/components/MarkdownEditor/SimpleEditor/hooks/use-throttled-callback.ts#L35) | Unresolved argument of react#useMemo |
| 16 | `REACT-DOM-003` | [vivy-react/src/components/MarkdownEditor/index.tsx:312](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-react/src/components/MarkdownEditor/index.tsx#L312) | A condition decides whether react-dom#createPortal runs |
| 17 | `ZOD-027` | [vivy-modules/vivy-system/src/modules/mcp/demo.tool.ts:17](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/mcp/demo.tool.ts#L17) | Unresolved argument of zod#object |
| 18 | `ZOD-056` | [vivy-modules/vivy-system/src/modules/mcp/demo.tool.ts:17](https://github.com/haiweilian/vivy-nest-admin/blob/590f800e26c8fc3b59b9a35c52ef70ca8712b05d/vivy-modules/vivy-system/src/modules/mcp/demo.tool.ts#L17) | Cannot verify zod#string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 374 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 129 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1195.0 | 0 | 0 | 6 | 2 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 4 | 1 |
| `axios` | 1.22.0 | 0 | 3 | 0 | 1 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 0 | 0 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 0 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **510** | **18** | **5** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 50 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 29 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 82 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 24 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 183 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 14 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 64 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/core`, `@nestjs/testing`, `@nestjs/typeorm`, `express`, `ioredis`, `multer`, `mysql2`, `pg`, `rxjs`, `supertest`, `tailwindcss`, `typeorm`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 162 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/charts`, `@ant-design/cssinjs`, `@ant-design/icons`, `@ant-design/pro-components`, `@ant-design/x`, `@ant-design/x-markdown`, `@ant-design/x-sdk`, `@aws-sdk/lib-storage`, `@base-ui/react`, `@changesets/cli`, `@clack/prompts`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/cz-commitlint`, `@eslint-react/eslint-plugin`, `@eslint/js`, `@floating-ui/react`, `@huggingface/transformers`, `@iconify-json/ant-design`, `@iconify-json/ion`, `@langchain/anthropic`, `@langchain/core`, `@langchain/deepseek`, `@langchain/langgraph`, `@langchain/langgraph-checkpoint-postgres`, `@langchain/mcp-adapters`, `@langchain/openai`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@nestjs-modules/ioredis`, `@nestjs/bull`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mcp`, `@nestjs/platform-express`, `@nestjs/schematics`, `@qdrant/js-client-rest`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@swc/core`, `@tailwindcss/webpack`, `@tiptap/core`, `@tiptap/extension-find-and-replace`, `@tiptap/extension-highlight`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-text-align`, `@tiptap/extension-typography`, `@tiptap/extensions`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/static-renderer`, `@types/archiver`, `@types/bcrypt`, `@types/express`, `@types/file-saver`, `@types/fs-extra`, `@types/js-cookie`, `@types/lodash`, `@types/lodash-es`, `@types/lodash.throttle`, `@types/micromatch`, `@types/multer`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/request-ip`, `@types/serve-favicon`, `@types/supertest`, `@types/ua-parser-js`, `@umijs/max`, `@vitest/coverage-v8`, `ahooks`, `antd`, `archiver`, `bcrypt`, `bull`, `camelcase`, `chokidar`, `class-transformer`, `class-validator`, `class-variance-authority`, `clipboard`, `clsx`, `commitizen`, `cpx`, `cron-parser`, `cronstrue`, `cropperjs`, `dayjs`, `decamelize`, `deepagents`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `eslint-plugin-n`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `eslint-plugin-react-hooks`, `exceljs`, `fast-glob`, `file-saver`, `fs-extra`, `gh-pages`, `globals`, `handlebars`, `husky`, `ip2region`, `js-cookie`, `langchain`, `lint-staged`, `lodash`, `lodash-es`, `lodash.throttle`, `markdown-it-task-lists`, `marked`, `micromatch`, `mime`, `mybatis-mapper`, `nanoid`, `nest-winston`, `nestjs-cls`, `nestjs-typeorm-paginate`, `pluralize`, `postcss`, `postcss-less`, `postcss-scss`, `prettier`, `pretty-bytes`, `react-cropper`, `react-hotkeys-hook`, `react-router-dom`, `reflect-metadata`, `request-ip`, `rimraf`, `sass`, `serve-favicon`, `sql-formatter`, `stylelint`, `stylelint-config-html`, `stylelint-config-recess-order`, `stylelint-config-standard`, `stylelint-order`, `stylelint-prettier`, `svg-captcha`, `swagger-ui-express`, `taze`, `tsx`, `typescript`, `typescript-eslint`, `ua-parser-js`, `unplugin-swc`, `vitepress`, `winston`, `winston-daily-rotate-file`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/haiweilian/vivy-nest-admin.git
cd vivy-nest-admin
git checkout 590f800e26c8fc3b59b9a35c52ef70ca8712b05d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
