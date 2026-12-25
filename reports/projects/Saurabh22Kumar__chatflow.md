# Saurabh22Kumar/chatflow

The scan reported no problems. 3 of the 39 checks stayed open.

| | |
|---|---|
| Project | [Saurabh22Kumar/chatflow](https://github.com/Saurabh22Kumar/chatflow), "Modern full-stack real-time chat application built with MERN stack" |
| Commit | [`c6d3f3a`](https://github.com/Saurabh22Kumar/chatflow/tree/c6d3f3a92a4eb610f691d0ffa29edf18587502d6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 76 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 39 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **39** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Saurabh22Kumar__chatflow.csv](Saurabh22Kumar__chatflow.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [api/auth/index.js:8](https://github.com/Saurabh22Kumar/chatflow/blob/c6d3f3a92a4eb610f691d0ffa29edf18587502d6/api/auth/index.js#L8) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [api/index.js:10](https://github.com/Saurabh22Kumar/chatflow/blob/c6d3f3a92a4eb610f691d0ffa29edf18587502d6/api/index.js#L10) | Cannot verify cors#default origin |
| 3 | `CORS-002` | [api/messages/index.js:8](https://github.com/Saurabh22Kumar/chatflow/blob/c6d3f3a92a4eb610f691d0ffa29edf18587502d6/api/messages/index.js#L8) | Cannot verify cors#default origin |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2 | 0 | 0 | 0 | 27 |
| `cors` | 2.8.5 | 0 | 3 | 3 | 0 |
| `mongoose` | 6.13.8 | 0 | 0 | 0 | 6 |
| `socket.io` | 4.8.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **3** | **33** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 3 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 13 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 9 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `mongoose` 6.13.8 (rules cover 9.x).
- **No matching code.** The rules for `socket.io` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `axios`, `cors`, `express`, `mongoose`, `multer`, `nodemailer`, `react`, `react-dom`, `resend`, `socket.io`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@craco/craco`, `@multiavatar/multiavatar`, `@testing-library/jest-dom`, `bcrypt`, `buffer`, `crypto`, `crypto-browserify`, `dotenv`, `emoji-picker-react`, `mongodb`, `nodemon`, `path-browserify`, `process`, `react-icons`, `react-router-dom`, `react-scripts`, `react-toastify`, `simple-peer`, `socket.io-client`, `stream-browserify`, `styled-components`, `util`, `uuid`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Saurabh22Kumar/chatflow.git
cd chatflow
git checkout c6d3f3a92a4eb610f691d0ffa29edf18587502d6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
