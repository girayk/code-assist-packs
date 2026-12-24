# ImJustNon/Erika-Bot-Project

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [ImJustNon/Erika-Bot-Project](https://github.com/ImJustNon/Erika-Bot-Project) |
| Commit | [`cc4f6c8`](https://github.com/ImJustNon/Erika-Bot-Project/tree/cc4f6c83e2cb996bc0d6e42957f929acfddad225) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 584 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 170 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 128 | The rule does not concern this place or the installed version |
| **Total** | **170** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ImJustNon__Erika-Bot-Project.csv](ImJustNon__Erika-Bot-Project.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MYSQL2-007`, 1 place

| | |
|---|---|
| Rule | `MYSQL2-007` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21)) |
| Severity | Warning |
| Library | `mysql2` 3.6.0 |
| Review | Not reviewed |

**Problem.** A connection acquired with await pool.getConnection() must be released with connection.release(); a leaked handle exhausts the pool.

**Fix.** Release the connection in a finally block: const conn = await pool.getConnection(); try { ... } finally { conn.release(); }.

<details>
<summary>The place</summary>

- [database/mysql\_connection.js:7](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/database/mysql_connection.js#L7)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [app/public/libs/socket.io/lib/index.ts:278](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io/lib/index.ts#L278) | Cannot verify cors#default origin |
| 2 | `CORS-003` | [app/public/libs/socket.io/lib/index.ts:278](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io/lib/index.ts#L278) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 3 | `MYSQL2-002` | [database/mysql\_connection.js:4](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/database/mysql_connection.js#L4) | Cannot verify mysql2/promise#default.createPool ssl |
| 4 | `MYSQL2-003` | [database/mysql\_connection.js:4](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/database/mysql_connection.js#L4) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 5 | `MYSQL2-007` | [database/mysql\_connection.js:20](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/database/mysql_connection.js#L20) | Unresolved chain completion for mysql2/promise#default.createPool.getConnection |
| 6 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:33](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L33) | Unresolved argument of socket.io#Server |
| 7 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:50](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L50) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:59](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L59) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:61](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L61) | Unresolved argument of socket.io#Server |
| 10 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:71](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L71) | Unresolved argument of socket.io#Server |
| 11 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:75](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L75) | Unresolved argument of socket.io#Server |
| 12 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:79](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L79) | Unresolved argument of socket.io#Server |
| 13 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:80](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L80) | Unresolved argument of socket.io#Server |
| 14 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:81](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L81) | Unresolved argument of socket.io#Server |
| 15 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:82](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L82) | Unresolved argument of socket.io#Server |
| 16 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:83](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L83) | Unresolved argument of socket.io#Server |
| 17 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:88](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L88) | Unresolved argument of socket.io#Server |
| 18 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:94](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L94) | Unresolved argument of socket.io#Server |
| 19 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:99](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L99) | Unresolved argument of socket.io#Server |
| 20 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:107](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L107) | Unresolved argument of socket.io#Server |
| 21 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:118](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L118) | Unresolved argument of socket.io#Server |
| 22 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:123](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L123) | Unresolved argument of socket.io#Server |
| 23 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:131](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L131) | Unresolved argument of socket.io#Server |
| 24 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:150](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L150) | Unresolved argument of socket.io#Server |
| 25 | `SOCKETIO-002` | [app/public/libs/socket.io-client/test/support/server.ts:156](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/socket.io-client/test/support/server.ts#L156) | Unresolved argument of socket.io#Server |
| 26 | `VUE-005` | [app/public/libs/swiper/playground/vue/main.js:6](https://github.com/ImJustNon/Erika-Bot-Project/blob/cc4f6c83e2cb996bc0d6e42957f929acfddad225/app/public/libs/swiper/playground/vue/main.js#L6) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.2.3 | 0 | 0 | 0 | 63 |
| `express` | 4.18.1, 4.18.2 | 0 | 0 | 0 | 30 |
| `socket.io` | 4.7.0, 4.7.2 | 0 | 4 | 20 | 0 |
| `react` | 18.2.0 | 0 | 0 | 0 | 17 |
| `axios` | 1.5.0 | 0 | 6 | 0 | 2 |
| `multer` | 1.4.4 | 0 | 0 | 0 | 8 |
| `cors` | 2.8.5 | 0 | 1 | 2 | 2 |
| `vue` | 3.3.4 | 0 | 4 | 1 | 0 |
| `mysql2` | 3.6.0 | 1 | 0 | 3 | 0 |
| `@testing-library/react` | 14.0.0 | 0 | 0 | 0 | 3 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 2 |
| `vite` | 4.3.9 | 0 | 0 | 0 | 1 |
| `@testing-library/user-event` | 14.4.3 | 0 | 0 | 0 | 0 |
| `mongoose` | 7.4.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **15** | **26** | **128** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 9 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 12 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 1 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 1 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 5 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 5 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 0 | 20 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 2 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 14 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 29 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 14 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 5 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 14.0.0 (rules cover 16.x), `express` 4.18.1, 4.18.2 (rules cover 5.x), `mongoose` 7.4.5 (rules cover 9.x), `multer` 1.4.4 (rules cover 2.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `supertest` 6.2.3 (rules cover 7.x), `tailwindcss` 3.3.3 (rules cover 4.x), `vite` 4.3.9 (rules cover 8.x).
- **No matching code.** The rules for `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `axios`, `express`, `ioredis`, `passport`, `pg`, `react`, `react-dom`, `redis`, `rxjs`, `sequelize`, `socket.io`, `vue`, so their rules did not run.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 198 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@babel/cli`, `@babel/core`, `@babel/eslint-parser`, `@babel/plugin-transform-object-assign`, `@babel/preset-env`, `@babel/preset-react`, `@babel/register`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fails-components/webtransport`, `@release-it/conventional-changelog`, `@rollup/plugin-alias`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-multi-entry`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@sinonjs/fake-timers`, `@socket.io/component-emitter`, `@socket.io/postgres-adapter`, `@socket.io/redis-adapter`, `@socket.io/sticky`, `@testing-library/jest-dom`, `@types/chai`, `@types/jasmine`, `@types/mocha`, `@types/node`, `@types/react`, `@types/sinonjs__fake-timers`, `@types/uuid`, `@vitejs/plugin-vue`, `@vue/cli-plugin-babel`, `@vue/cli-plugin-eslint`, `@vue/cli-service`, `@wdio/cli`, `@wdio/local-runner`, `@wdio/mocha-framework`, `@wdio/sauce-service`, `@wdio/spec-reporter`, `abortcontroller-polyfill`, `accepts`, `all-contributors-cli`, `auto-changelog`, `autoprefixer`, `babel-eslint`, `babel-loader`, `babel-preset-es2015`, `babel-preset-expo`, `base64-arraybuffer`, `base64id`, `better-sqlite3`, `body-parser`, `bufferutil`, `captcha-canvas`, `chai`, `chalk`, `clean-css`, `codelyzer`, `component-emitter`, `concurrently`, `connect-mongodb-session`, `conventional-changelog-cli`, `core-js`, `coveralls`, `cross-env`, `debug`, `dev-null`, `discord.js`, `dotenv`, `dtslint`, `ejs`, `elapsed-time-logger`, `engine.io`, `engine.io-client`, `es6-promise`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-vue`, `exec-sh`, `expect.js`, `expo`, `express-session`, `express-useragent`, `follow-redirects`, `form-data`, `formdata-node`, `formidable`, `fs-extra`, `get-stream`, `globby`, `gulp`, `gzip-size`, `handlebars`, `has-cors`, `http`, `husky`, `inquirer`, `istanbul-instrumenter-loader`, `jasmine-core`, `jasmine-spec-reporter`, `joi`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-firefox-launcher`, `karma-jasmine`, `karma-jasmine-ajax`, `karma-jasmine-html-reporter`, `karma-rollup-preprocessor`, `karma-safari-launcher`, `karma-sauce-launcher`, `karma-sinon`, `karma-sourcemap-loader`, `kazagumo`, `kazagumo-deezer`, `kazagumo-nico`, `kazagumo-spotify`, `less`, `minimist`, `mocha`, `moment`, `moment-duration-format`, `morgan`, `ms`, `node-tweet-stream`, `nodemon`, `npm-run-all`, `nyc`, `os`, `passport-local`, `path`, `pg-hstore`, `postcss`, `prettier`, `pretty-bytes`, `protractor`, `proxy-from-env`, `randomcolor`, `react-native`, `react-native-web`, `react-scripts`, `release-it`, `rimraf`, `rollup`, `rollup-plugin-auto-external`, `rollup-plugin-bundle-size`, `rollup-plugin-terser`, `schemapack`, `shoukaku`, `sinon`, `socket.io-adapter`, `socket.io-client-v2`, `socket.io-json-parser`, `socket.io-msgpack-parser`, `socket.io-parser`, `socket.io-redis`, `ssr-window`, `stream-throttle`, `string-replace-async`, `superagent`, `systeminformation`, `terser`, `terser-webpack-plugin`, `text-blob-builder`, `ts-loader`, `ts-node`, `tsd`, `tslib`, `tslint`, `typescript`, `uWebSockets.js`, `utf-8-validate`, `uuid`, `uuidv4`, `vue-template-compiler`, `webpack`, `webpack-cli`, `ws`, `ytdl-core`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ImJustNon/Erika-Bot-Project.git
cd Erika-Bot-Project
git checkout cc4f6c83e2cb996bc0d6e42957f929acfddad225
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
