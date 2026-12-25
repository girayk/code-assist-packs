# aboqer/fvme

The scan reported no problems. 31 of the 291 checks stayed open.

| | |
|---|---|
| Project | [aboqer/fvme](https://github.com/aboqer/fvme) |
| Commit | [`ec4c90f`](https://github.com/aboqer/fvme/tree/ec4c90f6958127c445fe71e806510ad0b5ebe2d6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 291 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 108 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 152 | The rule does not concern this place or the installed version |
| **Total** | **291** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aboqer__fvme.csv](aboqer__fvme.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/AuditLogList.tsx:110](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/AuditLogList.tsx#L110) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/PhotoModal.tsx:65](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/PhotoModal.tsx#L65) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [src/components/SearchRecords.tsx:192](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/SearchRecords.tsx#L192) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/components/UserManagement.tsx:35](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/UserManagement.tsx#L35) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/components/ViolationList.tsx:241](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/ViolationList.tsx#L241) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/components/ViolationList.tsx:306](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/components/ViolationList.tsx#L306) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [src/lib/violationUtils.ts:139](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/lib/violationUtils.ts#L139) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/lib/violationUtils.ts:163](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/src/lib/violationUtils.ts#L163) | Unresolved argument of date-fns#format |
| 9 | `JWT-002` | [build-server/server.js:642](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/server.js#L642) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [server.ts:793](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/server.ts#L793) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-003` | [build-server/server.js:423](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/server.js#L423) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-003` | [server.ts:544](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/server.ts#L544) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-004` | [build-server/server.js:423](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/server.js#L423) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [server.ts:544](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/server.ts#L544) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `PG-006` | [build-server/db.js:39](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L39) | Unresolved argument of pg#Pool |
| 16 | `PG-006` | [build-server/db.js:44](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L44) | Unresolved argument of pg#Pool |
| 17 | `PG-006` | [db.ts:52](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L52) | Unresolved argument of pg#Pool |
| 18 | `PG-006` | [db.ts:58](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L58) | Unresolved argument of pg#Pool |
| 19 | `PG-008` | [build-server/db.js:39](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L39) | Cannot verify pg#Pool text |
| 20 | `PG-008` | [build-server/db.js:44](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L44) | Cannot verify pg#Pool text |
| 21 | `PG-008` | [db.ts:52](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L52) | Cannot verify pg#Pool text |
| 22 | `PG-008` | [db.ts:58](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L58) | Cannot verify pg#Pool text |
| 23 | `PG-010` | [build-server/db.js:39](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L39) | Unresolved condition argument of pg#Pool |
| 24 | `PG-010` | [build-server/db.js:44](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L44) | Unresolved condition argument of pg#Pool |
| 25 | `PG-010` | [db.ts:52](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L52) | Unresolved condition argument of pg#Pool |
| 26 | `PG-010` | [db.ts:58](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L58) | Unresolved condition argument of pg#Pool |
| 27 | `PG-019` | [build-server/db.js:39](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L39) | Unresolved argument of pg#Pool |
| 28 | `PG-019` | [build-server/db.js:44](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/build-server/db.js#L44) | Unresolved argument of pg#Pool |
| 29 | `PG-019` | [db.ts:52](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L52) | Unresolved argument of pg#Pool |
| 30 | `PG-019` | [db.ts:58](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/db.ts#L58) | Unresolved argument of pg#Pool |
| 31 | `PG-022` | [scripts/migrate-json-to-postgres.ts:229](https://github.com/aboqer/fvme/blob/ec4c90f6958127c445fe71e806510ad0b5ebe2d6/scripts/migrate-json-to-postgres.ts#L229) | pg#Pool.end may run after the instance was ended |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.1 | 0 | 0 | 0 | 132 |
| `pg` | 8.20.0 | 0 | 55 | 17 | 2 |
| `react` | 19.2.4 | 0 | 34 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `date-fns` | 4.1.0 | 0 | 0 | 8 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 2 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `multer` | 2.1.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **108** | **31** | **152** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 8 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 10 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 70 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 42 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 6 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 6 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 4 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 4 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 4 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 5 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 5 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 3 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 4 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 11 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 1 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `express` 4.22.1 (rules cover 5.x), `vite` 6.4.1 (rules cover 8.x).
- **No matching code.** The rules for `multer`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor/android`, `@capacitor/cli`, `@capacitor/core`, `@google/genai`, `@rollup/wasm-node`, `@tailwindcss/vite`, `@types/express`, `@types/node`, `autoprefixer`, `bcryptjs`, `clsx`, `dotenv`, `idb`, `lucide-react`, `motion`, `sqlite`, `sqlite3`, `tailwind-merge`, `tesseract.js`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aboqer/fvme.git
cd fvme
git checkout ec4c90f6958127c445fe71e806510ad0b5ebe2d6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
