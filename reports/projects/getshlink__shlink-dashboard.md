# getshlink/shlink-dashboard

The scan reported no problems. 19 of the 89 checks stayed open.

| | |
|---|---|
| Project | [getshlink/shlink-dashboard](https://github.com/getshlink/shlink-dashboard) |
| Commit | [`4964a89`](https://github.com/getshlink/shlink-dashboard/tree/4964a89282701c610a92af6d5f74eb8413f36b7a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 164 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 89 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 70 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **89** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [getshlink__shlink-dashboard.csv](getshlink__shlink-dashboard.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server.ts:32](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/server.ts#L32) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-010` | [server.ts:30](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/server.ts#L30) | A condition decides whether express#default runs |
| 3 | `EXPRESS-011` | [server.ts:30](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/server.ts#L30) | A condition decides whether express#default runs |
| 4 | `EXPRESS-019` | [server.ts:32](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/server.ts#L32) | A condition decides whether express#default.static runs |
| 5 | `EXPRESS-022` | [server.ts:39](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/server.ts#L39) | Unresolved argument of express#default |
| 6 | `MIKRO-004` | [app/middleware/fork-em-middleware.server.ts:7](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/middleware/fork-em-middleware.server.ts#L7) | Unresolved argument of @mikro-orm/core#RequestContext.create |
| 7 | `MIKRO-010` | [app/db/db.server.ts:6](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/db/db.server.ts#L6) | Cannot verify @mikro-orm/core#MikroORM driver |
| 8 | `MIKRO-011` | [app/db/db.server.ts:6](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/db/db.server.ts#L6) | Cannot verify @mikro-orm/core#MikroORM dbName, clientUrl |
| 9 | `REACT-ROUTER-008` | [app/auth/auth-helper.server.ts:31](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/auth/auth-helper.server.ts#L31) | Unresolved argument of react-router#redirect |
| 10 | `REACT-ROUTER-008` | [app/auth/auth-helper.server.ts:48](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/auth/auth-helper.server.ts#L48) | A condition decides whether react-router#redirect runs |
| 11 | `REACT-ROUTER-009` | [app/root.tsx:33](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/root.tsx#L33) | Unresolved argument of react-router#data |
| 12 | `REACT-ROUTER-009` | [app/routes/change-password.tsx:34](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/routes/change-password.tsx#L34) | Unresolved argument of react-router#data |
| 13 | `REACT-ROUTER-009` | [app/routes/profile/profile.tsx:32](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/app/routes/profile/profile.tsx#L32) | Unresolved argument of react-router#data |
| 14 | `VITE-REACT-002` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |
| 15 | `VITE-REACT-003` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |
| 16 | `VITE-REACT-004` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |
| 17 | `VITE-REACT-005` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |
| 18 | `VITE-REACT-006` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |
| 19 | `VITE-REACT-007` | [vite.config.ts:11](https://github.com/getshlink/shlink-dashboard/blob/4964a89282701c610a92af6d5f74eb8413f36b7a/vite.config.ts#L11) | A condition decides whether @vitejs/plugin-react#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 29 | 0 | 0 |
| `react` | 19.3.1 | 0 | 28 | 0 | 0 |
| `react-router` | 8.5.4 | 0 | 8 | 5 | 0 |
| `@mikro-orm/core` | 7.2.14 | 0 | 4 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 0 | 6 | 0 |
| `express` | 5.3.0 | 0 | 1 | 5 | 0 |
| `@mikro-orm/postgresql` | 7.2.14 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **70** | **19** | **0** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 1 | 0 |
| [`MIKRO-004`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/RequestContext.ts#L21-L33) | 0 | 0 | 1 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 4 | 0 | 0 |
| [`MIKRO-010`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 1 | 0 |
| [`MIKRO-011`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 8 | 2 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 0 | 3 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@mikro-orm/postgresql`, `pg`, `playwright`, `react-dom`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@mikro-orm/cli`, `@mikro-orm/mariadb`, `@mikro-orm/migrations`, `@mikro-orm/mssql`, `@mikro-orm/mysql`, `@mikro-orm/sqlite`, `@react-router/dev`, `@react-router/express`, `@react-router/node`, `@shlinkio/eslint-config-js-coding-standard`, `@shlinkio/shlink-frontend-kit`, `@shlinkio/shlink-js-sdk`, `@shlinkio/shlink-web-component`, `@tailwindcss/vite`, `@total-typescript/shoehorn`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `adm-zip`, `argon2`, `axe-core`, `bottlejs`, `chalk`, `isbot`, `libsql`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-external-link`, `remix-auth`, `tsx`, `typescript`, `unplugin-strip-exports`, `vitest-browser-react`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/getshlink/shlink-dashboard.git
cd shlink-dashboard
git checkout 4964a89282701c610a92af6d5f74eb8413f36b7a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
