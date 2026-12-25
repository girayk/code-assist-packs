# datasektionen/damm2

The scan reported no problems. 74 of the 267 checks stayed open.

| | |
|---|---|
| Project | [datasektionen/damm2](https://github.com/datasektionen/damm2) |
| Commit | [`cf3e689`](https://github.com/datasektionen/damm2/tree/cf3e6893bd7c61814b4a7bee9d146245a394ff86) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 138 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 267 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 179 | The code follows the rule |
| Open | 74 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **267** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [datasektionen__damm2.csv](datasektionen__damm2.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **74** | |

<details>
<summary>All 74 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [functions/api/files.ts:218](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/functions/api/files.ts#L218) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [functions/api/files.ts:235](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/functions/api/files.ts#L235) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `EXPRESS-005` | [app.ts:28](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/app.ts#L28) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [app.ts:30](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/app.ts#L30) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [app.ts:115](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/app.ts#L115) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-007` | [routes/api.ts:31](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/api.ts#L31) | Unresolved argument of express#default.Router |
| 7 | `EXPRESS-007` | [routes/api.ts:34](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/api.ts#L34) | Unresolved argument of express#default.Router |
| 8 | `EXPRESS-007` | [routes/api.ts:39](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/api.ts#L39) | Unresolved argument of express#default.Router |
| 9 | `EXPRESS-007` | [routes/events.ts:64](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L64) | A condition decides whether express#default.Router runs |
| 10 | `EXPRESS-007` | [routes/events.ts:121](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L121) | Unresolved argument of express#default.Router |
| 11 | `EXPRESS-007` | [routes/events.ts:161](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L161) | Unresolved argument of express#default.Router |
| 12 | `EXPRESS-007` | [routes/events.ts:174](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L174) | Unresolved argument of express#default.Router |
| 13 | `EXPRESS-007` | [routes/events.ts:213](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L213) | A condition decides whether express#default.Router runs |
| 14 | `EXPRESS-007` | [routes/events.ts:223](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L223) | Unresolved argument of express#default.Router |
| 15 | `EXPRESS-007` | [routes/events.ts:236](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L236) | Unresolved argument of express#default.Router |
| 16 | `EXPRESS-007` | [routes/events.ts:250](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/events.ts#L250) | Unresolved argument of express#default.Router |
| 17 | `EXPRESS-007` | [routes/files.ts:99](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L99) | Unresolved argument of express#default.Router |
| 18 | `EXPRESS-007` | [routes/files.ts:117](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L117) | Unresolved argument of express#default.Router |
| 19 | `EXPRESS-007` | [routes/files.ts:135](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L135) | Unresolved argument of express#default.Router |
| 20 | `EXPRESS-007` | [routes/files.ts:154](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L154) | Unresolved argument of express#default.Router |
| 21 | `EXPRESS-007` | [routes/files.ts:171](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L171) | Unresolved argument of express#default.Router |
| 22 | `EXPRESS-007` | [routes/files.ts:183](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L183) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-007` | [routes/files.ts:193](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L193) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-007` | [routes/files.ts:212](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L212) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-007` | [routes/files.ts:218](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L218) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-007` | [routes/files.ts:245](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L245) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-007` | [routes/files.ts:250](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L250) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-007` | [routes/patches.ts:22](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/patches.ts#L22) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-007` | [routes/patches.ts:55](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/patches.ts#L55) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-007` | [routes/patches.ts:102](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/patches.ts#L102) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-007` | [routes/patches.ts:109](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/patches.ts#L109) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-007` | [routes/persons.ts:21](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/persons.ts#L21) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-007` | [routes/persons.ts:32](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/persons.ts#L32) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-007` | [routes/persons.ts:46](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/persons.ts#L46) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-007` | [routes/storage.ts:39](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L39) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-007` | [routes/storage.ts:51](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L51) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-007` | [routes/storage.ts:64](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L64) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-007` | [routes/storage.ts:73](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L73) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-007` | [routes/storage.ts:86](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L86) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-007` | [routes/storage.ts:99](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L99) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-007` | [routes/storage.ts:112](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L112) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-007` | [routes/storage.ts:125](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L125) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-007` | [routes/storage.ts:136](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L136) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-007` | [routes/storage.ts:147](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L147) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-007` | [routes/storage.ts:159](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L159) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-007` | [routes/storage.ts:171](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L171) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-007` | [routes/storage.ts:184](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L184) | Unresolved argument of express#default.Router |
| 48 | `EXPRESS-007` | [routes/storage.ts:198](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L198) | Unresolved argument of express#default.Router |
| 49 | `EXPRESS-007` | [routes/storage.ts:214](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L214) | Unresolved argument of express#default.Router |
| 50 | `EXPRESS-007` | [routes/tags.ts:28](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/tags.ts#L28) | Unresolved argument of express#default.Router |
| 51 | `EXPRESS-007` | [routes/tags.ts:79](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/tags.ts#L79) | Unresolved argument of express#default.Router |
| 52 | `EXPRESS-007` | [routes/tags.ts:100](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/tags.ts#L100) | Unresolved argument of express#default.Router |
| 53 | `EXPRESS-007` | [routes/tags.ts:113](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/tags.ts#L113) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-014` | [app.ts:123](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/app.ts#L123) | Unresolved argument of express#default |
| 55 | `EXPRESS-021` | [app.ts:123](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/app.ts#L123) | Unresolved argument of express#default |
| 56 | `EXPRESS-022` | [routes/persons.ts:24](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/persons.ts#L24) | Unresolved argument of express#default.Router |
| 57 | `EXPRESS-022` | [routes/persons.ts:36](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/persons.ts#L36) | Unresolved argument of express#default.Router |
| 58 | `EXPRESS-022` | [routes/storage.ts:43](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L43) | Unresolved argument of express#default.Router |
| 59 | `EXPRESS-022` | [routes/storage.ts:56](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L56) | Unresolved argument of express#default.Router |
| 60 | `EXPRESS-022` | [routes/storage.ts:77](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L77) | Unresolved argument of express#default.Router |
| 61 | `EXPRESS-022` | [routes/storage.ts:91](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L91) | Unresolved argument of express#default.Router |
| 62 | `EXPRESS-022` | [routes/storage.ts:104](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L104) | Unresolved argument of express#default.Router |
| 63 | `EXPRESS-022` | [routes/storage.ts:117](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L117) | Unresolved argument of express#default.Router |
| 64 | `EXPRESS-022` | [routes/storage.ts:151](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L151) | Unresolved argument of express#default.Router |
| 65 | `EXPRESS-022` | [routes/storage.ts:163](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L163) | Unresolved argument of express#default.Router |
| 66 | `EXPRESS-022` | [routes/storage.ts:175](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L175) | Unresolved argument of express#default.Router |
| 67 | `EXPRESS-022` | [routes/storage.ts:188](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L188) | Unresolved argument of express#default.Router |
| 68 | `EXPRESS-022` | [routes/storage.ts:202](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/storage.ts#L202) | Unresolved argument of express#default.Router |
| 69 | `MULTER-004` | [routes/files.ts:24](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L24) | Cannot verify multer#default limits.fileSize |
| 70 | `MULTER-004` | [routes/files.ts:38](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/routes/files.ts#L38) | Cannot verify multer#default limits.fileSize |
| 71 | `REACT-013` | [client/src/hooks/useScreenSizeChecker.ts:15](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/client/src/hooks/useScreenSizeChecker.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-016` | [client/src/views/BagHandler/BagHandler.tsx:71](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/client/src/views/BagHandler/BagHandler.tsx#L71) | Unresolved argument of react#useEffect |
| 73 | `REACT-016` | [client/src/views/BagHandler/BagHandler.tsx:72](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/client/src/views/BagHandler/BagHandler.tsx#L72) | Unresolved argument of react#useEffect |
| 74 | `REACT-016` | [client/src/views/BoxHandler/BoxHandler.tsx:43](https://github.com/datasektionen/damm2/blob/cf3e6893bd7c61814b4a7bee9d146245a394ff86/client/src/views/BoxHandler/BoxHandler.tsx#L43) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 44 | 66 | 2 |
| `react` | 19.3.1 | 0 | 105 | 4 | 0 |
| `multer` | 2.4.0 | 0 | 15 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1152.0 | 0 | 6 | 2 | 1 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 6 | 0 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **179** | **74** | **14** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 0 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 48 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-020`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L753-L755) | 0 | 2 | 0 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 34 | 13 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 3 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 62 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x).
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@emotion/react`, `@emotion/styled`, `@formkit/auto-animate`, `@json2csv/plainjs`, `@mantine/core`, `@mantine/hooks`, `@types/chai`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/mocha`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-dom`, `chai`, `chai-http`, `cron`, `express-session`, `express-validator`, `http-status-codes`, `methone`, `mocha`, `morgan`, `openid-client`, `oxlint`, `prettier`, `prisma`, `react-data-grid`, `react-markdown`, `react-router-dom`, `sharp`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/datasektionen/damm2.git
cd damm2
git checkout cf3e6893bd7c61814b4a7bee9d146245a394ff86
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
