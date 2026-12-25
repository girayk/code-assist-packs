# saeeddehghan450/extractor

The scan reported no problems. 21 of the 817 checks stayed open.

| | |
|---|---|
| Project | [saeeddehghan450/extractor](https://github.com/saeeddehghan450/extractor), "Ultimate DevTools Extractor - TypeScript + Playwright + CDP, with a Next.js dashboard on a NestJS server, an MCP server and an LLM agent" |
| Commit | [`5263c1a`](https://github.com/saeeddehghan450/extractor/tree/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 817 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 207 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 589 | The rule does not concern this place or the installed version |
| **Total** | **817** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [saeeddehghan450__extractor.csv](saeeddehghan450__extractor.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [src/ai/agent.ts:131](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/ai/agent.ts#L131) | A condition decides whether @anthropic-ai/sdk#default runs |
| 2 | `ANTHROPIC-002` | [src/ai/agent.ts:131](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/ai/agent.ts#L131) | A condition decides whether @anthropic-ai/sdk#default runs |
| 3 | `AWS-S3-004` | [src/storage/objectStore.ts:63](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L63) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 4 | `AWS-S3-004` | [src/storage/objectStore.ts:67](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L67) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 5 | `AWS-S3-004` | [src/storage/objectStore.ts:77](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L77) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/storage/objectStore.ts:83](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L83) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/storage/objectStore.ts:113](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L113) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 8 | `AWS-S3-004` | [src/storage/objectStore.ts:125](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L125) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 9 | `AWS-S3-005` | [src/storage/objectStore.ts:77](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L77) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 10 | `AWS-S3-005` | [src/storage/objectStore.ts:83](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L83) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-007` | [src/storage/objectStore.ts:26](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L26) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 12 | `AWS-S3-008` | [src/storage/objectStore.ts:26](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/storage/objectStore.ts#L26) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 13 | `NEXT-LINK-001` | [web/components/AppShell.tsx:144](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/components/AppShell.tsx#L144) | Cannot verify next/link#default href, as |
| 14 | `OPENAI-002` | [src/ai/agent.ts:124](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/ai/agent.ts#L124) | A condition decides whether openai#default runs |
| 15 | `OPENAI-003` | [src/ai/agent.ts:124](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/ai/agent.ts#L124) | A condition decides whether openai#default runs |
| 16 | `OPENAI-006` | [src/ai/agent.ts:160](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/src/ai/agent.ts#L160) | Cannot verify openai#default timeout |
| 17 | `REACT-013` | [web/components/AppShell.tsx:28](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/components/AppShell.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-013` | [web/lib/store.ts:193](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/lib/store.ts#L193) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-013` | [web/lib/ui.ts:25](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/lib/ui.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [web/components/AppShell.tsx:28](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/components/AppShell.tsx#L28) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [web/lib/ui.ts:25](https://github.com/saeeddehghan450/extractor/blob/5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c/web/lib/ui.ts#L25) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 8 | 1 | 589 |
| `zod` | 4.6.7 | 0 | 123 | 0 | 0 |
| `react` | 19.3.1 | 0 | 61 | 5 | 0 |
| `@aws-sdk/client-s3` | 3.1155.0 | 0 | 1 | 10 | 0 |
| `@nestjs/websockets` | 12.2.0 | 0 | 4 | 0 | 0 |
| `openai` | 7.42.0 | 0 | 1 | 3 | 0 |
| `playwright` | 1.64.1 | 0 | 3 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/core` | 12.2.0 | 0 | 2 | 0 | 0 |
| `express` | 5.3.0 | 0 | 2 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **207** | **21** | **589** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 1 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 1 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 294 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 294 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 1 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 1 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 33 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 33 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 13 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 70 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ws`, `neo4j-driver`, `reflect-metadata`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/saeeddehghan450/extractor.git
cd extractor
git checkout 5263c1a05dbaddf65f5b63b4c4aefbd7d39a651c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
