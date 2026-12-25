# toxicbishop/DSA-Study-Hub

The scan reported no problems. 62 of the 833 checks stayed open.

| | |
|---|---|
| Project | [toxicbishop/DSA-Study-Hub](https://github.com/toxicbishop/DSA-Study-Hub) |
| Commit | [`6a3bf35`](https://github.com/toxicbishop/DSA-Study-Hub/tree/6a3bf35a122ccd925cd59908da9efadef5378db2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 129 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 833 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 390 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 381 | The rule does not concern this place or the installed version |
| **Total** | **833** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [toxicbishop__DSA-Study-Hub.csv](toxicbishop__DSA-Study-Hub.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server/index.js:156](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L156) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server/index.js:357](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L357) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/index.js:358](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L358) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-007` | [server/executor/index.js:39](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/executor/index.js#L39) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server/executor/index.js:46](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/executor/index.js#L46) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [server/index.js:414](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L414) | Unresolved argument of express#default |
| 7 | `EXPRESS-007` | [server/index.js:490](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L490) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [server/index.js:513](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L513) | A condition decides whether express#default runs |
| 9 | `EXPRESS-007` | [server/routes/auth.js:155](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L155) | A condition decides whether express#default.Router runs |
| 10 | `EXPRESS-007` | [server/routes/auth.js:175](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L175) | A condition decides whether express#default.Router runs |
| 11 | `EXPRESS-007` | [server/routes/auth.js:279](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L279) | A condition decides whether express#default.Router runs |
| 12 | `EXPRESS-007` | [server/routes/auth.js:287](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L287) | A condition decides whether express#default.Router runs |
| 13 | `EXPRESS-007` | [server/routes/auth.js:343](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L343) | A condition decides whether express#default.Router runs |
| 14 | `EXPRESS-007` | [server/routes/auth.js:351](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L351) | A condition decides whether express#default.Router runs |
| 15 | `EXPRESS-007` | [server/routes/auth.js:358](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L358) | A condition decides whether express#default.Router runs |
| 16 | `EXPRESS-007` | [server/routes/auth.js:430](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L430) | A condition decides whether express#default.Router runs |
| 17 | `EXPRESS-007` | [server/routes/auth.js:454](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L454) | A condition decides whether express#default.Router runs |
| 18 | `EXPRESS-007` | [server/routes/auth.js:514](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L514) | A condition decides whether express#default.Router runs |
| 19 | `EXPRESS-007` | [server/routes/auth.js:589](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L589) | A condition decides whether express#default.Router runs |
| 20 | `EXPRESS-007` | [server/routes/auth.js:649](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L649) | A condition decides whether express#default.Router runs |
| 21 | `EXPRESS-007` | [server/routes/users.js:94](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L94) | A condition decides whether express#default.Router runs |
| 22 | `EXPRESS-007` | [server/routes/users.js:134](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L134) | A condition decides whether express#default.Router runs |
| 23 | `EXPRESS-007` | [server/routes/users.js:162](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L162) | A condition decides whether express#default.Router runs |
| 24 | `EXPRESS-022` | [server/executor/index.js:35](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/executor/index.js#L35) | Unresolved argument of express#default |
| 25 | `EXPRESS-022` | [server/index.js:352](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L352) | Unresolved argument of express#default |
| 26 | `EXPRESS-022` | [server/index.js:384](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L384) | Unresolved argument of express#default |
| 27 | `EXPRESS-022` | [server/index.js:546](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L546) | Unresolved argument of express#default |
| 28 | `EXPRESS-022` | [server/routes/auth.js:64](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L64) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [server/routes/auth.js:122](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L122) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [server/routes/auth.js:239](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L239) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [server/routes/auth.js:266](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L266) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-022` | [server/routes/auth.js:333](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L333) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [server/routes/auth.js:443](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L443) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [server/routes/auth.js:493](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L493) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [server/routes/auth.js:535](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L535) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [server/routes/auth.js:604](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L604) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [server/routes/users.js:42](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L42) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [server/routes/users.js:90](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L90) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [server/routes/users.js:111](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L111) | Unresolved argument of express#default.Router |
| 40 | `JWT-002` | [server/\_\_tests\_\_/middleware.auth.test.js:42](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/__tests__/middleware.auth.test.js#L42) | Unresolved argument of jsonwebtoken#default.sign |
| 41 | `JWT-002` | [server/\_\_tests\_\_/middleware.auth.test.js:56](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/__tests__/middleware.auth.test.js#L56) | Unresolved argument of jsonwebtoken#default.sign |
| 42 | `JWT-002` | [server/index.js:556](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L556) | Unresolved argument of jsonwebtoken#default.sign |
| 43 | `JWT-002` | [server/routes/auth.js:23](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 44 | `JWT-002` | [server/routes/auth.js:29](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 45 | `JWT-003` | [server/index.js:265](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L265) | Unresolved argument of jsonwebtoken#default.verify |
| 46 | `JWT-003` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 47 | `JWT-003` | [server/middleware/auth.js:19](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/middleware/auth.js#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 48 | `JWT-003` | [server/routes/auth.js:426](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L426) | Unresolved argument of jsonwebtoken#default.verify |
| 49 | `JWT-004` | [server/index.js:265](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L265) | Unresolved argument of jsonwebtoken#default.verify |
| 50 | `JWT-004` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 51 | `JWT-004` | [server/middleware/auth.js:19](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/middleware/auth.js#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 52 | `JWT-004` | [server/routes/auth.js:426](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/auth.js#L426) | Unresolved argument of jsonwebtoken#default.verify |
| 53 | `JWT-009` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 54 | `JWT-010` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 55 | `JWT-013` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 56 | `JWT-014` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 57 | `JWT-016` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 58 | `JWT-017` | [server/index.js:296](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/index.js#L296) | A condition decides whether jsonwebtoken#default.verify runs |
| 59 | `MULTER-004` | [server/routes/users.js:25](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/server/routes/users.js#L25) | Cannot verify multer#default limits.fileSize |
| 60 | `NEXT-LINK-001` | [src/components/InteractiveRoadmap.tsx:105](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/src/components/InteractiveRoadmap.tsx#L105) | Cannot verify next/link#default href, as |
| 61 | `NEXT-LINK-001` | [src/components/Navbar.tsx:54](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/src/components/Navbar.tsx#L54) | Cannot verify next/link#default href, as |
| 62 | `VITEST-002` | [src/\_\_tests\_\_/program-visualizers.test.tsx:5](https://github.com/toxicbishop/DSA-Study-Hub/blob/6a3bf35a122ccd925cd59908da9efadef5378db2/src/__tests__/program-visualizers.test.tsx#L5) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 53 | 2 | 323 |
| `express` | 5.3.0 | 0 | 89 | 39 | 5 |
| `react` | 19.2.8 | 0 | 104 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 63 | 0 | 19 |
| `jsonwebtoken` | 9.0.3 | 0 | 34 | 19 | 19 |
| `nodemailer` | 10.1.4, 10.6.7 | 0 | 10 | 0 | 8 |
| `vitest` | 5.1.1 | 0 | 17 | 1 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `multer` | 2.5.0 | 0 | 7 | 1 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 2 |
| `mongoose` | 9.13.6 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **390** | **62** | **381** |

<details>
<summary>Results by rule (101 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 13 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 56 | 20 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 17 | 16 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 4 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 4 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 4 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 4 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 3 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 138 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 138 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 18 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 21 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 18 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 36 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 56 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 16 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 16 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `cookie-parser`, `react-dom`, `supertest`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@datastructures-js/binary-search-tree`, `@eslint/js`, `@radix-ui/react-tabs`, `@react-oauth/google`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `ajv`, `autoprefixer`, `bcryptjs`, `connect-mongo`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `express-session`, `express-validator`, `framer-motion`, `globals`, `google-auth-library`, `graphology`, `graphology-traversal`, `jest`, `js-yaml`, `jsdom`, `jwt-decode`, `kafkajs`, `lodash`, `lucide-react`, `lusca`, `minimatch`, `mongodb`, `nodemon`, `nookies`, `png-to-ico`, `postcss`, `react-syntax-highlighter`, `sharp`, `sonner`, `tailwindcss-animate`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/toxicbishop/DSA-Study-Hub.git
cd DSA-Study-Hub
git checkout 6a3bf35a122ccd925cd59908da9efadef5378db2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
