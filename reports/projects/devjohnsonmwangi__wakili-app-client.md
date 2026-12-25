# devjohnsonmwangi/wakili-app-client

The scan reported no problems. 20 of the 158 checks stayed open.

| | |
|---|---|
| Project | [devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client) |
| Commit | [`e33e081`](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 81 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 158 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 78 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 60 | The rule does not concern this place or the installed version |
| **Total** | **158** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [devjohnsonmwangi__wakili-app-client.csv](devjohnsonmwangi__wakili-app-client.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [src/pages/dashboard/main/Profile.tsx:82](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/pages/dashboard/main/Profile.tsx#L82) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-010` | [src/pages/dashboard/main/Profile.tsx:82](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/pages/dashboard/main/Profile.tsx#L82) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-013` | [src/pages/dashboard/main/Profile.tsx:82](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/pages/dashboard/main/Profile.tsx#L82) | A condition decides whether axios#default.post runs |
| 4 | `RTK-001` | [src/app/store.ts:57](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/app/store.ts#L57) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 5 | `RTK-009` | [src/features/Tickets/ticketslice.ts:43](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/Tickets/ticketslice.ts#L43) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 6 | `RTK-009` | [src/features/users/userSlice.ts:22](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/users/userSlice.ts#L22) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 7 | `RTK-016` | [src/features/Tickets/AllTickets.ts:23](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/Tickets/AllTickets.ts#L23) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 8 | `RTK-016` | [src/features/appointment/appointmentapi.ts:18](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/appointment/appointmentapi.ts#L18) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 9 | `RTK-016` | [src/features/branchlocation/branchlocationapi.ts:14](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/branchlocation/branchlocationapi.ts#L14) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 10 | `RTK-016` | [src/features/case/caseAPI.ts:58](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/case/caseAPI.ts#L58) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 11 | `RTK-016` | [src/features/casedocument/casedocmentapi.ts:16](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/casedocument/casedocmentapi.ts#L16) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 12 | `RTK-016` | [src/features/chatai/chataiApi.ts:12](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/chatai/chataiApi.ts#L12) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 13 | `RTK-016` | [src/features/events/eventreminder.ts:15](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/events/eventreminder.ts#L15) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 14 | `RTK-016` | [src/features/events/events.ts:30](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/events/events.ts#L30) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 15 | `RTK-016` | [src/features/events/eventss.ts:21](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/events/eventss.ts#L21) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 16 | `RTK-016` | [src/features/feedback/feedbackapi.ts:15](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/feedback/feedbackapi.ts#L15) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 17 | `RTK-016` | [src/features/login/loginAPI.ts:16](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/login/loginAPI.ts#L16) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 18 | `RTK-016` | [src/features/payment/paymentAPI.ts:22](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/payment/paymentAPI.ts#L22) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 19 | `RTK-016` | [src/features/team/teamApi.ts:5](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/team/teamApi.ts#L5) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 20 | `RTK-016` | [src/features/users/usersAPI.ts:17](https://github.com/devjohnsonmwangi/wakili-app-client/blob/e33e081035260435f8ebb920a54d23595ed02676/src/features/users/usersAPI.ts#L17) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 51 |
| `react-hook-form` | 7.53.2 | 0 | 50 | 0 | 0 |
| `@reduxjs/toolkit` | 2.3.0 | 0 | 24 | 17 | 0 |
| `@vitejs/plugin-react` | 4.3.3 | 0 | 0 | 0 | 6 |
| `axios` | 1.7.7 | 0 | 1 | 3 | 0 |
| `yup` | 1.4.0 | 0 | 3 | 0 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 3.4.15 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **78** | **20** | **60** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 23 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 25 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 2 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 2 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 2 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 2 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 14 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 14 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`YUP-001`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38) | 0 | 2 | 0 | 0 |
| [`YUP-004`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Condition.ts#L30-L34) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.3 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.15 (rules cover 4.x), `vite` 5.4.11 (rules cover 8.x).
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudinary/react`, `@cloudinary/url-gen`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/react`, `@fullcalendar/timegrid`, `@hookform/resolvers`, `@stripe/stripe-js`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `chart.js`, `daisyui`, `dayjs`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `flowbite`, `flowbite-react`, `lucide-react`, `postcss`, `react-chatbot-kit`, `react-datepicker`, `react-icons`, `react-lottie`, `react-redux`, `react-router-dom`, `recharts`, `redux-persist`, `socket.io-client`, `sonner`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/devjohnsonmwangi/wakili-app-client.git
cd wakili-app-client
git checkout e33e081035260435f8ebb920a54d23595ed02676
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
