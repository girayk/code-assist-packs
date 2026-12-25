# ImGoodBai/goodable

The scan reported no problems. 91 of the 2,110 checks stayed open.

| | |
|---|---|
| Project | [ImGoodBai/goodable](https://github.com/ImGoodBai/goodable), "AI-Powered Web App Builder - Build apps with natural language using Claude Code, Cursor, and more" |
| Commit | [`c14e5ad`](https://github.com/ImGoodBai/goodable/tree/c14e5ad179a0ef83eac21c78db51d512a63ac92f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 239 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,110 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 553 | The code follows the rule |
| Open | 91 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,466 | The rule does not concern this place or the installed version |
| **Total** | **2,110** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ImGoodBai__goodable.csv](ImGoodBai__goodable.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 91 | Another function builds it. |
| **Total** | **91** | |

<details>
<summary>All 91 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/assets/\[project\_id\]/\[filename\]/route.ts:30](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/assets/%5Bproject_id%5D/%5Bfilename%5D/route.ts#L30) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [app/api/assets/\[project\_id\]/logo/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/assets/%5Bproject_id%5D/logo/route.ts#L11) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [app/api/assets/\[project\_id\]/upload/route.ts:16](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/assets/%5Bproject_id%5D/upload/route.ts#L16) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/act/route.ts:229](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/act/route.ts#L229) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/active-session/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/active-session/route.ts#L8) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/approve-plan/route.ts:18](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/approve-plan/route.ts#L18) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/cli-preference/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/cli-preference/route.ts#L11) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/cli-preference/route.ts:24](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/cli-preference/route.ts#L24) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/interrupt/route.ts:14](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/interrupt/route.ts#L14) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/messages/route.ts:19](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/messages/route.ts#L19) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/messages/route.ts:65](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/messages/route.ts#L65) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/messages/route.ts:153](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/messages/route.ts#L153) | Unresolved result flow for DELETE |
| 13 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/pending-plan/route.ts:17](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/pending-plan/route.ts#L17) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/sessions/\[session\_id\]/status/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/sessions/%5Bsession_id%5D/status/route.ts#L8) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/chat/\[project\_id\]/stream/route.ts:19](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/chat/%5Bproject_id%5D/stream/route.ts#L19) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/employees/\[id\]/route.ts:20](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/%5Bid%5D/route.ts#L20) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/employees/\[id\]/route.ts:42](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/%5Bid%5D/route.ts#L42) | Unresolved result flow for PUT |
| 18 | `NEXT-HANDLER-001` | [app/api/employees/\[id\]/route.ts:66](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/%5Bid%5D/route.ts#L66) | Unresolved result flow for DELETE |
| 19 | `NEXT-HANDLER-001` | [app/api/employees/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/route.ts#L11) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/employees/route.ts:24](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/route.ts#L24) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/employees/stats/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/employees/stats/route.ts#L11) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/\[key\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/%5Bkey%5D/route.ts#L8) | Unresolved result flow for PUT |
| 23 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/\[key\]/route.ts:44](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/%5Bkey%5D/route.ts#L44) | Unresolved result flow for DELETE |
| 24 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/conflicts/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/conflicts/route.ts#L8) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/route.ts#L8) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/route.ts:26](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/route.ts#L26) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/sync/db-to-file/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/sync/db-to-file/route.ts#L8) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/sync/file-to-db/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/sync/file-to-db/route.ts#L8) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/env/\[project\_id\]/upsert/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/env/%5Bproject_id%5D/upsert/route.ts#L8) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/github/check-repo/\[repo\_name\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/github/check-repo/%5Brepo_name%5D/route.ts#L8) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/github/create-repo/route.ts:4](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/github/create-repo/route.ts#L4) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/network/lan-ip/route.ts:7](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/network/lan-ip/route.ts#L7) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/permissions/confirm/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/permissions/confirm/route.ts#L11) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/permissions/pending/route.ts:9](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/permissions/pending/route.ts#L9) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/aliyun/deploy/route.ts:15](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/aliyun/deploy/route.ts#L15) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/aliyun/prepare/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/aliyun/prepare/route.ts#L8) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/aliyun/status/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/aliyun/status/route.ts#L13) | Unresolved result flow for GET |
| 38 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/files/content/route.ts:16](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/files/content/route.ts#L16) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/files/content/route.ts:54](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/files/content/route.ts#L54) | Unresolved result flow for PUT |
| 40 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/files/route.ts:12](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/files/route.ts#L12) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/github/connect/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/github/connect/route.ts#L8) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/github/push/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/github/push/route.ts#L8) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/install-dependencies/route.ts:14](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/install-dependencies/route.ts#L14) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/log/frontend/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/log/frontend/route.ts#L8) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/preview/start/route.ts:14](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/preview/start/route.ts#L14) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/preview/status/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/preview/status/route.ts#L13) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/preview/stop/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/preview/stop/route.ts#L13) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/route.ts:25](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/route.ts#L25) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/route.ts:58](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/route.ts#L58) | Unresolved result flow for PUT |
| 50 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/route.ts:115](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/route.ts#L115) | Unresolved result flow for DELETE |
| 51 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/services/\[service\_id\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/services/%5Bservice_id%5D/route.ts#L8) | Unresolved result flow for DELETE |
| 52 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/services/route.ts:9](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/services/route.ts#L9) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/supabase/connect/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/supabase/connect/route.ts#L8) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/thumbnail/route.ts:34](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/thumbnail/route.ts#L34) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/timeline/stream/route.ts:19](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/timeline/stream/route.ts#L19) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/vercel/connect/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/vercel/connect/route.ts#L8) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/vercel/deploy/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/vercel/deploy/route.ts#L8) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [app/api/projects/\[project\_id\]/vercel/deployment/current/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/%5Bproject_id%5D/vercel/deployment/current/route.ts#L8) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:19](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/route.ts#L19) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:32](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/projects/route.ts#L32) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [app/api/repo/\[project\_id\]/file/route.ts:89](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/repo/%5Bproject_id%5D/file/route.ts#L89) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [app/api/repo/\[project\_id\]/file/route.ts:151](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/repo/%5Bproject_id%5D/file/route.ts#L151) | Unresolved result flow for PUT |
| 63 | `NEXT-HANDLER-001` | [app/api/repo/\[project\_id\]/tree/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/repo/%5Bproject_id%5D/tree/route.ts#L13) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [app/api/settings/cli-status/route.ts:108](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/cli-status/route.ts#L108) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [app/api/settings/global/route.ts:17](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/global/route.ts#L17) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [app/api/settings/global/route.ts:17](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/global/route.ts#L17) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [app/api/settings/global/route.ts:22](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/global/route.ts#L22) | Unresolved result flow for PUT |
| 68 | `NEXT-HANDLER-001` | [app/api/settings/global/route.ts:22](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/global/route.ts#L22) | Unresolved result flow for PUT |
| 69 | `NEXT-HANDLER-001` | [app/api/settings/prompts/route.ts:15](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/prompts/route.ts#L15) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [app/api/settings/prompts/route.ts:39](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/prompts/route.ts#L39) | Unresolved result flow for PUT |
| 71 | `NEXT-HANDLER-001` | [app/api/settings/prompts/route.ts:93](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/prompts/route.ts#L93) | Unresolved result flow for DELETE |
| 72 | `NEXT-HANDLER-001` | [app/api/settings/test-api/route.ts:87](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/settings/test-api/route.ts#L87) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/detail/route.ts:11](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/detail/route.ts#L11) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/env/route.ts:12](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/env/route.ts#L12) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/env/route.ts:37](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/env/route.ts#L37) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/fork/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/fork/route.ts#L13) | Unresolved result flow for POST |
| 77 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/route.ts:15](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/route.ts#L15) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/route.ts:38](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/route.ts#L38) | Unresolved result flow for DELETE |
| 79 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/route.ts:52](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/route.ts#L52) | Unresolved result flow for PATCH |
| 80 | `NEXT-HANDLER-001` | [app/api/skills/\[name\]/run/route.ts:9](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/%5Bname%5D/run/route.ts#L9) | Unresolved result flow for POST |
| 81 | `NEXT-HANDLER-001` | [app/api/skills/import/route.ts:13](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/import/route.ts#L13) | Unresolved result flow for POST |
| 82 | `NEXT-HANDLER-001` | [app/api/skills/route.ts:10](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/route.ts#L10) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [app/api/skills/route.ts:23](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/skills/route.ts#L23) | Unresolved result flow for POST |
| 84 | `NEXT-HANDLER-001` | [app/api/supabase/create-project/route.ts:4](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/supabase/create-project/route.ts#L4) | Unresolved result flow for POST |
| 85 | `NEXT-HANDLER-001` | [app/api/supabase/organizations/route.ts:4](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/supabase/organizations/route.ts#L4) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [app/api/supabase/projects/\[supabase\_project\_id\]/api-keys/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/supabase/projects/%5Bsupabase_project_id%5D/api-keys/route.ts#L8) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [app/api/supabase/projects/\[supabase\_project\_id\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/supabase/projects/%5Bsupabase_project_id%5D/route.ts#L8) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [app/api/tokens/\[...segments\]/route.ts:17](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/tokens/%5B...segments%5D/route.ts#L17) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [app/api/tokens/\[...segments\]/route.ts:58](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/tokens/%5B...segments%5D/route.ts#L58) | Unresolved result flow for DELETE |
| 90 | `NEXT-HANDLER-001` | [app/api/tokens/route.ts:5](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/tokens/route.ts#L5) | Unresolved result flow for POST |
| 91 | `NEXT-HANDLER-001` | [app/api/vercel/check-project/\[name\]/route.ts:8](https://github.com/ImGoodBai/goodable/blob/c14e5ad179a0ef83eac21c78db51d512a63ac92f/app/api/vercel/check-project/%5Bname%5D/route.ts#L8) | Unresolved result flow for GET |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.35, 15.5.6 | 0 | 227 | 91 | 1,464 |
| `react` | 18.3.1, 19.0.0 | 0 | 317 | 0 | 2 |
| `drizzle-orm` | 0.45.1 | 0 | 9 | 0 | 0 |
| `react-dom` | 18.3.1, 19.0.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **553** | **91** | **1,466** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 9 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 560 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 74 | 0 | 4 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 560 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 1 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 91 | 3 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 10 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 94 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 2 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 2 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 126 | 0 | 10 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 94 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 82 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 97 | 0 | 1 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 202 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next` 14.2.35 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.18 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `playwright`, so their rules did not run.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@paralleldrive/cuid2`, `@tailwindcss/typography`, `@types/adm-zip`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `adm-zip`, `autoprefixer`, `better-sqlite3`, `cross-env`, `docx`, `dotenv`, `drizzle-kit`, `electron`, `electron-builder`, `eslint`, `eslint-config-next`, `fflate`, `framer-motion`, `front-matter`, `gray-matter`, `highlight.js`, `lucide-react`, `marked`, `postcss`, `prettier`, `qrcode.react`, `react-markdown`, `reading-time`, `rehype-raw`, `remark-gfm`, `sharp`, `tree-kill`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ImGoodBai/goodable.git
cd goodable
git checkout c14e5ad179a0ef83eac21c78db51d512a63ac92f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
