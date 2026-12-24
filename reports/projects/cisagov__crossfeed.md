# cisagov/crossfeed

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [cisagov/crossfeed](https://github.com/cisagov/crossfeed) |
| Commit | [`7da8691`](https://github.com/cisagov/crossfeed/tree/7da8691c302267015bb45a9ad4485dd87e554fab) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 363 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 505 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 75 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 403 | The rule does not concern this place or the installed version |
| **Total** | **505** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cisagov__crossfeed.csv](cisagov__crossfeed.csv).

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.11.3 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `PG-015`, 1 place

| | |
|---|---|
| Rule | `PG-015` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247)) |
| Severity | Warning |
| Library | `pg` 8.11.3 |
| Review | Not reviewed |

**Problem.** client.connect() returns a promise when no callback is passed; a bare statement leaves connection failures as unhandled rejections.

**Fix.** Await the connection, return or assign its promise, or pass a callback: await client.connect().

<details>
<summary>The place</summary>

- [backend/src/tasks/pesyncdb.ts:6629](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6629)

</details>

### 3. Warning: `PG-016`, 1 place

| | |
|---|---|
| Rule | `PG-016` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836)) |
| Severity | Warning |
| Library | `pg` 8.11.3 |
| Review | Not reviewed |

**Problem.** client.end() returns a promise when no callback is passed; a bare statement leaves the shutdown unobserved.

**Fix.** Await the shutdown, return or assign its promise, or pass a callback: await client.end().

<details>
<summary>The place</summary>

