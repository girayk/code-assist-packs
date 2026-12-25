# neko-dream/web

The scan reported no problems. 54 of the 236 checks stayed open.

| | |
|---|---|
| Project | [neko-dream/web](https://github.com/neko-dream/web) |
| Commit | [`996fbc2`](https://github.com/neko-dream/web/tree/996fbc213ce1a31dfb97cb6067af132c921105ce) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 280 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 236 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 181 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **236** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [neko-dream__web.csv](neko-dream__web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 51 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [app/components/features/deleted-opinion-card/index.tsx:30](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/components/features/deleted-opinion-card/index.tsx#L30) | Unresolved argument of react#createElement |
| 2 | `REACT-001` | [app/components/features/opinion-card/index.tsx:72](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/components/features/opinion-card/index.tsx#L72) | Unresolved argument of react#createElement |
| 3 | `REACT-ROUTER-008` | [app/routes/\_pages.auth.signup/modules/loader.ts:14](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/modules/loader.ts#L14) | A condition decides whether react-router#redirect runs |
| 4 | `REACT-ROUTER-008` | [app/routes/\_pages.make.$session\_id.demographics/modules/loader.ts:37](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id.demographics/modules/loader.ts#L37) | A condition decides whether react-router#redirect runs |
| 5 | `VALIBOT-006` | [app/utils/checker/index.ts:6](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/utils/checker/index.ts#L6) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-006` | [tests/form-schemas.test.ts:15](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L15) | Cannot verify valibot#safeParse ~run |
| 7 | `VALIBOT-006` | [tests/form-schemas.test.ts:22](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L22) | Cannot verify valibot#safeParse ~run |
| 8 | `VALIBOT-006` | [tests/form-schemas.test.ts:32](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L32) | Cannot verify valibot#safeParse ~run |
| 9 | `VALIBOT-006` | [tests/form-schemas.test.ts:40](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L40) | Cannot verify valibot#safeParse ~run |
| 10 | `VALIBOT-006` | [tests/form-schemas.test.ts:57](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L57) | Cannot verify valibot#safeParse ~run |
| 11 | `VALIBOT-006` | [tests/form-schemas.test.ts:64](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L64) | Cannot verify valibot#safeParse ~run |
| 12 | `VALIBOT-006` | [tests/form-schemas.test.ts:71](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L71) | Cannot verify valibot#safeParse ~run |
| 13 | `VALIBOT-006` | [tests/form-schemas.test.ts:81](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L81) | Cannot verify valibot#safeParse ~run |
| 14 | `VALIBOT-006` | [tests/form-schemas.test.ts:89](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L89) | Cannot verify valibot#safeParse ~run |
| 15 | `VALIBOT-006` | [tests/form-schemas.test.ts:103](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L103) | Cannot verify valibot#safeParse ~run |
| 16 | `VALIBOT-006` | [tests/form-schemas.test.ts:105](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L105) | Cannot verify valibot#safeParse ~run |
| 17 | `VALIBOT-006` | [tests/form-schemas.test.ts:109](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L109) | Cannot verify valibot#safeParse ~run |
| 18 | `VALIBOT-006` | [tests/form-schemas.test.ts:111](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L111) | Cannot verify valibot#safeParse ~run |
| 19 | `VALIBOT-006` | [tests/form-schemas.test.ts:121](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L121) | Cannot verify valibot#safeParse ~run |
| 20 | `VALIBOT-006` | [tests/form-schemas.test.ts:127](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/tests/form-schemas.test.ts#L127) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-007` | [app/routes/\_pages.auth.signup/schemas/index.ts:19](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L19) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [app/routes/\_pages.auth.signup/schemas/index.ts:25](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L25) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L4) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:11](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L11) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [app/routes/\_pages.make.$session\_id.message/schemas/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id.message/schemas/index.ts#L4) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [app/schemas/create-opinion/index.ts:5](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/schemas/create-opinion/index.ts#L5) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [app/utils/checker/index.ts:3](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/utils/checker/index.ts#L3) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-008` | [app/routes/\_pages.auth.signup/schemas/index.ts:19](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L19) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [app/routes/\_pages.auth.signup/schemas/index.ts:25](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L25) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L4) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:11](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L11) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [app/routes/\_pages.make.$session\_id.message/schemas/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id.message/schemas/index.ts#L4) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [app/schemas/create-opinion/index.ts:5](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/schemas/create-opinion/index.ts#L5) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [app/utils/checker/index.ts:3](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/utils/checker/index.ts#L3) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-009` | [app/routes/\_pages.auth.signup/schemas/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L4) | Unresolved argument of valibot#regex |
| 36 | `VALIBOT-015` | [app/routes/\_pages.$session\_id.opinions/components/ReportModal/index.tsx:18](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.%24session_id.opinions/components/ReportModal/index.tsx#L18) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:11](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L11) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:12](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L12) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:13](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L13) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:14](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L14) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:15](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L15) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [app/routes/\_pages.auth.signup/schemas/index.ts:20](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.auth.signup/schemas/index.ts#L20) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:9](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L9) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [app/routes/\_pages.make.$session\_id.\_index/schemas/index.ts:10](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id._index/schemas/index.ts#L10) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [app/routes/\_pages.make.$session\_id.demographics/schema/index.ts:37](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id.demographics/schema/index.ts#L37) | A condition decides whether valibot#optional runs |
| 46 | `VALIBOT-015` | [app/routes/\_pages.users.me.edit/schemas/index.ts:6](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.users.me.edit/schemas/index.ts#L6) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [app/routes/\_pages.users.me.edit/schemas/index.ts:7](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.users.me.edit/schemas/index.ts#L7) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [app/routes/\_pages.users.me.edit/schemas/index.ts:8](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.users.me.edit/schemas/index.ts#L8) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [app/routes/\_pages.users.me.edit/schemas/index.ts:9](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.users.me.edit/schemas/index.ts#L9) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [app/routes/\_pages.users.me.edit/schemas/index.ts:10](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.users.me.edit/schemas/index.ts#L10) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [app/schemas/create-opinion/index.ts:4](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/schemas/create-opinion/index.ts#L4) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [app/schemas/create-opinion/index.ts:9](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/schemas/create-opinion/index.ts#L9) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [app/schemas/create-opinion/index.ts:10](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/schemas/create-opinion/index.ts#L10) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-016` | [app/routes/\_pages.make.$session\_id.demographics/schema/index.ts:41](https://github.com/neko-dream/web/blob/996fbc213ce1a31dfb97cb6067af132c921105ce/app/routes/_pages.make.%24session_id.demographics/schema/index.ts#L41) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 84 | 2 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 76 | 0 | 1 |
| `valibot` | 1.5.0 | 0 | 15 | 50 | 0 |
| `zustand` | 5.1.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `react-router` | 8.5.1 | 0 | 0 | 2 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **181** | **54** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 73 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 2 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 9 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 38 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 2 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 16 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 7 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 7 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 3 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 18 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 9 | 1 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@conform-to/react`, `@conform-to/valibot`, `@playwright/test`, `@react-router/dev`, `@react-router/fs-routes`, `@react-router/node`, `@svgr/cli`, `@svgr/plugin-jsx`, `@svgr/plugin-svgo`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-code`, `@tiptap/extension-document`, `@tiptap/extension-dropcursor`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/extension-text`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-basic-ssl`, `chart.js`, `compressorjs`, `cross-env`, `dayjs`, `gsap`, `isbot`, `lucide-react`, `motion`, `openapi-typescript`, `postcss`, `react-chartjs-2`, `react-markdown`, `react-toastify`, `simplebar-react`, `swiper`, `tailwind-merge`, `tailwind-variants`, `tiptap-extension-resize-image`, `typescript`, `wrangler`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/neko-dream/web.git
cd web
git checkout 996fbc213ce1a31dfb97cb6067af132c921105ce
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
