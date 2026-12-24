# PeerDB-io/peerdb

The scan reported no problems. 211 of the 1,699 checks stayed open.

| | |
|---|---|
| Project | [PeerDB-io/peerdb](https://github.com/PeerDB-io/peerdb) |
| Commit | [`1d00152`](https://github.com/PeerDB-io/peerdb/tree/1d00152711a999018541caf27bc8d7336ec6d734) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 305 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,699 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 350 | The code follows the rule |
| Open | 211 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,138 | The rule does not concern this place or the installed version |
| **Total** | **1,699** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [PeerDB-io__peerdb.csv](PeerDB-io__peerdb.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 134 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 46 | Another function builds it. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 11 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **211** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([ui/next.config.js:2](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L2))

<details>
<summary>All 211 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [ui/app/alert-config/layout.tsx:7](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/layout.tsx#L7) | - |
| 2 | `NEXT-ACTION-001` | [ui/app/mirror-logs/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/layout.tsx#L8) | - |
| 3 | `NEXT-ACTION-001` | [ui/app/mirrors/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/layout.tsx#L8) | - |
| 4 | `NEXT-ACTION-001` | [ui/app/page.tsx:7](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/page.tsx#L7) | - |
| 5 | `NEXT-ACTION-001` | [ui/app/peers/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/layout.tsx#L8) | - |
| 6 | `NEXT-ACTION-001` | [ui/app/rest/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/layout.tsx#L8) | - |
| 7 | `NEXT-ACTION-001` | [ui/app/scripts/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/layout.tsx#L8) | - |
| 8 | `NEXT-ACTION-001` | [ui/app/settings/layout.tsx:7](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/layout.tsx#L7) | - |
| 9 | `NEXT-ACTION-001` | [ui/app/supabase/layout.tsx:8](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/layout.tsx#L8) | - |
| 10 | `NEXT-APP-001` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [ui/app/api/mirror-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [ui/app/api/peer-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [ui/app/api/supabase/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [ui/app/api/v1/\[...slug\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [ui/app/api/version/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [ui/app/mirrors/\[mirrorId\]/edit/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/edit/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [ui/app/mirrors/\[mirrorId\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [ui/app/mirrors/errors/\[mirrorName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/errors/%5BmirrorName%5D/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [ui/app/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [ui/app/peers/\[peerName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/%5BpeerName%5D/page.tsx#L1) | - |
| 28 | `NEXT-APP-001` | [ui/app/peers/create/\[peerType\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/%5BpeerType%5D/page.tsx#L1) | - |
| 29 | `NEXT-APP-001` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | - |
| 30 | `NEXT-APP-001` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | - |
| 32 | `NEXT-APP-001` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | - |
| 33 | `NEXT-APP-001` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | - |
| 34 | `NEXT-APP-001` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | - |
| 35 | `NEXT-APP-001` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | - |
| 36 | `NEXT-CLIENT-001` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | - |
| 37 | `NEXT-CLIENT-001` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | - |
| 38 | `NEXT-CLIENT-001` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | - |
| 39 | `NEXT-CLIENT-001` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | - |
| 40 | `NEXT-CLIENT-001` | [ui/app/mirrors/errors/\[mirrorName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/errors/%5BmirrorName%5D/page.tsx#L1) | - |
| 41 | `NEXT-CLIENT-001` | [ui/app/mirrors/errors/\[mirrorName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/errors/%5BmirrorName%5D/page.tsx#L1) | - |
| 42 | `NEXT-CLIENT-001` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | - |
| 43 | `NEXT-CLIENT-001` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | - |
| 44 | `NEXT-CLIENT-001` | [ui/app/peers/create/\[peerType\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/%5BpeerType%5D/page.tsx#L1) | - |
| 45 | `NEXT-CLIENT-001` | [ui/app/peers/create/\[peerType\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/%5BpeerType%5D/page.tsx#L1) | - |
| 46 | `NEXT-CLIENT-001` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | - |
| 47 | `NEXT-CLIENT-001` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | - |
| 48 | `NEXT-CLIENT-001` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | - |
| 49 | `NEXT-CLIENT-001` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | - |
| 50 | `NEXT-CLIENT-001` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | - |
| 51 | `NEXT-CLIENT-001` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | - |
| 52 | `NEXT-CLIENT-001` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | - |
| 53 | `NEXT-CLIENT-001` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | - |
| 54 | `NEXT-CLIENT-001` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | - |
| 55 | `NEXT-CLIENT-001` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | - |
| 56 | `NEXT-CLIENT-001` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | - |
| 57 | `NEXT-CLIENT-001` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | - |
| 58 | `NEXT-CLIENT-001` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | - |
| 59 | `NEXT-CLIENT-001` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | - |
| 60 | `NEXT-CONFIG-001` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 61 | `NEXT-CONFIG-002` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration field distDir |
| 62 | `NEXT-CONFIG-003` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration field basePath |
| 63 | `NEXT-EXPORT-001` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration combination |
| 64 | `NEXT-FETCH-001` | [ui/app/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/layout.tsx#L1) | - |
| 65 | `NEXT-FETCH-001` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | - |
| 66 | `NEXT-FETCH-001` | [ui/app/mirrors/\[mirrorId\]/edit/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/edit/page.tsx#L1) | - |
| 67 | `NEXT-FETCH-001` | [ui/app/mirrors/\[mirrorId\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/page.tsx#L1) | - |
| 68 | `NEXT-FETCH-001` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | - |
| 69 | `NEXT-FETCH-001` | [ui/app/peers/\[peerName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/%5BpeerName%5D/page.tsx#L1) | - |
| 70 | `NEXT-GROUP-001` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | - |
| 71 | `NEXT-GROUP-001` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | - |
| 72 | `NEXT-GROUP-001` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | - |
| 73 | `NEXT-GROUP-001` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | - |
| 74 | `NEXT-GROUP-001` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | - |
| 75 | `NEXT-GROUP-001` | [ui/app/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/page.tsx#L1) | - |
| 76 | `NEXT-GROUP-001` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | - |
| 77 | `NEXT-GROUP-001` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | - |
| 78 | `NEXT-GROUP-001` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | - |
| 79 | `NEXT-GROUP-001` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | - |
| 80 | `NEXT-GROUP-001` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | - |
| 81 | `NEXT-GROUP-001` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | - |
| 82 | `NEXT-GROUP-001` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | - |
| 83 | `NEXT-HANDLER-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:20](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L20) | Unresolved result flow for POST |
| 85 | `NEXT-HANDLER-001` | [ui/app/api/mirror-types/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L5) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L5) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [ui/app/api/peer-types/route.ts:15](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L15) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L5) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [ui/app/api/supabase/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L6) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:4](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L4) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:21](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L21) | Unresolved result flow for POST |
| 92 | `NEXT-HANDLER-001` | [ui/app/api/v1/\[...slug\]/route.ts:40](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L40) | Unresolved result flow for DELETE |
| 93 | `NEXT-HANDLER-001` | [ui/app/api/version/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L6) | Unresolved result flow for GET |
| 94 | `NEXT-IMAGE-001` | [ui/app/alert-config/new.tsx:36](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/new.tsx#L36) | Cannot verify next/image#default width, height |
| 95 | `NEXT-IMAGE-001` | [ui/app/alert-config/page.tsx:27](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L27) | Cannot verify next/image#default width, height |
| 96 | `NEXT-IMAGE-001` | [ui/app/mirrors/create/CreateMirrors.tsx:53](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/CreateMirrors.tsx#L53) | Cannot verify next/image#default width, height |
| 97 | `NEXT-IMAGE-001` | [ui/app/scripts/list.tsx:75](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/list.tsx#L75) | Cannot verify next/image#default width, height |
| 98 | `NEXT-IMAGE-001` | [ui/components/PeerComponent.tsx:96](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/PeerComponent.tsx#L96) | Cannot verify next/image#default width, height |
| 99 | `NEXT-IMAGE-001` | [ui/components/PeerTypeComponent.tsx:51](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/PeerTypeComponent.tsx#L51) | Cannot verify next/image#default width, height |
| 100 | `NEXT-IMAGE-001` | [ui/components/SelectSource.tsx:44](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/components/SelectSource.tsx#L44) | Cannot verify next/image#default width, height |
| 101 | `NEXT-ISR-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:12](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L12) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:20](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L20) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [ui/app/api/mirror-types/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L5) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L5) | Unsupported invocation expression |
| 105 | `NEXT-ISR-001` | [ui/app/api/peer-types/route.ts:15](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L15) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:5](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L5) | Unsupported invocation expression |
| 107 | `NEXT-ISR-001` | [ui/app/api/supabase/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L6) | Unsupported invocation expression |
| 108 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:4](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L4) | Unsupported invocation expression |
| 109 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:21](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L21) | Unresolved invocation target |
| 110 | `NEXT-ISR-001` | [ui/app/api/v1/\[...slug\]/route.ts:40](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L40) | Unsupported invocation expression |
| 111 | `NEXT-ISR-001` | [ui/app/api/version/route.ts:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L6) | Unresolved invocation target |
| 112 | `NEXT-LAYOUT-001` | [ui/app/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/layout.tsx#L1) | - |
| 113 | `NEXT-LINK-001` | [ui/app/mirrors/create/cdc/guide.tsx:45](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/cdc/guide.tsx#L45) | Cannot verify next/link#default href, as |
| 114 | `NEXT-LOCALE-001` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration combination |
| 115 | `NEXT-META-001` | [ui/app/alert-config/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/layout.tsx#L1) | - |
| 116 | `NEXT-META-001` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | - |
| 117 | `NEXT-META-001` | [ui/app/layout.tsx:6](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/layout.tsx#L6) | - |
| 118 | `NEXT-META-001` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | - |
| 119 | `NEXT-META-001` | [ui/app/mirror-logs/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/layout.tsx#L1) | - |
| 120 | `NEXT-META-001` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | - |
| 121 | `NEXT-META-001` | [ui/app/mirrors/\[mirrorId\]/edit/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/edit/page.tsx#L1) | - |
| 122 | `NEXT-META-001` | [ui/app/mirrors/\[mirrorId\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/page.tsx#L1) | - |
| 123 | `NEXT-META-001` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | - |
| 124 | `NEXT-META-001` | [ui/app/mirrors/errors/\[mirrorName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/errors/%5BmirrorName%5D/page.tsx#L1) | - |
| 125 | `NEXT-META-001` | [ui/app/mirrors/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/layout.tsx#L1) | - |
| 126 | `NEXT-META-001` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | - |
| 127 | `NEXT-META-001` | [ui/app/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/page.tsx#L1) | - |
| 128 | `NEXT-META-001` | [ui/app/peers/\[peerName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/%5BpeerName%5D/page.tsx#L1) | - |
| 129 | `NEXT-META-001` | [ui/app/peers/create/\[peerType\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/%5BpeerType%5D/page.tsx#L1) | - |
| 130 | `NEXT-META-001` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | - |
| 131 | `NEXT-META-001` | [ui/app/peers/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/layout.tsx#L1) | - |
| 132 | `NEXT-META-001` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | - |
| 133 | `NEXT-META-001` | [ui/app/rest/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/layout.tsx#L1) | - |
| 134 | `NEXT-META-001` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | - |
| 135 | `NEXT-META-001` | [ui/app/scripts/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/layout.tsx#L1) | - |
| 136 | `NEXT-META-001` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | - |
| 137 | `NEXT-META-001` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | - |
| 138 | `NEXT-META-001` | [ui/app/settings/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/layout.tsx#L1) | - |
| 139 | `NEXT-META-001` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | - |
| 140 | `NEXT-META-001` | [ui/app/supabase/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/layout.tsx#L1) | - |
| 141 | `NEXT-META-001` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | - |
| 142 | `NEXT-PROXY-001` | [ui/proxy.ts:18](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/proxy.ts#L18) | - |
| 143 | `NEXT-PROXY-002` | [ui/proxy.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/proxy.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [ui/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [ui/app/api/mirror-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L1) | - |
| 146 | `NEXT-RSC-001` | [ui/app/api/mirror-types/validation/scripting/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [ui/app/api/peer-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L1) | - |
| 148 | `NEXT-RSC-001` | [ui/app/api/peer-types/validation/clickhouse/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L1) | - |
| 149 | `NEXT-RSC-001` | [ui/app/api/supabase/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L1) | - |
| 150 | `NEXT-RSC-001` | [ui/app/api/v1/\[...slug\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L1) | - |
| 151 | `NEXT-RSC-001` | [ui/app/api/version/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L1) | - |
| 152 | `NEXT-RSC-001` | [ui/app/auth/options.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/auth/options.ts#L1) | - |
| 153 | `NEXT-RSC-001` | [ui/app/config/config.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/config/config.ts#L1) | - |
| 154 | `NEXT-RSC-001` | [ui/app/dto/MirrorsDTO.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/dto/MirrorsDTO.ts#L1) | - |
| 155 | `NEXT-RSC-001` | [ui/app/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/layout.tsx#L1) | - |
| 156 | `NEXT-RSC-001` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | - |
| 157 | `NEXT-RSC-001` | [ui/app/mirrors/\[mirrorId\]/edit/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/edit/page.tsx#L1) | - |
| 158 | `NEXT-RSC-001` | [ui/app/mirrors/\[mirrorId\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/page.tsx#L1) | - |
| 159 | `NEXT-RSC-001` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | - |
| 160 | `NEXT-RSC-001` | [ui/app/peers/\[peerName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/%5BpeerName%5D/page.tsx#L1) | - |
| 161 | `NEXT-RSC-001` | [ui/lib/AppTheme/index.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/AppTheme/index.ts#L1) | - |
| 162 | `NEXT-RSC-001` | [ui/lib/Header/index.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Header/index.ts#L1) | - |
| 163 | `NEXT-RSC-001` | [ui/lib/Layout/index.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Layout/index.ts#L1) | - |
| 164 | `NEXT-RSC-001` | [ui/lib/ProgressCircle/index.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/ProgressCircle/index.ts#L1) | - |
| 165 | `NEXT-RSC-001` | [ui/peerdb-env/allowed\_ch\_domains.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/peerdb-env/allowed_ch_domains.ts#L1) | - |
| 166 | `NEXT-RSC-001` | [ui/peerdb-env/allowed\_targets.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/peerdb-env/allowed_targets.ts#L1) | - |
| 167 | `NEXT-RSC-001` | [ui/peerdb-env/experimental\_enable\_scripting.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/peerdb-env/experimental_enable_scripting.ts#L1) | - |
| 168 | `NEXT-RSC-001` | [ui/proxy.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/proxy.ts#L1) | - |
| 169 | `NEXT-RSC-001` | [ui/rpc/http.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/rpc/http.ts#L1) | - |
| 170 | `NEXT-RUNTIME-002` | [ui/app/alert-config/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/layout.tsx#L1) | Unresolved file contract |
| 171 | `NEXT-RUNTIME-002` | [ui/app/alert-config/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/alert-config/page.tsx#L1) | Unresolved file contract |
| 172 | `NEXT-RUNTIME-002` | [ui/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved file contract |
| 173 | `NEXT-RUNTIME-002` | [ui/app/api/mirror-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/route.ts#L1) | Unresolved file contract |
| 174 | `NEXT-RUNTIME-002` | [ui/app/api/mirror-types/validation/scripting/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/mirror-types/validation/scripting/route.ts#L1) | Unresolved file contract |
| 175 | `NEXT-RUNTIME-002` | [ui/app/api/peer-types/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/route.ts#L1) | Unresolved file contract |
| 176 | `NEXT-RUNTIME-002` | [ui/app/api/peer-types/validation/clickhouse/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/peer-types/validation/clickhouse/route.ts#L1) | Unresolved file contract |
| 177 | `NEXT-RUNTIME-002` | [ui/app/api/supabase/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/supabase/route.ts#L1) | Unresolved file contract |
| 178 | `NEXT-RUNTIME-002` | [ui/app/api/v1/\[...slug\]/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/v1/%5B...slug%5D/route.ts#L1) | Unresolved file contract |
| 179 | `NEXT-RUNTIME-002` | [ui/app/api/version/route.ts:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/version/route.ts#L1) | Unresolved file contract |
| 180 | `NEXT-RUNTIME-002` | [ui/app/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/layout.tsx#L1) | Unresolved file contract |
| 181 | `NEXT-RUNTIME-002` | [ui/app/maintenance/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/maintenance/page.tsx#L1) | Unresolved file contract |
| 182 | `NEXT-RUNTIME-002` | [ui/app/mirror-logs/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/layout.tsx#L1) | Unresolved file contract |
| 183 | `NEXT-RUNTIME-002` | [ui/app/mirror-logs/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirror-logs/page.tsx#L1) | Unresolved file contract |
| 184 | `NEXT-RUNTIME-002` | [ui/app/mirrors/\[mirrorId\]/edit/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/edit/page.tsx#L1) | Unresolved file contract |
| 185 | `NEXT-RUNTIME-002` | [ui/app/mirrors/\[mirrorId\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/%5BmirrorId%5D/page.tsx#L1) | Unresolved file contract |
| 186 | `NEXT-RUNTIME-002` | [ui/app/mirrors/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/create/page.tsx#L1) | Unresolved file contract |
| 187 | `NEXT-RUNTIME-002` | [ui/app/mirrors/errors/\[mirrorName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/errors/%5BmirrorName%5D/page.tsx#L1) | Unresolved file contract |
| 188 | `NEXT-RUNTIME-002` | [ui/app/mirrors/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/layout.tsx#L1) | Unresolved file contract |
| 189 | `NEXT-RUNTIME-002` | [ui/app/mirrors/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/mirrors/page.tsx#L1) | Unresolved file contract |
| 190 | `NEXT-RUNTIME-002` | [ui/app/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/page.tsx#L1) | Unresolved file contract |
| 191 | `NEXT-RUNTIME-002` | [ui/app/peers/\[peerName\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/%5BpeerName%5D/page.tsx#L1) | Unresolved file contract |
| 192 | `NEXT-RUNTIME-002` | [ui/app/peers/create/\[peerType\]/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/%5BpeerType%5D/page.tsx#L1) | Unresolved file contract |
| 193 | `NEXT-RUNTIME-002` | [ui/app/peers/create/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/create/page.tsx#L1) | Unresolved file contract |
| 194 | `NEXT-RUNTIME-002` | [ui/app/peers/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/layout.tsx#L1) | Unresolved file contract |
| 195 | `NEXT-RUNTIME-002` | [ui/app/peers/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/peers/page.tsx#L1) | Unresolved file contract |
| 196 | `NEXT-RUNTIME-002` | [ui/app/rest/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/layout.tsx#L1) | Unresolved file contract |
| 197 | `NEXT-RUNTIME-002` | [ui/app/rest/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/rest/page.tsx#L1) | Unresolved file contract |
| 198 | `NEXT-RUNTIME-002` | [ui/app/scripts/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/layout.tsx#L1) | Unresolved file contract |
| 199 | `NEXT-RUNTIME-002` | [ui/app/scripts/new/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/new/page.tsx#L1) | Unresolved file contract |
| 200 | `NEXT-RUNTIME-002` | [ui/app/scripts/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/scripts/page.tsx#L1) | Unresolved file contract |
| 201 | `NEXT-RUNTIME-002` | [ui/app/settings/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/layout.tsx#L1) | Unresolved file contract |
| 202 | `NEXT-RUNTIME-002` | [ui/app/settings/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/settings/page.tsx#L1) | Unresolved file contract |
| 203 | `NEXT-RUNTIME-002` | [ui/app/supabase/layout.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/layout.tsx#L1) | Unresolved file contract |
| 204 | `NEXT-RUNTIME-002` | [ui/app/supabase/page.tsx:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/supabase/page.tsx#L1) | Unresolved file contract |
| 205 | `NEXT-TARGET-001` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration field target |
| 206 | `NEXT-WORKSPACE-001` | [ui/next.config.js:1](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 207 | `NEXTAUTH-002` | [ui/app/api/auth/\[...nextauth\]/route.ts:9](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/api/auth/%5B...nextauth%5D/route.ts#L9) | Cannot verify next-auth#default providers |
| 208 | `REACT-002` | [ui/lib/Color/Color.tsx:47](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Color/Color.tsx#L47) | Unresolved argument of react#cloneElement |
| 209 | `REACT-013` | [ui/app/utils/useLocalStorage.ts:80](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/utils/useLocalStorage.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 210 | `REACT-014` | [ui/app/utils/useLocalStorage.ts:80](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/app/utils/useLocalStorage.ts#L80) | Unresolved argument of react#useSyncExternalStore |
| 211 | `REACT-020` | [ui/lib/Table/Table.tsx:69](https://github.com/PeerDB-io/peerdb/blob/1d00152711a999018541caf27bc8d7336ec6d734/ui/lib/Table/Table.tsx#L69) | Unresolved argument of react#Children.map |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.0 | 0 | 11 | 206 | 1,138 |
| `zod` | 4.6.7 | 0 | 175 | 0 | 0 |
| `react` | 19.3.1 | 0 | 164 | 4 | 0 |
| `next-auth` | 4.24.15 | 0 | 0 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **350** | **211** | **1,138** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 9 | 509 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 26 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 518 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 24 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 6 | 21 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 13 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 7 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 27 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 26 | 21 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 35 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 32 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 94 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 25 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 129 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bufbuild/protobuf`, `@monaco-editor/react`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-form`, `@radix-ui/react-icons`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@types/node`, `@types/react`, `@types/react-dom`, `chart.js`, `classnames`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `less`, `material-symbols`, `moment`, `moment-timezone`, `prettier`, `prettier-plugin-organize-imports`, `protobufjs`, `react-chartjs-2`, `react-select`, `react-spinners`, `react-toastify`, `styled-components`, `swr`, `typescript`, `webpack`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/PeerDB-io/peerdb.git
cd peerdb
git checkout 1d00152711a999018541caf27bc8d7336ec6d734
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
