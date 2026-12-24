# openma-ai/open-managed-agents

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [openma-ai/open-managed-agents](https://github.com/openma-ai/open-managed-agents), "Self-host AI agents with Claude Managed Agents and OpenAI Agents API support. Sessions, tools, subagents and recovery on your infrastructure." |
| Commit | [`6d2ca70`](https://github.com/openma-ai/open-managed-agents/tree/6d2ca70da244daabaf072609548b2c6a40c87179) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 4,071 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,984 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 5,706 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 191 | The rule does not concern this place or the installed version |
| **Total** | **5,984** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [openma-ai__open-managed-agents.csv.gz](openma-ai__open-managed-agents.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MYSQL2-004`, 3 places

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.24.6 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `BETTER-AUTH-006`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-006` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.6.3 |
| Review | Not reviewed |

**Problem.** genericOAuthClient() was removed from better-auth/client/plugins in 1.7 (absent from src/client/plugins/index.ts); use the standard social client APIs instead.

**Fix.** Remove genericOAuthClient() from your client plugins and call signIn.social({ provider }) / linkSocial().

<details>
<summary>The place</summary>

- [apps/console/src/lib/auth-client.ts:7](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/lib/auth-client.ts#L7)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 83 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-008` | [packages/agent-harness/src/harness-session.ts:522](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/harness-session.ts#L522) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 2 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:918](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L918) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 3 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1103](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1103) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 4 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1146](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1146) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 5 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1158](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1158) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 6 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1189](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1189) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 7 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1282](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1282) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 8 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1341](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1341) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 9 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1428](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1428) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 10 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1624](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1624) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 11 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1646](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1646) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 12 | `AI-SDK-008` | [packages/agent-harness/src/tools.ts:1760](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1760) | Cannot verify ai#tool inputSchema, outputSchema, contextSchema, execute, description, title, type, strict, inputExamples, needsApproval, toModelOutput, onInputS |
| 13 | `AI-SDK-009` | [packages/agent-harness/src/tools.ts:1027](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1027) | Cannot verify ai#generateText prompt, messages |
| 14 | `ANTHROPIC-001` | [apps/main-node/test/managed-agents-route.test.ts:40](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/managed-agents-route.test.ts#L40) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 15 | `ANTHROPIC-001` | [packages/sdk/src/index.ts:198](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/sdk/src/index.ts#L198) | Cannot verify @anthropic-ai/sdk#default apiKey, authToken, credentials, config, profile |
| 16 | `ANTHROPIC-002` | [packages/sdk/src/index.ts:198](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/sdk/src/index.ts#L198) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 17 | `AWS-S3-004` | [apps/main-node/test/persistence.mysql.integration.ts:49](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/persistence.mysql.integration.ts#L49) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 18 | `AWS-S3-004` | [packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts:157](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts#L157) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 19 | `AWS-S3-004` | [packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts:165](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts#L165) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 20 | `AWS-S3-004` | [packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts:175](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/managed-runtime-cloudflare/test/cloudflare.live.test.ts#L175) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 21 | `AWS-S3-004` | [test/storage-global-setup.ts:108](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/test/storage-global-setup.ts#L108) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 22 | `BETTER-AUTH-004` | [packages/auth-config/src/index.ts:204](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/auth-config/src/index.ts#L204) | Cannot verify better-auth#betterAuth secret |
| 23 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:49](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L49) | Cannot verify mysql2/promise#default.createConnection ssl |
| 24 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:180](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L180) | Cannot verify mysql2/promise#default.createConnection ssl |
| 25 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:233](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L233) | Cannot verify mysql2/promise#default.createConnection ssl |
| 26 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:250](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L250) | Cannot verify mysql2/promise#default.createConnection ssl |
| 27 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:291](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L291) | Cannot verify mysql2/promise#default.createConnection ssl |
| 28 | `MYSQL2-002` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:588](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L588) | Cannot verify mysql2/promise#default.createConnection ssl |
| 29 | `MYSQL2-002` | [apps/main-node/test/main-node.mysql.integration.ts:392](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L392) | Cannot verify mysql2/promise#default.createConnection ssl |
| 30 | `MYSQL2-002` | [apps/main-node/test/main-node.mysql.integration.ts:482](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L482) | Cannot verify mysql2/promise#default.createConnection ssl |
| 31 | `MYSQL2-002` | [apps/main-node/test/main-node.mysql.integration.ts:582](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L582) | Cannot verify mysql2/promise#default.createConnection ssl |
| 32 | `MYSQL2-002` | [apps/main-node/test/mcp-access-loss.mysql.integration.ts:33](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/mcp-access-loss.mysql.integration.ts#L33) | Cannot verify mysql2/promise#default.createConnection ssl |
| 33 | `MYSQL2-002` | [apps/matter/test/replicas.test.ts:79](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L79) | Cannot verify mysql2/promise#createConnection ssl |
| 34 | `MYSQL2-002` | [apps/matter/test/replicas.test.ts:89](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L89) | Cannot verify mysql2/promise#createConnection ssl |
| 35 | `MYSQL2-002` | [apps/matter/test/replicas.test.ts:96](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L96) | Cannot verify mysql2/promise#createConnection ssl |
| 36 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:49](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L49) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 37 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:180](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L180) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 38 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:233](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L233) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 39 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:250](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L250) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 40 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:291](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L291) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 41 | `MYSQL2-003` | [apps/main-node/test/execution-claim-deadlock.mysql.integration.ts:588](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/execution-claim-deadlock.mysql.integration.ts#L588) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 42 | `MYSQL2-003` | [apps/main-node/test/main-node.mysql.integration.ts:392](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L392) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 43 | `MYSQL2-003` | [apps/main-node/test/main-node.mysql.integration.ts:482](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L482) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 44 | `MYSQL2-003` | [apps/main-node/test/main-node.mysql.integration.ts:582](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/main-node.mysql.integration.ts#L582) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 45 | `MYSQL2-003` | [apps/main-node/test/mcp-access-loss.mysql.integration.ts:33](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/main-node/test/mcp-access-loss.mysql.integration.ts#L33) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 46 | `MYSQL2-003` | [apps/matter/src/persistence.ts:956](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/src/persistence.ts#L956) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 47 | `MYSQL2-003` | [apps/matter/test/replicas.test.ts:79](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L79) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 48 | `MYSQL2-003` | [apps/matter/test/replicas.test.ts:89](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L89) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 49 | `MYSQL2-003` | [apps/matter/test/replicas.test.ts:96](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L96) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 50 | `MYSQL2-003` | [packages/node-database-mysql/src/index.ts:20](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/node-database-mysql/src/index.ts#L20) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 51 | `MYSQL2-003` | [packages/sql-client/test/session-skip-locked.integration.ts:70](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/sql-client/test/session-skip-locked.integration.ts#L70) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 52 | `MYSQL2-004` | [apps/matter/src/persistence.ts:967](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/src/persistence.ts#L967) | Unresolved argument of mysql2/promise#createPool |
| 53 | `MYSQL2-004` | [apps/matter/test/replicas.test.ts:98](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/matter/test/replicas.test.ts#L98) | Unresolved argument of mysql2/promise#createConnection |
| 54 | `REACT-002` | [apps/console/src/components/Field.tsx:62](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/components/Field.tsx#L62) | Unresolved argument of react#cloneElement |
| 55 | `REACT-DOM-003` | [apps/console/src/components/ConsoleShell.chrome.test.tsx:42](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/components/ConsoleShell.chrome.test.tsx#L42) | Unresolved argument of react-dom#createPortal |
| 56 | `REACT-DOM-003` | [apps/console/src/components/ConsoleShell.chrome.test.tsx:48](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/components/ConsoleShell.chrome.test.tsx#L48) | Unresolved argument of react-dom#createPortal |
| 57 | `TLUE-012` | [apps/console/src/pages/Deployments.test.tsx:646](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/pages/Deployments.test.tsx#L646) | Unresolved argument of @testing-library/user-event#default.setup |
| 58 | `TLUE-023` | [apps/console/src/pages/Deployments.test.tsx:646](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/pages/Deployments.test.tsx#L646) | Unresolved argument of @testing-library/user-event#default.setup |
| 59 | `TLUE-029` | [apps/console/src/pages/Deployments.test.tsx:646](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/pages/Deployments.test.tsx#L646) | Cannot verify @testing-library/user-event#default.setup delay, advanceTimers, applyAccept, autoModify, document, keyboardMap, pointerMap, pointerEventsCheck, sk |
| 60 | `TQ-QUERY-008` | [apps/console/src/lib/useApiQuery.ts:160](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/lib/useApiQuery.ts#L160) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 61 | `TQ-QUERY-012` | [apps/console/src/components/Combobox.tsx:168](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/components/Combobox.tsx#L168) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 62 | `TQ-QUERY-012` | [apps/console/src/lib/useApiQuery.ts:85](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/lib/useApiQuery.ts#L85) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [apps/console/src/lib/useApiQuery.ts:160](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/lib/useApiQuery.ts#L160) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 64 | `TQ-QUERY-013` | [apps/console/src/pages/agents/AgentFormDialog.acpPermissions.test.tsx:31](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/pages/agents/AgentFormDialog.acpPermissions.test.tsx#L31) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 65 | `TQ-QUERY-015` | [apps/console/src/lib/useApiQuery.ts:295](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/apps/console/src/lib/useApiQuery.ts#L295) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 66 | `ZOD-001` | [packages/agent-harness/src/tools.ts:437](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L437) | Unresolved argument of zod#z.record |
| 67 | `ZOD-027` | [packages/agent-harness/src/tools.ts:452](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L452) | Unresolved argument of zod#z.object |
| 68 | `ZOD-027` | [packages/agent-harness/src/tools.ts:1192](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1192) | Unresolved argument of zod#z.object |
| 69 | `ZOD-027` | [packages/agent-harness/src/tools.ts:1285](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1285) | Unresolved argument of zod#z.object |
| 70 | `ZOD-027` | [packages/agent-harness/src/tools.ts:1344](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1344) | Unresolved argument of zod#z.object |
| 71 | `ZOD-027` | [packages/agent-harness/src/tools.ts:1427](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1427) | Unresolved argument of zod#z.object |
| 72 | `ZOD-027` | [packages/control-plane-node/src/kimi-kha/index.ts:22](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/control-plane-node/src/kimi-kha/index.ts#L22) | Unresolved argument of zod#z.object |
| 73 | `ZOD-029` | [packages/agent-harness/src/tools.ts:460](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L460) | Unresolved argument of zod#z.enum |
| 74 | `ZOD-031` | [packages/agent-harness/src/tools.ts:474](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L474) | Unresolved argument of zod#z.array |
| 75 | `ZOD-031` | [packages/control-plane-node/src/kimi-kha/index.ts:130](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/control-plane-node/src/kimi-kha/index.ts#L130) | Unresolved argument of zod#z.array |
| 76 | `ZOD-031` | [packages/control-plane-node/src/kimi-kha/index.ts:276](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/control-plane-node/src/kimi-kha/index.ts#L276) | Unresolved argument of zod#z.array |
| 77 | `ZOD-056` | [packages/agent-harness/src/tools.ts:437](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L437) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 78 | `ZOD-056` | [packages/agent-harness/src/tools.ts:1193](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1193) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 79 | `ZOD-056` | [packages/agent-harness/src/tools.ts:1286](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1286) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 80 | `ZOD-056` | [packages/agent-harness/src/tools.ts:1287](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1287) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 81 | `ZOD-056` | [packages/agent-harness/src/tools.ts:1345](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1345) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 82 | `ZOD-056` | [packages/agent-harness/src/tools.ts:1346](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/agent-harness/src/tools.ts#L1346) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 83 | `ZOD-056` | [packages/control-plane-node/src/kimi-kha/index.ts:298](https://github.com/openma-ai/open-managed-agents/blob/6d2ca70da244daabaf072609548b2c6a40c87179/packages/control-plane-node/src/kimi-kha/index.ts#L298) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76, 4.3.6, 4.4.3 | 0 | 2,023 | 18 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 831 | 0 | 143 |
| `vitest` | 5.0.5 | 0 | 840 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 817 | 3 | 0 |
| `react` | 19.2.8 | 0 | 514 | 1 | 0 |
| `@anthropic-ai/sdk` | 1.17.0 | 0 | 257 | 3 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 183 | 0 | 1 |
| `mysql2` | 3.24.6 | 3 | 68 | 31 | 0 |
| `ai` | 7.1.15 | 0 | 52 | 13 | 0 |
| `@tanstack/react-query` | 5.100.10 | 0 | 46 | 6 | 0 |
| `openai` | 7.15.0 | 0 | 40 | 0 | 0 |
| `react-router` | 7.14.0 | 0 | 0 | 0 | 20 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 18 |
| `@aws-sdk/client-s3` | 3.1096.0 | 0 | 7 | 5 | 4 |
| `react-hook-form` | 7.94.0 | 0 | 13 | 0 | 0 |
| `astro` | 7.5.2 | 0 | 9 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 3 | 2 | 0 |
| `better-auth` | 1.6.3 | 1 | 1 | 1 | 1 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `pg` | 8.20.0 | 0 | 2 | 0 | 0 |
| `hono` | 4.12.12, 4.12.16 | 0 | 0 | 0 | 1 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 1 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **5,706** | **83** | **191** |

<details>
<summary>Results by rule (123 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 2 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 8 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 28 | 12 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 14 | 1 | 0 |
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 128 | 2 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 129 | 1 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 3 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 2 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 3 | 0 | 1 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 3 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-006`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L211-L219) | 1 | 0 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 91 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 92 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 3 | 13 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 16 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 3 | 18 | 2 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 47 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 20 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 20 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 119 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 93 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 278 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 2 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 0 | 5 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 0 | 5 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 0 | 0 | 5 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 0 | 0 | 4 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 0 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 136 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 11 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 136 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 11 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 136 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 4 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 112 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 264 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 10 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 136 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 11 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 13 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 13 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 210 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 141 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 38 | 1 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 13 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 4 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 3 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 10 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 38 | 1 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 63 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 63 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 38 | 1 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 157 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 112 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 507 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 35 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 130 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 6 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 50 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 53 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 30 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 50 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 50 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 490 | 6 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 101 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 170 | 3 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,076 | 7 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `hono` 4.12.12, 4.12.16 (rules cover 5.x), `pino` 9.14.0 (rules cover 10.x), `react-router` 7.14.0 (rules cover 8.x), `vite` 7.3.8 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `better-auth`, `drizzle-orm`, `mysql2`, `nodemailer`, `pg`, so their rules did not run.
- **No rule pack.** 136 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/provider`, `@ai-sdk/react`, `@alibaba-group/opensandbox`, `@astrojs/check`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/starlight`, `@boxd-sh/sdk`, `@boxlite-ai/boxlite`, `@changesets/changelog-git`, `@changesets/cli`, `@cloudflare/containers`, `@cloudflare/playwright`, `@cloudflare/sandbox`, `@cloudflare/vitest-plugin`, `@cloudflare/workers-types`, `@earendil-works/pi-agent-core`, `@earendil-works/pi-ai`, `@earendil-works/pi-codemode`, `@fly/sprites`, `@fontsource-variable/geist`, `@fontsource-variable/jetbrains-mono`, `@groundbox/sdk`, `@hono/node-server`, `@hookform/resolvers`, `@inquirer/checkbox`, `@larksuiteoapi/node-sdk`, `@modelcontextprotocol/client`, `@modelcontextprotocol/sdk`, `@openma/common`, `@openma/matter`, `@openma/matter-feishu`, `@openma/matter-gitlab`, `@openma/matter-host-local`, `@openma/matter-inbox-mysql`, `@openma/matter-inbox-sqlite`, `@openma/matter-loop`, `@openma/matter-slack`, `@openma/matter-store-mysql`, `@openma/matter-store-sqlite`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-use-controllable-state`, `@slack/socket-mode`, `@streamdown/cjk`, `@streamdown/code`, `@streamdown/math`, `@streamdown/mermaid`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@testcontainers/minio`, `@testcontainers/mysql`, `@testcontainers/postgresql`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/js-yaml`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/turndown`, `@types/ws`, `@vercel/functions`, `@vercel/sandbox`, `@vitest/coverage-v8`, `acorn`, `autoprefixer`, `aws4fetch`, `bash-parser`, `better-sqlite3`, `chokidar`, `class-variance-authority`, `clsx`, `cmdk`, `cron-parser`, `cron-schedule`, `croner`, `drizzle-kit`, `e2b`, `effect`, `esbuild`, `fflate`, `hast-util-to-jsx-runtime`, `highlight.js`, `js-yaml`, `jsdom`, `jsonc-parser`, `lowlight`, `lucide-react`, `motion`, `msw`, `nanoid`, `pino-pretty`, `playwright-core`, `postcss`, `postgres`, `prom-client`, `qrcode`, `radix-ui`, `react-markdown`, `remark-gfm`, `sandboxplease`, `shadcn`, `sharp`, `shiki`, `smol-toml`, `sonner`, `standardwebhooks`, `streamdown`, `tailwind-merge`, `tar`, `tsx`, `turndown`, `tw-animate-css`, `typescript`, `undici`, `use-stick-to-bottom`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/openma-ai/open-managed-agents.git
cd open-managed-agents
git checkout 6d2ca70da244daabaf072609548b2c6a40c87179
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
