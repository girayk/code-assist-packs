# biersoeckli/QuickStack

The scan reported 125 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [biersoeckli/QuickStack](https://github.com/biersoeckli/QuickStack) |
| Commit | [`2ef38ef`](https://github.com/biersoeckli/QuickStack/tree/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 870 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,630 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 125 | Code Assist found that the code breaks the rule |
| Passed | 2,526 | The code follows the rule |
| Open | 119 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,860 | The rule does not concern this place or the installed version |
| **Total** | **5,630** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [biersoeckli__QuickStack.csv.gz](biersoeckli__QuickStack.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-REVALIDATE-001`, 125 places

| | |
|---|---|
| Rule | `NEXT-REVALIDATE-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45)) |
| Severity | Warning |
| Library | `next` 15.5.31 |
| Review | Not reviewed |

**Problem.** revalidateTag requires a cacheLife profile as its second argument in Next.js 16; the single-argument form is deprecated and produces a TypeScript error.

**Fix.** Pass a profile, for example revalidateTag('posts', 'max'), or call updateTag(tag) inside a Server Action when the write must be visible immediately.

<details>
<summary>The first 50 of 125 places</summary>

- [src/app/settings/actions.ts:188](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/actions.ts#L188)
- [src/server/services/agent-domain.service.ts:45](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-domain.service.ts#L45)
- [src/server/services/agent-domain.service.ts:46](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-domain.service.ts#L46)
- [src/server/services/agent-environment-variable.service.ts:41](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-environment-variable.service.ts#L41)
- [src/server/services/agent-environment-variable.service.ts:42](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-environment-variable.service.ts#L42)
- [src/server/services/agent-environment-variable.service.ts:64](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-environment-variable.service.ts#L64)
- [src/server/services/agent-environment-variable.service.ts:65](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-environment-variable.service.ts#L65)
- [src/server/services/agent-file-mount.service.ts:45](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-file-mount.service.ts#L45)
- [src/server/services/agent-network-policy.service.ts:33](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L33)
- [src/server/services/agent-network-policy.service.ts:34](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L34)
- [src/server/services/agent-network-policy.service.ts:40](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L40)
- [src/server/services/agent-network-policy.service.ts:41](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L41)
- [src/server/services/agent-network-policy.service.ts:60](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L60)
- [src/server/services/agent-network-policy.service.ts:61](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L61)
- [src/server/services/agent-network-policy.service.ts:218](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L218)
- [src/server/services/agent-network-policy.service.ts:219](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L219)
- [src/server/services/agent-network-policy.service.ts:250](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L250)
- [src/server/services/agent-network-policy.service.ts:251](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-network-policy.service.ts#L251)
- [src/server/services/agent-runtime.service.ts:344](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L344)
- [src/server/services/agent-runtime.service.ts:345](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L345)
- [src/server/services/agent-runtime.service.ts:349](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L349)
- [src/server/services/agent-runtime.service.ts:350](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L350)
- [src/server/services/agent-runtime.service.ts:404](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L404)
- [src/server/services/agent-runtime.service.ts:405](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L405)
- [src/server/services/agent-runtime.service.ts:409](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L409)
- [src/server/services/agent-runtime.service.ts:410](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L410)
- [src/server/services/agent-runtime.service.ts:429](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L429)
- [src/server/services/agent-runtime.service.ts:430](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L430)
- [src/server/services/agent-runtime.service.ts:457](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L457)
- [src/server/services/agent-runtime.service.ts:458](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L458)
- [src/server/services/agent-runtime.service.ts:707](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L707)
- [src/server/services/agent-runtime.service.ts:708](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L708)
- [src/server/services/agent-runtime.service.ts:752](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L752)
- [src/server/services/agent-runtime.service.ts:753](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L753)
- [src/server/services/agent-runtime.service.ts:843](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L843)
- [src/server/services/agent-runtime.service.ts:844](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L844)
- [src/server/services/agent-template.service.ts:118](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-template.service.ts#L118)
- [src/server/services/agent-template.service.ts:119](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-template.service.ts#L119)
- [src/server/services/agent-volume.service.ts:117](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-volume.service.ts#L117)
- [src/server/services/agent.service.ts:230](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L230)
- [src/server/services/agent.service.ts:231](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L231)
- [src/server/services/agent.service.ts:453](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L453)
- [src/server/services/agent.service.ts:454](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L454)
- [src/server/services/agent.service.ts:559](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L559)
- [src/server/services/agent.service.ts:560](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L560)
- [src/server/services/agent.service.ts:561](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L561)
- [src/server/services/app-network-policy.service.ts:29](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L29)
- [src/server/services/app-network-policy.service.ts:30](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L30)
- [src/server/services/app-network-policy.service.ts:47](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L47)
- [src/server/services/app-network-policy.service.ts:48](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L48)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 86 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 17 | Another function builds it. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| **Total** | **119** | |

<details>
<summary>All 119 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/services/aws-s3.service.ts:21](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L21) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 2 | `AWS-S3-004` | [src/server/services/aws-s3.service.ts:35](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L35) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 3 | `AWS-S3-004` | [src/server/services/aws-s3.service.ts:48](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L48) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/server/services/aws-s3.service.ts:57](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L57) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/server/services/aws-s3.service.ts:108](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-005` | [src/server/services/aws-s3.service.ts:48](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L48) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `AWS-S3-005` | [src/server/services/aws-s3.service.ts:57](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L57) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [src/server/services/aws-s3.service.ts:108](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/aws-s3.service.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `DATEFNS-008` | [src/app/settings/account/api-keys/create-api-key-dialog.tsx:72](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/account/api-keys/create-api-key-dialog.tsx#L72) | Unresolved argument of date-fns#format |
| 10 | `NEXT-FETCH-001` | [src/app/auth/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/auth/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/settings/access/sso-providers/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/access/sso-providers/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/settings/developer/mcp/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/developer/mcp/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/settings/platform/builds/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/builds/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/settings/platform/cluster/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/cluster/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/settings/platform/network/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/network/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/settings/platform/storage/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/storage/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-HANDLER-001` | [src/app/api/agent-sandboxes/route.ts:15](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/agent-sandboxes/route.ts#L15) | Unresolved result for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved result for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved result for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/build-logs/route.ts:22](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/build-logs/route.ts#L22) | Unresolved result for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/build-status/route.ts:11](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/build-status/route.ts#L11) | Unresolved result for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/deployment-status/route.ts:15](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/deployment-status/route.ts#L15) | Unresolved result for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/init/route.ts:16](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/init/route.ts#L16) | Unresolved result for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/mcp/route.ts:14](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/mcp/route.ts#L14) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/pod-logs/route.ts:21](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/pod-logs/route.ts#L21) | Unresolved result for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/print-schedules-jobs/route.ts:10](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/print-schedules-jobs/route.ts#L10) | Unresolved result for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/v1/\[\[...slugs\]\]/route.ts:5](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/%5B%5B...slugs%5D%5D/route.ts#L5) | Unresolved entry GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/v1/\[\[...slugs\]\]/route.ts:6](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/%5B%5B...slugs%5D%5D/route.ts#L6) | Unresolved entry POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/v1/\[\[...slugs\]\]/route.ts:7](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/%5B%5B...slugs%5D%5D/route.ts#L7) | Unresolved entry DELETE |
| 31 | `NEXT-HANDLER-001` | [src/app/api/v1/\[\[...slugs\]\]/route.ts:8](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/%5B%5B...slugs%5D%5D/route.ts#L8) | Unresolved entry PUT |
| 32 | `NEXT-HANDLER-001` | [src/app/api/v1/webhook/deploy/route.ts:37](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/webhook/deploy/route.ts#L37) | Unresolved result for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/v1/webhook/deploy/route.ts:41](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/v1/webhook/deploy/route.ts#L41) | Unresolved result for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/volume-data-download/route.ts:13](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/volume-data-download/route.ts#L13) | Unresolved result flow for GET |
| 35 | `NEXT-IMAGE-001` | [src/app/project/\[projectId\]/apps/details/source/app-source-wizard/framework-configuration-step.tsx:21](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/source/app-source-wizard/framework-configuration-step.tsx#L21) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [src/app/project/\[projectId\]/apps/details/source/app-source-wizard/framework-step.tsx:28](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/source/app-source-wizard/framework-step.tsx#L28) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [src/app/project/\[projectId\]/apps/details/source/framework-configuration-card.tsx:53](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/source/framework-configuration-card.tsx#L53) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [src/app/project/\[projectId\]/choose-template-dialog.tsx:112](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/choose-template-dialog.tsx#L112) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [src/app/project/\[projectId\]/template-details-panel.tsx:32](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/template-details-panel.tsx#L32) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/app/settings/account/profile/totp-create-dialog.tsx:66](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/account/profile/totp-create-dialog.tsx#L66) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/components/custom/sso-provider-logo.tsx:16](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/sso-provider-logo.tsx#L16) | Cannot verify next/image#default width, height |
| 42 | `NEXT-LINK-001` | [src/app/monitoring/app-monitoring.tsx:55](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/monitoring/app-monitoring.tsx#L55) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [src/app/monitoring/app-volumes-monitoring.tsx:65](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/monitoring/app-volumes-monitoring.tsx#L65) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [src/app/project/\[projectId\]/apps/details/network/policy/app-network-policy-rule-section.tsx:166](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/network/policy/app-network-policy-rule-section.tsx#L166) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [src/app/project/\[projectId\]/overview/workloads-table.tsx:68](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/overview/workloads-table.tsx#L68) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [src/app/project/\[projectId\]/overview/workloads-table.tsx:106](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/overview/workloads-table.tsx#L106) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [src/app/settings/platform/updates/cluster-addon-details-dialog.tsx:127](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/updates/cluster-addon-details-dialog.tsx#L127) | Cannot verify next/link#default href, as |
| 48 | `NEXT-LINK-001` | [src/app/settings/platform/updates/k3s-update-info.tsx:210](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/updates/k3s-update-info.tsx#L210) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LINK-001` | [src/app/settings/platform/updates/k3s-update-info.tsx:239](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/updates/k3s-update-info.tsx#L239) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [src/app/settings/platform/updates/qs-version-info.tsx:63](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/updates/qs-version-info.tsx#L63) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [src/components/custom/breadcrumbs-generator.tsx:40](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/breadcrumbs-generator.tsx#L40) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [src/components/custom/hint-box-url.tsx:16](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/hint-box-url.tsx#L16) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [src/components/custom/settings-navigation-content.tsx:47](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/settings-navigation-content.tsx#L47) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [src/components/custom/settings-navigation-content.tsx:89](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/settings-navigation-content.tsx#L89) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [src/components/custom/text-link.tsx:6](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/text-link.tsx#L6) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [src/components/custom/workload-builds-table.tsx:96](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/workload-builds-table.tsx#L96) | Cannot verify next/link#default href, as |
| 57 | `NEXT-REVALIDATE-001` | [src/server/services/agent-domain.service.ts:65](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-domain.service.ts#L65) | Unresolved argument of next/cache#revalidateTag |
| 58 | `NEXT-REVALIDATE-001` | [src/server/services/agent-domain.service.ts:66](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-domain.service.ts#L66) | Unresolved argument of next/cache#revalidateTag |
| 59 | `NEXT-REVALIDATE-001` | [src/server/services/agent-file-mount.service.ts:46](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-file-mount.service.ts#L46) | Unresolved argument of next/cache#revalidateTag |
| 60 | `NEXT-REVALIDATE-001` | [src/server/services/agent-file-mount.service.ts:66](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-file-mount.service.ts#L66) | Unresolved argument of next/cache#revalidateTag |
| 61 | `NEXT-REVALIDATE-001` | [src/server/services/agent-file-mount.service.ts:67](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-file-mount.service.ts#L67) | Unresolved argument of next/cache#revalidateTag |
| 62 | `NEXT-REVALIDATE-001` | [src/server/services/agent-runtime.service.ts:683](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L683) | Unresolved argument of next/cache#revalidateTag |
| 63 | `NEXT-REVALIDATE-001` | [src/server/services/agent-runtime.service.ts:684](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L684) | Unresolved argument of next/cache#revalidateTag |
| 64 | `NEXT-REVALIDATE-001` | [src/server/services/agent-runtime.service.ts:731](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L731) | Unresolved argument of next/cache#revalidateTag |
| 65 | `NEXT-REVALIDATE-001` | [src/server/services/agent-runtime.service.ts:732](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-runtime.service.ts#L732) | Unresolved argument of next/cache#revalidateTag |
| 66 | `NEXT-REVALIDATE-001` | [src/server/services/agent-volume.service.ts:118](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-volume.service.ts#L118) | Unresolved argument of next/cache#revalidateTag |
| 67 | `NEXT-REVALIDATE-001` | [src/server/services/agent-volume.service.ts:141](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-volume.service.ts#L141) | Unresolved argument of next/cache#revalidateTag |
| 68 | `NEXT-REVALIDATE-001` | [src/server/services/agent-volume.service.ts:142](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent-volume.service.ts#L142) | Unresolved argument of next/cache#revalidateTag |
| 69 | `NEXT-REVALIDATE-001` | [src/server/services/agent.service.ts:271](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L271) | Unresolved argument of next/cache#revalidateTag |
| 70 | `NEXT-REVALIDATE-001` | [src/server/services/agent.service.ts:272](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/agent.service.ts#L272) | Unresolved argument of next/cache#revalidateTag |
| 71 | `NEXT-REVALIDATE-001` | [src/server/services/app-network-policy.service.ts:36](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L36) | Unresolved argument of next/cache#revalidateTag |
| 72 | `NEXT-REVALIDATE-001` | [src/server/services/app-network-policy.service.ts:37](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L37) | Unresolved argument of next/cache#revalidateTag |
| 73 | `NEXT-REVALIDATE-001` | [src/server/services/app-network-policy.service.ts:39](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L39) | Unresolved argument of next/cache#revalidateTag |
| 74 | `NEXT-REVALIDATE-001` | [src/server/services/app-network-policy.service.ts:40](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app-network-policy.service.ts#L40) | Unresolved argument of next/cache#revalidateTag |
| 75 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:413](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L413) | Unresolved argument of next/cache#revalidateTag |
| 76 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:414](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L414) | Unresolved argument of next/cache#revalidateTag |
| 77 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:548](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L548) | Unresolved argument of next/cache#revalidateTag |
| 78 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:549](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L549) | Unresolved argument of next/cache#revalidateTag |
| 79 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:633](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L633) | Unresolved argument of next/cache#revalidateTag |
| 80 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:634](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L634) | Unresolved argument of next/cache#revalidateTag |
| 81 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:692](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L692) | Unresolved argument of next/cache#revalidateTag |
| 82 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:693](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L693) | Unresolved argument of next/cache#revalidateTag |
| 83 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:815](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L815) | Unresolved argument of next/cache#revalidateTag |
| 84 | `NEXT-REVALIDATE-001` | [src/server/services/app.service.ts:816](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/services/app.service.ts#L816) | Unresolved argument of next/cache#revalidateTag |
| 85 | `NEXT-RSC-001` | [src/app/auth/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/auth/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [src/app/settings/access/sso-providers/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/access/sso-providers/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [src/app/settings/developer/mcp/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/developer/mcp/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [src/app/settings/platform/builds/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/builds/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [src/app/settings/platform/cluster/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/cluster/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [src/app/settings/platform/network/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/network/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [src/app/settings/platform/storage/page.tsx:1](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/settings/platform/storage/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Cannot verify next-auth#default providers |
| 94 | `NEXTAUTH-003` | [src/server/utils/terminal-auth.utils.ts:28](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/terminal-auth.utils.ts#L28) | Cannot verify next-auth/jwt#getToken req |
| 95 | `NEXTAUTH-007` | [src/socket-io.server.unit.spec.ts:46](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/socket-io.server.unit.spec.ts#L46) | Cannot verify next-auth/jwt#encode secret |
| 96 | `NEXTAUTH-007` | [src/socket-io.server.unit.spec.ts:53](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/socket-io.server.unit.spec.ts#L53) | Cannot verify next-auth/jwt#encode secret |
| 97 | `NEXTAUTH-007` | [src/socket-io.server.unit.spec.ts:59](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/socket-io.server.unit.spec.ts#L59) | Cannot verify next-auth/jwt#encode secret |
| 98 | `NEXTAUTH-007` | [src/socket-io.server.unit.spec.ts:64](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/socket-io.server.unit.spec.ts#L64) | Cannot verify next-auth/jwt#encode secret |
| 99 | `REACT-012` | [src/app/project/workload-components/health-check-settings.tsx:64](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/workload-components/health-check-settings.tsx#L64) | Unresolved argument of react#useActionState |
| 100 | `REACT-DOM-003` | [src/app/project/workload-components/drawer/nested-drawer.tsx:96](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/workload-components/drawer/nested-drawer.tsx#L96) | Unresolved argument of react-dom#createPortal |
| 101 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 102 | `RHF-009` | [src/app/project/\[projectId\]/agents/details/configuration/agent-container-config-card.tsx:35](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/agents/details/configuration/agent-container-config-card.tsx#L35) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 103 | `RHF-009` | [src/app/project/\[projectId\]/agents/details/configuration/agent-rate-limits-card.tsx:22](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/agents/details/configuration/agent-rate-limits-card.tsx#L22) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 104 | `RHF-009` | [src/app/project/\[projectId\]/agents/details/model/agent-model-configuration-editor.tsx:37](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/agents/details/model/agent-model-configuration-editor.tsx#L37) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 105 | `RHF-009` | [src/app/project/\[projectId\]/apps/details/configuration/app-container-config.tsx:33](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/configuration/app-container-config.tsx#L33) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 106 | `RHF-009` | [src/app/project/\[projectId\]/apps/details/configuration/app-rate-limits.tsx:29](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/configuration/app-rate-limits.tsx#L29) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 107 | `RHF-009` | [src/app/project/\[projectId\]/apps/details/environment/env-edit.tsx:24](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/environment/env-edit.tsx#L24) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 108 | `RHF-009` | [src/app/project/\[projectId\]/apps/details/source/framework-configuration-card.tsx:22](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/%5BprojectId%5D/apps/details/source/framework-configuration-card.tsx#L22) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 109 | `RHF-009` | [src/app/project/workload-components/health-check-settings.tsx:50](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/app/project/workload-components/health-check-settings.tsx#L50) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 110 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 111 | `RHF-011` | [src/components/custom/container-command-args-fields.tsx:92](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/components/custom/container-command-args-fields.tsx#L92) | Cannot verify react-hook-form#useFieldArray name |
| 112 | `SOCKETIO-004` | [src/socket-io.server.ts:8](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/socket-io.server.ts#L8) | Unresolved argument of socket.io#Server |
| 113 | `ZOD-001` | [src/server/utils/api-response.utils.ts:78](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L78) | Unresolved argument of zod#z.record |
| 114 | `ZOD-013` | [src/server/utils/api-response.utils.ts:85](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L85) | Unresolved argument of zod#z.lazy |
| 115 | `ZOD-015` | [src/server/utils/api-response.utils.ts:67](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L67) | Unresolved argument of zod#z.union |
| 116 | `ZOD-017` | [src/server/utils/api-response.utils.ts:72](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L72) | Unresolved argument of zod#z.tuple |
| 117 | `ZOD-027` | [src/server/utils/api-response.utils.ts:36](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L36) | Unresolved argument of zod#z.object |
| 118 | `ZOD-031` | [src/server/utils/api-response.utils.ts:51](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L51) | Unresolved argument of zod#z.array |
| 119 | `ZOD-033` | [src/server/utils/api-response.utils.ts:89](https://github.com/biersoeckli/QuickStack/blob/2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46/src/server/utils/api-response.utils.ts#L89) | Unresolved argument of zod#z.promise |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.31 | 125 | 551 | 83 | 2,759 |
| `zod` | 4.4.3 | 0 | 1,223 | 7 | 0 |
| `react` | 19.3.1 | 0 | 403 | 1 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 200 | 11 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 109 | 0 | 35 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 44 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 15 |
| `@prisma/client` | 7.1.0 | 0 | 14 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 13 | 0 | 0 |
| `next-auth` | 4.24.15 | 0 | 6 | 6 | 0 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 1 | 8 | 1 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **125** | **2,526** | **119** | **2,860** |

<details>
<summary>Results by rule (104 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 15 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 182 | 0 | 1,205 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 34 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,387 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 9 | 8 | 7 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 21 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 17 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 7 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 15 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 125 | 0 | 28 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 254 | 8 | 7 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 36 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 22 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-007`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 0 | 4 | 0 |
| [`NEXTAUTH-008`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 4 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 39 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 35 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 119 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 173 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 2 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 41 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 41 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 41 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 41 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 33 | 8 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 18 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 17 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 18 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 18 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 17 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 18 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 17 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 18 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 23 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 3 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 6 | 1 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 41 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 10 | 1 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 0 | 1 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 223 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 23 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 33 | 1 | 0 |
| [`ZOD-033`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719) | 0 | 0 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 865 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@base-ui/react`, `@elysiajs/openapi`, `@hookform/resolvers`, `@kubernetes/client-node`, `@modelcontextprotocol/server`, `@next-auth/prisma-adapter`, `@prisma/adapter-better-sqlite3`, `@sinclair/typebox`, `@tailwindcss/postcss`, `@testcontainers/k3s`, `@testing-library/dom`, `@types/bcrypt`, `@types/better-sqlite3`, `@types/mocha`, `@types/node`, `@types/node-schedule`, `@types/nodemailer`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/ws`, `@types/xml2js`, `@vitest/coverage-v8`, `@vitest/ui`, `@xterm/xterm`, `@xyflow/react`, `bcrypt`, `bufferutil`, `class-variance-authority`, `cmdk`, `cn`, `cron-parser`, `cross-env`, `date-fns-tz`, `dotenv`, `elkjs`, `eslint`, `eslint-config-next`, `eslint-plugin-unused-imports`, `exact-mirror`, `file-type`, `jsdom`, `lucide-react`, `moment`, `next-themes`, `node-schedule`, `openapi-types`, `otpauth`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `qrcode`, `react-day-picker`, `react-is`, `recharts`, `reflect-metadata`, `shadcn`, `simple-git`, `socket.io-client`, `sonner`, `ts-node`, `tsc-alias`, `tw-animate-css`, `typedi`, `typescript`, `zod-prisma`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/biersoeckli/QuickStack.git
cd QuickStack
git checkout 2ef38efa0c5f7bd2d8d6e8a184de4c6bb7380c46
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
