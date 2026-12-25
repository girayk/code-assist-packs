# jokull/rvkfoodie

The scan reported no problems. 53 of the 114 checks stayed open.

| | |
|---|---|
| Project | [jokull/rvkfoodie](https://github.com/jokull/rvkfoodie) |
| Commit | [`65ae5b0`](https://github.com/jokull/rvkfoodie/tree/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 174 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 114 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 41 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **114** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jokull__rvkfoodie.csv](jokull__rvkfoodie.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/auth.ts:45](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/auth.ts#L45) | Cannot verify better-auth#betterAuth secret |
| 2 | `TQ-ROUTER-004` | [src/router.tsx:10](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/router.tsx#L10) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 3 | `TQ-ROUTER-017` | [src/routes/app.tsx:38](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.tsx#L38) | Cannot verify @tanstack/react-router#Link preload |
| 4 | `VALIBOT-007` | [src/components/venue-edit-form.tsx:20](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L20) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/components/venue-edit-form.tsx:23](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L23) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/routes/app.crm.tsx:28](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm.tsx#L28) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/routes/app.crm\_.$businessId.tsx:115](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L115) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/routes/app.crm\_.$businessId.tsx:272](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L272) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/routes/app.crm\_.$businessId.tsx:274](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L274) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/routes/app.crm\_.$businessId.tsx:657](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L657) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-008` | [src/components/venue-edit-form.tsx:20](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L20) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/components/venue-edit-form.tsx:23](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L23) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/routes/app.crm.tsx:28](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm.tsx#L28) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/routes/app.crm\_.$businessId.tsx:115](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L115) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/routes/app.crm\_.$businessId.tsx:272](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L272) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/routes/app.crm\_.$businessId.tsx:274](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L274) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/routes/app.crm\_.$businessId.tsx:657](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L657) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-009` | [src/routes/app.crm\_.$businessId.tsx:274](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L274) | Unresolved argument of valibot#regex |
| 19 | `VALIBOT-011` | [src/components/venue-edit-form.tsx:21](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L21) | Unresolved argument of valibot#picklist |
| 20 | `VALIBOT-011` | [src/routes/app.crm\_.$businessId.tsx:658](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L658) | Unresolved argument of valibot#picklist |
| 21 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:22](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L22) | Cannot verify valibot#optional ~run |
| 22 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:24](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L24) | Cannot verify valibot#optional ~run |
| 23 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:25](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L25) | Cannot verify valibot#optional ~run |
| 24 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:26](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L26) | Cannot verify valibot#optional ~run |
| 25 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:27](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L27) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:28](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L28) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:29](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L29) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:30](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L30) | Cannot verify valibot#optional ~run |
| 29 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:31](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L31) | Cannot verify valibot#optional ~run |
| 30 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:32](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L32) | Cannot verify valibot#optional ~run |
| 31 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:33](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L33) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:34](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L34) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [src/components/venue-edit-form.tsx:35](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/components/venue-edit-form.tsx#L35) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [src/routes/\_public.search.tsx:23](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/_public.search.tsx#L23) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [src/routes/app.crm.tsx:29](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm.tsx#L29) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [src/routes/app.crm.tsx:30](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm.tsx#L30) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [src/routes/app.crm.tsx:31](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm.tsx#L31) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:116](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L116) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:117](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L117) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:118](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L118) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:273](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L273) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:275](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L275) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:454](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L454) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:455](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L455) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:456](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L456) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:457](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L457) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:458](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L458) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:459](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L459) | Cannot verify valibot#optional ~run |
| 49 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:659](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L659) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:660](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L660) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:661](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L661) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/routes/app.crm\_.$businessId.tsx:662](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/app.crm_.%24businessId.tsx#L662) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-017` | [src/routes/\_public.search.tsx:23](https://github.com/jokull/rvkfoodie/blob/65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4/src/routes/_public.search.tsx#L23) | Cannot verify valibot#fallback ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.2 | 0 | 13 | 50 | 0 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 17 |
| `@tanstack/react-router` | 1.170.32 | 0 | 12 | 2 | 0 |
| `react` | 19.2.8 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.0 | 0 | 4 | 0 | 2 |
| `better-auth` | 1.7.1 | 0 | 1 | 1 | 1 |
| `kysely` | 0.29.5 | 0 | 2 | 0 | 0 |
| `graphql` | 17.0.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **41** | **53** | **20** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 17 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 9 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 7 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 7 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 6 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 0 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 32 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 7 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x).
- **No matching code.** The rules for `graphql`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0no-co/graphqlsp`, `@better-auth/kysely-adapter`, `@cloudflare/kumo`, `@cloudflare/vite-plugin`, `@formisch/react`, `@paralleldrive/cuid2`, `@phosphor-icons/react`, `@tailwindcss/vite`, `@tanstack/react-start`, `@types/leaflet`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `agent-cms`, `better-result`, `datocms-structured-text-to-html-string`, `db-result`, `drizzle-kit`, `fractional-indexing`, `gql.tada`, `kysely-d1`, `leaflet`, `qrcode`, `result-rpc`, `tsx`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jokull/rvkfoodie.git
cd rvkfoodie
git checkout 65ae5b07bf06aefe56851e07f0fa3bfddeabc7a4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
