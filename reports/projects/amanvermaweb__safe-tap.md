# amanvermaweb/safe-tap

The scan reported no problems. 165 of the 593 checks stayed open.

| | |
|---|---|
| Project | [amanvermaweb/safe-tap](https://github.com/amanvermaweb/safe-tap) |
| Commit | [`dbe766d`](https://github.com/amanvermaweb/safe-tap/tree/dbe766d40d52f57756f28e7135c8554aa8c356df) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 593 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 75 | The code follows the rule |
| Open | 165 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 353 | The rule does not concern this place or the installed version |
| **Total** | **593** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amanvermaweb__safe-tap.csv](amanvermaweb__safe-tap.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 100 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 29 | Another function builds it. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 10 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **165** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L2))

<details>
<summary>All 165 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MONGOOSE-005` | [lib/db.ts:27](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/db.ts#L27) | Unresolved argument of mongoose#default.connect |
| 2 | `MONGOOSE-012` | [lib/db.ts:27](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/db.ts#L27) | Unresolved argument of mongoose#default.connect |
| 3 | `NEXT-ACTION-001` | [components/admin/live-tracking-map.tsx:87](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/live-tracking-map.tsx#L87) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/admin/routes-map.tsx:86](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/routes-map.tsx#L86) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/parents/live-route-map.tsx:144](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/live-route-map.tsx#L144) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [lib/route.ts:10](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L10) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [lib/route.ts:41](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L41) | Conditional module reachability |
| 8 | `NEXT-APP-001` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [app/api/auth/login/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [app/api/auth/logout/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [app/api/auth/me/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [app/api/bus/location/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [app/api/buses/live/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [app/api/notifications/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L1) | - |
| 18 | `NEXT-APP-001` | [app/api/rfid/scan/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [app/api/students/\[id\]/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L1) | - |
| 20 | `NEXT-APP-001` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [app/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | - |
| 28 | `NEXT-CACHE-001` | [components/admin/live-tracking-map.tsx:87](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/live-tracking-map.tsx#L87) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [components/admin/routes-map.tsx:86](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/routes-map.tsx#L86) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [components/parents/live-route-map.tsx:144](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/live-route-map.tsx#L144) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [lib/route.ts:10](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L10) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [lib/route.ts:41](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/route.ts#L41) | Conditional module reachability |
| 33 | `NEXT-CLIENT-001` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | - |
| 34 | `NEXT-CLIENT-001` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | - |
| 35 | `NEXT-CLIENT-001` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | - |
| 36 | `NEXT-CLIENT-001` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | - |
| 37 | `NEXT-CLIENT-001` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | - |
| 38 | `NEXT-CLIENT-001` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | - |
| 39 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | - |
| 40 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | - |
| 41 | `NEXT-CLIENT-001` | [app/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 42 | `NEXT-CLIENT-001` | [app/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 43 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 44 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration field distDir |
| 45 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration field basePath |
| 46 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration combination |
| 47 | `NEXT-FETCH-001` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | - |
| 48 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/layout.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | - |
| 52 | `NEXT-FETCH-001` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | - |
| 53 | `NEXT-FETCH-001` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | - |
| 55 | `NEXT-GROUP-001` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | - |
| 56 | `NEXT-GROUP-001` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | - |
| 57 | `NEXT-GROUP-001` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | - |
| 58 | `NEXT-GROUP-001` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | - |
| 59 | `NEXT-GROUP-001` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | - |
| 60 | `NEXT-GROUP-001` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | - |
| 65 | `NEXT-GROUP-001` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | - |
| 66 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L5) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L4) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L4) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/bus/location/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L5) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [app/api/buses/live/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L5) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L5) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [app/api/rfid/scan/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L5) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [app/api/students/\[id\]/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 74 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L5) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L4) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:4](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L4) | Unsupported invocation path |
| 77 | `NEXT-ISR-001` | [app/api/bus/location/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L5) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [app/api/buses/live/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L5) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [app/api/notifications/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L5) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [app/api/rfid/scan/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L5) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [app/api/students/\[id\]/route.ts:5](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 82 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/layout.tsx#L1) | - |
| 83 | `NEXT-LINK-001` | [components/admin/sidebar.tsx:70](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/admin/sidebar.tsx#L70) | Cannot verify next/link#default href, as |
| 84 | `NEXT-LINK-001` | [components/parents/sidebar.tsx:57](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/parents/sidebar.tsx#L57) | Cannot verify next/link#default href, as |
| 85 | `NEXT-LINK-001` | [components/teachers/alert-banner.tsx:83](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/alert-banner.tsx#L83) | Cannot verify next/link#default href, as |
| 86 | `NEXT-LINK-001` | [components/teachers/mobile-nav.tsx:83](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/mobile-nav.tsx#L83) | Cannot verify next/link#default href, as |
| 87 | `NEXT-LINK-001` | [components/teachers/sidebar.tsx:78](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/teachers/sidebar.tsx#L78) | Cannot verify next/link#default href, as |
| 88 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration combination |
| 89 | `NEXT-META-001` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | - |
| 90 | `NEXT-META-001` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | - |
| 91 | `NEXT-META-001` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | - |
| 92 | `NEXT-META-001` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | - |
| 93 | `NEXT-META-001` | [app/layout.tsx:16](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/layout.tsx#L16) | - |
| 94 | `NEXT-META-001` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | - |
| 95 | `NEXT-META-001` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | - |
| 96 | `NEXT-META-001` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | - |
| 97 | `NEXT-META-001` | [app/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | - |
| 98 | `NEXT-META-001` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | - |
| 99 | `NEXT-META-001` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | - |
| 100 | `NEXT-META-001` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | - |
| 101 | `NEXT-META-001` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | - |
| 102 | `NEXT-PROXY-001` | [proxy.ts:20](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/proxy.ts#L20) | - |
| 103 | `NEXT-PROXY-002` | [proxy.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/proxy.ts#L1) | - |
| 104 | `NEXT-RSC-001` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [app/api/auth/login/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L1) | - |
| 106 | `NEXT-RSC-001` | [app/api/auth/logout/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L1) | - |
| 107 | `NEXT-RSC-001` | [app/api/auth/me/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L1) | - |
| 108 | `NEXT-RSC-001` | [app/api/bus/location/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L1) | - |
| 109 | `NEXT-RSC-001` | [app/api/buses/live/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L1) | - |
| 110 | `NEXT-RSC-001` | [app/api/notifications/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L1) | - |
| 111 | `NEXT-RSC-001` | [app/api/rfid/scan/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L1) | - |
| 112 | `NEXT-RSC-001` | [app/api/students/\[id\]/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L1) | - |
| 113 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/layout.tsx#L1) | - |
| 114 | `NEXT-RSC-001` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | - |
| 116 | `NEXT-RSC-001` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | - |
| 120 | `NEXT-RSC-001` | [lib/auth/protect.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/auth/protect.ts#L1) | - |
| 121 | `NEXT-RSC-001` | [lib/auth/session-cookie.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/auth/session-cookie.ts#L1) | - |
| 122 | `NEXT-RSC-001` | [lib/auth/session.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/auth/session.ts#L1) | - |
| 123 | `NEXT-RSC-001` | [lib/auth/users.ts:2](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/auth/users.ts#L2) | - |
| 124 | `NEXT-RSC-001` | [lib/auth/validator.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/auth/validator.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [lib/db.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/db.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [lib/realtime.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/realtime.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [lib/services/gpsService.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/services/gpsService.ts#L1) | - |
| 128 | `NEXT-RSC-001` | [lib/services/notificationService.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/services/notificationService.ts#L1) | - |
| 129 | `NEXT-RSC-001` | [lib/services/scanService.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/services/scanService.ts#L1) | - |
| 130 | `NEXT-RSC-001` | [lib/validators/bus.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/validators/bus.ts#L1) | - |
| 131 | `NEXT-RSC-001` | [lib/validators/rfid.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/validators/rfid.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [models/AttendanceSession.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/models/AttendanceSession.ts#L1) | - |
| 133 | `NEXT-RSC-001` | [models/Bus.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/models/Bus.ts#L1) | - |
| 134 | `NEXT-RSC-001` | [models/Notification.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/models/Notification.ts#L1) | - |
| 135 | `NEXT-RSC-001` | [models/ScanEvent.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/models/ScanEvent.ts#L1) | - |
| 136 | `NEXT-RSC-001` | [models/Student.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/models/Student.ts#L1) | - |
| 137 | `NEXT-RSC-001` | [proxy.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/proxy.ts#L1) | - |
| 138 | `NEXT-RSC-001` | [types/index.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/types/index.ts#L1) | - |
| 139 | `NEXT-RUNTIME-002` | [app/admin/drivers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/drivers/page.tsx#L1) | Unresolved file contract |
| 140 | `NEXT-RUNTIME-002` | [app/admin/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/page.tsx#L1) | Unresolved file contract |
| 141 | `NEXT-RUNTIME-002` | [app/admin/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/students/page.tsx#L1) | Unresolved file contract |
| 142 | `NEXT-RUNTIME-002` | [app/admin/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/admin/tracking/page.tsx#L1) | Unresolved file contract |
| 143 | `NEXT-RUNTIME-002` | [app/api/auth/login/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/login/route.ts#L1) | Unresolved file contract |
| 144 | `NEXT-RUNTIME-002` | [app/api/auth/logout/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/logout/route.ts#L1) | Unresolved file contract |
| 145 | `NEXT-RUNTIME-002` | [app/api/auth/me/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/auth/me/route.ts#L1) | Unresolved file contract |
| 146 | `NEXT-RUNTIME-002` | [app/api/bus/location/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/bus/location/route.ts#L1) | Unresolved file contract |
| 147 | `NEXT-RUNTIME-002` | [app/api/buses/live/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/buses/live/route.ts#L1) | Unresolved file contract |
| 148 | `NEXT-RUNTIME-002` | [app/api/notifications/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/notifications/route.ts#L1) | Unresolved file contract |
| 149 | `NEXT-RUNTIME-002` | [app/api/rfid/scan/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/rfid/scan/route.ts#L1) | Unresolved file contract |
| 150 | `NEXT-RUNTIME-002` | [app/api/students/\[id\]/route.ts:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/api/students/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 151 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/layout.tsx#L1) | Unresolved file contract |
| 152 | `NEXT-RUNTIME-002` | [app/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/page.tsx#L1) | Unresolved file contract |
| 153 | `NEXT-RUNTIME-002` | [app/parents/live-track/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/live-track/page.tsx#L1) | Unresolved file contract |
| 154 | `NEXT-RUNTIME-002` | [app/parents/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/parents/page.tsx#L1) | Unresolved file contract |
| 155 | `NEXT-RUNTIME-002` | [app/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | Unresolved file contract |
| 156 | `NEXT-RUNTIME-002` | [app/teachers/attendance/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/attendance/page.tsx#L1) | Unresolved file contract |
| 157 | `NEXT-RUNTIME-002` | [app/teachers/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/page.tsx#L1) | Unresolved file contract |
| 158 | `NEXT-RUNTIME-002` | [app/teachers/students/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/students/page.tsx#L1) | Unresolved file contract |
| 159 | `NEXT-RUNTIME-002` | [app/teachers/tracking/page.tsx:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/app/teachers/tracking/page.tsx#L1) | Unresolved file contract |
| 160 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration field target |
| 161 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 162 | `REACT-002` | [components/ui/sheet.tsx:64](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/ui/sheet.tsx#L64) | Unresolved argument of react#cloneElement |
| 163 | `REACT-002` | [components/ui/sheet.tsx:90](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/components/ui/sheet.tsx#L90) | Unresolved argument of react#cloneElement |
| 164 | `SOCKETIO-004` | [lib/socket.ts:15](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/lib/socket.ts#L15) | Unresolved argument of socket.io#Server |
| 165 | `SOCKETIO-004` | [server.ts:18](https://github.com/amanvermaweb/safe-tap/blob/dbe766d40d52f57756f28e7135c8554aa8c356df/server.ts#L18) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 6 | 159 | 353 |
| `react` | 19.2.4 | 0 | 48 | 2 | 0 |
| `zod` | 4.4.3 | 0 | 17 | 0 | 0 |
| `mongoose` | 9.6.2 | 0 | 4 | 2 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **75** | **165** | **353** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 5 | 153 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 20 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 5 | 153 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 10 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 8 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 11 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 13 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 35 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 21 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `cookie`, `eslint`, `eslint-config-next`, `framer-motion`, `leaflet`, `lucide-react`, `react-leaflet`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amanvermaweb/safe-tap.git
cd safe-tap
git checkout dbe766d40d52f57756f28e7135c8554aa8c356df
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
