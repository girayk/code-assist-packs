# heronlancellot/W3RECYCLE

The scan reported no problems. 6 of the 173 checks stayed open.

| | |
|---|---|
| Project | [heronlancellot/W3RECYCLE](https://github.com/heronlancellot/W3RECYCLE), "A repo for boilerplate code for testing, deploying, and shipping chainlink solidity code." |
| Commit | [`42f1638`](https://github.com/heronlancellot/W3RECYCLE/tree/42f163852b8505eb5c47e42f0d626dc96df7340f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 216 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 173 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 140 | The rule does not concern this place or the installed version |
| **Total** | **173** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [heronlancellot__W3RECYCLE.csv](heronlancellot__W3RECYCLE.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [frontend/src/utils/IpfsUtils.tsx:121](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L121) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [frontend/src/utils/IpfsUtils.tsx:141](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L141) | Cannot verify axios#default baseUrl, withXsrfToken |
| 3 | `AXIOS-008` | [frontend/src/utils/IpfsUtils.tsx:121](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L121) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 4 | `AXIOS-008` | [frontend/src/utils/IpfsUtils.tsx:141](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L141) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 5 | `AXIOS-011` | [frontend/src/utils/IpfsUtils.tsx:121](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L121) | Cannot verify axios#default validateStatus |
| 6 | `AXIOS-011` | [frontend/src/utils/IpfsUtils.tsx:141](https://github.com/heronlancellot/W3RECYCLE/blob/42f163852b8505eb5c47e42f0d626dc96df7340f/frontend/src/utils/IpfsUtils.tsx#L141) | Cannot verify axios#default validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 17.0.2 | 0 | 0 | 0 | 115 |
| `react-hook-form` | 7.43.9 | 0 | 21 | 0 | 0 |
| `axios` | 1.3.4 | 0 | 6 | 6 | 2 |
| `multer` | 1.4.5-lts.1 | 0 | 0 | 0 | 8 |
| `express` | 4.18.2 | 0 | 0 | 0 | 7 |
| `date-fns` | 2.28.0 | 0 | 0 | 0 | 4 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `react-dom` | 17.0.2 | 0 | 0 | 0 | 1 |
| `react-router` | 6.3.0 | 0 | 0 | 0 | 1 |
| `mongoose` | 6.7.2 | 0 | 0 | 0 | 0 |
| `yup` | 1.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **27** | **6** | **140** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 2 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 4 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 3 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 31 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 8 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 35 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 38 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 2.28.0 (rules cover 4.x), `express` 4.18.2 (rules cover 5.x), `mongoose` 6.7.2 (rules cover 9.x), `multer` 1.4.5-lts.1 (rules cover 2.x), `react` 17.0.2 (rules cover 19.x), `react-dom` 17.0.2 (rules cover 19.x), `react-router` 6.3.0 (rules cover 8.x).
- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 81 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0xsequence/sstore2`, `@chainlink/contracts`, `@emotion/react`, `@emotion/styled`, `@ethersproject/abi`, `@ethersproject/providers`, `@hookform/resolvers`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@mui/styles`, `@mui/x-date-pickers`, `@nomicfoundation/hardhat-chai-matchers`, `@nomicfoundation/hardhat-network-helpers`, `@nomicfoundation/hardhat-toolbox`, `@nomiclabs/hardhat-ethers`, `@nomiclabs/hardhat-etherscan`, `@openzeppelin/contracts`, `@openzeppelin/contracts-upgradeable`, `@sentry/react`, `@tokenbound/sdk-ethers`, `@typechain/ethers-v5`, `@typechain/hardhat`, `@types/react`, `@types/react-dom`, `@types/react-swipeable-views`, `@types/react-swipeable-views-utils`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `alchemy-sdk`, `apexcharts`, `axios-retry`, `body-parser`, `chai`, `clsx`, `dayjs`, `dotenv`, `eslint`, `eslint-config-airbnb-typescript`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `ethers`, `express-fileupload`, `hardhat`, `hardhat-gas-reporter`, `history`, `husky`, `ipfs-http-client`, `lint-staged`, `lodash`, `nodemon`, `nprogress`, `numeral`, `path`, `pinata-ipfs-http-client`, `prettier`, `prettier-plugin-solidity`, `prop-types`, `react-apexcharts`, `react-custom-scrollbars-2`, `react-dropzone`, `react-helmet-async`, `react-icons`, `react-number-format`, `react-router-dom`, `react-scripts`, `react-swipeable-views`, `solhint`, `solhint-plugin-prettier`, `solidity-coverage`, `stylis`, `stylis-plugin-rtl`, `swr`, `typechain`, `typescript`, `wagmi`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/heronlancellot/W3RECYCLE.git
cd W3RECYCLE
git checkout 42f163852b8505eb5c47e42f0d626dc96df7340f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
