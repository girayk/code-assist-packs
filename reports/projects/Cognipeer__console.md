# Cognipeer/console

The scan reported no problems. 131 of the 32,746 checks stayed open.

| | |
|---|---|
| Project | [Cognipeer/console](https://github.com/Cognipeer/console) |
| Commit | [`cff09d0`](https://github.com/Cognipeer/console/tree/cff09d041088de8bd0b26798f394191302523fff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,676 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 32,746 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,654 | The code follows the rule |
| Open | 131 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26,961 | The rule does not concern this place or the installed version |
| **Total** | **32,746** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cognipeer__console.csv.gz](Cognipeer__console.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 94 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 20 | It comes from other components or from a condition. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **131** | |

<details>
<summary>All 131 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:286](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L286) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 2 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:322](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L322) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:361](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L361) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:379](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L379) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:386](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L386) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 6 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:525](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L525) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 7 | `AWS-S3-004` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:548](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L548) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 8 | `AWS-S3-005` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:322](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L322) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:361](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L361) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:379](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L379) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `AWS-S3-005` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:548](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L548) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 12 | `AWS-S3-007` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:124](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L124) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 13 | `AWS-S3-008` | [src/lib/providers/contracts/s3/s3FileRuntime.ts:124](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/providers/contracts/s3/s3FileRuntime.ts#L124) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 14 | `FASTIFY-008` | [src/\_\_tests\_\_/helpers/fastify-api.ts:40](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/helpers/fastify-api.ts#L40) | A condition decides whether fastify#default runs |
| 15 | `FASTIFY-014` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:83](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L83) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:84](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L84) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:85](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L85) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:87](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L87) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:89](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L89) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [src/\_\_tests\_\_/integration/agent-run-engine-fixes.test.ts:581](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/integration/agent-run-engine-fixes.test.ts#L581) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-014` | [src/\_\_tests\_\_/unit/agent-stream-admission.test.ts:47](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/agent-stream-admission.test.ts#L47) | Cannot verify fastify#default handlerTimeout |
| 22 | `FASTIFY-014` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:49](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L49) | Cannot verify fastify#default handlerTimeout |
| 23 | `FASTIFY-014` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:120](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L120) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-016` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:83](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L83) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:84](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L84) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:85](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L85) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:87](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L87) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:89](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L89) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-016` | [src/\_\_tests\_\_/integration/agent-run-engine-fixes.test.ts:581](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/integration/agent-run-engine-fixes.test.ts#L581) | Cannot verify fastify#default bodyLimit |
| 30 | `FASTIFY-016` | [src/\_\_tests\_\_/unit/agent-stream-admission.test.ts:47](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/agent-stream-admission.test.ts#L47) | Cannot verify fastify#default bodyLimit |
| 31 | `FASTIFY-016` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:49](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L49) | Cannot verify fastify#default bodyLimit |
| 32 | `FASTIFY-016` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:120](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L120) | Cannot verify fastify#default bodyLimit |
| 33 | `FASTIFY-017` | [src/\_\_tests\_\_/helpers/fastify-api.ts:40](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/helpers/fastify-api.ts#L40) | A condition decides whether fastify#default runs |
| 34 | `FASTIFY-018` | [src/\_\_tests\_\_/helpers/fastify-api.ts:40](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/helpers/fastify-api.ts#L40) | A condition decides whether fastify#default runs |
| 35 | `FASTIFY-019` | [src/\_\_tests\_\_/helpers/fastify-api.ts:40](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/helpers/fastify-api.ts#L40) | A condition decides whether fastify#default runs |
| 36 | `FASTIFY-021` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:83](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L83) | Cannot verify fastify#default schema.body |
| 37 | `FASTIFY-021` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:84](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L84) | Cannot verify fastify#default schema.body |
| 38 | `FASTIFY-021` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:85](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L85) | Cannot verify fastify#default schema.body |
| 39 | `FASTIFY-021` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:87](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L87) | Cannot verify fastify#default schema.body |
| 40 | `FASTIFY-021` | [src/\_\_tests\_\_/api/token-ip-allowlist-gate.test.ts:89](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/token-ip-allowlist-gate.test.ts#L89) | Cannot verify fastify#default schema.body |
| 41 | `FASTIFY-021` | [src/\_\_tests\_\_/unit/agent-stream-admission.test.ts:47](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/agent-stream-admission.test.ts#L47) | Cannot verify fastify#default schema.body |
| 42 | `FASTIFY-021` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:49](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L49) | Cannot verify fastify#default schema.body |
| 43 | `FASTIFY-021` | [src/\_\_tests\_\_/unit/trust-proxy-and-client-ip.test.ts:120](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/trust-proxy-and-client-ip.test.ts#L120) | Cannot verify fastify#default schema.body |
| 44 | `JOSE-005` | [src/\_\_tests\_\_/api/auth-forgot-password.test.ts:96](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/auth-forgot-password.test.ts#L96) | Unresolved argument of jose#decodeJwt |
| 45 | `JOSE-005` | [src/\_\_tests\_\_/unit/portal-host-token.test.ts:47](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/portal-host-token.test.ts#L47) | Unresolved argument of jose#decodeJwt |
| 46 | `JOSE-005` | [src/\_\_tests\_\_/unit/portal-host-token.test.ts:126](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/portal-host-token.test.ts#L126) | Unresolved argument of jose#decodeJwt |
| 47 | `JOSE-006` | [src/\_\_tests\_\_/integration/mcp-console-identity.test.ts:85](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/integration/mcp-console-identity.test.ts#L85) | Cannot verify jose#createLocalJWKSet keys |
| 48 | `JOSE-006` | [src/\_\_tests\_\_/unit/console-identity.test.ts:103](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/console-identity.test.ts#L103) | Cannot verify jose#createLocalJWKSet keys |
| 49 | `JOSE-007` | [src/lib/iam/identityAssertion.ts:379](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/iam/identityAssertion.ts#L379) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 50 | `JOSE-011` | [src/\_\_tests\_\_/api/client-delegation.test.ts:194](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/api/client-delegation.test.ts#L194) | Unresolved argument of jose#SignJWT |
| 51 | `JOSE-011` | [src/\_\_tests\_\_/unit/service-availability.test.ts:170](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/service-availability.test.ts#L170) | Unresolved argument of jose#SignJWT |
| 52 | `JOSE-011` | [src/lib/license/token-manager.ts:56](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/license/token-manager.ts#L56) | Unresolved argument of jose#SignJWT |
| 53 | `JOSE-011` | [src/lib/portalHost/token.ts:49](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/lib/portalHost/token.ts#L49) | Unresolved argument of jose#SignJWT |
| 54 | `NEXT-FETCH-001` | [src/app/dashboard/agents/\[agentId\]/sessions/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/agents/%5BagentId%5D/sessions/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-FETCH-001` | [src/app/dashboard/docs/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/docs/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [src/app/dashboard/iam/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/layout.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-FETCH-001` | [src/app/dashboard/iam/policies/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/policies/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-FETCH-001` | [src/app/dashboard/iam/principals/\[type\]/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/principals/%5Btype%5D/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-FETCH-001` | [src/app/dashboard/iam/principals/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/principals/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-FETCH-001` | [src/app/dashboard/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-FETCH-001` | [src/app/dashboard/models/\[id\]/edit/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/models/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-FETCH-001` | [src/app/dashboard/usage/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/usage/layout.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-LINK-001` | [src/app/dashboard/alerts/history/page.tsx:137](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/history/page.tsx#L137) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [src/app/dashboard/alerts/incidents/\[incidentId\]/page.tsx:255](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/incidents/%5BincidentId%5D/page.tsx#L255) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [src/app/dashboard/alerts/incidents/\[incidentId\]/page.tsx:458](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/incidents/%5BincidentId%5D/page.tsx#L458) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [src/app/dashboard/alerts/incidents/\[incidentId\]/page.tsx:484](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/incidents/%5BincidentId%5D/page.tsx#L484) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [src/app/dashboard/alerts/incidents/\[incidentId\]/page.tsx:558](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/incidents/%5BincidentId%5D/page.tsx#L558) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [src/app/dashboard/alerts/incidents/page.tsx:650](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/alerts/incidents/page.tsx#L650) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [src/app/dashboard/tracing/agents/page.tsx:291](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/tracing/agents/page.tsx#L291) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [src/components/alerts/inbox/IncidentGroups.tsx:100](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/alerts/inbox/IncidentGroups.tsx#L100) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [src/components/alerts/inbox/PreviewPane.tsx:70](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/alerts/inbox/PreviewPane.tsx#L70) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [src/components/alerts/incident/InvestigateCard.tsx:71](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/alerts/incident/InvestigateCard.tsx#L71) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [src/components/alerts/incident/SimilarIncidentsCard.tsx:74](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/alerts/incident/SimilarIncidentsCard.tsx#L74) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [src/components/iam/principals/AddUserProjectsShell.tsx:244](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/iam/principals/AddUserProjectsShell.tsx#L244) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [src/components/iam/principals/PersonSections.tsx:170](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/iam/principals/PersonSections.tsx#L170) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [src/components/layout/launcher/MobileNavDrawer.tsx:144](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/MobileNavDrawer.tsx#L144) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [src/components/layout/launcher/MobileNavDrawer.tsx:233](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/MobileNavDrawer.tsx#L233) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [src/components/layout/launcher/MobileNavDrawer.tsx:257](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/MobileNavDrawer.tsx#L257) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [src/components/layout/launcher/ServiceSubNav.tsx:949](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/ServiceSubNav.tsx#L949) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:362](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L362) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:502](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L502) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:529](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L529) | Cannot verify next/link#default href, as |
| 83 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:611](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L611) | Cannot verify next/link#default href, as |
| 84 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:661](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L661) | Cannot verify next/link#default href, as |
| 85 | `NEXT-LINK-001` | [src/components/layout/launcher/Sidebar.tsx:679](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/Sidebar.tsx#L679) | Cannot verify next/link#default href, as |
| 86 | `NEXT-LINK-001` | [src/components/layout/launcher/SlimRail.tsx:70](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/SlimRail.tsx#L70) | Cannot verify next/link#default href, as |
| 87 | `NEXT-LINK-001` | [src/components/layout/launcher/SlimRail.tsx:111](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/SlimRail.tsx#L111) | Cannot verify next/link#default href, as |
| 88 | `NEXT-LINK-001` | [src/components/layout/launcher/SlimRail.tsx:137](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/layout/launcher/SlimRail.tsx#L137) | Cannot verify next/link#default href, as |
| 89 | `NEXT-LINK-001` | [src/components/tracing/FlowAttributionLink.tsx:29](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/tracing/FlowAttributionLink.tsx#L29) | Cannot verify next/link#default href, as |
| 90 | `NEXT-LINK-001` | [src/components/tracing/health/EntityHealthCharts.tsx:568](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/tracing/health/EntityHealthCharts.tsx#L568) | Cannot verify next/link#default href, as |
| 91 | `NEXT-RSC-001` | [src/app/dashboard/agents/\[agentId\]/sessions/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/agents/%5BagentId%5D/sessions/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [src/app/dashboard/docs/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/docs/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [src/app/dashboard/iam/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/layout.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-RSC-001` | [src/app/dashboard/iam/policies/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/policies/page.tsx#L1) | Unresolved nested view calls |
| 95 | `NEXT-RSC-001` | [src/app/dashboard/iam/principals/\[type\]/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/principals/%5Btype%5D/page.tsx#L1) | Unresolved nested view calls |
| 96 | `NEXT-RSC-001` | [src/app/dashboard/iam/principals/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/iam/principals/page.tsx#L1) | Unresolved nested view calls |
| 97 | `NEXT-RSC-001` | [src/app/dashboard/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [src/app/dashboard/models/\[id\]/edit/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/models/%5Bid%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [src/app/dashboard/usage/layout.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/usage/layout.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-SCRIPT-001` | [src/app/dashboard/tracing/agents/\[agentName\]/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/tracing/agents/%5BagentName%5D/page.tsx#L1) | Unsupported view flow |
| 101 | `NEXT-SCRIPT-001` | [src/app/dashboard/vector/\[providerKey\]/\[externalId\]/page.tsx:1](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/app/dashboard/vector/%5BproviderKey%5D/%5BexternalId%5D/page.tsx#L1) | Unsupported view flow |
| 102 | `REACT-001` | [src/\_\_tests\_\_/unit/files-bucket-ui.test.ts:109](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/files-bucket-ui.test.ts#L109) | A condition decides whether react#createElement runs |
| 103 | `REACT-001` | [src/\_\_tests\_\_/unit/files-bucket-ui.test.ts:111](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/files-bucket-ui.test.ts#L111) | A condition decides whether react#createElement runs |
| 104 | `REACT-001` | [src/\_\_tests\_\_/unit/files-create-ui.test.ts:128](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/files-create-ui.test.ts#L128) | A condition decides whether react#createElement runs |
| 105 | `REACT-001` | [src/\_\_tests\_\_/unit/files-list-ui.test.ts:180](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/files-list-ui.test.ts#L180) | A condition decides whether react#createElement runs |
| 106 | `REACT-001` | [src/\_\_tests\_\_/unit/model-catalog-platform-ui.test.ts:150](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/model-catalog-platform-ui.test.ts#L150) | A condition decides whether react#createElement runs |
| 107 | `REACT-001` | [src/\_\_tests\_\_/unit/rag-library-page-ui.test.ts:78](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/rag-library-page-ui.test.ts#L78) | A condition decides whether react#createElement runs |
| 108 | `REACT-001` | [src/\_\_tests\_\_/unit/rag-library-page-ui.test.ts:79](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/rag-library-page-ui.test.ts#L79) | A condition decides whether react#createElement runs |
| 109 | `REACT-001` | [src/\_\_tests\_\_/unit/rag-library-page-ui.test.ts:80](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/rag-library-page-ui.test.ts#L80) | A condition decides whether react#createElement runs |
| 110 | `REACT-001` | [src/\_\_tests\_\_/unit/rag-library-page-ui.test.ts:81](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/rag-library-page-ui.test.ts#L81) | A condition decides whether react#createElement runs |
| 111 | `REACT-013` | [src/components/common/navigation/NavigationProgress.tsx:74](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/common/navigation/NavigationProgress.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 112 | `REACT-013` | [src/components/common/navigation/useNavigationFeedback.ts:129](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/common/navigation/useNavigationFeedback.ts#L129) | Unresolved argument of react#useSyncExternalStore |
| 113 | `REACT-013` | [src/components/files/upload/useUploadQueue.ts:57](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/upload/useUploadQueue.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 114 | `REACT-014` | [src/components/common/navigation/useNavigationFeedback.ts:129](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/common/navigation/useNavigationFeedback.ts#L129) | Unresolved argument of react#useSyncExternalStore |
| 115 | `REACT-014` | [src/components/files/upload/useUploadQueue.ts:57](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/upload/useUploadQueue.ts#L57) | Unresolved argument of react#useSyncExternalStore |
| 116 | `REACT-DOM-001` | [src/\_\_tests\_\_/unit/model-catalog-platform-ui.test.ts:127](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/model-catalog-platform-ui.test.ts#L127) | A condition decides whether react-dom/client#createRoot runs |
| 117 | `REACT-DOM-001` | [src/\_\_tests\_\_/unit/model-catalog-ui.test.ts:145](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/__tests__/unit/model-catalog-ui.test.ts#L145) | A condition decides whether react-dom/client#createRoot runs |
| 118 | `TQ-QUERY-002` | [src/components/providers/ReactQueryProvider.tsx:29](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/providers/ReactQueryProvider.tsx#L29) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 119 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:365](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L365) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 120 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:378](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L378) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 121 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:403](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L403) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 122 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:451](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L451) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 123 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:473](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L473) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 124 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:484](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L484) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 125 | `TQ-QUERY-006` | [src/components/files/useFilesQueries.ts:496](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L496) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 126 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:378](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L378) | Cannot verify @tanstack/react-query#useQuery enabled |
| 127 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:403](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L403) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 128 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:451](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L451) | Cannot verify @tanstack/react-query#useQuery enabled |
| 129 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:473](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L473) | Cannot verify @tanstack/react-query#useQuery enabled |
| 130 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:484](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L484) | Cannot verify @tanstack/react-query#useQuery enabled |
| 131 | `TQ-QUERY-012` | [src/components/files/useFilesQueries.ts:496](https://github.com/Cognipeer/console/blob/cff09d041088de8bd0b26798f394191302523fff/src/components/files/useFilesQueries.ts#L496) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 0 | 1,578 | 48 | 21,160 |
| `vitest` | 4.1.4 | 0 | 0 | 0 | 5,760 |
| `react` | 19.3.0 | 0 | 3,828 | 14 | 0 |
| `@tanstack/react-query` | 5.99.0 | 0 | 89 | 14 | 0 |
| `fastify` | 5.12.6 | 0 | 34 | 30 | 18 |
| `jose` | 6.2.2 | 0 | 69 | 10 | 1 |
| `react-dom` | 19.3.0 | 0 | 24 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1030.0 | 0 | 5 | 13 | 2 |
| `playwright` | 1.59.1 | 0 | 18 | 0 | 1 |
| `axios` | 1.20.0 | 0 | 9 | 0 | 3 |
| `nodemailer` | 9.1.1 | 0 | 0 | 0 | 7 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 6 |
| `bullmq` | 5.76.9 | 0 | 0 | 0 | 3 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,654** | **131** | **26,961** |

<details>
<summary>Results by rule (112 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 1 | 7 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 4 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 2 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 6 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 6 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 22 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 9 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 9 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 9 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 9 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 0 | 1 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 1 | 0 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 8 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 1 | 0 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 3 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 2 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 2 | 0 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 12 | 4 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 37 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 16 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 10,294 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 135 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 10,294 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 190 | 0 | 94 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 38 | 9 | 95 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 4 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 91 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 40 | 28 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 5 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 142 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 924 | 9 | 95 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 142 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 7 | 2 | 132 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-003`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-004`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1,035 | 9 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 7 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 620 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 595 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,551 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 23 | 2 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 7 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 271 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2,142 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 569 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2,649 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 129 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `bullmq` 5.76.9 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x), `nodemailer` 9.1.1 (rules cover 10.x), `vitest` 4.1.4 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-bedrock-runtime`, `@aws-sdk/client-s3vectors`, `@aws-sdk/client-sts`, `@aws-sdk/client-textract`, `@aws-sdk/util-stream-node`, `@azure/search-documents`, `@azure/storage-blob`, `@cedar-policy/cedar-wasm`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-python`, `@cognipeer/agent-sdk`, `@cognipeer/guardrail`, `@cognipeer/pii`, `@cognipeer/to-markdown`, `@dagrejs/dagre`, `@elastic/elasticsearch`, `@eslint/eslintrc`, `@fastify/cookie`, `@fastify/websocket`, `@huggingface/transformers`, `@mantine/charts`, `@mantine/core`, `@mantine/dates`, `@mantine/form`, `@mantine/hooks`, `@mantine/notifications`, `@mantine/spotlight`, `@mozilla/readability`, `@napi-rs/canvas`, `@tabler/icons-react`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@tesseract.js-data/eng`, `@tesseract.js-data/tur`, `@types/bcryptjs`, `@types/better-sqlite3`, `@types/ioredis`, `@types/jsdom`, `@types/mime-types`, `@types/mustache`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ws`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `@xyflow/react`, `@zilliz/milvus2-sdk-node`, `bcryptjs`, `better-sqlite3`, `cheerio`, `cron-parser`, `dayjs`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `exceljs`, `fast-uri`, `gpt-tokenizer`, `handlebars`, `iconv-lite`, `intl-messageformat`, `jsdom`, `jszip`, `ldapts`, `mantine-datatable`, `mime-types`, `mongodb`, `mongodb-memory-server`, `msw`, `mustache`, `onnxruntime-node`, `pdf-to-img`, `postcss`, `postcss-preset-mantine`, `postcss-simple-vars`, `prettier`, `protobufjs`, `react-json-view-lite`, `react-markdown`, `recharts`, `remark-gfm`, `slugify`, `tesseract.js`, `tsx`, `typescript`, `undici`, `vite-tsconfig-paths`, `vitepress`, `winston`, `ws`, `xls-reader`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cognipeer/console.git
cd console
git checkout cff09d041088de8bd0b26798f394191302523fff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
