# Inkloom-art/inkloom

The scan reported no problems. 28 of the 399 checks stayed open.

| | |
|---|---|
| Project | [Inkloom-art/inkloom](https://github.com/Inkloom-art/inkloom) |
| Commit | [`0674a15`](https://github.com/Inkloom-art/inkloom/tree/0674a155abd0258f33c1d85334c7f59f8d423f7a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 263 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 399 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 355 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **399** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Inkloom-art__inkloom.csv](Inkloom-art__inkloom.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [packages/core/src/auth/auth.ts:129](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/packages/core/src/auth/auth.ts#L129) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-008` | [scripts/gate-summary.ts:135](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/scripts/gate-summary.ts#L135) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `DRIZZLE-008` | [scripts/restore-drill.ts:384](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/scripts/restore-drill.ts#L384) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [scripts/restore-verify.ts:250](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/scripts/restore-verify.ts#L250) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [scripts/security-acceptance.ts:773](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/scripts/security-acceptance.ts#L773) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `PG-001` | [e2e/global-teardown.ts:58](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L58) | A condition decides whether pg#default.Client runs |
| 7 | `PG-001` | [e2e/global-teardown.ts:67](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L67) | A condition decides whether pg#default.Client runs |
| 8 | `PG-004` | [e2e/browser-sessions.spec.ts:29](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/browser-sessions.spec.ts#L29) | Unresolved condition argument of pg#default.Client |
| 9 | `PG-004` | [e2e/global-teardown.ts:58](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L58) | A condition decides whether pg#default.Client runs |
| 10 | `PG-004` | [e2e/global-teardown.ts:67](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L67) | A condition decides whether pg#default.Client runs |
| 11 | `PG-006` | [e2e/browser-sessions.spec.ts:29](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/browser-sessions.spec.ts#L29) | Unresolved argument of pg#default.Client |
| 12 | `PG-006` | [e2e/global-teardown.ts:58](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L58) | A condition decides whether pg#default.Client runs |
| 13 | `PG-006` | [e2e/global-teardown.ts:67](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L67) | A condition decides whether pg#default.Client runs |
| 14 | `PG-008` | [e2e/browser-sessions.spec.ts:29](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/browser-sessions.spec.ts#L29) | Cannot verify pg#default.Client text |
| 15 | `PG-008` | [e2e/global-teardown.ts:58](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L58) | A condition decides whether pg#default.Client runs |
| 16 | `PG-008` | [e2e/global-teardown.ts:67](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L67) | A condition decides whether pg#default.Client runs |
| 17 | `PG-010` | [e2e/browser-sessions.spec.ts:29](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/browser-sessions.spec.ts#L29) | Unresolved condition argument of pg#default.Client |
| 18 | `PG-010` | [e2e/global-teardown.ts:58](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L58) | A condition decides whether pg#default.Client runs |
| 19 | `PG-010` | [e2e/global-teardown.ts:67](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L67) | A condition decides whether pg#default.Client runs |
| 20 | `PG-011` | [e2e/browser-sessions.spec.ts:24](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/browser-sessions.spec.ts#L24) | Cannot verify pg#default.Client sslnegotiation |
| 21 | `PG-011` | [e2e/global-setup.ts:101](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-setup.ts#L101) | Cannot verify pg#default.Client sslnegotiation |
| 22 | `PG-011` | [e2e/global-teardown.ts:53](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/e2e/global-teardown.ts#L53) | Cannot verify pg#default.Client sslnegotiation |
| 23 | `PG-011` | [scripts/loadtest.mjs:185](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/scripts/loadtest.mjs#L185) | Cannot verify pg#default.Client sslnegotiation |
| 24 | `REACT-ROUTER-008` | [apps/web/app/routes/app/layout.tsx:35](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/apps/web/app/routes/app/layout.tsx#L35) | A condition decides whether react-router#redirect runs |
| 25 | `REACT-ROUTER-008` | [apps/web/app/routes/auth/google.tsx:75](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/apps/web/app/routes/auth/google.tsx#L75) | A condition decides whether react-router#redirect runs |
| 26 | `REACT-ROUTER-008` | [apps/web/app/routes/auth/login.tsx:68](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/apps/web/app/routes/auth/login.tsx#L68) | A condition decides whether react-router#redirect runs |
| 27 | `REACT-ROUTER-008` | [apps/web/app/routes/auth/login.tsx:76](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/apps/web/app/routes/auth/login.tsx#L76) | Unresolved argument of react-router#redirect |
| 28 | `REACT-ROUTER-008` | [apps/web/app/routes/auth/signup.tsx:69](https://github.com/Inkloom-art/inkloom/blob/0674a155abd0258f33c1d85334c7f59f8d423f7a/apps/web/app/routes/auth/signup.tsx#L69) | Unresolved argument of react-router#redirect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 174 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 88 | 18 | 15 |
| `drizzle-orm` | 0.45.2 | 0 | 48 | 4 | 0 |
| `react` | 19.2.8 | 0 | 29 | 0 | 0 |
| `react-router` | 8.3.1 | 0 | 9 | 5 | 0 |
| `vitest` | 5.0.5 | 0 | 4 | 0 | 0 |
| `better-auth` | 1.7.12 | 0 | 1 | 1 | 1 |
| `playwright` | 1.63.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **355** | **28** | **16** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 31 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 1 | 4 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 10 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 3 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 11 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 11 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 14 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 11 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 12 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 7 | 5 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 34 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 116 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.14 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@better-auth/utils`, `@cloudflare/vite-plugin`, `@eslint/js`, `@playwright/test`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@tailwindcss/vite`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `gsap`, `isbot`, `lenis`, `prettier`, `qrcode-generator`, `tsx`, `typescript`, `typescript-eslint`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Inkloom-art/inkloom.git
cd inkloom
git checkout 0674a155abd0258f33c1d85334c7f59f8d423f7a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
