# aon082910/AoNarr

The scan reported no problems. 32 of the 7,412 checks stayed open.

| | |
|---|---|
| Project | [aon082910/AoNarr](https://github.com/aon082910/AoNarr) |
| Commit | [`5ea94d4`](https://github.com/aon082910/AoNarr/tree/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 832 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,412 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,085 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,295 | The rule does not concern this place or the installed version |
| **Total** | **7,412** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aon082910__AoNarr.csv.gz](aon082910__AoNarr.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [server/src/services/remoteBackup.ts:46](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/services/remoteBackup.ts#L46) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [server/src/services/remoteBackup.ts:58](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/services/remoteBackup.ts#L58) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 3 | `AWS-S3-004` | [server/src/services/remoteBackup.ts:84](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/services/remoteBackup.ts#L84) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [server/src/services/remoteBackup.ts:46](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/services/remoteBackup.ts#L46) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [server/src/services/remoteBackup.ts:84](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/services/remoteBackup.ts#L84) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 6 | `CORS-002` | [server/src/app.ts:324](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/app.ts#L324) | Cannot verify cors#default origin |
| 7 | `CORS-003` | [server/src/app.ts:324](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/app.ts#L324) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 8 | `MULTER-004` | [server/src/routes/authRoutes.ts:49](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/routes/authRoutes.ts#L49) | Cannot verify multer#default limits.fileSize |
| 9 | `MULTER-004` | [server/src/routes/media.ts:99](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/routes/media.ts#L99) | Cannot verify multer#default limits.fileSize |
| 10 | `MULTER-004` | [server/src/routes/mediaServerWebhook.ts:12](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/src/routes/mediaServerWebhook.ts#L12) | Cannot verify multer#default limits.fileSize |
| 11 | `SUPERTEST-001` | [server/tests/authPasskeys.test.ts:553](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/authPasskeys.test.ts#L553) | Unresolved argument of supertest#default |
| 12 | `SUPERTEST-001` | [server/tests/autoTagRulesApi.test.ts:176](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L176) | Unresolved argument of supertest#default |
| 13 | `SUPERTEST-001` | [server/tests/autoTagRulesApi.test.ts:195](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L195) | Unresolved argument of supertest#default |
| 14 | `SUPERTEST-001` | [server/tests/autoTagRulesApi.test.ts:276](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L276) | Unresolved argument of supertest#default |
| 15 | `SUPERTEST-001` | [server/tests/autoTagRulesApi.test.ts:313](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L313) | Unresolved argument of supertest#default |
| 16 | `SUPERTEST-001` | [server/tests/importListsRoute.test.ts:140](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/importListsRoute.test.ts#L140) | Unresolved argument of supertest#default |
| 17 | `SUPERTEST-001` | [server/tests/indexerRolesAndTags.test.ts:31](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/indexerRolesAndTags.test.ts#L31) | Unresolved argument of supertest#default |
| 18 | `SUPERTEST-001` | [server/tests/metadataProfiles.test.ts:145](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/metadataProfiles.test.ts#L145) | Unresolved argument of supertest#default |
| 19 | `SUPERTEST-001` | [server/tests/openapiCoverage.test.ts:279](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/openapiCoverage.test.ts#L279) | Unresolved argument of supertest#default |
| 20 | `SUPERTEST-001` | [server/tests/openapiCoverage.test.ts:294](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/openapiCoverage.test.ts#L294) | Unresolved argument of supertest#default |
| 21 | `SUPERTEST-001` | [server/tests/starrApi.test.ts:25](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrApi.test.ts#L25) | Unresolved argument of supertest#default |
| 22 | `SUPERTEST-001` | [server/tests/starrApi.test.ts:62](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrApi.test.ts#L62) | Unresolved argument of supertest#default |
| 23 | `SUPERTEST-001` | [server/tests/starrApi.test.ts:693](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrApi.test.ts#L693) | Unresolved argument of supertest#default |
| 24 | `SUPERTEST-001` | [server/tests/starrLive30g4.test.ts:30](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrLive30g4.test.ts#L30) | Unresolved argument of supertest#default |
| 25 | `SUPERTEST-001` | [server/tests/starrLive30g5.test.ts:56](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrLive30g5.test.ts#L56) | Unresolved argument of supertest#default |
| 26 | `SUPERTEST-007` | [server/tests/authPasskeys.test.ts:553](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/authPasskeys.test.ts#L553) | Unresolved argument of supertest#default |
| 27 | `SUPERTEST-007` | [server/tests/autoTagRulesApi.test.ts:176](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L176) | Unresolved argument of supertest#default |
| 28 | `SUPERTEST-007` | [server/tests/autoTagRulesApi.test.ts:195](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L195) | Unresolved argument of supertest#default |
| 29 | `SUPERTEST-007` | [server/tests/autoTagRulesApi.test.ts:276](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L276) | Unresolved argument of supertest#default |
| 30 | `SUPERTEST-007` | [server/tests/autoTagRulesApi.test.ts:313](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/autoTagRulesApi.test.ts#L313) | Unresolved argument of supertest#default |
| 31 | `SUPERTEST-007` | [server/tests/importListsRoute.test.ts:140](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/importListsRoute.test.ts#L140) | Unresolved argument of supertest#default |
| 32 | `SUPERTEST-007` | [server/tests/starrApi.test.ts:62](https://github.com/aon082910/AoNarr/blob/5ea94d4fea28bf0d6f8f43f001fb43e236cb842a/server/tests/starrApi.test.ts#L62) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 5,012 | 22 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1,271 |
| `express` | 4.22.3 | 0 | 0 | 0 | 559 |
| `react` | 18.3.1 | 0 | 0 | 0 | 437 |
| `zod` | 4.4.3 | 0 | 51 | 0 | 0 |
| `multer` | 2.4.0 | 0 | 21 | 3 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@aws-sdk/client-s3` | 3.1111.0 | 0 | 1 | 5 | 1 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,085** | **32** | **2,295** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 100 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 3 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 451 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 3 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 3 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 3 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 3 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 3 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 3 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 1 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 3 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 47 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 1 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 182 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 9 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 194 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,173 | 15 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,651 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,173 | 7 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 15 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 190 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 712 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 5 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 257 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 107 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 47 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `express` 4.22.3 (rules cover 5.x), `helmet` 8.3.0 (rules cover 9.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@types/adm-zip`, `@types/better-sqlite3`, `@types/cors`, `@types/express`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/pdf-parse`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/web-push`, `@types/xml2js`, `adm-zip`, `axe-core`, `better-sqlite3`, `cheerio`, `cron-parser`, `node-cron`, `node-id3`, `pdf-parse`, `playwright-core`, `qrcode.react`, `react-router-dom`, `socks`, `swagger-ui-dist`, `tsx`, `typescript`, `undici`, `web-push`, `xml2js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aon082910/AoNarr.git
cd AoNarr
git checkout 5ea94d4fea28bf0d6f8f43f001fb43e236cb842a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
