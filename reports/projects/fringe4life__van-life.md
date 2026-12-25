# fringe4life/van-life

The scan reported no problems. 72 of the 319 checks stayed open.

| | |
|---|---|
| Project | [fringe4life/van-life](https://github.com/fringe4life/van-life) |
| Commit | [`bd87304`](https://github.com/fringe4life/van-life/tree/bd873042cd2deea85b7c4e274eabc13d8666cb69) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 465 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 319 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 207 | The code follows the rule |
| Open | 72 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 40 | The rule does not concern this place or the installed version |
| **Total** | **319** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fringe4life__van-life.csv](fringe4life__van-life.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 66 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **72** | |

<details>
<summary>All 72 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [app/lib/auth.server.ts:15](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/lib/auth.server.ts#L15) | Cannot verify better-auth/minimal#betterAuth secret |
| 2 | `REACT-006` | [app/theme/theme.ts:37](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/theme/theme.ts#L37) | Unresolved argument of react#use |
| 3 | `REACT-007` | [app/features/host/components/money-timeline/lazy-money-timeline.tsx:37](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/components/money-timeline/lazy-money-timeline.tsx#L37) | A condition decides whether react#lazy runs |
| 4 | `REACT-009` | [app/pagination/components/pagination-offset-transition.tsx:95](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/pagination/components/pagination-offset-transition.tsx#L95) | A condition decides whether react#startTransition runs |
| 5 | `REACT-ROUTER-008` | [app/middleware/functions/auth-middleware.ts:20](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/middleware/functions/auth-middleware.ts#L20) | A condition decides whether react-router#redirect runs |
| 6 | `REACT-ROUTER-008` | [app/routes/auth/login.tsx:48](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/auth/login.tsx#L48) | A condition decides whether react-router#redirect runs |
| 7 | `REACT-ROUTER-008` | [app/routes/auth/login.tsx:107](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/auth/login.tsx#L107) | Unresolved argument of react-router#replace |
| 8 | `REACT-ROUTER-008` | [app/routes/auth/sign-out.ts:36](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/auth/sign-out.ts#L36) | Unresolved argument of react-router#replace |
| 9 | `REACT-ROUTER-008` | [app/routes/auth/sign-up.tsx:45](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/auth/sign-up.tsx#L45) | Unresolved argument of react-router#redirect |
| 10 | `REACT-ROUTER-008` | [app/routes/host/host.tsx:109](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/host/host.tsx#L109) | A condition decides whether react-router#redirect runs |
| 11 | `REACT-ROUTER-008` | [app/routes/host/rentals/rental-detail.tsx:104](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/host/rentals/rental-detail.tsx#L104) | Unresolved argument of react-router#redirect |
| 12 | `REACT-ROUTER-008` | [app/routes/host/rentals/return-rental.tsx:129](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/host/rentals/return-rental.tsx#L129) | Unresolved argument of react-router#redirect |
| 13 | `REACT-ROUTER-009` | [app/features/vans/photos-ingest.server.ts:65](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/photos-ingest.server.ts#L65) | A condition decides whether react-router#data runs |
| 14 | `REACT-ROUTER-010` | [app/components/outcome-state/outcome-state.test.tsx:17](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/components/outcome-state/outcome-state.test.tsx#L17) | Cannot verify react-router#RouterProvider router |
| 15 | `REACT-ROUTER-010` | [app/features/host/components/van-form.test.tsx:30](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/components/van-form.test.tsx#L30) | Cannot verify react-router#RouterProvider router |
| 16 | `REACT-ROUTER-010` | [app/navigation/components/theme-toggle.test.tsx:40](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/navigation/components/theme-toggle.test.tsx#L40) | Cannot verify react-router#RouterProvider router |
| 17 | `REACT-ROUTER-010` | [app/routes/public/van-detail.test.tsx:112](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/public/van-detail.test.tsx#L112) | Cannot verify react-router#RouterProvider router |
| 18 | `VALIBOT-006` | [app/dal/guards/parse-brand.ts:8](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/guards/parse-brand.ts#L8) | Cannot verify valibot#safeParse ~run |
| 19 | `VALIBOT-006` | [app/features/host/schema.server.ts:69](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L69) | Cannot verify valibot#is ~run |
| 20 | `VALIBOT-006` | [app/features/host/schema.server.ts:73](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L73) | Cannot verify valibot#is ~run |
| 21 | `VALIBOT-006` | [app/routes/host/host-vans.tsx:183](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/host/host-vans.tsx#L183) | Cannot verify valibot#is ~run |
| 22 | `VALIBOT-006` | [app/routes/host/vans/host-van-detail-matches.ts:17](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/routes/host/vans/host-van-detail-matches.ts#L17) | Cannot verify valibot#is ~run |
| 23 | `VALIBOT-006` | [app/utils/errors/parse-schema.ts:23](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.ts#L23) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-007` | [app/dal/brand-schemas/photo-key.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/brand-schemas/photo-key.ts#L14) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [app/dal/brand-schemas/van-slug.ts:9](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/brand-schemas/van-slug.ts#L9) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [app/dal/uuid-v7.ts:8](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/uuid-v7.ts#L8) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [app/dal/uuid-v7.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/uuid-v7.ts#L14) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [app/features/auth/schema.server.ts:16](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L16) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [app/features/auth/schema.server.ts:26](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L26) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [app/features/auth/schema.server.ts:35](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L35) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [app/features/auth/schema.server.ts:38](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L38) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [app/features/auth/schema.server.ts:39](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L39) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [app/features/host/schema.server.ts:27](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L27) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [app/features/host/schema.server.ts:41](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L41) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [app/features/vans/schema.ts:25](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L25) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [app/features/vans/schema.ts:37](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L37) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [app/features/vans/schema.ts:38](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L38) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [app/features/vans/schema.ts:46](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L46) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [app/features/vans/schema.ts:56](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L56) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [app/utils/errors/parse-schema.test.ts:7](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L7) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [app/utils/errors/parse-schema.test.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L14) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [app/utils/errors/parse-schema.test.ts:22](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L22) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-008` | [app/dal/brand-schemas/photo-key.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/brand-schemas/photo-key.ts#L14) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [app/dal/brand-schemas/van-slug.ts:9](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/brand-schemas/van-slug.ts#L9) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [app/dal/uuid-v7.ts:8](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/uuid-v7.ts#L8) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [app/dal/uuid-v7.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/uuid-v7.ts#L14) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [app/features/auth/schema.server.ts:16](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L16) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [app/features/auth/schema.server.ts:26](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L26) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [app/features/auth/schema.server.ts:35](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L35) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [app/features/auth/schema.server.ts:38](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L38) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [app/features/auth/schema.server.ts:39](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/auth/schema.server.ts#L39) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [app/features/host/schema.server.ts:27](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L27) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [app/features/host/schema.server.ts:41](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L41) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [app/features/vans/schema.ts:25](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L25) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [app/features/vans/schema.ts:37](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L37) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [app/features/vans/schema.ts:38](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L38) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [app/features/vans/schema.ts:46](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L46) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [app/features/vans/schema.ts:56](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L56) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [app/utils/errors/parse-schema.test.ts:7](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L7) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-008` | [app/utils/errors/parse-schema.test.ts:14](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L14) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [app/utils/errors/parse-schema.test.ts:22](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L22) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-009` | [app/dal/brand-schemas/van-slug.ts:11](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/brand-schemas/van-slug.ts#L11) | Unresolved argument of valibot#regex |
| 63 | `VALIBOT-009` | [app/dal/uuid-v7.ts:10](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/dal/uuid-v7.ts#L10) | Unresolved argument of valibot#regex |
| 64 | `VALIBOT-009` | [app/features/vans/schema.ts:51](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L51) | Unresolved argument of valibot#regex |
| 65 | `VALIBOT-011` | [app/features/host/schema.server.ts:64](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L64) | Unresolved argument of valibot#picklist |
| 66 | `VALIBOT-011` | [app/features/host/schema.server.ts:65](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/host/schema.server.ts#L65) | Unresolved argument of valibot#picklist |
| 67 | `VALIBOT-011` | [app/features/vans/schema.ts:29](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L29) | Unresolved argument of valibot#picklist |
| 68 | `VALIBOT-011` | [app/features/vans/schema.ts:65](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L65) | Unresolved argument of valibot#picklist |
| 69 | `VALIBOT-015` | [app/features/vans/schema.ts:39](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L39) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [app/features/vans/schema.ts:65](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L65) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [app/features/vans/schema.ts:65](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/features/vans/schema.ts#L65) | Cannot verify valibot#nullable ~run |
| 72 | `VALIBOT-015` | [app/utils/errors/parse-schema.test.ts:12](https://github.com/fringe4life/van-life/blob/bd873042cd2deea85b7c4e274eabc13d8666cb69/app/utils/errors/parse-schema.test.ts#L12) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 95 | 0 | 31 |
| `valibot` | 1.6.0 | 0 | 26 | 55 | 0 |
| `react-router` | 8.5.5 | 0 | 40 | 13 | 0 |
| `react` | 19.3.1 | 0 | 22 | 3 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 20 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 8 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **207** | **72** | **40** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 8 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 7 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 1 | 8 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 24 | 1 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 4 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 29 | 0 | 2 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 31 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 2 | 0 | 29 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 31 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 4 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 3 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 3 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 3 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 3 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 6 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 19 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 19 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 1 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 10 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 4 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 13 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@acusti/vite-plugin-react-compiler`, `@better-auth/drizzle-adapter`, `@biomejs/biome`, `@chartlite/core`, `@chartlite/react`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@forge42/seo-tools`, `@happy-dom/global-registrator`, `@pandacss/dev`, `@pandacss/mcp`, `@pandacss/preset-base`, `@pandacss/preset-panda`, `@pandacss/vite`, `@react-router/dev`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@varlock/bitwarden-plugin`, `@varlock/cloudflare-integration`, `@vitejs/devtools`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite`, `cf`, `drizzle-kit`, `fallow`, `fallow-type-aware`, `husky`, `invokers-polyfill`, `isbot`, `lint-staged`, `nuqs`, `react-doctor`, `rolldown`, `typescript`, `ultracite`, `uuidv7`, `varlock`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fringe4life/van-life.git
cd van-life
git checkout bd873042cd2deea85b7c4e274eabc13d8666cb69
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
