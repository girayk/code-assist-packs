# jokull/blog

The scan reported no problems. 57 of the 163 checks stayed open.

| | |
|---|---|
| Project | [jokull/blog](https://github.com/jokull/blog) |
| Commit | [`dd1ce1c`](https://github.com/jokull/blog/tree/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 171 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 163 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 99 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **163** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jokull__blog.csv](jokull__blog.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-ROUTER-004` | [src/router.tsx:5](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/router.tsx#L5) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 2 | `TQ-ROUTER-008` | [auth.ts:19](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/auth.ts#L19) | A condition decides whether @tanstack/react-router#redirect runs |
| 3 | `TQ-ROUTER-008` | [src/routes/kitty.index.tsx:18](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/routes/kitty.index.tsx#L18) | A condition decides whether @tanstack/react-router#redirect runs |
| 4 | `TQ-ROUTER-008` | [src/routes/kitty.index.tsx:22](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/routes/kitty.index.tsx#L22) | A condition decides whether @tanstack/react-router#redirect runs |
| 5 | `TQ-ROUTER-017` | [src/lib/navigation.tsx:21](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/lib/navigation.tsx#L21) | Cannot verify @tanstack/react-router#Link preload |
| 6 | `VALIBOT-006` | [cli/blog.ts:190](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/blog.ts#L190) | Cannot verify valibot#safeParse ~run |
| 7 | `VALIBOT-006` | [lib/cli-token.ts:63](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/cli-token.ts#L63) | Cannot verify valibot#safeParse ~run |
| 8 | `VALIBOT-006` | [src/kitty/lib/theme-parser.ts:57](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L57) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-007` | [src/blog/schemas.ts:21](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L21) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/blog/schemas.ts:29](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L29) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/blog/schemas.ts:42](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L42) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/blog/schemas.ts:50](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L50) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/blog/schemas.ts:57](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L57) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/blog/schemas.ts:68](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L68) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/blog/schemas.ts:93](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L93) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/kitty/schemas.ts:20](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/schemas.ts#L20) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/kitty/schemas.ts:27](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/schemas.ts#L27) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-008` | [src/blog/schemas.ts:21](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L21) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [src/blog/schemas.ts:29](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L29) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [src/blog/schemas.ts:42](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L42) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [src/blog/schemas.ts:50](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L50) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [src/blog/schemas.ts:57](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L57) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [src/blog/schemas.ts:68](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L68) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [src/blog/schemas.ts:93](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L93) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [src/kitty/schemas.ts:20](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/schemas.ts#L20) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/kitty/schemas.ts:27](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/schemas.ts#L27) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-009` | [src/blog/schemas.ts:26](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L26) | Unresolved argument of valibot#regex |
| 28 | `VALIBOT-009` | [src/blog/schemas.ts:47](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L47) | Unresolved argument of valibot#regex |
| 29 | `VALIBOT-009` | [src/blog/schemas.ts:95](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/blog/schemas.ts#L95) | Unresolved argument of valibot#regex |
| 30 | `VALIBOT-015` | [app/(default)/\_components/albums.tsx:11](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/app/%28default%29/_components/albums.tsx#L11) | Cannot verify valibot#array ~run |
| 31 | `VALIBOT-015` | [app/(default)/\_components/shows.tsx:11](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/app/%28default%29/_components/shows.tsx#L11) | Cannot verify valibot#array ~run |
| 32 | `VALIBOT-015` | [cli/auth.ts:72](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L72) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [cli/auth.ts:73](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L73) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [cli/auth.ts:74](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L74) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [cli/auth.ts:75](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L75) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [cli/auth.ts:76](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L76) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [cli/auth.ts:77](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/cli/auth.ts#L77) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [lib/github.ts:13](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/github.ts#L13) | Cannot verify valibot#nullable ~run |
| 39 | `VALIBOT-015` | [lib/github.ts:16](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/github.ts#L16) | Cannot verify valibot#nullable ~run |
| 40 | `VALIBOT-015` | [lib/onedollarstats.ts:25](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L25) | Cannot verify valibot#array ~run |
| 41 | `VALIBOT-015` | [lib/onedollarstats.ts:27](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L27) | Cannot verify valibot#array ~run |
| 42 | `VALIBOT-015` | [lib/onedollarstats.ts:28](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L28) | Cannot verify valibot#array ~run |
| 43 | `VALIBOT-015` | [lib/onedollarstats.ts:32](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L32) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [lib/onedollarstats.ts:33](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L33) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [lib/onedollarstats.ts:34](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L34) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [lib/onedollarstats.ts:35](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L35) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [lib/onedollarstats.ts:36](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L36) | Cannot verify valibot#record ~run |
| 48 | `VALIBOT-015` | [lib/onedollarstats.ts:38](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L38) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [lib/onedollarstats.ts:38](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L38) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [lib/onedollarstats.ts:39](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L39) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [lib/onedollarstats.ts:41](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/lib/onedollarstats.ts#L41) | Cannot verify valibot#record ~run |
| 52 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:39](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L39) | Cannot verify valibot#array ~run |
| 53 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:43](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L43) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:44](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L44) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:45](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L45) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:46](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L46) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/kitty/lib/theme-parser.ts:47](https://github.com/jokull/blog/blob/dd1ce1c34248ee9f3fca7e1e706a80ec7d336566/src/kitty/lib/theme-parser.ts#L47) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.2 | 0 | 37 | 52 | 0 |
| `react` | 19.2.8 | 0 | 50 | 0 | 0 |
| `@tanstack/react-router` | 1.170.18 | 0 | 7 | 5 | 0 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 4 | 0 | 2 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 5 |
| `kysely` | 0.29.4 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **99** | **57** | **7** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 5 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 12 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 3 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 9 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 9 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 15 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 4 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 28 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 17 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@formisch/react`, `@headlessui/react`, `@heroicons/react`, `@monaco-editor/react`, `@tailwindcss/vite`, `@tanstack/highlight`, `@tanstack/markdown`, `@tanstack/react-pacer`, `@tanstack/react-start`, `@types/bun`, `@types/d3-array`, `@types/d3-interpolate`, `@types/d3-sankey`, `@types/d3-scale`, `@types/d3-shape`, `@types/mdx`, `@types/react`, `@types/react-dom`, `@types/rss`, `@vitejs/plugin-rsc`, `arctic`, `better-result`, `cf`, `clsx`, `culori`, `d3-array`, `d3-interpolate`, `d3-sankey`, `d3-scale`, `d3-shape`, `db-result`, `diff`, `drizzle-kit`, `iron-session`, `knip`, `kysely-d1`, `lefthook`, `monaco-editor`, `motion`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `postcss`, `react-aria-components`, `react-error-boundary`, `react-server-dom-webpack`, `recharts`, `remark-gfm`, `remeda`, `result-rpc`, `rss`, `safe-mdx`, `shiki`, `tailwind-merge`, `tailwind-variants`, `tailwindcss-react-aria-components`, `takumi-js`, `temporal-polyfill`, `tw-animate-css`, `typescript`, `typescript-language-server`, `usehooks-ts`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jokull/blog.git
cd blog
git checkout dd1ce1c34248ee9f3fca7e1e706a80ec7d336566
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
