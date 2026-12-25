# yupiicct-cmyk/yupied-aula

The scan reported no problems. 48 of the 333 checks stayed open.

| | |
|---|---|
| Project | [yupiicct-cmyk/yupied-aula](https://github.com/yupiicct-cmyk/yupied-aula) |
| Commit | [`8de32c9`](https://github.com/yupiicct-cmyk/yupied-aula/tree/8de32c9d15e414ab49b7a16abedfcc5df4697912) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 333 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 285 | The code follows the rule |
| Open | 48 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **333** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yupiicct-cmyk__yupied-aula.csv](yupiicct-cmyk__yupied-aula.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **48** | |

<details>
<summary>All 48 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-I18NEXT-001` | [app/root.tsx:48](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/root.tsx#L48) | Cannot verify react-i18next#I18nextProvider i18n |
| 2 | `REACT-ROUTER-008` | [app/routes/api/preferences.ts:36](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/api/preferences.ts#L36) | A condition decides whether react-router#redirect runs |
| 3 | `REACT-ROUTER-008` | [app/routes/app/activities/edit.tsx:69](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/activities/edit.tsx#L69) | A condition decides whether react-router#redirect runs |
| 4 | `REACT-ROUTER-008` | [app/routes/app/activities/list.tsx:47](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/activities/list.tsx#L47) | Unresolved argument of react-router#redirect |
| 5 | `REACT-ROUTER-008` | [app/routes/app/admin/index.tsx:75](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/admin/index.tsx#L75) | Unresolved argument of react-router#redirect |
| 6 | `REACT-ROUTER-008` | [app/routes/app/assessments/edit.tsx:54](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/assessments/edit.tsx#L54) | A condition decides whether react-router#redirect runs |
| 7 | `REACT-ROUTER-008` | [app/routes/app/assessments/list.tsx:50](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/assessments/list.tsx#L50) | Unresolved argument of react-router#redirect |
| 8 | `REACT-ROUTER-008` | [app/routes/app/assessments/view.tsx:20](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/assessments/view.tsx#L20) | A condition decides whether react-router#redirect runs |
| 9 | `REACT-ROUTER-008` | [app/routes/app/courses/list.tsx:59](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/courses/list.tsx#L59) | Unresolved argument of react-router#redirect |
| 10 | `REACT-ROUTER-008` | [app/routes/app/dashboard.tsx:25](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/dashboard.tsx#L25) | A condition decides whether react-router#redirect runs |
| 11 | `REACT-ROUTER-008` | [app/routes/app/lessons/edit.tsx:69](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/lessons/edit.tsx#L69) | A condition decides whether react-router#redirect runs |
| 12 | `REACT-ROUTER-008` | [app/routes/app/lessons/list.tsx:44](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/lessons/list.tsx#L44) | Unresolved argument of react-router#redirect |
| 13 | `REACT-ROUTER-008` | [app/routes/app/messages/list.tsx:48](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/messages/list.tsx#L48) | Unresolved argument of react-router#redirect |
| 14 | `REACT-ROUTER-008` | [app/routes/app/modules.tsx:69](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/modules.tsx#L69) | A condition decides whether react-router#redirect runs |
| 15 | `REACT-ROUTER-008` | [app/routes/auth/callback.tsx:11](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/callback.tsx#L11) | A condition decides whether react-router#redirect runs |
| 16 | `REACT-ROUTER-008` | [app/routes/auth/callback.tsx:14](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/callback.tsx#L14) | A condition decides whether react-router#redirect runs |
| 17 | `REACT-ROUTER-008` | [app/routes/auth/callback.tsx:15](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/callback.tsx#L15) | Unresolved argument of react-router#redirect |
| 18 | `REACT-ROUTER-008` | [app/routes/auth/confirm.tsx:18](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/confirm.tsx#L18) | A condition decides whether react-router#redirect runs |
| 19 | `REACT-ROUTER-008` | [app/routes/auth/confirm.tsx:23](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/confirm.tsx#L23) | A condition decides whether react-router#redirect runs |
| 20 | `REACT-ROUTER-008` | [app/routes/auth/login.tsx:63](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L63) | A condition decides whether react-router#redirect runs |
| 21 | `REACT-ROUTER-008` | [app/routes/auth/login.tsx:74](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L74) | Unresolved argument of react-router#redirect |
| 22 | `REACT-ROUTER-008` | [app/routes/country/change.tsx:13](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/country/change.tsx#L13) | Unresolved argument of react-router#redirect |
| 23 | `REACT-ROUTER-008` | [app/routes/country/entry.tsx:18](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/country/entry.tsx#L18) | Unresolved argument of react-router#redirect |
| 24 | `REACT-ROUTER-008` | [app/routes/index.tsx:7](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/index.tsx#L7) | Unresolved argument of react-router#redirect |
| 25 | `REACT-ROUTER-008` | [app/services/auth.server.ts:94](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/auth.server.ts#L94) | A condition decides whether react-router#redirect runs |
| 26 | `REACT-ROUTER-008` | [app/services/auth.server.ts:98](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/auth.server.ts#L98) | A condition decides whether react-router#redirect runs |
| 27 | `REACT-ROUTER-008` | [app/services/auth.server.ts:101](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/auth.server.ts#L101) | A condition decides whether react-router#redirect runs |
| 28 | `REACT-ROUTER-009` | [app/routes/api/preferences.ts:28](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/api/preferences.ts#L28) | A condition decides whether react-router#data runs |
| 29 | `REACT-ROUTER-009` | [app/routes/api/preferences.ts:33](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/api/preferences.ts#L33) | A condition decides whether react-router#data runs |
| 30 | `REACT-ROUTER-009` | [app/routes/api/preferences.ts:42](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/api/preferences.ts#L42) | A condition decides whether react-router#data runs |
| 31 | `REACT-ROUTER-009` | [app/routes/auth/forgot-password.tsx:22](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/forgot-password.tsx#L22) | A condition decides whether react-router#data runs |
| 32 | `REACT-ROUTER-009` | [app/routes/auth/login.tsx:29](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L29) | Unresolved argument of react-router#data |
| 33 | `REACT-ROUTER-009` | [app/routes/auth/login.tsx:52](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L52) | A condition decides whether react-router#data runs |
| 34 | `REACT-ROUTER-009` | [app/routes/auth/login.tsx:62](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L62) | A condition decides whether react-router#data runs |
| 35 | `REACT-ROUTER-009` | [app/routes/auth/login.tsx:67](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L67) | A condition decides whether react-router#data runs |
| 36 | `REACT-ROUTER-009` | [app/routes/auth/login.tsx:72](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/login.tsx#L72) | A condition decides whether react-router#data runs |
| 37 | `REACT-ROUTER-009` | [app/routes/auth/reset-password.tsx:27](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/reset-password.tsx#L27) | A condition decides whether react-router#data runs |
| 38 | `REACT-ROUTER-009` | [app/routes/auth/reset-password.tsx:30](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/auth/reset-password.tsx#L30) | A condition decides whether react-router#data runs |
| 39 | `SUPABASE-002` | [app/services/students.server.ts:25](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/students.server.ts#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 40 | `SUPABASE-002` | [app/services/supabase/admin.server.ts:13](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/supabase/admin.server.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 41 | `SUPABASE-002` | [scripts/create-admin.mjs:18](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/scripts/create-admin.mjs#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 42 | `SUPABASE-003` | [app/services/students.server.ts:25](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/students.server.ts#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 43 | `SUPABASE-003` | [app/services/supabase/admin.server.ts:13](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/services/supabase/admin.server.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 44 | `SUPABASE-003` | [scripts/create-admin.mjs:18](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/scripts/create-admin.mjs#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 45 | `ZOD-056` | [app/routes/app/assessments/list.tsx:48](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/assessments/list.tsx#L48) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 46 | `ZOD-056` | [app/routes/app/attendance.tsx:65](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/attendance.tsx#L65) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 47 | `ZOD-056` | [app/routes/app/library.tsx:73](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/library.tsx#L73) | A condition decides whether zod#z.string runs |
| 48 | `ZOD-056` | [app/routes/app/library.tsx:76](https://github.com/yupiicct-cmyk/yupied-aula/blob/8de32c9d15e414ab49b7a16abedfcc5df4697912/app/routes/app/library.tsx#L76) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 161 | 4 | 0 |
| `react-router` | 8.5.2 | 0 | 25 | 37 | 0 |
| `react-i18next` | 18.0.2 | 0 | 59 | 1 | 0 |
| `react` | 19.3.1 | 0 | 30 | 0 | 0 |
| `@supabase/supabase-js` | 2.119.1 | 0 | 4 | 6 | 0 |
| `i18next` | 27.2.1 | 0 | 2 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 1 | 0 | 0 |
| `@tanstack/react-query` | 5.108.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **285** | **48** | **0** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 58 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 8 | 26 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 15 | 11 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 3 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 25 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 105 | 4 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@tanstack/react-query`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@hookform/resolvers`, `@react-router/dev`, `@supabase/ssr`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `aws4fetch`, `class-variance-authority`, `clsx`, `cross-env`, `isbot`, `jsdom`, `lucide-react`, `read-excel-file`, `recharts`, `tailwind-merge`, `typescript`, `wrangler`, `write-excel-file`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yupiicct-cmyk/yupied-aula.git
cd yupied-aula
git checkout 8de32c9d15e414ab49b7a16abedfcc5df4697912
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
