# koii-network/koii-node

The scan reported no problems. 24 of the 755 checks stayed open.

| | |
|---|---|
| Project | [koii-network/koii-node](https://github.com/koii-network/koii-node), "Koii Node" |
| Commit | [`7f16bb9`](https://github.com/koii-network/koii-node/tree/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 1,255 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 755 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 108 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 623 | The rule does not concern this place or the installed version |
| **Total** | **755** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [koii-network__koii-node.csv](koii-network__koii-node.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/main/controllers/aws/fetchS3FolderContents.ts:32](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/aws/fetchS3FolderContents.ts#L32) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [src/main/controllers/aws/fetchS3FolderContents.ts:48](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/aws/fetchS3FolderContents.ts#L48) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [src/main/controllers/aws/fetchS3FolderContents.ts:48](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/aws/fetchS3FolderContents.ts#L48) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `AXIOS-005` | [src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx:81](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx#L81) | Cannot verify axios#default baseUrl, withXsrfToken |
| 5 | `AXIOS-006` | [src/main/controllers/fetchFromIPFSOrArweave.ts:15](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/fetchFromIPFSOrArweave.ts#L15) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 6 | `AXIOS-006` | [src/renderer/services/faucetService.ts:16](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/services/faucetService.ts#L16) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 7 | `AXIOS-007` | [src/main/controllers/taskVariables/flows/claude-flow.ts:394](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/claude-flow.ts#L394) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 8 | `AXIOS-007` | [src/main/controllers/taskVariables/flows/gemini-flow.ts:105](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/gemini-flow.ts#L105) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 9 | `AXIOS-007` | [src/main/controllers/taskVariables/flows/github-flow.ts:242](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L242) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 10 | `AXIOS-007` | [src/main/controllers/taskVariables/flows/github-flow.ts:381](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L381) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 11 | `AXIOS-008` | [src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx:81](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx#L81) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 12 | `AXIOS-009` | [src/main/controllers/fetchFromIPFSOrArweave.ts:15](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/fetchFromIPFSOrArweave.ts#L15) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 13 | `AXIOS-009` | [src/renderer/services/faucetService.ts:16](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/services/faucetService.ts#L16) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 14 | `AXIOS-010` | [src/main/controllers/taskVariables/flows/claude-flow.ts:394](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/claude-flow.ts#L394) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 15 | `AXIOS-010` | [src/main/controllers/taskVariables/flows/gemini-flow.ts:105](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/gemini-flow.ts#L105) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 16 | `AXIOS-010` | [src/main/controllers/taskVariables/flows/github-flow.ts:242](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L242) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 17 | `AXIOS-010` | [src/main/controllers/taskVariables/flows/github-flow.ts:381](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L381) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 18 | `AXIOS-011` | [src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx:81](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/features/tasks/components/TaskSettings/AutoGenerateVariable.tsx#L81) | Cannot verify axios#default validateStatus |
| 19 | `AXIOS-012` | [src/main/controllers/fetchFromIPFSOrArweave.ts:15](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/fetchFromIPFSOrArweave.ts#L15) | Cannot verify axios#default.get validateStatus |
| 20 | `AXIOS-012` | [src/renderer/services/faucetService.ts:16](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/renderer/services/faucetService.ts#L16) | Cannot verify axios#default.get validateStatus |
| 21 | `AXIOS-013` | [src/main/controllers/taskVariables/flows/claude-flow.ts:394](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/claude-flow.ts#L394) | Cannot verify axios#default.post validateStatus |
| 22 | `AXIOS-013` | [src/main/controllers/taskVariables/flows/gemini-flow.ts:105](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/gemini-flow.ts#L105) | Cannot verify axios#default.post validateStatus |
| 23 | `AXIOS-013` | [src/main/controllers/taskVariables/flows/github-flow.ts:242](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L242) | Cannot verify axios#default.post validateStatus |
| 24 | `AXIOS-013` | [src/main/controllers/taskVariables/flows/github-flow.ts:381](https://github.com/koii-network/koii-node/blob/7f16bb96508e2d200ab9eb1a419e0d47b04d5f81/src/main/controllers/taskVariables/flows/github-flow.ts#L381) | Cannot verify axios#default.post validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.2.0 | 0 | 0 | 0 | 471 |
| `@testing-library/react` | 13.4.0 | 0 | 0 | 0 | 98 |
| `axios` | 1.7.3 | 0 | 34 | 21 | 24 |
| `@testing-library/user-event` | 14.4.3 | 0 | 71 | 0 | 0 |
| `date-fns` | 2.30.0 | 0 | 0 | 0 | 24 |
| `@aws-sdk/client-s3` | 3.502.0 | 0 | 3 | 3 | 1 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `zustand` | 4.4.7 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **108** | **24** | **623** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 19 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 4 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 2 | 7 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 4 | 4 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 9 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 4 | 4 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 5 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 0 | 7 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 0 | 11 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 15 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 9 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 9 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 82 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 100 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 256 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 30 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 30 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 6 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 30 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 30 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 11 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 19 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 11 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 13.4.0 (rules cover 16.x), `date-fns` 2.30.0 (rules cover 4.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `tailwindcss` 3.3.0 (rules cover 4.x), `zustand` 4.4.7 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser`, `jsonwebtoken` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 171 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@_koii/koii-styleguide`, `@_koii/orca-node`, `@_koii/sdk`, `@_koii/web3.js`, `@aptabase/electron`, `@cspell/eslint-plugin`, `@ebay/nice-modal-react`, `@electron/notarize`, `@electron/rebuild`, `@formkit/auto-animate`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@headlessui/react`, `@koii-network/koii-localtunnel-client`, `@koii-network/task-node`, `@metamask/browser-passworder`, `@novemberfiveco/lottie-react-light`, `@pmmmwh/react-refresh-webpack-plugin`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-tooltip`, `@solana/buffer-layout`, `@solana/spl-token`, `@svgr/webpack`, `@teamsupercell/typings-for-css-modules-loader`, `@testing-library/jest-dom`, `@total-typescript/ts-reset`, `@types/app-root-dir`, `@types/bcryptjs`, `@types/circular-dependency-plugin`, `@types/cookie-parser`, `@types/cors`, `@types/dompurify`, `@types/electron-store`, `@types/express-http-proxy`, `@types/jest`, `@types/jsonwebtoken`, `@types/levelup`, `@types/lodash`, `@types/node`, `@types/puppeteer`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/react-test-renderer`, `@types/terser-webpack-plugin`, `@types/uuid`, `@types/webpack-bundle-analyzer`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uiw/react-markdown-preview`, `acme-client`, `app-root-dir`, `arweave`, `autoprefixer`, `aws-sdk`, `bcryptjs`, `bip39`, `browserslist-config-erb`, `bs58`, `buffer`, `buffer-layout`, `chalk`, `circular-dependency-plugin`, `clsx`, `concurrently`, `core-js`, `cron`, `cross-env`, `crypto-browserify`, `crypto-random-string`, `css-loader`, `css-minimizer-webpack-plugin`, `detect-port`, `dompurify`, `dotenv`, `ed25519-hd-key`, `electron`, `electron-builder`, `electron-debug`, `electron-devtools-installer`, `electron-log`, `electron-squirrel-startup`, `electron-store`, `electron-updater`, `electronmon`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-erb`, `eslint-import-resolver-typescript`, `eslint-import-resolver-webpack`, `eslint-plugin-compat`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jsx-a11y`, `eslint-plugin-promise`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `express-http-proxy`, `file-loader`, `fork-ts-checker-webpack-plugin`, `framer-motion`, `html-webpack-plugin`, `husky`, `identity-obj-proxy`, `is-ipfs`, `jest`, `jest-canvas-mock`, `jest-environment-jsdom`, `jest-environment-node`, `jotai`, `lint-staged`, `lodash`, `mini-css-extract-plugin`, `miragejs`, `mqtt`, `node-fetch`, `node-watch`, `postcss`, `postcss-loader`, `prettier`, `puppeteer`, `puppeteer-chromium-resolver`, `puppeteer-real-browser`, `qrcode.react`, `react-confetti`, `react-countup`, `react-dropzone`, `react-ga4`, `react-hot-toast`, `react-infinite-scroll-component`, `react-intersection-observer`, `react-pin-input`, `react-query`, `react-refresh`, `react-router-dom`, `react-syntax-highlighter`, `react-test-renderer`, `read-last-lines`, `rimraf`, `rotating-file-stream`, `sass`, `sass-loader`, `shell-env`, `stream-browserify`, `style-loader`, `sudo-prompt`, `tailwind-merge`, `terser-webpack-plugin`, `ts-jest`, `ts-loader`, `ts-node`, `ts-node-dev`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `tweetnacl`, `tweetnacl-util`, `typescript`, `url-loader`, `uuid`, `web3.storage`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpack-dev-server`, `webpack-merge`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/koii-network/koii-node.git
cd koii-node
git checkout 7f16bb96508e2d200ab9eb1a419e0d47b04d5f81
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