- [backend/src/tasks/pesyncdb.ts:6641](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6641)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [backend/src/api/auth.ts:175](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L175) | Unresolved argument of jsonwebtoken#sign |
| 2 | `JWT-002` | [backend/test/util.ts:8](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/test/util.ts#L8) | Unresolved argument of jsonwebtoken#sign |
| 3 | `JWT-003` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Unresolved argument of jsonwebtoken#verify |
| 4 | `JWT-003` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Unresolved argument of jsonwebtoken#verify |
| 5 | `JWT-004` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Unresolved argument of jsonwebtoken#verify |
| 6 | `JWT-009` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify algorithms |
| 7 | `JWT-009` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify algorithms |
| 8 | `JWT-010` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify nonce |
| 9 | `JWT-010` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify nonce |
| 10 | `JWT-013` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify clockTimestamp |
| 11 | `JWT-013` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify clockTimestamp |
| 12 | `JWT-014` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify allowInvalidAsymmetricKeyTypes |
| 13 | `JWT-014` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify allowInvalidAsymmetricKeyTypes |
| 14 | `JWT-016` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify algorithms |
| 15 | `JWT-016` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify algorithms |
| 16 | `JWT-017` | [backend/src/api/auth.ts:108](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L108) | Cannot verify jsonwebtoken#verify ignoreExpiration, ignoreNotBefore |
| 17 | `JWT-017` | [backend/src/api/auth.ts:208](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/api/auth.ts#L208) | Cannot verify jsonwebtoken#verify ignoreExpiration, ignoreNotBefore |
| 18 | `PG-004` | [backend/src/tasks/pesyncdb.ts:6632](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6632) | Unresolved condition argument of pg#Client |
| 19 | `PG-004` | [backend/src/tasks/pesyncdb.ts:6638](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6638) | Unresolved condition argument of pg#Client |
| 20 | `PG-006` | [backend/src/tasks/pesyncdb.ts:6638](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6638) | Unresolved argument of pg#Client |
| 21 | `PG-008` | [backend/src/tasks/pesyncdb.ts:6632](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6632) | Cannot verify pg#Client text |
| 22 | `PG-008` | [backend/src/tasks/pesyncdb.ts:6638](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6638) | Cannot verify pg#Client text |
| 23 | `PG-010` | [backend/src/tasks/pesyncdb.ts:6632](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6632) | Unresolved condition argument of pg#Client |
| 24 | `PG-010` | [backend/src/tasks/pesyncdb.ts:6638](https://github.com/cisagov/crossfeed/blob/7da8691c302267015bb45a9ad4485dd87e554fab/backend/src/tasks/pesyncdb.ts#L6638) | Unresolved condition argument of pg#Client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.2.0 | 0 | 0 | 0 | 144 |
| `express` | 4.18.2 | 0 | 0 | 0 | 86 |
| `axios` | 1.6.2, 1.6.4 | 0 | 46 | 0 | 25 |
| `nodemailer` | 6.9.9 | 0 | 0 | 0 | 55 |
| `date-fns` | 2.30.0, 3.3.1 | 0 | 0 | 0 | 34 |
| `jsonwebtoken` | 9.0.2 | 0 | 16 | 17 | 0 |
| `helmet` | 4.6.0, 7.0.0 | 0 | 0 | 0 | 30 |
| `@testing-library/react` | 14.0.0 | 0 | 0 | 0 | 20 |
| `pg` | 8.11.3 | 3 | 8 | 7 | 1 |
| `cors` | 2.8.5 | 0 | 4 | 0 | 2 |
| `typeorm` | 0.2.45 | 0 | 0 | 0 | 3 |
| `@testing-library/user-event` | 13.5.0 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.6 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 1 |
| `supertest` | 6.3.3 | 0 | 0 | 0 | 1 |
| **Total** | | **3** | **75** | **24** | **403** |

<details>
<summary>Results by rule (95 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 14 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 14 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 0 | 7 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 13 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 2 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 1 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 0 | 23 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 10 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 12 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 63 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 1 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 6 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 6 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 1 | 0 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 1 | 0 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 30 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 20 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 91 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 3 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 0 | 0 | 3 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 3 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 3 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 0 | 0 | 3 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 0 | 0 | 1 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-002`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L385-L403) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 14.0.0 (rules cover 16.x), `@testing-library/user-event` 13.5.0 (rules cover 14.x), `date-fns` 2.30.0, 3.3.1 (rules cover 4.x), `express` 4.18.2 (rules cover 5.x), `helmet` 4.6.0, 7.0.0 (rules cover 9.x), `nodemailer` 6.9.9 (rules cover 10.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `supertest` 6.3.3 (rules cover 7.x), `typeorm` 0.2.45 (rules cover 1.x).
- **No rule pack.** 159 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-amplify/ui-react`, `@aws-sdk/client-cloudwatch-logs`, `@aws-sdk/client-ssm`, `@babel/eslint-parser`, `@babel/plugin-proposal-private-property-in-object`, `@elastic/elasticsearch`, `@elastic/react-search-ui`, `@elastic/react-search-ui-views`, `@emotion/react`, `@emotion/styled`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@jest/globals`, `@jonkoops/matomo-tracker-react`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@mui/system`, `@mui/x-data-grid`, `@nivo/bar`, `@nivo/core`, `@nivo/pie`, `@reach/router`, `@testing-library/jest-dom`, `@thefaultvault/tfv-cpe-parser`, `@trussworks/react-uswds`, `@types/aws-lambda`, `@types/cors`, `@types/d3-scale`, `@types/dockerode`, `@types/dompurify`, `@types/file-saver`, `@types/jest`, `@types/node`, `@types/node-fetch`, `@types/nodemailer`, `@types/papaparse`, `@types/react`, `@types/react-beforeunload`, `@types/react-dom`, `@types/react-lazylog`, `@types/react-router-dom`, `@types/react-simple-maps`, `@types/react-table`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `ajv`, `ajv-keywords`, `amqplib`, `autoprefixer`, `aws-amplify`, `aws-sdk`, `body-parser`, `bufferutil`, `class-transformer`, `class-validator`, `classnames`, `clipboardy`, `cookie`, `copy-webpack-plugin`, `d3-scale`, `debug`, `decamelize`, `dockerode`, `dompurify`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-config-react-app`, `eslint-plugin-flowtype`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `express-rate-limit`, `file-saver`, `gatsby`, `gatsby-cli`, `gatsby-plugin-manifest`, `gatsby-plugin-meta-redirect`, `gatsby-plugin-react-helmet`, `gatsby-plugin-sass`, `gatsby-plugin-sharp`, `gatsby-remark-autolink-headers`, `gatsby-remark-images`, `gatsby-remark-prismjs`, `gatsby-source-filesystem`, `gatsby-transformer-remark`, `global-agent`, `got`, `handlebars`, `html-loader`, `http-proxy-middleware`, `ip`, `jest`, `jest-date-mock`, `jsdom`, `json-schema-to-typescript`, `jspdf`, `jwks-rsa`, `jwt-decode`, `lodash`, `nock`, `openid-client`, `p-queue`, `p-retry`, `papaparse`, `portscanner`, `postcss`, `prettier`, `prismjs`, `prop-types`, `query-string`, `react-beforeunload`, `react-helmet`, `react-icons`, `react-lazylog`, `react-markdown`, `react-media`, `react-router-dom`, `react-scripts`, `react-select`, `react-simple-maps`, `react-table`, `reflect-metadata`, `resolve-url-loader`, `rimraf`, `sass`, `sentencer`, `serverless`, `serverless-better-credentials`, `serverless-domain-manager`, `serverless-dotenv-plugin`, `serverless-http`, `serverless-webpack`, `ssl-checker`, `swagger-jsdoc`, `swagger-ui-react`, `tough-cookie`, `ts-jest`, `ts-loader`, `ts-node`, `ts-node-dev`, `typescript`, `universal-cookie`, `uswds`, `utf-8-validate`, `uuid`, `wait-for-expect`, `wappalyzer`, `wappalyzer-core`, `web-vitals`, `webpack`, `webpack-cli`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cisagov/crossfeed.git
cd crossfeed
git checkout 7da8691c302267015bb45a9ad4485dd87e554fab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
