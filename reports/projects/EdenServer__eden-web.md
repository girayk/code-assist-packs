# EdenServer/eden-web

The scan reported no problems. 15 of the 131 checks stayed open.

| | |
|---|---|
| Project | [EdenServer/eden-web](https://github.com/EdenServer/eden-web), "Online tools for use with the Eden game server." |
| Commit | [`fedf6fe`](https://github.com/EdenServer/eden-web/tree/fedf6fe2174249253bf392b76d094e6ac4465b05) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 86 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 131 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 59 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 57 | The rule does not concern this place or the installed version |
| **Total** | **131** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EdenServer__eden-web.csv](EdenServer__eden-web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [api/v1/accounts.js:101](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/accounts.js#L101) | A condition decides whether axios#default runs |
| 2 | `AXIOS-008` | [api/v1/accounts.js:101](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/accounts.js#L101) | A condition decides whether axios#default runs |
| 3 | `AXIOS-011` | [api/v1/accounts.js:101](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/accounts.js#L101) | A condition decides whether axios#default runs |
| 4 | `EXPRESS-005` | [index.ts:31](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/index.ts#L31) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-014` | [index.ts:33](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/index.ts#L33) | Unresolved argument of express#default |
| 6 | `EXPRESS-021` | [index.ts:33](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/index.ts#L33) | Unresolved argument of express#default |
| 7 | `JWT-001` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 8 | `JWT-002` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 9 | `JWT-003` | [api/v1/accounts.js:21](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/accounts.js#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-006` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 11 | `JWT-007` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-008` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 13 | `JWT-011` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 14 | `JWT-012` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |
| 15 | `JWT-015` | [api/v1/utils/accounts.js:40](https://github.com/EdenServer/eden-web/blob/fedf6fe2174249253bf392b76d094e6ac4465b05/api/v1/utils/accounts.js#L40) | A condition decides whether jsonwebtoken#default.sign runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 48 | 3 | 3 |
| `react` | 16.9.0 | 0 | 0 | 0 | 43 |
| `jsonwebtoken` | 9.0.3 | 0 | 5 | 9 | 2 |
| `axios` | 0.21.4, 1.4.0 | 0 | 4 | 3 | 6 |
| `react-dom` | 16.9.0 | 0 | 0 | 0 | 3 |
| `mysql2` | 3.23.3 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **59** | **15** | **57** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 0 | 0 | 1 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 0 | 1 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 18 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 26 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 19 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 22 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-006`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `axios` 0.21.4 (rules cover 1.x), `react` 16.9.0 (rules cover 19.x), `react-dom` 16.9.0 (rules cover 19.x).
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fortawesome/fontawesome-svg-core`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@reach/router`, `@types/express`, `@types/mysql2`, `@types/node`, `@types/react-responsive`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `antd`, `argon2`, `body-parser`, `bootstrap`, `cross-env`, `discord.js`, `eslint`, `eslint-config-airbnb`, `eslint-config-prettier`, `eslint-plugin-flowtype`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `express-rate-limit`, `http-proxy-middleware`, `jest`, `jest-puppeteer`, `jest-util`, `lightenv`, `move-cli`, `npm-run-all`, `parse-md`, `portscanner`, `prettier`, `prop-types`, `puppeteer`, `react-bootstrap`, `react-markdown`, `react-responsive`, `react-scripts`, `reaptcha`, `rimraf`, `sass`, `semantic-ui-react`, `ts-jest`, `ts-node`, `ts-node-dev`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EdenServer/eden-web.git
cd eden-web
git checkout fedf6fe2174249253bf392b76d094e6ac4465b05
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
