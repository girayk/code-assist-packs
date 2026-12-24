# Attraccess/Attraccess

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Attraccess/Attraccess](https://github.com/Attraccess/Attraccess) |
| Commit | [`a5eccf1`](https://github.com/Attraccess/Attraccess/tree/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 8,241 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 199 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 161 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **199** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Attraccess__Attraccess.csv](Attraccess__Attraccess.csv).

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

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-004` | [scripts/dev/setup-dev-database.test.mjs:110](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.test.mjs#L110) | Unresolved condition argument of pg#default.Client |
| 2 | `PG-004` | [scripts/docs/screenshots/seed.mjs:109](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L109) | Unresolved condition argument of pg#default.Client |
| 3 | `PG-008` | [scripts/dev/setup-dev-database.test.mjs:110](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.test.mjs#L110) | Cannot verify pg#default.Client text |
| 4 | `PG-008` | [scripts/docs/screenshots/seed.mjs:109](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L109) | Cannot verify pg#default.Client text |
| 5 | `PG-010` | [scripts/dev/setup-dev-database.test.mjs:110](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.test.mjs#L110) | Unresolved condition argument of pg#default.Client |
| 6 | `PG-010` | [scripts/docs/screenshots/seed.mjs:109](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L109) | Unresolved condition argument of pg#default.Client |
| 7 | `PG-011` | [scripts/dev/setup-dev-database.mjs:59](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.mjs#L59) | Cannot verify pg#default.Client sslnegotiation |
| 8 | `PG-011` | [scripts/dev/setup-dev-database.test.mjs:108](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.test.mjs#L108) | Cannot verify pg#default.Client sslnegotiation |
| 9 | `PG-011` | [scripts/dev/setup-dev-database.test.mjs:121](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/dev/setup-dev-database.test.mjs#L121) | Cannot verify pg#default.Client sslnegotiation |
| 10 | `PG-011` | [scripts/docs/screenshots/seed.mjs:102](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L102) | Cannot verify pg#default.Client sslnegotiation |
| 11 | `PG-020` | [scripts/docs/screenshots/seed.mjs:165](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L165) | pg#default.Client.query may run after the instance was ended |
| 12 | `PG-020` | [scripts/docs/screenshots/seed.mjs:255](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L255) | pg#default.Client.query may run after the instance was ended |
| 13 | `PG-020` | [scripts/docs/screenshots/seed.mjs:308](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L308) | pg#default.Client.query may run after the instance was ended |
| 14 | `PG-020` | [scripts/docs/screenshots/seed.mjs:315](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L315) | pg#default.Client.query may run after the instance was ended |
| 15 | `PG-020` | [scripts/docs/screenshots/seed.mjs:320](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L320) | pg#default.Client.query may run after the instance was ended |
| 16 | `PG-020` | [scripts/docs/screenshots/seed.mjs:504](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L504) | pg#default.Client.query may run after the instance was ended |
| 17 | `PG-020` | [scripts/docs/screenshots/seed.mjs:510](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L510) | pg#default.Client.query may run after the instance was ended |
| 18 | `PG-020` | [scripts/docs/screenshots/seed.mjs:516](https://github.com/Attraccess/Attraccess/blob/a5eccf1d4ec3c259720841c77e9a8f1c739c7de1/scripts/docs/screenshots/seed.mjs#L516) | pg#default.Client.query may run after the instance was ended |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 2 | 68 | 18 | 14 |
| `vitest` | 5.1.2 | 0 | 52 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 10 | 0 | 3 |
| `react` | 19.3.1 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `playwright` | 1.66.1 | 0 | 4 | 0 | 0 |
| `@nestjs/core` | 12.7.4 | 0 | 1 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 0 | 0 |
| `nodemailer` | 10.6.10 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `jose` | 6.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **161** | **18** | **18** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 12 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 10 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 10 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 12 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 10 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 5 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 4 | 8 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 3 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 27 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 10 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 11 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config`, `@nestjs/event-emitter`, `@nestjs/passport`, `@nestjs/schedule`, `@nestjs/serve-static`, `@nestjs/testing`, `@nestjs/websockets`, `@tanstack/react-query`, `axios`, `date-fns`, `jose`, `react-dom`, `rxjs`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/config`, `@nestjs/core`, `@nestjs/event-emitter`, `@nestjs/passport`, `@nestjs/schedule`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/typeorm`, `@nestjs/websockets`, `@tanstack/react-query`, `@vitejs/plugin-react`, `axios`, `date-fns`, `express`, `ioredis`, `nodemailer`, `passport`, `react`, `react-dom`, `rxjs`, `tailwindcss`, `typeorm`, `vite`, `zod`, so their rules did not run.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 203 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@7nohe/openapi-react-query-codegen`, `@babel/core`, `@balena/compose-parser`, `@commitlint/cli`, `@commitlint/config-conventional`, `@cyclonedx/cdxgen`, `@dagrejs/dagre`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/compat`, `@eslint/js`, `@golevelup/ts-jest`, `@heroui/react`, `@heroui/styles`, `@internationalized/date`, `@jest/test-sequencer`, `@licenso/client`, `@licenso/manager`, `@matter/main`, `@matter/nodejs`, `@modelcontextprotocol/sdk`, `@monaco-editor/react`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@node-saml/node-saml`, `@node-saml/passport-saml`, `@nx/devkit`, `@nx/esbuild`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/react`, `@nx/vite`, `@nx/vitest`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@originjs/vite-plugin-federation`, `@peculiar/x509`, `@prometheus-io/client`, `@rolldown/plugin-babel`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@sumup/sdk`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/better-sqlite3`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/lodash-es`, `@types/mjml`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-local`, `@types/passport-openidconnect`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/supertest`, `@types/three`, `@types/w3c-web-serial`, `@types/web-push`, `@types/ws`, `@types/yauzl`, `@typescript-eslint/parser`, `@typescript/native`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `@vitest/ui`, `@xmldom/xmldom`, `@xyflow/react`, `@zxcvbn-ts/core`, `@zxcvbn-ts/language-common`, `@zxcvbn-ts/language-de`, `@zxcvbn-ts/language-en`, `ajv`, `ajv-formats`, `async-mutex`, `babel-plugin-react-compiler`, `balena-sdk`, `bcrypt`, `better-sqlite3`, `class-transformer`, `class-validator`, `clsx`, `cookie-session`, `core-js`, `crap-score`, `css.escape`, `csv`, `csv-parse`, `electron`, `electron-builder`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `esptool-js`, `express-session`, `fetch-event-stream`, `fflate`, `font-awesome`, `glob`, `grapesjs`, `grapesjs-mjml`, `handlebars`, `happy-dom`, `husky`, `identity-obj-proxy`, `ink`, `intl-pluralrules`, `ipaddr.js`, `istanbul-lib-coverage`, `istanbul-lib-instrument`, `jdenticon`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `jest-util`, `js-confetti`, `jsdom`, `jsonc-eslint-parser`, `jsqr`, `lodash-es`, `lucide-react`, `marked`, `mjml`, `mkcert`, `monaco-editor`, `mqtt`, `nanoid`, `nestjs-asyncapi`, `new-github-issue-url`, `nx`, `onnxruntime-node`, `otplib`, `passport-custom`, `passport-local`, `passport-openidconnect`, `prettier`, `protobufjs`, `qrcode-generator`, `react-markdown`, `react-pluggable`, `react-qrcode-logo`, `react-router-dom`, `recharts`, `reflect-metadata`, `remark-gfm`, `semver`, `sharp`, `sonner`, `sparkplug-payload`, `swagger-typescript-api`, `tailwind-merge`, `tar`, `testcontainers`, `three`, `ts-jest`, `ts-morph`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`, `usb`, `uuid`, `verdaccio`, `vite-plugin-dts`, `vite-plugin-pwa`, `web-push`, `webpack`, `webpack-cli`, `winston`, `winston-transport`, `workbox-core`, `workbox-expiration`, `workbox-precaching`, `workbox-routing`, `workbox-strategies`, `workbox-window`, `ws`, `xml-crypto`, `yauzl`, `zxing-wasm`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Attraccess/Attraccess.git
cd Attraccess
git checkout a5eccf1d4ec3c259720841c77e9a8f1c739c7de1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
