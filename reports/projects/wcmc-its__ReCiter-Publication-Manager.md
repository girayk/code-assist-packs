# wcmc-its/ReCiter-Publication-Manager

The scan reported 18 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [wcmc-its/ReCiter-Publication-Manager](https://github.com/wcmc-its/ReCiter-Publication-Manager) |
| Commit | [`895eeac`](https://github.com/wcmc-its/ReCiter-Publication-Manager/tree/895eeac68a1918790859389e71a0abf3358d839b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 514 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,841 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 18 | Code Assist found that the code breaks the rule |
| Passed | 285 | The code follows the rule |
| Open | 177 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,361 | The rule does not concern this place or the installed version |
| **Total** | **3,841** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [wcmc-its__ReCiter-Publication-Manager.csv.gz](wcmc-its__ReCiter-Publication-Manager.csv.gz).

## Findings

### 1. Warning: `SEQUELIZE-002`, 8 places

| | |
|---|---|
| Rule | `SEQUELIZE-002` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619)) |
| Severity | Warning |
| Library | `sequelize` 6.37.8 |
| Review | Not reviewed |

**Problem.** sequelize.query() sends the SQL text to the database as given: only values that arrive through options.replacements or options.bind are escaped. Runtime values interpolated into the string reach the server verbatim.

**Fix.** Use bind or replacements instead of interpolation, for example sequelize.query('SELECT * FROM users WHERE id = $1', { bind: [id] }).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `MYSQL2-004`, 6 places

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.24.6 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `SEQUELIZE-006`, 4 places

| | |
|---|---|
| Rule | `SEQUELIZE-006` ([source](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061)) |
| Severity | Warning |
| Library | `sequelize` 6.37.8 |
| Review | Not reviewed |

**Problem.** Sequelize.literal() wraps its argument in a value that is not escaped, so the string is emitted into the SQL text verbatim; interpolating runtime input into it is a SQL injection sink.

