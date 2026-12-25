# CalebKiragu/tulivu-backend

The scan reported no problems. 23 of the 613 checks stayed open.

| | |
|---|---|
| Project | [CalebKiragu/tulivu-backend](https://github.com/CalebKiragu/tulivu-backend) |
| Commit | [`146d074`](https://github.com/CalebKiragu/tulivu-backend/tree/146d0746abfcbaacae68769b8144242860a7c7ce) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 64 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 613 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 57 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 533 | The rule does not concern this place or the installed version |
| **Total** | **613** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CalebKiragu__tulivu-backend.csv](CalebKiragu__tulivu-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-010` | [server/db/client.ts:42](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L42) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `FASTIFY-005` | [server/app.ts:226](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L226) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-005` | [server/app.ts:227](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L227) | A condition decides whether fastify#default runs |
| 4 | `FASTIFY-005` | [server/app.ts:243](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L243) | A condition decides whether fastify#default runs |
| 5 | `FASTIFY-005` | [server/app.ts:244](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L244) | A condition decides whether fastify#default runs |
| 6 | `FASTIFY-005` | [server/app.ts:251](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L251) | A condition decides whether fastify#default runs |
| 7 | `FASTIFY-006` | [server/app.ts:226](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L226) | A condition decides whether fastify#default runs |
| 8 | `FASTIFY-006` | [server/app.ts:227](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L227) | A condition decides whether fastify#default runs |
| 9 | `FASTIFY-006` | [server/app.ts:243](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L243) | A condition decides whether fastify#default runs |
| 10 | `FASTIFY-006` | [server/app.ts:244](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L244) | A condition decides whether fastify#default runs |
| 11 | `FASTIFY-006` | [server/app.ts:251](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L251) | A condition decides whether fastify#default runs |
| 12 | `FASTIFY-014` | [server/app.ts:349](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L349) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [server/app.ts:361](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L361) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-016` | [server/app.ts:349](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L349) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [server/app.ts:361](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L361) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-021` | [server/app.ts:349](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L349) | Cannot verify fastify#default schema.body |
| 17 | `FASTIFY-021` | [server/app.ts:361](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/app.ts#L361) | Cannot verify fastify#default schema.body |
| 18 | `PG-002` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |
| 19 | `PG-005` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |
| 20 | `PG-006` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |
| 21 | `PG-008` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |
| 22 | `PG-010` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |
| 23 | `PG-019` | [server/db/client.ts:44](https://github.com/CalebKiragu/tulivu-backend/blob/146d0746abfcbaacae68769b8144242860a7c7ce/server/db/client.ts#L44) | A condition decides whether pg#Pool runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 495 |
| `drizzle-orm` | 0.45.4 | 0 | 35 | 1 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 26 |
| `fastify` | 5.12.7 | 0 | 4 | 16 | 4 |
| `nodemailer` | 10.6.3 | 0 | 11 | 0 | 8 |
| `pg` | 8.23.1 | 0 | 7 | 6 | 0 |
| **Total** | | **0** | **57** | **23** | **533** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 35 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 1 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 5 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 5 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 8 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 3 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 2 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 4 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 132 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 17 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 45 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 288 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.7 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@fastify/cookie`, `@fastify/rate-limit`, `@fastify/secure-session`, `@fastify/static`, `@types/node`, `@types/nodemailer`, `@types/pg`, `drizzle-kit`, `tsx`, `typescript`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CalebKiragu/tulivu-backend.git
cd tulivu-backend
git checkout 146d0746abfcbaacae68769b8144242860a7c7ce
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
