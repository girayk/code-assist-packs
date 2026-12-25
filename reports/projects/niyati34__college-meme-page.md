# niyati34/college-meme-page

The scan reported no problems. 12 of the 158 checks stayed open.

| | |
|---|---|
| Project | [niyati34/college-meme-page](https://github.com/niyati34/college-meme-page) |
| Commit | [`e34ff12`](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 56 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 158 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 44 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 102 | The rule does not concern this place or the installed version |
| **Total** | **158** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [niyati34__college-meme-page.csv](niyati34__college-meme-page.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [server/controllers/authController.js:7](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/authController.js#L7) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 3 | `JWT-003` | [server/middlewares/authMiddleware.js:8](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/middlewares/authMiddleware.js#L8) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-004` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 5 | `JWT-004` | [server/middlewares/authMiddleware.js:8](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/middlewares/authMiddleware.js#L8) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-009` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 7 | `JWT-010` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 8 | `JWT-013` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-014` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 10 | `JWT-016` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 11 | `JWT-017` | [server/controllers/commentController.js:44](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/controllers/commentController.js#L44) | A condition decides whether jsonwebtoken#default.verify runs |
| 12 | `MULTER-004` | [server/middlewares/multer.js:31](https://github.com/niyati34/college-meme-page/blob/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7/server/middlewares/multer.js#L31) | Cannot verify multer#default limits.fileSize |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2 | 0 | 0 | 0 | 41 |
| `react` | 18.3.1, 19.1.1 | 0 | 0 | 0 | 30 |
| `jsonwebtoken` | 9.0.2 | 0 | 8 | 11 | 5 |
| `mongoose` | 8.17.1 | 0 | 0 | 0 | 21 |
| `multer` | 2.0.2 | 0 | 15 | 1 | 0 |
| `axios` | 1.11.0 | 0 | 14 | 0 | 1 |
| `@testing-library/react` | 16.3.0 | 0 | 6 | 0 | 1 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1, 19.1.1 | 0 | 1 | 0 | 1 |
| `@testing-library/user-event` | 13.5.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **44** | **12** | **102** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 12 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 7 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 31 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 6 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 9 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 6 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 13 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 17 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/user-event` 13.5.0 (rules cover 14.x), `express` 4.21.2 (rules cover 5.x), `mongoose` 8.17.1 (rules cover 9.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@testing-library/dom`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `cloudinary`, `concurrently`, `dotenv`, `multer-storage-cloudinary`, `postcss`, `react-icons`, `react-router-dom`, `react-scripts`, `serverless-http`, `typescript`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/niyati34/college-meme-page.git
cd college-meme-page
git checkout e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
