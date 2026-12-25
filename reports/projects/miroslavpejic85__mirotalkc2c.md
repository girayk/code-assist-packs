# miroslavpejic85/mirotalkc2c

The scan reported no problems. 16 of the 57 checks stayed open.

| | |
|---|---|
| Project | [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c), "A free WebRTC Cam-2-Cam browser-based video calls" |
| Commit | [`b20b46e`](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 57 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 34 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **57** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [miroslavpejic85__mirotalkc2c.csv](miroslavpejic85__mirotalkc2c.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [backend/server.js:240](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L240) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [backend/server.js:240](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L240) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `EXPRESS-005` | [backend/server.js:243](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L243) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [backend/server.js:311](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L311) | A condition decides whether express#default runs |
| 5 | `EXPRESS-005` | [backend/server.js:331](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L331) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [backend/server.js:346](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L346) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [backend/server.js:464](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L464) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [backend/server.js:484](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L484) | A condition decides whether express#default runs |
| 9 | `EXPRESS-010` | [backend/server.js:310](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L310) | A condition decides whether express#default runs |
| 10 | `EXPRESS-011` | [backend/server.js:310](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L310) | A condition decides whether express#default runs |
| 11 | `EXPRESS-014` | [backend/server.js:214](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L214) | Unresolved argument of express#default |
| 12 | `EXPRESS-014` | [backend/server.js:421](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L421) | Unresolved argument of express#default |
| 13 | `EXPRESS-021` | [backend/server.js:214](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L214) | Unresolved argument of express#default |
| 14 | `EXPRESS-021` | [backend/server.js:421](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L421) | Unresolved argument of express#default |
| 15 | `NODEMAILER-009` | [backend/lib/nodemailer.js:31](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/lib/nodemailer.js#L31) | Cannot verify nodemailer#default.createTransport secure |
| 16 | `SOCKETIO-005` | [backend/server.js:100](https://github.com/miroslavpejic85/mirotalkc2c/blob/b20b46e090b352a14bdc56b225d54ed1c88ff4d0/backend/server.js#L100) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 28 | 12 | 3 |
| `nodemailer` | 10.6.10 | 0 | 4 | 1 | 4 |
| `socket.io` | 4.8.4 | 0 | 2 | 1 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `@sentry/node` | 11.29.0 | 0 | 0 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **34** | **16** | **7** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-005`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-008`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@sentry/node`, `helmet` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mattermost/client`, `@ngrok/ngrok`, `colors`, `compression`, `dompurify`, `dotenv`, `express-openid-connect`, `he`, `httpolyglot`, `js-yaml`, `jsdom`, `mocha`, `node-fetch`, `prettier`, `should`, `sinon`, `swagger-ui-express`, `uuid`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/miroslavpejic85/mirotalkc2c.git
cd mirotalkc2c
git checkout b20b46e090b352a14bdc56b225d54ed1c88ff4d0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