**Fix.** Pass a constant fragment to literal() and bind runtime values, for example where: { id } or Sequelize.where(Sequelize.col('id'), Op.eq, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 160 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 17 | It comes from other components or from a condition. |
| **Total** | **177** | |

<details>
<summary>All 177 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [src/utils/samlUtils.js:217](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/utils/samlUtils.js#L217) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-003` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-003` | [src/utils/samlUtils.js:223](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/utils/samlUtils.js#L223) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [src/utils/samlUtils.js:223](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/utils/samlUtils.js#L223) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-006` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 9 | `JWT-007` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 10 | `JWT-008` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign algorithm |
| 11 | `JWT-009` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify algorithms |
| 12 | `JWT-010` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify nonce |
| 13 | `JWT-011` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 14 | `JWT-012` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 15 | `JWT-013` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 16 | `JWT-014` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 17 | `JWT-015` | [controllers/authentication.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L47) | Cannot verify jsonwebtoken#default.sign header |
| 18 | `JWT-016` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify algorithms |
| 19 | `JWT-017` | [controllers/authentication.controller.ts:85](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/authentication.controller.ts#L85) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 20 | `MYSQL2-004` | [scripts/check-authorships-dept-keywords.mjs:357](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/check-authorships-dept-keywords.mjs#L357) | Unresolved argument of mysql2/promise#createConnection |
| 21 | `MYSQL2-004` | [scripts/check-authorships-dept-keywords.mjs:365](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/check-authorships-dept-keywords.mjs#L365) | Unresolved argument of mysql2/promise#createConnection |
| 22 | `MYSQL2-004` | [scripts/check-authorships-dept-keywords.mjs:385](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/check-authorships-dept-keywords.mjs#L385) | Unresolved argument of mysql2/promise#createConnection |
| 23 | `MYSQL2-004` | [scripts/check-bibliometric-hindex.mjs:102](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/check-bibliometric-hindex.mjs#L102) | Unresolved argument of mysql2/promise#createConnection |
| 24 | `MYSQL2-004` | [scripts/check-bibliometric-hindex.mjs:190](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/check-bibliometric-hindex.mjs#L190) | Unresolved argument of mysql2/promise#createConnection |
| 25 | `MYSQL2-004` | [scripts/mint-local-only-identities.mjs:262](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/mint-local-only-identities.mjs#L262) | Unresolved argument of mysql2/promise#createConnection |
| 26 | `MYSQL2-004` | [scripts/mint-local-only-identities.mjs:266](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/mint-local-only-identities.mjs#L266) | Unresolved argument of mysql2/promise#createConnection |
| 27 | `NEXT-IMAGE-001` | [src/components/elements/Profile/Profile.tsx:344](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/components/elements/Profile/Profile.tsx#L344) | Cannot verify next/image#default width, height |
| 28 | `NEXT-LINK-001` | [src/components/elements/Filter/FilterSection.tsx:41](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/components/elements/Filter/FilterSection.tsx#L41) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [src/components/elements/SectionNav/SectionNav.tsx:88](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/components/elements/SectionNav/SectionNav.tsx#L88) | Cannot verify next/link#default href, as |
| 30 | `NEXT-SCRIPT-001` | [src/pages/admin/manage/settings/index.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/admin/manage/settings/index.tsx#L1) | Unresolved view entry |
| 31 | `NEXT-SCRIPT-001` | [src/pages/admin/manage/users/index.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/admin/manage/users/index.tsx#L1) | Unresolved view entry |
| 32 | `NEXT-SCRIPT-001` | [src/pages/admin/users/add/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/admin/users/add/index.js#L1) | Unresolved view entry |
| 33 | `NEXT-SCRIPT-001` | [src/pages/admin/users/edit/\[userId\].js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/admin/users/edit/%5BuserId%5D.js#L1) | Unresolved view entry |
| 34 | `NEXT-SCRIPT-001` | [src/pages/authorships/index.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/authorships/index.tsx#L1) | Unresolved view entry |
| 35 | `NEXT-SCRIPT-001` | [src/pages/authorships/manual-entries.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/authorships/manual-entries.tsx#L1) | Unresolved view entry |
| 36 | `NEXT-SCRIPT-001` | [src/pages/configuration/index.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/configuration/index.tsx#L1) | Unresolved view entry |
| 37 | `NEXT-SCRIPT-001` | [src/pages/curate/\[id\].js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/curate/%5Bid%5D.js#L1) | Unresolved view entry |
| 38 | `NEXT-SCRIPT-001` | [src/pages/curate/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/curate/index.js#L1) | Unresolved view entry |
| 39 | `NEXT-SCRIPT-001` | [src/pages/manageprofile/\[userId\].tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/manageprofile/%5BuserId%5D.tsx#L1) | Unresolved view entry |
| 40 | `NEXT-SCRIPT-001` | [src/pages/manageusers/\[userId\].js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/manageusers/%5BuserId%5D.js#L1) | Unresolved view entry |
| 41 | `NEXT-SCRIPT-001` | [src/pages/manageusers/add/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/manageusers/add/index.js#L1) | Unresolved view entry |
| 42 | `NEXT-SCRIPT-001` | [src/pages/manageusers/index.tsx:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/manageusers/index.tsx#L1) | Unresolved view entry |
| 43 | `NEXT-SCRIPT-001` | [src/pages/notifications/\[userId\].js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/notifications/%5BuserId%5D.js#L1) | Unresolved view entry |
| 44 | `NEXT-SCRIPT-001` | [src/pages/notifications/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/notifications/index.js#L1) | Unresolved view entry |
| 45 | `NEXT-SCRIPT-001` | [src/pages/report/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/report/index.js#L1) | Unresolved view entry |
| 46 | `NEXT-SCRIPT-001` | [src/pages/search/index.js:1](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/search/index.js#L1) | Unresolved view entry |
| 47 | `NEXTAUTH-002` | [src/pages/api/auth/\[...nextauth\].jsx:299](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/auth/%5B...nextauth%5D.jsx#L299) | Cannot verify next-auth#default providers |
| 48 | `NEXTAUTH-003` | [controllers/db/admin.feedbacklog.controller.ts:46](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/admin.feedbacklog.controller.ts#L46) | Cannot verify next-auth/jwt#getToken req |
| 49 | `NEXTAUTH-003` | [controllers/db/adminAuth.controller.ts:23](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/adminAuth.controller.ts#L23) | Cannot verify next-auth/jwt#getToken req |
| 50 | `NEXTAUTH-003` | [controllers/db/authorization.controller.ts:99](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorization.controller.ts#L99) | Cannot verify next-auth/jwt#getToken req |
| 51 | `NEXTAUTH-003` | [controllers/db/authorshipFeedback.controller.ts:24](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorshipFeedback.controller.ts#L24) | Cannot verify next-auth/jwt#getToken req |
| 52 | `NEXTAUTH-003` | [controllers/db/authorships.controller.ts:2776](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2776) | Cannot verify next-auth/jwt#getToken req |
| 53 | `NEXTAUTH-003` | [controllers/db/external.controller.ts:52](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/external.controller.ts#L52) | Cannot verify next-auth/jwt#getToken req |
| 54 | `NEXTAUTH-003` | [controllers/db/orcidProposal.controller.ts:81](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/orcidProposal.controller.ts#L81) | Cannot verify next-auth/jwt#getToken req |
| 55 | `NEXTAUTH-003` | [src/middleware.ts:55](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/middleware.ts#L55) | Cannot verify next-auth/jwt#getToken req |
| 56 | `NEXTAUTH-003` | [src/pages/api/db/admin/view-as/lookup.ts:26](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/db/admin/view-as/lookup.ts#L26) | Cannot verify next-auth/jwt#getToken req |
| 57 | `NEXTAUTH-003` | [src/pages/api/db/author-ids/\[uid\].ts:35](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/db/author-ids/%5Buid%5D.ts#L35) | Cannot verify next-auth/jwt#getToken req |
| 58 | `NEXTAUTH-003` | [src/pages/api/db/external-article/feedback.ts:63](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/db/external-article/feedback.ts#L63) | Cannot verify next-auth/jwt#getToken req |
| 59 | `NEXTAUTH-003` | [src/pages/api/db/users/index.ts:20](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/db/users/index.ts#L20) | Cannot verify next-auth/jwt#getToken req |
| 60 | `NEXTAUTH-003` | [src/pages/api/reciter/external-article/\[uid\].ts:83](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/reciter/external-article/%5Buid%5D.ts#L83) | Cannot verify next-auth/jwt#getToken req |
| 61 | `NEXTAUTH-003` | [src/pages/api/reciter/save/userfeedback/\[uid\].ts:33](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/reciter/save/userfeedback/%5Buid%5D.ts#L33) | Cannot verify next-auth/jwt#getToken req |
| 62 | `NEXTAUTH-003` | [src/pages/api/reciter/update/goldstandard.ts:34](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/pages/api/reciter/update/goldstandard.ts#L34) | Cannot verify next-auth/jwt#getToken req |
| 63 | `NEXTAUTH-007` | [scripts/mint-local-session.mjs:42](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/scripts/mint-local-session.mjs#L42) | Cannot verify next-auth/jwt#encode secret |
| 64 | `NEXTAUTH-007` | [tests/sessionCookieSize.test.mjs:33](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/tests/sessionCookieSize.test.mjs#L33) | Cannot verify next-auth/jwt#encode secret |
| 65 | `NODEMAILER-009` | [controllers/sendNotifications.controller.ts:17](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/sendNotifications.controller.ts#L17) | Cannot verify nodemailer#default.createTransport secure |
| 66 | `NODEMAILER-009` | [src/utils/emailUtilityHelper.js:6](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/utils/emailUtilityHelper.js#L6) | Cannot verify nodemailer#default.createTransport secure |
| 67 | `SEQUELIZE-002` | [controllers/db/authorships.controller.ts:973](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L973) | Unresolved argument of sequelize#Sequelize |
| 68 | `SEQUELIZE-002` | [controllers/db/authorships.controller.ts:991](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L991) | Unresolved argument of sequelize#Sequelize |
| 69 | `SEQUELIZE-002` | [controllers/db/authorships.controller.ts:2703](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2703) | Unresolved argument of sequelize#Sequelize |
| 70 | `SEQUELIZE-002` | [controllers/db/authorships.controller.ts:2721](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2721) | Unresolved argument of sequelize#Sequelize |
| 71 | `SEQUELIZE-002` | [controllers/db/manage-profile/manageProfile.controller.ts:97](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/manage-profile/manageProfile.controller.ts#L97) | Unresolved argument of sequelize#Sequelize |
| 72 | `SEQUELIZE-002` | [controllers/db/reports/bibliometric.docx.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/bibliometric.docx.controller.ts#L44) | Unresolved argument of sequelize#Sequelize |
| 73 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L44) | Unresolved argument of sequelize#Sequelize |
| 74 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.controller.ts:60](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L60) | Unresolved argument of sequelize#Sequelize |
| 75 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:342](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L342) | Unresolved argument of sequelize#Sequelize |
| 76 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:438](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L438) | Unresolved argument of sequelize#Sequelize |
| 77 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:522](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L522) | Unresolved argument of sequelize#Sequelize |
| 78 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:664](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L664) | Unresolved argument of sequelize#Sequelize |
| 79 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:812](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L812) | Unresolved argument of sequelize#Sequelize |
| 80 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:936](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L936) | Unresolved argument of sequelize#Sequelize |
| 81 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:1114](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1114) | Unresolved argument of sequelize#Sequelize |
| 82 | `SEQUELIZE-002` | [controllers/db/reports/publication.report.search.controller.ts:1440](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1440) | Unresolved argument of sequelize#Sequelize |
| 83 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:125](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L125) | Unresolved argument of sequelize#Sequelize |
| 84 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:203](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L203) | Unresolved argument of sequelize#Sequelize |
| 85 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:229](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L229) | Unresolved argument of sequelize#Sequelize |
| 86 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:230](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L230) | Unresolved argument of sequelize#Sequelize |
| 87 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:260](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L260) | Unresolved argument of sequelize#Sequelize |
| 88 | `SEQUELIZE-002` | [controllers/db/reports/report.xlsx.controller.ts:261](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L261) | Unresolved argument of sequelize#Sequelize |
| 89 | `SEQUELIZE-002` | [controllers/db/reports/word.report.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/word.report.controller.ts#L47) | Unresolved argument of sequelize#Sequelize |
| 90 | `SEQUELIZE-002` | [src/lib/acceptedDuplicatesStore.ts:11](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/acceptedDuplicatesStore.ts#L11) | Unresolved argument of sequelize#Sequelize |
| 91 | `SEQUELIZE-002` | [src/lib/externalStore.ts:400](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/externalStore.ts#L400) | Unresolved argument of sequelize#Sequelize |
| 92 | `SEQUELIZE-005` | [src/db/db.ts:3](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/db/db.ts#L3) | Cannot verify sequelize#Sequelize operatorsAliases |
| 93 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:22](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L22) | Unresolved argument of sequelize#literal |
| 94 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:65](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L65) | Unresolved argument of sequelize#literal |
| 95 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:89](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L89) | Unresolved argument of sequelize#literal |
| 96 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:112](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L112) | Unresolved argument of sequelize#literal |
| 97 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:130](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L130) | Unresolved argument of sequelize#literal |
| 98 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:143](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L143) | Unresolved argument of sequelize#literal |
| 99 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:146](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L146) | Unresolved argument of sequelize#literal |
| 100 | `SEQUELIZE-006` | [controllers/db/person.controller.ts:168](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/person.controller.ts#L168) | Unresolved argument of sequelize#literal |
| 101 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:150](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L150) | Unresolved argument of sequelize#Sequelize.literal |
| 102 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:181](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L181) | Unresolved argument of sequelize#Sequelize.literal |
| 103 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:184](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L184) | Unresolved argument of sequelize#Sequelize.literal |
| 104 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:355](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L355) | Unresolved argument of sequelize#Sequelize.literal |
| 105 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:385](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L385) | Unresolved argument of sequelize#Sequelize.literal |
| 106 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.controller.ts:389](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L389) | Unresolved argument of sequelize#Sequelize.literal |
| 107 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:129](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L129) | Unresolved argument of sequelize#Sequelize.literal |
| 108 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:130](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L130) | Unresolved argument of sequelize#Sequelize.literal |
| 109 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:132](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L132) | Unresolved argument of sequelize#Sequelize.literal |
| 110 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:188](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L188) | Unresolved argument of sequelize#Sequelize.literal |
| 111 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:189](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L189) | Unresolved argument of sequelize#Sequelize.literal |
| 112 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:210](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L210) | Unresolved argument of sequelize#Sequelize.literal |
| 113 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:211](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L211) | Unresolved argument of sequelize#Sequelize.literal |
| 114 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1240](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1240) | Unresolved argument of sequelize#Sequelize.literal |
| 115 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1241](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1241) | Unresolved argument of sequelize#Sequelize.literal |
| 116 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1243](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1243) | Unresolved argument of sequelize#Sequelize.literal |
| 117 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1306](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1306) | Unresolved argument of sequelize#Sequelize.literal |
| 118 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1307](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1307) | Unresolved argument of sequelize#Sequelize.literal |
| 119 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1328](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1328) | Unresolved argument of sequelize#Sequelize.literal |
| 120 | `SEQUELIZE-006` | [controllers/db/reports/publication.report.search.controller.ts:1329](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1329) | Unresolved argument of sequelize#Sequelize.literal |
| 121 | `SEQUELIZE-006` | [controllers/db/reports/reportSort.ts:74](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/reportSort.ts#L74) | Unresolved argument of sequelize#Sequelize.literal |
| 122 | `SEQUELIZE-007` | [controllers/db/authorships.controller.ts:991](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L991) | Cannot verify sequelize#Sequelize bind |
| 123 | `SEQUELIZE-007` | [controllers/db/authorships.controller.ts:2703](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2703) | Cannot verify sequelize#Sequelize bind |
| 124 | `SEQUELIZE-007` | [controllers/db/authorships.controller.ts:2721](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2721) | Cannot verify sequelize#Sequelize bind |
| 125 | `SEQUELIZE-007` | [controllers/db/manage-profile/manageProfile.controller.ts:97](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/manage-profile/manageProfile.controller.ts#L97) | Cannot verify sequelize#Sequelize bind |
| 126 | `SEQUELIZE-007` | [controllers/db/reports/bibliometric.docx.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/bibliometric.docx.controller.ts#L44) | Cannot verify sequelize#Sequelize bind |
| 127 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L44) | Cannot verify sequelize#Sequelize bind |
| 128 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.controller.ts:60](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L60) | Cannot verify sequelize#Sequelize bind |
| 129 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:342](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L342) | Cannot verify sequelize#Sequelize bind |
| 130 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:438](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L438) | Cannot verify sequelize#Sequelize bind |
| 131 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:522](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L522) | Cannot verify sequelize#Sequelize bind |
| 132 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:664](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L664) | Cannot verify sequelize#Sequelize bind |
| 133 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:812](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L812) | Cannot verify sequelize#Sequelize bind |
| 134 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:936](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L936) | Cannot verify sequelize#Sequelize bind |
| 135 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:1114](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1114) | Cannot verify sequelize#Sequelize bind |
| 136 | `SEQUELIZE-007` | [controllers/db/reports/publication.report.search.controller.ts:1440](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1440) | Cannot verify sequelize#Sequelize bind |
| 137 | `SEQUELIZE-007` | [controllers/db/reports/report.xlsx.controller.ts:125](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L125) | Cannot verify sequelize#Sequelize bind |
| 138 | `SEQUELIZE-007` | [controllers/db/reports/report.xlsx.controller.ts:203](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L203) | Cannot verify sequelize#Sequelize bind |
| 139 | `SEQUELIZE-007` | [controllers/db/reports/word.report.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/word.report.controller.ts#L47) | Cannot verify sequelize#Sequelize bind |
| 140 | `SEQUELIZE-007` | [repositories/db/userroles.repository.ts:26](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/repositories/db/userroles.repository.ts#L26) | Cannot verify sequelize#Sequelize bind |
| 141 | `SEQUELIZE-007` | [src/lib/acceptedDuplicatesStore.ts:11](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/acceptedDuplicatesStore.ts#L11) | Cannot verify sequelize#Sequelize bind |
| 142 | `SEQUELIZE-007` | [src/lib/authorshipFeedbackEnrich.ts:73](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/authorshipFeedbackEnrich.ts#L73) | Cannot verify sequelize#Sequelize bind |
| 143 | `SEQUELIZE-007` | [src/lib/externalStore.ts:400](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/externalStore.ts#L400) | Cannot verify sequelize#Sequelize bind |
| 144 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:973](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L973) | Cannot verify sequelize#Sequelize replacements |
| 145 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:991](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L991) | Cannot verify sequelize#Sequelize replacements |
| 146 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:1915](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L1915) | Cannot verify sequelize#Sequelize replacements |
| 147 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:1987](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L1987) | Cannot verify sequelize#Sequelize replacements |
| 148 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:2703](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2703) | Cannot verify sequelize#Sequelize replacements |
| 149 | `SEQUELIZE-008` | [controllers/db/authorships.controller.ts:2721](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/authorships.controller.ts#L2721) | Cannot verify sequelize#Sequelize replacements |
| 150 | `SEQUELIZE-008` | [controllers/db/manage-profile/manageProfile.controller.ts:97](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/manage-profile/manageProfile.controller.ts#L97) | Cannot verify sequelize#Sequelize replacements |
| 151 | `SEQUELIZE-008` | [controllers/db/proxy.controller.ts:31](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/proxy.controller.ts#L31) | Cannot verify sequelize#Sequelize replacements |
| 152 | `SEQUELIZE-008` | [controllers/db/reports/bibliometric.docx.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/bibliometric.docx.controller.ts#L44) | Cannot verify sequelize#Sequelize replacements |
| 153 | `SEQUELIZE-008` | [controllers/db/reports/filter.controller.ts:153](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/filter.controller.ts#L153) | Cannot verify sequelize#Sequelize replacements |
| 154 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.controller.ts:44](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L44) | Cannot verify sequelize#Sequelize replacements |
| 155 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.controller.ts:60](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.controller.ts#L60) | Cannot verify sequelize#Sequelize replacements |
| 156 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:342](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L342) | Cannot verify sequelize#Sequelize replacements |
| 157 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:438](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L438) | Cannot verify sequelize#Sequelize replacements |
| 158 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:522](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L522) | Cannot verify sequelize#Sequelize replacements |
| 159 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:664](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L664) | Cannot verify sequelize#Sequelize replacements |
| 160 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:812](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L812) | Cannot verify sequelize#Sequelize replacements |
| 161 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:936](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L936) | Cannot verify sequelize#Sequelize replacements |
| 162 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:1114](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1114) | Cannot verify sequelize#Sequelize replacements |
| 163 | `SEQUELIZE-008` | [controllers/db/reports/publication.report.search.controller.ts:1440](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/publication.report.search.controller.ts#L1440) | Cannot verify sequelize#Sequelize replacements |
| 164 | `SEQUELIZE-008` | [controllers/db/reports/report.xlsx.controller.ts:125](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L125) | Cannot verify sequelize#Sequelize replacements |
| 165 | `SEQUELIZE-008` | [controllers/db/reports/report.xlsx.controller.ts:203](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L203) | Cannot verify sequelize#Sequelize replacements |
| 166 | `SEQUELIZE-008` | [controllers/db/reports/report.xlsx.controller.ts:229](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L229) | Cannot verify sequelize#Sequelize replacements |
| 167 | `SEQUELIZE-008` | [controllers/db/reports/report.xlsx.controller.ts:260](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L260) | Cannot verify sequelize#Sequelize replacements |
| 168 | `SEQUELIZE-008` | [controllers/db/reports/report.xlsx.controller.ts:261](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/report.xlsx.controller.ts#L261) | Cannot verify sequelize#Sequelize replacements |
| 169 | `SEQUELIZE-008` | [controllers/db/reports/reportColumns.ts:57](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/reportColumns.ts#L57) | Cannot verify sequelize#Sequelize replacements |
| 170 | `SEQUELIZE-008` | [controllers/db/reports/word.report.controller.ts:47](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/controllers/db/reports/word.report.controller.ts#L47) | Cannot verify sequelize#Sequelize replacements |
| 171 | `SEQUELIZE-008` | [src/lib/acceptedDuplicatesStore.ts:11](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/acceptedDuplicatesStore.ts#L11) | Cannot verify sequelize#Sequelize replacements |
| 172 | `SEQUELIZE-008` | [src/lib/authorshipFeedbackEnrich.ts:73](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/authorshipFeedbackEnrich.ts#L73) | Cannot verify sequelize#Sequelize replacements |
| 173 | `SEQUELIZE-008` | [src/lib/externalStore.ts:400](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/externalStore.ts#L400) | Cannot verify sequelize#Sequelize replacements |
| 174 | `SEQUELIZE-008` | [src/lib/manualReview.ts:29](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/manualReview.ts#L29) | Cannot verify sequelize#Sequelize replacements |
| 175 | `SEQUELIZE-008` | [src/lib/manualReview.ts:92](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/lib/manualReview.ts#L92) | Cannot verify sequelize#Sequelize replacements |
| 176 | `SEQUELIZE-009` | [src/db/db.ts:3](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/db/db.ts#L3) | Cannot verify sequelize#Sequelize dialect |
| 177 | `SEQUELIZE-010` | [src/db/db.ts:3](https://github.com/wcmc-its/ReCiter-Publication-Manager/blob/895eeac68a1918790859389e71a0abf3358d839b/src/db/db.ts#L3) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.29 | 0 | 51 | 20 | 2,964 |
| `react` | 18.2.0 | 0 | 0 | 0 | 353 |
| `sequelize` | 6.37.8 | 12 | 130 | 111 | 31 |
| `mysql2` | 3.24.6 | 6 | 71 | 7 | 0 |
| `next-auth` | 4.24.15 | 0 | 19 | 18 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 19 | 5 |
| `nodemailer` | 10.3.1 | 0 | 6 | 2 | 6 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **18** | **285** | **177** | **3,361** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 1 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 6 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 6 | 0 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 6 | 18 | 7 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 41 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 1,414 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,414 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 5 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 100 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 23 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 23 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 5 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 17 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 15 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 15 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 2 | 0 | 0 |
| [`NEXTAUTH-007`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-008`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 2 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 119 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 13 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 217 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 8 | 22 | 25 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 55 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 13 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 1 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 4 | 12 | 29 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 26 | 22 | 7 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 32 | 23 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 1 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x).
- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-bedrock-runtime`, `@aws-sdk/client-dynamodb`, `@babel/runtime`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@resvg/resvg-js`, `@types/express`, `@types/handlebars`, `@types/http-build-query`, `@types/jsonwebtoken`, `@types/material-ui`, `@types/next-redux-wrapper`, `@types/node`, `@types/react`, `@types/react-bootstrap`, `@types/react-date-range`, `@types/react-dom`, `@types/react-redux`, `@types/react-slick`, `@types/saml2-js`, `@types/styled-components`, `@types/validator`, `bootstrap`, `dayjs`, `docx`, `eslint`, `eslint-config-next`, `exceljs`, `handlebars`, `http-build-query`, `jwt-decode`, `ldapts`, `moment`, `next-redux-wrapper`, `react-bootstrap`, `react-date-range`, `react-datepicker`, `react-icons`, `react-query`, `react-redux`, `react-slick`, `react-toastify`, `redux`, `redux-devtools-extension`, `redux-thunk`, `reflect-metadata`, `saml2-js`, `sequelize-auto`, `slick-carousel`, `slick-slider`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/wcmc-its/ReCiter-Publication-Manager.git
cd ReCiter-Publication-Manager
git checkout 895eeac68a1918790859389e71a0abf3358d839b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
