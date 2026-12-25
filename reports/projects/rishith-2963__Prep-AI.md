# rishith-2963/Prep-AI

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [rishith-2963/Prep-AI](https://github.com/rishith-2963/Prep-AI) |
| Commit | [`22616b2`](https://github.com/rishith-2963/Prep-AI/tree/22616b21876f83e87bef3f75a7619158a073b06c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 289 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 183 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 95 | The rule does not concern this place or the installed version |
| **Total** | **289** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rishith-2963__Prep-AI.csv](rishith-2963__Prep-AI.csv).

## Findings

### 1. Warning: `CORS-002`, 1 place

| | |
|---|---|
| Rule | `CORS-002` ([source](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46)) |
| Severity | Warning |
| Library | `cors` 2.8.5 |
| Review | Confirmed by reading the code |

**Problem.** cors#default requires origin.

**Fix.** Send a concrete origin instead: set `origin` to the exact allowed origin, an array or RegExp allowlist, or a delegate that reflects an allowed request origin.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| No separate reason recorded | 2 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1128 ([src/components/RecentActivity\_old.tsx:145](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L145))
- Syntax error TS1003 ([src/components/InterviewSession\_old.tsx:234](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L234))
- Syntax error TS1381 ([src/components/InterviewSession\_old.tsx:529](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L529))
- Syntax error TS1381 ([src/components/InterviewSession\_old.tsx:531](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L531))
- Syntax error TS1382 ([src/components/InterviewSession\_old.tsx:532](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L532))
- Syntax error TS1005 ([src/components/InterviewSession\_old.tsx:534](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L534))
- Syntax error TS1109 ([src/components/InterviewSession\_old.tsx:535](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/InterviewSession_old.tsx#L535))
- Syntax error TS2657 ([src/components/RecentActivity\_old.tsx:137](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L137))
- Syntax error TS1128 ([src/components/RecentActivity\_old.tsx:144](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L144))
- Syntax error TS1109 ([src/components/RecentActivity\_old.tsx:145](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L145))
- and 18 more

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-016` | [src/components/RecentActivity\_old.tsx:19](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L19) | - |
| 2 | `REACT-018` | [src/components/RecentActivity\_old.tsx:19](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/src/components/RecentActivity_old.tsx#L19) | - |
| 3 | `SOCKETIO-002` | [interview-backend/server.js:360](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L360) | A condition decides whether socket.io#Server runs |
| 4 | `SOCKETIO-002` | [interview-backend/server.js:396](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L396) | A condition decides whether socket.io#Server runs |
| 5 | `SOCKETIO-002` | [interview-backend/server.js:403](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L403) | A condition decides whether socket.io#Server runs |
| 6 | `SOCKETIO-002` | [interview-backend/server.js:415](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L415) | A condition decides whether socket.io#Server runs |
| 7 | `SOCKETIO-002` | [interview-backend/server.js:457](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L457) | A condition decides whether socket.io#Server runs |
| 8 | `SOCKETIO-002` | [interview-backend/server.js:578](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L578) | A condition decides whether socket.io#Server runs |
| 9 | `SOCKETIO-002` | [interview-backend/server.js:683](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L683) | A condition decides whether socket.io#Server runs |
| 10 | `SOCKETIO-004` | [interview-backend/server.js:25](https://github.com/rishith-2963/Prep-AI/blob/22616b21876f83e87bef3f75a7619158a073b06c/interview-backend/server.js#L25) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 111 | 2 | 0 |
| `axios` | 1.10.0 | 0 | 49 | 0 | 17 |
| `express` | 4.21.2 | 0 | 0 | 0 | 56 |
| `socket.io` | 4.8.1 | 0 | 21 | 8 | 0 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 14 |
| `@vitejs/plugin-react` | 4.6.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.5 | 1 | 1 | 0 | 2 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 0 |
| `nodemailer` | 6.10.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **183** | **10** | **95** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 10 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 23 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 5 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 8 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 1 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 11 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 20 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 18 |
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
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 15 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 49 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 21 | 7 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.6.0 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `express` 4.21.2 (rules cover 5.x), `helmet` 7.2.0 (rules cover 9.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `nodemailer` 6.10.1 (rules cover 10.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 5.4.19 (rules cover 8.x).
- **No matching code.** The rules for `jsonwebtoken`, `pg` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `axios`, `cors`, `date-fns`, `express`, `helmet`, `jsonwebtoken`, `multer`, `nodemailer`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@andresaya/edge-tts`, `@eslint/js`, `@monaco-editor/react`, `@types/file-saver`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `autoprefixer`, `bcryptjs`, `child_process`, `clsx`, `concurrently`, `csv-parser`, `docx`, `dotenv`, `edge-tts`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `express-validator`, `file-saver`, `fs-extra`, `globals`, `html2canvas`, `html2pdf.js`, `jspdf`, `lucide-react`, `monaco-editor`, `node-cron`, `nodemon`, `postcss`, `react-hot-toast`, `react-markdown`, `react-router-dom`, `react-syntax-highlighter`, `react-to-print`, `recharts`, `socket.io-client`, `terser`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rishith-2963/Prep-AI.git
cd Prep-AI
git checkout 22616b21876f83e87bef3f75a7619158a073b06c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
