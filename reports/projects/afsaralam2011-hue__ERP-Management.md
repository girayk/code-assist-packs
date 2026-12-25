# afsaralam2011-hue/ERP-Management

The scan reported no problems. 9 of the 75 checks stayed open.

| | |
|---|---|
| Project | [afsaralam2011-hue/ERP-Management](https://github.com/afsaralam2011-hue/ERP-Management), "React-based frontend for the Devine Water ERP Management System." |
| Commit | [`2c665a5`](https://github.com/afsaralam2011-hue/ERP-Management/tree/2c665a5f498ec79656b279cd32a1e2293dca2850) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 145 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 75 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 58 | The rule does not concern this place or the installed version |
| **Total** | **75** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [afsaralam2011-hue__ERP-Management.csv](afsaralam2011-hue__ERP-Management.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [backend/src/controllers/auth.Controller.js:41](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/controllers/auth.Controller.js#L41) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [backend/src/middleware/auth.js:15](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/middleware/auth.js#L15) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-004` | [backend/src/middleware/auth.js:15](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/middleware/auth.js#L15) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `SEQUELIZE-005` | [backend/src/config/db.config.js:6](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.config.js#L6) | Cannot verify sequelize#Sequelize operatorsAliases |
| 5 | `SEQUELIZE-005` | [backend/src/config/db.js:5](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.js#L5) | Cannot verify sequelize#Sequelize operatorsAliases |
| 6 | `SEQUELIZE-009` | [backend/src/config/db.config.js:6](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.config.js#L6) | Cannot verify sequelize#Sequelize dialect |
| 7 | `SEQUELIZE-009` | [backend/src/config/db.js:5](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.js#L5) | Cannot verify sequelize#Sequelize dialect |
| 8 | `SEQUELIZE-010` | [backend/src/config/db.config.js:6](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.config.js#L6) | Cannot verify sequelize#Sequelize timezone |
| 9 | `SEQUELIZE-010` | [backend/src/config/db.js:5](https://github.com/afsaralam2011-hue/ERP-Management/blob/2c665a5f498ec79656b279cd32a1e2293dca2850/backend/src/config/db.js#L5) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.1 | 0 | 0 | 0 | 51 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 3 | 5 |
| `sequelize` | 6.37.7 | 0 | 0 | 6 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `mysql2` | 3.16.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **8** | **9** | **58** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 16 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 32 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.1 (rules cover 5.x).
- **No matching code.** The rules for `mysql2`, `pg` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `axios`, `react`, `react-dom`, `tailwindcss`, so their rules did not run.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/plugin-proposal-private-property-in-object`, `@craco/craco`, `@fontsource/inter`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@react-pdf/renderer`, `@tailwindcss/cli`, `@tailwindcss/postcss`, `bcryptjs`, `chart.js`, `concurrently`, `cross-env`, `cssnano`, `dotenv`, `eslint-plugin-react-hooks`, `framer-motion`, `http-proxy-middleware`, `jspdf`, `jspdf-autotable`, `lucide-react`, `nodemon`, `pdf-lib`, `pg-hstore`, `postcss`, `react-chartjs-2`, `react-icons`, `react-router-dom`, `react-scripts`, `recharts`, `sequelize-cli`, `svgo`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/afsaralam2011-hue/ERP-Management.git
cd ERP-Management
git checkout 2c665a5f498ec79656b279cd32a1e2293dca2850
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
