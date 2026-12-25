# bzr-sys/bazaar

The scan reported no problems. 160 of the 1,964 checks stayed open.

| | |
|---|---|
| Project | [bzr-sys/bazaar](https://github.com/bzr-sys/bazaar) |
| Commit | [`988bd1a`](https://github.com/bzr-sys/bazaar/tree/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 484 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,964 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,555 | The code follows the rule |
| Open | 160 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 249 | The rule does not concern this place or the installed version |
| **Total** | **1,964** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bzr-sys__bazaar.csv](bzr-sys__bazaar.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 151 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **160** | |

<details>
<summary>All 160 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [server/blob/s3.ts:56](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L56) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [server/blob/s3.ts:84](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L84) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [server/blob/s3.ts:101](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L101) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [server/blob/s3.ts:121](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L121) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [server/blob/s3.ts:146](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L146) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [server/blob/s3.ts:172](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L172) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [server/blob/s3.ts:192](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L192) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [server/blob/s3.ts:201](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L201) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 9 | `AWS-S3-004` | [server/blob/s3.ts:224](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L224) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 10 | `AWS-S3-005` | [server/blob/s3.ts:84](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L84) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-005` | [server/blob/s3.ts:101](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L101) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [server/blob/s3.ts:121](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L121) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-005` | [server/blob/s3.ts:146](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L146) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 14 | `AWS-S3-005` | [server/blob/s3.ts:172](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L172) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 15 | `AWS-S3-005` | [server/blob/s3.ts:192](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L192) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 16 | `AWS-S3-005` | [server/blob/s3.ts:224](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/blob/s3.ts#L224) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 17 | `EXPRESS-005` | [server/server.ts:195](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L195) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-005` | [server/server.ts:237](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L237) | Unresolved condition argument of express#default |
| 19 | `EXPRESS-005` | [server/server.ts:238](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L238) | Unresolved condition argument of express#default |
| 20 | `EXPRESS-005` | [server/server.ts:239](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L239) | Unresolved condition argument of express#default |
| 21 | `EXPRESS-007` | [mock/src/market.ts:136](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/mock/src/market.ts#L136) | A condition decides whether express#default.Router runs |
| 22 | `EXPRESS-007` | [mock/src/market.ts:145](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/mock/src/market.ts#L145) | A condition decides whether express#default.Router runs |
| 23 | `EXPRESS-007` | [mock/src/market.ts:178](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/mock/src/market.ts#L178) | A condition decides whether express#default.Router runs |
| 24 | `EXPRESS-007` | [server/routes/mcp.ts:82](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/mcp.ts#L82) | A condition decides whether express#default.Router runs |
| 25 | `EXPRESS-010` | [server/server.ts:120](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L120) | A condition decides whether express#default runs |
| 26 | `EXPRESS-011` | [server/server.ts:120](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L120) | A condition decides whether express#default runs |
| 27 | `EXPRESS-013` | [server/metrics.ts:44](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/metrics.ts#L44) | Unresolved argument of express#default |
| 28 | `EXPRESS-022` | [server/middleware/csp.ts:49](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/middleware/csp.ts#L49) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [server/routes/app\_authorizations.ts:15](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/app_authorizations.ts#L15) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [server/routes/app\_authorizations.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/app_authorizations.ts#L16) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [server/routes/apps.ts:33](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L33) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-022` | [server/routes/apps.ts:34](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L34) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [server/routes/apps.ts:35](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L35) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [server/routes/apps.ts:36](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L36) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [server/routes/apps.ts:37](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L37) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [server/routes/apps.ts:39](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L39) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [server/routes/apps.ts:40](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L40) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [server/routes/apps.ts:41](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L41) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [server/routes/apps.ts:42](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L42) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [server/routes/apps.ts:47](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L47) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [server/routes/audit-logs.ts:11](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/audit-logs.ts#L11) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [server/routes/connection\_requests.ts:15](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/connection_requests.ts#L15) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [server/routes/connection\_requests.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/connection_requests.ts#L16) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [server/routes/contacts.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/contacts.ts#L16) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [server/routes/contacts.ts:17](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/contacts.ts#L17) | Unresolved argument of express#default.Router |
| 46 | `EXPRESS-022` | [server/routes/contacts.ts:18](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/contacts.ts#L18) | Unresolved argument of express#default.Router |
| 47 | `EXPRESS-022` | [server/routes/contacts.ts:19](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/contacts.ts#L19) | Unresolved argument of express#default.Router |
| 48 | `EXPRESS-022` | [server/routes/contacts.ts:25](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/contacts.ts#L25) | Unresolved argument of express#default.Router |
| 49 | `EXPRESS-022` | [server/routes/databases.ts:14](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/databases.ts#L14) | Unresolved argument of express#default.Router |
| 50 | `EXPRESS-022` | [server/routes/databases.ts:15](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/databases.ts#L15) | Unresolved argument of express#default.Router |
| 51 | `EXPRESS-022` | [server/routes/databases.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/databases.ts#L16) | Unresolved argument of express#default.Router |
| 52 | `EXPRESS-022` | [server/routes/domains.ts:13](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/domains.ts#L13) | Unresolved argument of express#default.Router |
| 53 | `EXPRESS-022` | [server/routes/domains.ts:14](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/domains.ts#L14) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-022` | [server/routes/domains.ts:15](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/domains.ts#L15) | Unresolved argument of express#default.Router |
| 55 | `EXPRESS-022` | [server/routes/domains.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/domains.ts#L16) | Unresolved argument of express#default.Router |
| 56 | `EXPRESS-022` | [server/routes/links.ts:9](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/links.ts#L9) | Unresolved argument of express#default.Router |
| 57 | `EXPRESS-022` | [server/routes/links.ts:10](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/links.ts#L10) | Unresolved argument of express#default.Router |
| 58 | `EXPRESS-022` | [server/routes/login.ts:7](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/login.ts#L7) | Unresolved argument of express#default.Router |
| 59 | `EXPRESS-022` | [server/routes/notifications.ts:19](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L19) | Unresolved argument of express#default.Router |
| 60 | `EXPRESS-022` | [server/routes/notifications.ts:20](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L20) | Unresolved argument of express#default.Router |
| 61 | `EXPRESS-022` | [server/routes/notifications.ts:22](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L22) | Unresolved argument of express#default.Router |
| 62 | `EXPRESS-022` | [server/routes/notifications.ts:23](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L23) | Unresolved argument of express#default.Router |
| 63 | `EXPRESS-022` | [server/routes/notifications.ts:24](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L24) | Unresolved argument of express#default.Router |
| 64 | `EXPRESS-022` | [server/routes/notifications.ts:25](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L25) | Unresolved argument of express#default.Router |
| 65 | `EXPRESS-022` | [server/routes/notifications.ts:26](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L26) | Unresolved argument of express#default.Router |
| 66 | `EXPRESS-022` | [server/routes/notifications.ts:27](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L27) | Unresolved argument of express#default.Router |
| 67 | `EXPRESS-022` | [server/routes/notifications.ts:28](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L28) | Unresolved argument of express#default.Router |
| 68 | `EXPRESS-022` | [server/routes/notifications.ts:29](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/notifications.ts#L29) | Unresolved argument of express#default.Router |
| 69 | `EXPRESS-022` | [server/routes/oauth2.ts:15](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/oauth2.ts#L15) | Unresolved argument of express#default.Router |
| 70 | `EXPRESS-022` | [server/routes/oauth2.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/oauth2.ts#L16) | Unresolved argument of express#default.Router |
| 71 | `EXPRESS-022` | [server/routes/oauth2.ts:21](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/oauth2.ts#L21) | Unresolved argument of express#default.Router |
| 72 | `EXPRESS-022` | [server/routes/oauth2.ts:22](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/oauth2.ts#L22) | Unresolved argument of express#default.Router |
| 73 | `EXPRESS-022` | [server/routes/organizations.ts:24](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L24) | Unresolved argument of express#default.Router |
| 74 | `EXPRESS-022` | [server/routes/organizations.ts:30](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L30) | Unresolved argument of express#default.Router |
| 75 | `EXPRESS-022` | [server/routes/organizations.ts:31](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L31) | Unresolved argument of express#default.Router |
| 76 | `EXPRESS-022` | [server/routes/organizations.ts:38](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L38) | Unresolved argument of express#default.Router |
| 77 | `EXPRESS-022` | [server/routes/organizations.ts:42](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L42) | Unresolved argument of express#default.Router |
| 78 | `EXPRESS-022` | [server/routes/organizations.ts:43](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L43) | Unresolved argument of express#default.Router |
| 79 | `EXPRESS-022` | [server/routes/organizations.ts:46](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L46) | Unresolved argument of express#default.Router |
| 80 | `EXPRESS-022` | [server/routes/organizations.ts:47](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/organizations.ts#L47) | Unresolved argument of express#default.Router |
| 81 | `EXPRESS-022` | [server/routes/profiles.ts:9](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/profiles.ts#L9) | Unresolved argument of express#default.Router |
| 82 | `EXPRESS-022` | [server/routes/profiles.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/profiles.ts#L16) | Unresolved argument of express#default.Router |
| 83 | `EXPRESS-022` | [server/routes/sdk.ts:43](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sdk.ts#L43) | Unresolved argument of express#default.Router |
| 84 | `EXPRESS-022` | [server/routes/sdk.ts:50](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sdk.ts#L50) | Unresolved argument of express#default.Router |
| 85 | `EXPRESS-022` | [server/routes/sdk.ts:57](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sdk.ts#L57) | Unresolved argument of express#default.Router |
| 86 | `EXPRESS-022` | [server/routes/sessions.ts:10](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sessions.ts#L10) | Unresolved argument of express#default.Router |
| 87 | `EXPRESS-022` | [server/routes/sessions.ts:11](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sessions.ts#L11) | Unresolved argument of express#default.Router |
| 88 | `EXPRESS-022` | [server/routes/team-permissions.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/team-permissions.ts#L16) | Unresolved argument of express#default.Router |
| 89 | `EXPRESS-022` | [server/routes/team-permissions.ts:17](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/team-permissions.ts#L17) | Unresolved argument of express#default.Router |
| 90 | `EXPRESS-022` | [server/routes/team-permissions.ts:18](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/team-permissions.ts#L18) | Unresolved argument of express#default.Router |
| 91 | `EXPRESS-022` | [server/routes/team-permissions.ts:19](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/team-permissions.ts#L19) | Unresolved argument of express#default.Router |
| 92 | `EXPRESS-022` | [server/routes/team-permissions.ts:20](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/team-permissions.ts#L20) | Unresolved argument of express#default.Router |
| 93 | `EXPRESS-022` | [server/routes/teams.ts:25](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L25) | Unresolved argument of express#default.Router |
| 94 | `EXPRESS-022` | [server/routes/teams.ts:26](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L26) | Unresolved argument of express#default.Router |
| 95 | `EXPRESS-022` | [server/routes/teams.ts:37](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L37) | Unresolved argument of express#default.Router |
| 96 | `EXPRESS-022` | [server/routes/teams.ts:38](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L38) | Unresolved argument of express#default.Router |
| 97 | `EXPRESS-022` | [server/routes/teams.ts:39](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L39) | Unresolved argument of express#default.Router |
| 98 | `EXPRESS-022` | [server/routes/teams.ts:40](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L40) | Unresolved argument of express#default.Router |
| 99 | `EXPRESS-022` | [server/routes/teams.ts:41](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L41) | Unresolved argument of express#default.Router |
| 100 | `EXPRESS-022` | [server/routes/teams.ts:42](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L42) | Unresolved argument of express#default.Router |
| 101 | `EXPRESS-022` | [server/routes/teams.ts:43](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L43) | Unresolved argument of express#default.Router |
| 102 | `EXPRESS-022` | [server/routes/teams.ts:44](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L44) | Unresolved argument of express#default.Router |
| 103 | `EXPRESS-022` | [server/routes/teams.ts:45](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/teams.ts#L45) | Unresolved argument of express#default.Router |
| 104 | `EXPRESS-022` | [server/routes/tools.ts:19](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L19) | Unresolved argument of express#default.Router |
| 105 | `EXPRESS-022` | [server/routes/tools.ts:20](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L20) | Unresolved argument of express#default.Router |
| 106 | `EXPRESS-022` | [server/routes/tools.ts:24](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L24) | Unresolved argument of express#default.Router |
| 107 | `EXPRESS-022` | [server/routes/tools.ts:25](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L25) | Unresolved argument of express#default.Router |
| 108 | `EXPRESS-022` | [server/routes/tools.ts:26](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L26) | Unresolved argument of express#default.Router |
| 109 | `EXPRESS-022` | [server/routes/tools.ts:27](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L27) | Unresolved argument of express#default.Router |
| 110 | `EXPRESS-022` | [server/routes/tools.ts:28](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/tools.ts#L28) | Unresolved argument of express#default.Router |
| 111 | `EXPRESS-022` | [server/routes/users.ts:23](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L23) | Unresolved argument of express#default.Router |
| 112 | `EXPRESS-022` | [server/routes/users.ts:24](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L24) | Unresolved argument of express#default.Router |
| 113 | `EXPRESS-022` | [server/routes/users.ts:25](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L25) | Unresolved argument of express#default.Router |
| 114 | `EXPRESS-022` | [server/routes/users.ts:26](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L26) | Unresolved argument of express#default.Router |
| 115 | `EXPRESS-022` | [server/routes/users.ts:27](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L27) | Unresolved argument of express#default.Router |
| 116 | `EXPRESS-022` | [server/routes/users.ts:28](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/users.ts#L28) | Unresolved argument of express#default.Router |
| 117 | `EXPRESS-022` | [server/routes/workos-auth.ts:28](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L28) | A condition decides whether express#default.Router runs |
| 118 | `EXPRESS-022` | [server/routes/workos-auth.ts:29](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L29) | A condition decides whether express#default.Router runs |
| 119 | `EXPRESS-022` | [server/routes/workos-auth.ts:33](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L33) | Unresolved argument of express#default.Router |
| 120 | `EXPRESS-022` | [server/routes/workos-auth.ts:38](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L38) | Unresolved argument of express#default.Router |
| 121 | `EXPRESS-022` | [server/routes/workos-auth.ts:39](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L39) | Unresolved argument of express#default.Router |
| 122 | `EXPRESS-022` | [server/routes/workos-auth.ts:47](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/workos-auth.ts#L47) | A condition decides whether express#default.Router runs |
| 123 | `EXPRESS-022` | [server/server.ts:184](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L184) | Unresolved argument of express#default |
| 124 | `EXPRESS-022` | [server/server.ts:190](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L190) | Unresolved argument of express#default |
| 125 | `JWT-002` | [server/tests/files-url.test.ts:340](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/files-url.test.ts#L340) | Unresolved argument of jsonwebtoken#default.sign |
| 126 | `JWT-002` | [server/tests/files-url.test.ts:386](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/files-url.test.ts#L386) | Unresolved argument of jsonwebtoken#default.sign |
| 127 | `JWT-002` | [server/tests/files-url.test.ts:404](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/files-url.test.ts#L404) | Unresolved argument of jsonwebtoken#default.sign |
| 128 | `JWT-002` | [server/tests/logout-everywhere.test.ts:190](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/logout-everywhere.test.ts#L190) | Unresolved argument of jsonwebtoken#default.sign |
| 129 | `JWT-002` | [server/utils/file-url.ts:44](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/utils/file-url.ts#L44) | Unresolved argument of jsonwebtoken#default.sign |
| 130 | `JWT-003` | [server/utils/file-url.ts:58](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/utils/file-url.ts#L58) | Unresolved argument of jsonwebtoken#default.verify |
| 131 | `MULTER-004` | [server/routes/apps.ts:23](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/apps.ts#L23) | Cannot verify multer#default limits.fileSize |
| 132 | `MULTER-004` | [server/routes/sdk.ts:16](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/routes/sdk.ts#L16) | Cannot verify multer#default limits.fileSize |
| 133 | `PINO-007` | [server/logger.ts:44](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/logger.ts#L44) | Cannot verify pino#default transport.targets |
| 134 | `PINO-011` | [server/logger.ts:44](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/logger.ts#L44) | Cannot verify pino#default redact.paths |
| 135 | `PINO-011` | [server/tests/files-url.test.ts:60](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/files-url.test.ts#L60) | Cannot verify pino#default redact.paths |
| 136 | `RESEND-004` | [server/email/resend.ts:14](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/email/resend.ts#L14) | Unresolved argument of resend#Resend |
| 137 | `RESEND-010` | [server/email/resend.ts:69](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/email/resend.ts#L69) | Cannot verify resend#Resend segments, topics |
| 138 | `SOCKETIO-004` | [server/server.ts:259](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/server.ts#L259) | Unresolved argument of socket.io#Server |
| 139 | `SUPERTEST-001` | [server/tests/deployment-hooks.test.ts:66](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/deployment-hooks.test.ts#L66) | Unresolved argument of supertest#default |
| 140 | `SUPERTEST-001` | [server/tests/profile-gate.test.ts:120](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/profile-gate.test.ts#L120) | Unresolved argument of supertest#default |
| 141 | `SUPERTEST-001` | [server/tests/tool-spec/tool-data.test.ts:234](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L234) | Unresolved argument of supertest#default |
| 142 | `SUPERTEST-001` | [server/tests/tool-spec/tool-data.test.ts:249](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L249) | Unresolved argument of supertest#default |
| 143 | `SUPERTEST-001` | [server/tests/tool-spec/tool-data.test.ts:250](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L250) | Unresolved argument of supertest#default |
| 144 | `SUPERTEST-001` | [server/tests/tool-spec/tool-data.test.ts:253](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L253) | Unresolved argument of supertest#default |
| 145 | `SUPERTEST-007` | [server/tests/tool-spec/tool-data.test.ts:234](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L234) | Unresolved argument of supertest#default |
| 146 | `SUPERTEST-007` | [server/tests/tool-spec/tool-data.test.ts:249](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L249) | Unresolved argument of supertest#default |
| 147 | `SUPERTEST-007` | [server/tests/tool-spec/tool-data.test.ts:250](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L250) | Unresolved argument of supertest#default |
| 148 | `SUPERTEST-007` | [server/tests/tool-spec/tool-data.test.ts:253](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/server/tests/tool-spec/tool-data.test.ts#L253) | Unresolved argument of supertest#default |
| 149 | `VUE-005` | [frontend/src/components/ConnectedTools.test.ts:30](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/ConnectedTools.test.ts#L30) | Unresolved argument of vue#createApp |
| 150 | `VUE-005` | [frontend/src/components/LoginFlow.test.ts:75](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/LoginFlow.test.ts#L75) | Unresolved argument of vue#createApp |
| 151 | `VUE-005` | [frontend/src/components/LoginFlow.test.ts:158](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/LoginFlow.test.ts#L158) | Unresolved argument of vue#createApp |
| 152 | `VUE-005` | [frontend/src/components/MyOrgsCard.test.ts:117](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/MyOrgsCard.test.ts#L117) | Unresolved argument of vue#createApp |
| 153 | `VUE-005` | [frontend/src/components/OrgCard.test.ts:84](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/OrgCard.test.ts#L84) | Unresolved argument of vue#createApp |
| 154 | `VUE-005` | [frontend/src/components/OrgsCard.test.ts:118](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/components/OrgsCard.test.ts#L118) | Unresolved argument of vue#createApp |
| 155 | `VUE-005` | [frontend/src/dashboard.ts:17](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/dashboard.ts#L17) | Unresolved argument of vue#createApp |
| 156 | `VUE-005` | [frontend/src/views/ConnectView.test.ts:78](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/views/ConnectView.test.ts#L78) | Unresolved argument of vue#createApp |
| 157 | `VUE-005` | [frontend/src/views/ConnectView.test.ts:126](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/views/ConnectView.test.ts#L126) | Unresolved argument of vue#createApp |
| 158 | `VUE-005` | [frontend/src/views/ConnectView.test.ts:269](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/views/ConnectView.test.ts#L269) | Unresolved argument of vue#createApp |
| 159 | `VUE-007` | [frontend/src/dashboard.ts:18](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/dashboard.ts#L18) | Unresolved argument of vue#createApp |
| 160 | `VUE-007` | [frontend/src/dashboard.ts:19](https://github.com/bzr-sys/bazaar/blob/988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9/frontend/src/dashboard.ts#L19) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 1,238 | 10 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 219 |
| `express` | 5.3.0 | 0 | 43 | 108 | 3 |
| `jsonwebtoken` | 9.0.3 | 0 | 66 | 6 | 11 |
| `zod` | 4.6.7 | 0 | 71 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 51 | 0 | 6 |
| `vue` | 3.5.46 | 0 | 27 | 12 | 0 |
| `@aws-sdk/client-s3` | 3.1178.0 | 0 | 11 | 16 | 1 |
| `pino` | 10.4.0 | 0 | 16 | 3 | 6 |
| `multer` | 2.5.0 | 0 | 17 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 2 |
| `resend` | 6.40.1 | 0 | 3 | 2 | 0 |
| `socket.io` | 4.8.4 | 0 | 4 | 1 | 0 |
| `astro` | 7.4.13 | 0 | 3 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 2 | 0 | 1 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,555** | **160** | **249** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 7 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 9 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 3 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 7 | 4 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 15 | 97 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 9 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 3 | 5 | 1 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 3 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 9 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 9 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 7 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 7 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 7 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 7 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 3 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 6 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 6 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 6 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 7 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 11 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 267 | 6 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 656 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 271 | 4 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 43 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 26 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 120 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 32 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 32 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 4 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 5 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 16 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 6 | 10 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 4 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 53 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/starlight`, `@babel/core`, `@badgateway/oauth2-client`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/dotgothic16`, `@fontsource/silkscreen`, `@getbrevo/brevo`, `@modelcontextprotocol/sdk`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tsconfig/node20`, `@types/connect-history-api-fallback`, `@types/cors`, `@types/debug`, `@types/express`, `@types/jsonwebtoken`, `@types/lodash`, `@types/minimist`, `@types/multer`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vue/eslint-config-prettier`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `@workos-inc/node`, `async-mutex`, `better-sqlite3`, `concurrently`, `connect-history-api-fallback`, `daisyui`, `debug`, `dotenv`, `eslint`, `eslint-plugin-vue`, `fallow`, `fast-check`, `happy-dom`, `joi`, `jsdom`, `lodash`, `minimist`, `npm-run-all2`, `pinia`, `pino-http`, `pino-pretty`, `prettier`, `prettier-plugin-astro`, `prom-client`, `rollup`, `rollup-plugin-esbuild`, `rollup-plugin-polyfill-node`, `sharp`, `socket.io-client`, `tslib`, `turbo`, `typedoc`, `typescript`, `typescript-eslint`, `uuidv7`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bzr-sys/bazaar.git
cd bazaar
git checkout 988bd1a2ee2791ae9be1aebdb744e9ae466bf1f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
