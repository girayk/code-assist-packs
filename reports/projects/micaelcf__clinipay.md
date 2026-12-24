# micaelcf/clinipay

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [micaelcf/clinipay](https://github.com/micaelcf/clinipay) |
| Commit | [`40d941f`](https://github.com/micaelcf/clinipay/tree/40d941f917379a8f7ba9c13e4aa1859cccfdbae6) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 308 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 284 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 155 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 99 | The rule does not concern this place or the installed version |
| **Total** | **284** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [micaelcf__clinipay.csv](micaelcf__clinipay.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 2 places

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [src/routes/cadastro/revisao.tsx:14](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/routes/cadastro/revisao.tsx#L14)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-004` | [test/integration/consultation/consultation.privacy.int.test.ts:320](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/consultation/consultation.privacy.int.test.ts#L320) | Unresolved condition argument of pg#Client |
| 2 | `PG-004` | [test/integration/setup/file-db.setup.ts:20](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/setup/file-db.setup.ts#L20) | Unresolved condition argument of pg#Client |
| 3 | `PG-008` | [test/integration/consultation/consultation.privacy.int.test.ts:320](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/consultation/consultation.privacy.int.test.ts#L320) | Cannot verify pg#Client text |
| 4 | `PG-008` | [test/integration/setup/file-db.setup.ts:20](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/setup/file-db.setup.ts#L20) | Cannot verify pg#Client text |
| 5 | `PG-010` | [test/integration/consultation/consultation.privacy.int.test.ts:320](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/consultation/consultation.privacy.int.test.ts#L320) | Unresolved condition argument of pg#Client |
| 6 | `PG-010` | [test/integration/setup/file-db.setup.ts:20](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/setup/file-db.setup.ts#L20) | Unresolved condition argument of pg#Client |
| 7 | `PG-011` | [scripts/ops/doctor.ts:128](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/scripts/ops/doctor.ts#L128) | Cannot verify pg#Client sslnegotiation |
| 8 | `PG-011` | [src/server/infra/realtime/consultation-events.ts:56](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/server/infra/realtime/consultation-events.ts#L56) | Cannot verify pg#Client sslnegotiation |
| 9 | `PG-011` | [test/integration/consultation/consultation.privacy.int.test.ts:274](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/consultation/consultation.privacy.int.test.ts#L274) | Cannot verify pg#Client sslnegotiation |
| 10 | `PG-011` | [test/integration/consultation/consultation.privacy.int.test.ts:295](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/consultation/consultation.privacy.int.test.ts#L295) | Cannot verify pg#Client sslnegotiation |
| 11 | `PG-011` | [test/integration/infra/migrate.int.test.ts:8](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/infra/migrate.int.test.ts#L8) | Cannot verify pg#Client sslnegotiation |
| 12 | `PG-011` | [test/integration/setup/file-db.setup.ts:17](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/setup/file-db.setup.ts#L17) | Cannot verify pg#Client sslnegotiation |
| 13 | `PG-011` | [test/integration/setup/global-setup.ts:42](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/test/integration/setup/global-setup.ts#L42) | Cannot verify pg#Client sslnegotiation |
| 14 | `REACT-006` | [src/components/modules/error/ErrorPage.tsx:32](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/components/modules/error/ErrorPage.tsx#L32) | Unresolved argument of react#use |
| 15 | `REACT-022` | [src/hooks/use-cep-lookup.ts:32](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/hooks/use-cep-lookup.ts#L32) | Unresolved argument of react#useEffectEvent |
| 16 | `TQ-FORM-006` | [src/components/modules/signup/signup-form.ts:263](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/components/modules/signup/signup-form.ts#L263) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 17 | `TQ-ROUTER-004` | [src/router.tsx:8](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/router.tsx#L8) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 18 | `TQ-ROUTER-008` | [src/api/backoffice.ts:110](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/api/backoffice.ts#L110) | Unresolved argument of @tanstack/react-router#redirect |
| 19 | `TQ-ROUTER-008` | [src/routes/backoffice/route.tsx:15](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/routes/backoffice/route.tsx#L15) | Unresolved argument of @tanstack/react-router#redirect |
| 20 | `TQ-TABLE-002` | [src/components/modules/backoffice/DataTable.tsx:161](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/components/modules/backoffice/DataTable.tsx#L161) | Cannot verify @tanstack/react-table#useTable features |
| 21 | `TQ-TABLE-011` | [src/components/modules/backoffice/DataTable.tsx:161](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/src/components/modules/backoffice/DataTable.tsx#L161) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 22 | `VITE-REACT-002` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default babel |
| 23 | `VITE-REACT-003` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default fastRefresh, jsxPure |
| 24 | `VITE-REACT-004` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default disableOxcRecommendation |
| 25 | `VITE-REACT-005` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default compiler.logDiagnostics |
| 26 | `VITE-REACT-006` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default compiler |
| 27 | `VITE-REACT-007` | [vite.config.ts:124](https://github.com/micaelcf/clinipay/blob/40d941f917379a8f7ba9c13e4aa1859cccfdbae6/vite.config.ts#L124) | Cannot verify @vitejs/plugin-react#default jsxImportSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 2 | 59 | 13 | 15 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 60 |
| `react` | 19.3.1 | 0 | 54 | 2 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 21 | 3 | 0 |
| `elysia` | 2.0.0-rc.0 | 0 | 0 | 0 | 24 |
| `pg-boss` | 12.38.0 | 0 | 10 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 1 | 7 | 1 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 4 | 2 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 0 | 6 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **155** | **27** | **99** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 7 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 37 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 1 |
| [`ELYSIA-002`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) | 0 | 0 | 0 | 3 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 21 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 6 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 7 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 7 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 8 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 2 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 2 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 2 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 1 | 0 | 0 |
| [`PGBOSS-004`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/scheduling.md#L151-L160) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 2 | 0 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 2 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-007`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 4 | 2 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 12 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x), `elysia` 2.0.0-rc.0 (rules cover 1.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@elysia/eden`, `@fontsource-variable/geist`, `@playwright/test`, `@rolldown/plugin-babel`, `@t3-oss/env-core`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-pacer`, `@tanstack/react-router-devtools`, `@tanstack/react-start`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `class-variance-authority`, `cn`, `dotenv`, `drizzle-kit`, `exact-mirror`, `lucide-react`, `next-themes`, `nitro`, `openapi-types`, `react-day-picker`, `recharts`, `shadcn`, `sonner`, `tslog`, `tw-animate-css`, `typebox`, `typescript`, `vite-plus`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/micaelcf/clinipay.git
cd clinipay
git checkout 40d941f917379a8f7ba9c13e4aa1859cccfdbae6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
