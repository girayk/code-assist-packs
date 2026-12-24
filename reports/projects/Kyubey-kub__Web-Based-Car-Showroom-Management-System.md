# Kyubey-kub/Web-Based-Car-Showroom-Management-System

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Kyubey-kub/Web-Based-Car-Showroom-Management-System](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System) |
| Commit | [`31e01e7`](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/tree/31e01e73c8299b449e4635b4d02fe8365a4b3ab3) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 50 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 695 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 473 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 196 | The rule does not concern this place or the installed version |
| **Total** | **695** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kyubey-kub__Web-Based-Car-Showroom-Management-System.csv](Kyubey-kub__Web-Based-Car-Showroom-Management-System.csv).

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.16.3 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [backend/src/routes/index.ts:309](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/routes/index.ts#L309) | Unresolved argument of date-fns#parseISO |
| 2 | `JWT-002` | [backend/src/controllers/authController.ts:22](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/authController.ts#L22) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-004` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-009` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify algorithms |
| 6 | `JWT-010` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify nonce |
| 7 | `JWT-013` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 8 | `JWT-014` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 9 | `JWT-016` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify algorithms |
| 10 | `JWT-017` | [backend/src/middleware/auth.ts:34](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/middleware/auth.ts#L34) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 11 | `PG-002` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Unresolved argument of pg#Pool |
| 13 | `PG-005` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Unresolved argument of pg#Pool |
| 14 | `PG-005` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Unresolved argument of pg#Pool |
| 15 | `PG-006` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Unresolved argument of pg#Pool |
| 16 | `PG-006` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Unresolved argument of pg#Pool |
| 17 | `PG-008` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Cannot verify pg#Pool text |
| 18 | `PG-008` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Cannot verify pg#Pool text |
| 19 | `PG-008` | [backend/src/routes/userRoutes.ts:111](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/routes/userRoutes.ts#L111) | Cannot verify pg#Pool text |
| 20 | `PG-010` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Unresolved argument of pg#Pool |
| 21 | `PG-010` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Unresolved argument of pg#Pool |
| 22 | `PG-010` | [backend/src/routes/userRoutes.ts:111](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/routes/userRoutes.ts#L111) | Unresolved condition argument of pg#Pool |
| 23 | `PG-019` | [backend/src/controllers/bookingController.ts:107](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L107) | Unresolved argument of pg#Pool |
| 24 | `PG-019` | [backend/src/controllers/bookingController.ts:108](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/controllers/bookingController.ts#L108) | Unresolved argument of pg#Pool |
| 25 | `PG-019` | [backend/src/routes/userRoutes.ts:111](https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System/blob/31e01e73c8299b449e4635b4d02fe8365a4b3ab3/backend/src/routes/userRoutes.ts#L111) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.16.3 | 1 | 461 | 15 | 64 |
| `express` | 4.21.2 | 0 | 0 | 0 | 120 |
| `jsonwebtoken` | 9.0.2 | 0 | 8 | 9 | 0 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 9 |
| `cors` | 2.8.5 | 0 | 3 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 1 | 1 | 0 |
| `nodemailer` | 6.10.1 | 0 | 0 | 0 | 1 |
| **Total** | | **1** | **473** | **25** | **196** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 13 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 57 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 44 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 65 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 65 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 64 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 64 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 67 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 64 | 3 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 64 | 3 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 68 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `nodemailer` 6.10.1 (rules cover 10.x).
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `axios`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@react-three/drei`, `@react-three/fiber`, `@types/bcryptjs`, `@types/cors`, `@types/date-fns`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/validator`, `@types/ws`, `autoprefixer`, `bcryptjs`, `chart.js`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `nodemon`, `postcss`, `react-chartjs-2`, `react-router-dom`, `three`, `ts-node`, `typescript`, `typescript-eslint`, `validator`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kyubey-kub/Web-Based-Car-Showroom-Management-System.git
cd Web-Based-Car-Showroom-Management-System
git checkout 31e01e73c8299b449e4635b4d02fe8365a4b3ab3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
