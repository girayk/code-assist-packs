# Vertias3u/PassControl

The scan reported no problems. 119 of the 8,924 checks stayed open.

| | |
|---|---|
| Project | [Vertias3u/PassControl](https://github.com/Vertias3u/PassControl), "Identity, scope and budget controls for AI agents while provider keys stay server-side." |
| Commit | [`a775b03`](https://github.com/Vertias3u/PassControl/tree/a775b03bf6761845fdfa821981704b65f707c7c0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,380 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8,924 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 699 | The code follows the rule |
| Open | 119 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8,106 | The rule does not concern this place or the installed version |
| **Total** | **8,924** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Vertias3u__PassControl.csv.gz](Vertias3u__PassControl.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 63 | Another function builds it. |
| The rendered output cannot be read | 27 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **119** | |

<details>
<summary>All 119 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-002` | [tests/jws.test.ts:44](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/jws.test.ts#L44) | Unresolved argument of jose#importJWK |
| 2 | `JOSE-005` | [cli/mcp/gateway.mjs:85](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/cli/mcp/gateway.mjs#L85) | Unresolved argument of jose#decodeJwt |
| 3 | `JOSE-005` | [lib/mfa.ts:133](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/lib/mfa.ts#L133) | Unresolved argument of jose#decodeJwt |
| 4 | `JOSE-005` | [tests/password-recovery-consumption.test.ts:61](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/password-recovery-consumption.test.ts#L61) | Unresolved argument of jose#decodeJwt |
| 5 | `JOSE-005` | [tests/password-recovery-consumption.test.ts:62](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/password-recovery-consumption.test.ts#L62) | Unresolved argument of jose#decodeJwt |
| 6 | `JOSE-005` | [tests/password-recovery-consumption.test.ts:62](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/password-recovery-consumption.test.ts#L62) | Unresolved argument of jose#decodeJwt |
| 7 | `JOSE-005` | [tests/password-recovery-consumption.test.ts:67](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/password-recovery-consumption.test.ts#L67) | Unresolved argument of jose#decodeJwt |
| 8 | `JOSE-005` | [tests/pq-login-and-old-cli.test.ts:112](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/pq-login-and-old-cli.test.ts#L112) | Unresolved argument of jose#decodeJwt |
| 9 | `JOSE-005` | [tests/pq-login-and-old-cli.test.ts:268](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/pq-login-and-old-cli.test.ts#L268) | Unresolved argument of jose#decodeJwt |
| 10 | `JOSE-005` | [tests/pq-login-and-old-cli.test.ts:289](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/pq-login-and-old-cli.test.ts#L289) | Unresolved argument of jose#decodeJwt |
| 11 | `JOSE-005` | [tests/visa-delegated.test.ts:82](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/visa-delegated.test.ts#L82) | Unresolved argument of jose#decodeJwt |
| 12 | `JOSE-011` | [tests/visa-delegated.test.ts:45](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/visa-delegated.test.ts#L45) | Unresolved argument of jose#SignJWT |
| 13 | `JOSE-011` | [tests/visa.test.ts:96](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/tests/visa.test.ts#L96) | Unresolved argument of jose#SignJWT |
| 14 | `NEXT-FETCH-001` | [app/dashboard/agents/\[id\]/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/agents/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/dashboard/approvals/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/approvals/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/dashboard/graph/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/graph/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/dashboard/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/dashboard/services/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/services/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/dashboard/settings/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/dashboard/system/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/system/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/login/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/login/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/login/verify/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/login/verify/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/verify/\[passportId\]/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/%5BpassportId%5D/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [app/verify/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [app/verify/receipt/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/receipt/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [app/verify/statement/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/statement/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-HANDLER-001` | [app/.well-known/jwks.json/route.ts:27](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/.well-known/jwks.json/route.ts#L27) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [app/.well-known/passport-revocations/route.ts:66](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/.well-known/passport-revocations/route.ts#L66) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [app/agents/\[id\]/keys/route.ts:19](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/agents/%5Bid%5D/keys/route.ts#L19) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [app/agents/\[id\]/passes/\[pid\]/route.ts:16](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/agents/%5Bid%5D/passes/%5Bpid%5D/route.ts#L16) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/agents/\[id\]/revocations/route.ts:20](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/agents/%5Bid%5D/revocations/route.ts#L20) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [app/api/account/export/route.ts:8](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/account/export/route.ts#L8) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/auth/agent-token/route.ts:89](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/agent-token/route.ts#L89) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/auth/challenge/route.ts:82](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/challenge/route.ts#L82) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [app/api/auth/delegated/route.ts:56](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/delegated/route.ts#L56) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [app/api/auth/device/start/route.ts:51](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/device/start/route.ts#L51) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [app/api/auth/device/token/route.ts:51](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/device/token/route.ts#L51) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [app/api/auth/passes/route.ts:22](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/auth/passes/route.ts#L22) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [app/api/checkpoints/build/route.ts:6](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/checkpoints/build/route.ts#L6) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [app/api/control/v1/account/route.ts:29](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/account/route.ts#L29) | Unresolved result for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/budget/rebuild/route.ts:224](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/budget/rebuild/route.ts#L224) | Unresolved result for POST |
| 42 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/delegations/revoke/route.ts:64](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/delegations/revoke/route.ts#L64) | Unresolved result for POST |
| 43 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/delegations/route.ts:20](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/delegations/route.ts#L20) | Unresolved result for GET |
| 44 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/holds/\[attemptId\]/resolve/route.ts:329](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/holds/%5BattemptId%5D/resolve/route.ts#L329) | Unresolved result for POST |
| 45 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/holds/route.ts:85](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/holds/route.ts#L85) | Unresolved result for GET |
| 46 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/passes/revoke/route.ts:31](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/passes/revoke/route.ts#L31) | Unresolved result for POST |
| 47 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/passport/route.ts:49](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/passport/route.ts#L49) | Unresolved result for POST |
| 48 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/resume/route.ts:28](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/resume/route.ts#L28) | Unresolved result for POST |
| 49 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/rotate/route.ts:107](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/rotate/route.ts#L107) | Unresolved result for POST |
| 50 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/route.ts:30](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/route.ts#L30) | Unresolved result for GET |
| 51 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/route.ts:52](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/route.ts#L52) | Unresolved result for DELETE |
| 52 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/route.ts:86](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/route.ts#L86) | Unresolved result for PATCH |
| 53 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/suspend/route.ts:28](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/suspend/route.ts#L28) | Unresolved result for POST |
| 54 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/\[id\]/trace/route.ts:109](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/%5Bid%5D/trace/route.ts#L109) | Unresolved result for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/route.ts:31](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/route.ts#L31) | Unresolved result for GET |
| 56 | `NEXT-HANDLER-001` | [app/api/control/v1/agents/route.ts:56](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/agents/route.ts#L56) | Unresolved result for POST |
| 57 | `NEXT-HANDLER-001` | [app/api/control/v1/audit/route.ts:22](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/audit/route.ts#L22) | Unresolved result for GET |
| 58 | `NEXT-HANDLER-001` | [app/api/control/v1/keys/self/downgrade/route.ts:53](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/keys/self/downgrade/route.ts#L53) | Unresolved result for POST |
| 59 | `NEXT-HANDLER-001` | [app/api/control/v1/keys/self/revoke/route.ts:53](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/keys/self/revoke/route.ts#L53) | Unresolved result for POST |
| 60 | `NEXT-HANDLER-001` | [app/api/control/v1/kill-switch/route.ts:17](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/kill-switch/route.ts#L17) | Unresolved result for GET |
| 61 | `NEXT-HANDLER-001` | [app/api/control/v1/kill-switch/route.ts:41](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/kill-switch/route.ts#L41) | Unresolved result for PUT |
| 62 | `NEXT-HANDLER-001` | [app/api/control/v1/logs/route.ts:95](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/logs/route.ts#L95) | Unresolved result for GET |
| 63 | `NEXT-HANDLER-001` | [app/api/control/v1/receipts/\[id\]/route.ts:50](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/receipts/%5Bid%5D/route.ts#L50) | Unresolved result for GET |
| 64 | `NEXT-HANDLER-001` | [app/api/control/v1/spend/route.ts:80](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/spend/route.ts#L80) | Unresolved result for GET |
| 65 | `NEXT-HANDLER-001` | [app/api/control/v1/system/route.ts:29](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/system/route.ts#L29) | Unresolved result for GET |
| 66 | `NEXT-HANDLER-001` | [app/api/control/v1/workspace/export/route.ts:41](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/workspace/export/route.ts#L41) | Unresolved result for GET |
| 67 | `NEXT-HANDLER-001` | [app/api/control/v1/workspace/import/route.ts:452](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/control/v1/workspace/import/route.ts#L452) | Unresolved result for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/cron/reconcile/route.ts:33](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/cron/reconcile/route.ts#L33) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/public/v1/archive/inclusion/route.ts:7](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/archive/inclusion/route.ts#L7) | Unresolved result for GET |
| 70 | `NEXT-HANDLER-001` | [app/api/public/v1/checkpoints/\[seq\]/route.ts:5](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/checkpoints/%5Bseq%5D/route.ts#L5) | Unresolved result for GET |
| 71 | `NEXT-HANDLER-001` | [app/api/public/v1/checkpoints/route.ts:7](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/checkpoints/route.ts#L7) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [app/api/public/v1/passports/\[id\]/route.ts:4](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/passports/%5Bid%5D/route.ts#L4) | Unresolved result for GET |
| 73 | `NEXT-HANDLER-001` | [app/api/public/v1/receipts/\[id\]/inclusion/route.ts:5](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/receipts/%5Bid%5D/inclusion/route.ts#L5) | Unresolved result for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/system/health/route.ts:13](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/system/health/route.ts#L13) | Unresolved result for GET |
| 75 | `NEXT-HANDLER-001` | [app/api/v1/\[provider\]/\[...path\]/route.ts:754](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/%5Bprovider%5D/%5B...path%5D/route.ts#L754) | Unresolved result for POST |
| 76 | `NEXT-HANDLER-001` | [app/api/v1/\[provider\]/\[...path\]/route.ts:757](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/%5Bprovider%5D/%5B...path%5D/route.ts#L757) | Unresolved result for GET |
| 77 | `NEXT-HANDLER-001` | [app/api/v1/client-events/route.ts:64](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/client-events/route.ts#L64) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [app/api/v1/self/route.ts:74](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/self/route.ts#L74) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for DELETE |
| 80 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for GET |
| 81 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for HEAD |
| 82 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for PATCH |
| 83 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for POST |
| 84 | `NEXT-HANDLER-001` | [app/api/v1/svc/\[service\]/\[...path\]/route.ts:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/svc/%5Bservice%5D/%5B...path%5D/route.ts#L115) | Unresolved result for PUT |
| 85 | `NEXT-HANDLER-001` | [app/api/v1/tool-approvals/route.ts:81](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/tool-approvals/route.ts#L81) | Unresolved result flow for POST |
| 86 | `NEXT-HANDLER-001` | [app/api/verify/\[passportId\]/route.ts:5](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/verify/%5BpassportId%5D/route.ts#L5) | Unresolved result for GET |
| 87 | `NEXT-HANDLER-001` | [app/api/version/route.ts:23](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/version/route.ts#L23) | Unresolved result for GET |
| 88 | `NEXT-HANDLER-001` | [app/api/workspace/export/route.ts:15](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/workspace/export/route.ts#L15) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [app/auth/callback/route.ts:13](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/auth/callback/route.ts#L13) | Unresolved result flow for GET |
| 90 | `NEXT-HEADER-001` | [next.config.mjs:149](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/next.config.mjs#L149) | Unresolved collection headers |
| 91 | `NEXT-HEADER-001` | [next.config.mjs:152](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/next.config.mjs#L152) | Unresolved collection headers |
| 92 | `NEXT-HEADER-001` | [next.config.mjs:174](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/next.config.mjs#L174) | Unresolved collection headers |
| 93 | `NEXT-LINK-001` | [app/verify/statement/page.tsx:69](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/statement/page.tsx#L69) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LINK-001` | [components/MetricCard.tsx:52](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/components/MetricCard.tsx#L52) | Cannot verify next/link#default href, as |
| 95 | `NEXT-LINK-001` | [components/dashboard/DashboardCommandPalette.tsx:115](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/components/dashboard/DashboardCommandPalette.tsx#L115) | Cannot verify next/link#default href, as |
| 96 | `NEXT-LINK-001` | [components/dashboard/DashboardCommandPalette.tsx:122](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/components/dashboard/DashboardCommandPalette.tsx#L122) | Cannot verify next/link#default href, as |
| 97 | `NEXT-LINK-001` | [components/dashboard/DashboardShell.tsx:116](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/components/dashboard/DashboardShell.tsx#L116) | Cannot verify next/link#default href, as |
| 98 | `NEXT-LINK-001` | [components/dashboard/FirstCallActivation.tsx:619](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/components/dashboard/FirstCallActivation.tsx#L619) | Cannot verify next/link#default href, as |
| 99 | `NEXT-RSC-001` | [app/dashboard/agents/\[id\]/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/agents/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [app/dashboard/approvals/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/approvals/page.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [app/dashboard/graph/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/graph/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-RSC-001` | [app/dashboard/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-RSC-001` | [app/dashboard/services/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/services/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [app/dashboard/settings/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 105 | `NEXT-RSC-001` | [app/dashboard/system/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/system/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [app/login/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/login/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [app/login/verify/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/login/verify/page.tsx#L1) | Unresolved nested view calls |
| 108 | `NEXT-RSC-001` | [app/verify/\[passportId\]/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/%5BpassportId%5D/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [app/verify/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/page.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [app/verify/receipt/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/receipt/page.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-RSC-001` | [app/verify/statement/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/verify/statement/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-RUNTIME-001` | [app/api/public/v1/archive/inclusion/route.ts:6](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/public/v1/archive/inclusion/route.ts#L6) | Unsupported invocation path |
| 113 | `NEXT-RUNTIME-001` | [app/api/v1/\[provider\]/\[...path\]/route.ts:753](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/%5Bprovider%5D/%5B...path%5D/route.ts#L753) | Unsupported invocation path |
| 114 | `NEXT-RUNTIME-001` | [app/api/v1/\[provider\]/\[...path\]/route.ts:756](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/api/v1/%5Bprovider%5D/%5B...path%5D/route.ts#L756) | Unsupported invocation path |
| 115 | `NEXT-SCRIPT-001` | [app/dashboard/approvals/page.tsx:1](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/app/dashboard/approvals/page.tsx#L1) | Unsupported view flow |
| 116 | `SUPABASE-002` | [lib/supabase.ts:13](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/lib/supabase.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 117 | `SUPABASE-002` | [scripts/seed.mjs:173](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/scripts/seed.mjs#L173) | Unresolved argument of @supabase/supabase-js#createClient |
| 118 | `SUPABASE-003` | [lib/supabase.ts:13](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/lib/supabase.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 119 | `SUPABASE-003` | [scripts/seed.mjs:173](https://github.com/Vertias3u/PassControl/blob/a775b03bf6761845fdfa821981704b65f707c7c0/scripts/seed.mjs#L173) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 0 | 622 | 102 | 5,588 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 2,279 |
| `react` | 18.3.1 | 0 | 0 | 0 | 199 |
| `jose` | 6.3.0 | 0 | 43 | 13 | 1 |
| `zod` | 4.6.7 | 0 | 22 | 0 | 1 |
| `openai` | 6.49.0 | 0 | 0 | 0 | 22 |
| `@anthropic-ai/sdk` | 0.112.4 | 0 | 0 | 0 | 14 |
| `@testing-library/react` | 16.3.2 | 0 | 9 | 0 | 0 |
| `@supabase/supabase-js` | 2.108.2 | 0 | 3 | 4 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **699** | **119** | **8,106** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 3 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 3 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 2 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 10 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 15 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 11 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 17 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 63 | 0 | 2,622 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 77 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 2,685 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 50 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 12 | 13 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 20 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 2 | 63 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 11 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 65 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 56 | 6 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 6 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 25 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 343 | 13 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 1 | 3 | 61 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 79 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 5 | 1 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 7 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 7 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 7 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 14 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 0 | 6 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 53 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 32 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 92 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 90 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 455 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 225 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1,481 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 26 |
| [`VITEST-009`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L33-L97) | 0 | 0 | 0 | 1 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.112.4 (rules cover 1.x), `openai` 6.49.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `ai`, so their rules did not run.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai-compatible`, `@base-ui/react`, `@electric-sql/pglite`, `@modelcontextprotocol/sdk`, `@noble/curves`, `@noble/hashes`, `@noble/post-quantum`, `@opennextjs/cloudflare`, `@sentry/nextjs`, `@supabase/ssr`, `@tailwindcss/postcss`, `@testing-library/dom`, `@types/d3-force`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/redis`, `@vercel/analytics`, `@vercel/functions`, `class-variance-authority`, `clsx`, `d3-force`, `jsdom`, `lucide-react`, `postcss`, `tailwind-merge`, `tw-animate-css`, `typescript`, `wasmoon`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Vertias3u/PassControl.git
cd PassControl
git checkout a775b03bf6761845fdfa821981704b65f707c7c0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
