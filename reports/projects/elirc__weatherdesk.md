# elirc/weatherdesk

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [elirc/weatherdesk](https://github.com/elirc/weatherdesk) |
| Commit | [`f4b2a11`](https://github.com/elirc/weatherdesk/tree/f4b2a1180ad2534b4b61f6a3066b510c97f974e0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 358 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,092 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,487 | The code follows the rule |
| Open | 135 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,469 | The rule does not concern this place or the installed version |
| **Total** | **4,092** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [elirc__weatherdesk.csv.gz](elirc__weatherdesk.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 61 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 31 | It comes from other components or from a condition. |
| An export or result cannot be read | 24 | Another function builds it. |
| The call cannot be followed | 17 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| **Total** | **135** | |

<details>
<summary>All 135 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/adapters/real/s3.ts:47](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L47) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/adapters/real/s3.ts:56](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L56) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/adapters/real/s3.ts:73](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L73) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/adapters/real/s3.ts:47](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L47) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [src/adapters/real/s3.ts:56](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L56) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [src/adapters/real/s3.ts:73](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/adapters/real/s3.ts#L73) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `BETTER-AUTH-004` | [src/lib/auth.ts:18](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/auth.ts#L18) | Cannot verify better-auth#betterAuth secret |
| 8 | `DRIZZLE-005` | [scripts/seed-steps/20-grid.ts:56](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/scripts/seed-steps/20-grid.ts#L56) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-006` | [src/reports/publish.ts:79](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/reports/publish.ts#L79) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 10 | `DRIZZLE-006` | [src/server/queries/billing.ts:145](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/billing.ts#L145) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 11 | `DRIZZLE-006` | [src/server/queries/staff.ts:298](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/staff.ts#L298) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 12 | `DRIZZLE-006` | [src/server/queries/staff.ts:419](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/staff.ts#L419) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 13 | `DRIZZLE-008` | [src/lib/geo/search.ts:83](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/geo/search.ts#L83) | Unresolved argument of drizzle-orm#sql.raw |
| 14 | `DRIZZLE-008` | [src/lib/geo/search.ts:86](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/geo/search.ts#L86) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `DRIZZLE-008` | [src/lib/geo/search.ts:94](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/geo/search.ts#L94) | Unresolved argument of drizzle-orm#sql.raw |
| 16 | `DRIZZLE-008` | [src/lib/geo/search.ts:96](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/geo/search.ts#L96) | Unresolved argument of drizzle-orm#sql.raw |
| 17 | `DRIZZLE-008` | [src/lib/geo/search.ts:102](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/geo/search.ts#L102) | Unresolved argument of drizzle-orm#sql.raw |
| 18 | `DRIZZLE-008` | [src/server/queries/org.ts:193](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/org.ts#L193) | Unresolved argument of drizzle-orm#sql.raw |
| 19 | `DRIZZLE-008` | [src/server/queries/org.ts:195](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/org.ts#L195) | Unresolved argument of drizzle-orm#sql.raw |
| 20 | `DRIZZLE-009` | [src/lib/ops.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/ops.ts#L42) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 21 | `DRIZZLE-009` | [src/lib/ops.ts:67](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/ops.ts#L67) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 22 | `DRIZZLE-009` | [src/worker/jobs/accuracy.ts:60](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/accuracy.ts#L60) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 23 | `DRIZZLE-009` | [src/worker/jobs/history.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L42) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 24 | `DRIZZLE-009` | [src/worker/jobs/history.ts:64](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L64) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 25 | `DRIZZLE-009` | [src/worker/jobs/observed.ts:23](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L23) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 26 | `DRIZZLE-009` | [src/worker/jobs/observed.ts:37](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L37) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 27 | `DRIZZLE-018` | [src/server/queries/org.ts:326](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/org.ts#L326) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 28 | `DRIZZLE-018` | [src/server/queries/staff.ts:291](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/server/queries/staff.ts#L291) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 29 | `DRIZZLE-018` | [src/worker/jobs/accuracy.ts:60](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/accuracy.ts#L60) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 30 | `DRIZZLE-018` | [src/worker/jobs/alerts.ts:94](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/alerts.ts#L94) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 31 | `DRIZZLE-018` | [src/worker/jobs/daily.ts:33](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/daily.ts#L33) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 32 | `DRIZZLE-018` | [src/worker/jobs/history.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L42) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 33 | `DRIZZLE-018` | [src/worker/jobs/history.ts:64](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L64) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 34 | `DRIZZLE-018` | [src/worker/jobs/observed.ts:23](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L23) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 35 | `DRIZZLE-018` | [src/worker/jobs/observed.ts:37](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L37) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 36 | `DRIZZLE-020` | [src/worker/jobs/accuracy.ts:60](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/accuracy.ts#L60) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 37 | `DRIZZLE-020` | [src/worker/jobs/history.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L42) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 38 | `DRIZZLE-020` | [src/worker/jobs/history.ts:64](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/history.ts#L64) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 39 | `DRIZZLE-020` | [src/worker/jobs/observed.ts:23](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L23) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 40 | `DRIZZLE-020` | [src/worker/jobs/observed.ts:37](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/worker/jobs/observed.ts#L37) | Cannot verify drizzle-orm/node-postgres#drizzle set |
| 41 | `NEXT-ACTION-001` | [src/components/map/lga-map.tsx:40](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/components/map/lga-map.tsx#L40) | Conditional module reachability |
| 42 | `NEXT-CACHE-001` | [src/components/map/lga-map.tsx:40](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/components/map/lga-map.tsx#L40) | Conditional module reachability |
| 43 | `NEXT-FETCH-001` | [src/app/(public)/about/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/about/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [src/app/(public)/accuracy/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/accuracy/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/(public)/alerts/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/alerts/page.tsx#L1) | Unsupported view flow |
| 46 | `NEXT-FETCH-001` | [src/app/(public)/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [src/app/(public)/place/lga/\[slug\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [src/app/(public)/place/lga/\[slug\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [src/app/(public)/place/lga/\[slug\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-FETCH-001` | [src/app/(public)/place/settlement/\[id\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-FETCH-001` | [src/app/(public)/place/settlement/\[id\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [src/app/(public)/place/settlement/\[id\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-FETCH-001` | [src/app/(public)/place/state/\[slug\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-FETCH-001` | [src/app/(public)/place/state/\[slug\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-FETCH-001` | [src/app/(public)/place/state/\[slug\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [src/app/api-docs/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api-docs/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-FETCH-001` | [src/app/staff/admin/jobs/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/admin/jobs/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-HANDLER-001` | [src/app/(public)/reports/\[id\]/map/\[key\]/route.ts:37](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/reports/%5Bid%5D/map/%5Bkey%5D/route.ts#L37) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/(public)/reports/\[id\]/pdf/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/reports/%5Bid%5D/pdf/route.ts#L13) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 61 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 62 | `NEXT-HANDLER-001` | [src/app/api/downloads/history.csv/route.ts:20](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/downloads/history.csv/route.ts#L20) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/geo/lga-layer/route.ts:46](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/geo/lga-layer/route.ts#L46) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [src/app/api/geo/search/route.ts:22](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/geo/search/route.ts#L22) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [src/app/api/v1/alerts/route.ts:11](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/alerts/route.ts#L11) | Unresolved result for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/v1/forecast/route.ts:14](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/forecast/route.ts#L14) | Unresolved result for GET |
| 67 | `NEXT-HANDLER-001` | [src/app/api/v1/history/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/history/route.ts#L13) | Unresolved result for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/v1/normals/route.ts:10](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/normals/route.ts#L10) | Unresolved result for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/v1/reports/route.ts:8](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/reports/route.ts#L8) | Unresolved result for GET |
| 70 | `NEXT-HANDLER-001` | [src/app/api/webhooks/paystack/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/webhooks/paystack/route.ts#L13) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [src/app/api/widget/embed/route.ts:18](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/widget/embed/route.ts#L18) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [src/app/billing/callback/route.ts:14](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/billing/callback/route.ts#L14) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/org/\[orgId\]/downloads/file/route.ts:35](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/downloads/file/route.ts#L35) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/org/\[orgId\]/logo/route.ts:7](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/logo/route.ts#L7) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [src/app/org/\[orgId\]/reports/\[reportId\]/pdf/route.ts:7](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/reports/%5BreportId%5D/pdf/route.ts#L7) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [src/app/staff/reports/\[id\]/map/\[key\]/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/reports/%5Bid%5D/map/%5Bkey%5D/route.ts#L13) | Unresolved result flow for GET |
| 77 | `NEXT-ISR-001` | [src/app/(public)/reports/\[id\]/map/\[key\]/route.ts:37](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/reports/%5Bid%5D/map/%5Bkey%5D/route.ts#L37) | Unsupported invocation expression |
| 78 | `NEXT-ISR-001` | [src/app/(public)/reports/\[id\]/pdf/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/reports/%5Bid%5D/pdf/route.ts#L13) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 80 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 81 | `NEXT-ISR-001` | [src/app/api/downloads/history.csv/route.ts:20](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/downloads/history.csv/route.ts#L20) | Unsupported invocation path |
| 82 | `NEXT-ISR-001` | [src/app/api/geo/lga-layer/route.ts:46](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/geo/lga-layer/route.ts#L46) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [src/app/api/geo/search/route.ts:22](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/geo/search/route.ts#L22) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [src/app/api/v1/alerts/route.ts:10](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/alerts/route.ts#L10) | Unsupported invocation expression |
| 85 | `NEXT-ISR-001` | [src/app/api/v1/forecast/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/forecast/route.ts#L13) | Unsupported invocation expression |
| 86 | `NEXT-ISR-001` | [src/app/api/v1/history/route.ts:12](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/history/route.ts#L12) | Unsupported invocation expression |
| 87 | `NEXT-ISR-001` | [src/app/api/v1/normals/route.ts:9](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/normals/route.ts#L9) | Unsupported invocation expression |
| 88 | `NEXT-ISR-001` | [src/app/api/v1/reports/route.ts:7](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/v1/reports/route.ts#L7) | Unsupported invocation expression |
| 89 | `NEXT-ISR-001` | [src/app/api/webhooks/paystack/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/webhooks/paystack/route.ts#L13) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [src/app/api/widget/embed/route.ts:18](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api/widget/embed/route.ts#L18) | Unsupported invocation path |
| 91 | `NEXT-ISR-001` | [src/app/billing/callback/route.ts:14](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/billing/callback/route.ts#L14) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/org/\[orgId\]/downloads/file/route.ts:35](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/downloads/file/route.ts#L35) | Unsupported invocation path |
| 93 | `NEXT-ISR-001` | [src/app/org/\[orgId\]/logo/route.ts:7](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/logo/route.ts#L7) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [src/app/org/\[orgId\]/reports/\[reportId\]/pdf/route.ts:7](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/org/%5BorgId%5D/reports/%5BreportId%5D/pdf/route.ts#L7) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [src/app/staff/reports/\[id\]/map/\[key\]/route.ts:13](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/reports/%5Bid%5D/map/%5Bkey%5D/route.ts#L13) | Unsupported invocation path |
| 96 | `NEXT-LINK-001` | [src/app/(public)/place/place-header.tsx:32](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/place-header.tsx#L32) | Cannot verify next/link#default href, as |
| 97 | `NEXT-LINK-001` | [src/app/(public)/place/tab-bar.tsx:38](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/tab-bar.tsx#L38) | Cannot verify next/link#default href, as |
| 98 | `NEXT-LINK-001` | [src/app/dashboard/\_components/nav.tsx:19](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/dashboard/_components/nav.tsx#L19) | Cannot verify next/link#default href, as |
| 99 | `NEXT-LINK-001` | [src/app/dashboard/page.tsx:62](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/dashboard/page.tsx#L62) | Cannot verify next/link#default href, as |
| 100 | `NEXT-LINK-001` | [src/app/staff/\_components/staff-nav.tsx:29](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/_components/staff-nav.tsx#L29) | Cannot verify next/link#default href, as |
| 101 | `NEXT-LINK-001` | [src/app/staff/page.tsx:34](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/page.tsx#L34) | Cannot verify next/link#default href, as |
| 102 | `NEXT-RENDER-001` | [src/app/(public)/place/lga/\[slug\]/page.tsx:14](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/page.tsx#L14) | Unresolved return for generateStaticParams |
| 103 | `NEXT-RENDER-001` | [src/app/(public)/place/settlement/\[id\]/page.tsx:11](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/page.tsx#L11) | Unresolved return for generateStaticParams |
| 104 | `NEXT-RENDER-001` | [src/app/(public)/place/state/\[slug\]/page.tsx:11](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/page.tsx#L11) | Unresolved return for generateStaticParams |
| 105 | `NEXT-RSC-001` | [src/app/(public)/about/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/about/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [src/app/(public)/accuracy/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/accuracy/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [src/app/(public)/alerts/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/alerts/page.tsx#L1) | Unsupported view flow |
| 108 | `NEXT-RSC-001` | [src/app/(public)/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [src/app/(public)/place/lga/\[slug\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [src/app/(public)/place/lga/\[slug\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-RSC-001` | [src/app/(public)/place/lga/\[slug\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/lga/%5Bslug%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-RSC-001` | [src/app/(public)/place/settlement/\[id\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NEXT-RSC-001` | [src/app/(public)/place/settlement/\[id\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 114 | `NEXT-RSC-001` | [src/app/(public)/place/settlement/\[id\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/settlement/%5Bid%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 115 | `NEXT-RSC-001` | [src/app/(public)/place/state/\[slug\]/climate/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/climate/page.tsx#L1) | Unresolved nested view calls |
| 116 | `NEXT-RSC-001` | [src/app/(public)/place/state/\[slug\]/farming/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/farming/page.tsx#L1) | Unresolved nested view calls |
| 117 | `NEXT-RSC-001` | [src/app/(public)/place/state/\[slug\]/history/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/place/state/%5Bslug%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 118 | `NEXT-RSC-001` | [src/app/api-docs/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/api-docs/page.tsx#L1) | Unresolved nested view calls |
| 119 | `NEXT-RSC-001` | [src/app/staff/admin/jobs/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/admin/jobs/page.tsx#L1) | Unresolved nested view calls |
| 120 | `NEXT-SCRIPT-001` | [src/app/(public)/alerts/page.tsx:1](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/%28public%29/alerts/page.tsx#L1) | Unsupported view flow |
| 121 | `PG-002` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Unresolved argument of pg#Pool |
| 122 | `PG-005` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Unresolved argument of pg#Pool |
| 123 | `PG-006` | [tests/integration/geo.test.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/geo.test.ts#L42) | Unresolved argument of pg#Pool |
| 124 | `PG-006` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Unresolved argument of pg#Pool |
| 125 | `PG-008` | [tests/integration/geo.test.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/geo.test.ts#L42) | Cannot verify pg#Pool text |
| 126 | `PG-008` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Cannot verify pg#Pool text |
| 127 | `PG-010` | [tests/integration/geo.test.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/geo.test.ts#L42) | Unresolved condition argument of pg#Pool |
| 128 | `PG-010` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Unresolved argument of pg#Pool |
| 129 | `PG-019` | [tests/integration/geo.test.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/geo.test.ts#L42) | Unresolved argument of pg#Pool |
| 130 | `PG-019` | [tests/integration/setup.ts:42](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/tests/integration/setup.ts#L42) | Unresolved argument of pg#Pool |
| 131 | `PGBOSS-001` | [src/lib/queue.ts:80](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/lib/queue.ts#L80) | Unresolved argument of pg-boss#PgBoss |
| 132 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 133 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 134 | `TQ-TABLE-002` | [src/app/staff/reports/reports-table.tsx:91](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/app/staff/reports/reports-table.tsx#L91) | Cannot verify @tanstack/react-table#useTable features |
| 135 | `TQ-TABLE-002` | [src/components/history/history-table.tsx:52](https://github.com/elirc/weatherdesk/blob/f4b2a1180ad2534b4b61f6a3066b510c97f974e0/src/components/history/history-table.tsx#L52) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.0 | 0 | 597 | 80 | 2,455 |
| `drizzle-orm` | 0.45.4 | 1 | 571 | 33 | 0 |
| `zod` | 4.6.5 | 0 | 236 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 28 | 10 | 12 |
| `react-hook-form` | 7.89.0 | 0 | 20 | 2 | 0 |
| `react` | 19.3.0 | 0 | 18 | 0 | 0 |
| `@tanstack/react-table` | 9.2.6 | 0 | 10 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1147.0 | 0 | 1 | 6 | 1 |
| `vitest` | 5.0.3 | 0 | 5 | 0 | 0 |
| `better-auth` | 1.7.7 | 0 | 1 | 1 | 1 |
| `pg-boss` | 12.37.0 | 0 | 0 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,487** | **135** | **2,469** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 34 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 18 | 4 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 0 | 7 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 2 | 7 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 469 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 14 | 9 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 25 | 0 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 4 | 5 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 42 | 1 | 1,100 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 68 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 18 | 1 | 1,143 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 122 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 46 | 15 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 28 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 5 | 19 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 5 | 19 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 57 | 6 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 61 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 1 | 3 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 184 | 15 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 24 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 79 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 58 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 4 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 4 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 3 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 3 | 2 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 3 | 0 | 2 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 3 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 3 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 4 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 78 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 31 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 120 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@playwright/test`, `@react-pdf/renderer`, `@tailwindcss/turbopack`, `@turf/turf`, `@types/d3-array`, `@types/d3-geo`, `@types/d3-scale`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cmdk`, `cn`, `d3-array`, `d3-geo`, `d3-scale`, `date-fns-tz`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `exceljs`, `lucide-react`, `maplibre-gl`, `next-themes`, `radix-ui`, `react-map-gl`, `recharts`, `server-only`, `shadcn`, `sonner`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/elirc/weatherdesk.git
cd weatherdesk
git checkout f4b2a1180ad2534b4b61f6a3066b510c97f974e0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
