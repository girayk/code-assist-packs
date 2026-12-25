# Jazee6/easy-auth

The scan reported no problems. 167 of the 423 checks stayed open.

| | |
|---|---|
| Project | [Jazee6/easy-auth](https://github.com/Jazee6/easy-auth) |
| Commit | [`4c5b3de`](https://github.com/Jazee6/easy-auth/tree/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 203 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 423 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 253 | The code follows the rule |
| Open | 167 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **423** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Jazee6__easy-auth.csv](Jazee6__easy-auth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 150 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| **Total** | **167** | |

<details>
<summary>All 167 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth-factory.ts:181](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-factory.ts#L181) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-008` | [src/components/security-activity.tsx:50](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/security-activity.tsx#L50) | A condition decides whether date-fns#format runs |
| 3 | `JOSE-006` | [src/lib/auth.integration.test.ts:718](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth.integration.test.ts#L718) | Cannot verify jose#createLocalJWKSet keys |
| 4 | `JOSE-006` | [src/lib/auth.integration.test.ts:1213](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth.integration.test.ts#L1213) | Cannot verify jose#createLocalJWKSet keys |
| 5 | `JOSE-007` | [fixtures/reference-client/server.ts:109](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/fixtures/reference-client/server.ts#L109) | A condition decides whether jose#createRemoteJWKSet runs |
| 6 | `JOSE-009` | [fixtures/reference-client/server.ts:109](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/fixtures/reference-client/server.ts#L109) | A condition decides whether jose#createRemoteJWKSet runs |
| 7 | `REACT-001` | [src/lib/email-service.ts:35](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/email-service.ts#L35) | A condition decides whether react#createElement runs |
| 8 | `RESEND-004` | [src/lib/email-service.ts:50](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/email-service.ts#L50) | Unresolved argument of resend#Resend |
| 9 | `RESEND-005` | [src/lib/email-service.ts:54](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/email-service.ts#L54) | Cannot verify resend#Resend idempotencyKey |
| 10 | `TQ-FORM-016` | [src/components/oauth-client-dialog.tsx:391](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/oauth-client-dialog.tsx#L391) | A condition decides whether @tanstack/react-form#useForm runs |
| 11 | `TQ-FORM-016` | [src/components/oauth-client-dialog.tsx:392](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/oauth-client-dialog.tsx#L392) | A condition decides whether @tanstack/react-form#useForm runs |
| 12 | `TQ-FORM-016` | [src/components/passkey-settings.tsx:201](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/passkey-settings.tsx#L201) | A condition decides whether @tanstack/react-form#useForm runs |
| 13 | `TQ-ROUTER-004` | [src/router.tsx:11](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/router.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 14 | `TQ-ROUTER-008` | [src/routes/\_account/route.tsx:32](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/_account/route.tsx#L32) | A condition decides whether @tanstack/react-router#redirect runs |
| 15 | `TQ-ROUTER-008` | [src/routes/login.tsx:31](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/login.tsx#L31) | A condition decides whether @tanstack/react-router#redirect runs |
| 16 | `TQ-ROUTER-008` | [src/routes/signup.tsx:17](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/signup.tsx#L17) | A condition decides whether @tanstack/react-router#redirect runs |
| 17 | `TQ-ROUTER-008` | [src/routes/verify-email.tsx:28](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/verify-email.tsx#L28) | A condition decides whether @tanstack/react-router#redirect runs |
| 18 | `TQ-TABLE-002` | [src/components/data-table.tsx:30](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/data-table.tsx#L30) | Cannot verify @tanstack/react-table#useTable features |
| 19 | `VALIBOT-006` | [src/components/ban-account-action.tsx:53](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/ban-account-action.tsx#L53) | A condition decides whether valibot#safeParse runs |
| 20 | `VALIBOT-006` | [src/lib/account-security.test.ts:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.test.ts#L16) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [src/lib/account-security.test.ts:17](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.test.ts#L17) | Cannot verify valibot#safeParse ~run |
| 22 | `VALIBOT-006` | [src/lib/account-security.test.ts:18](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.test.ts#L18) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [src/lib/account-security.test.ts:19](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.test.ts#L19) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [src/lib/admin-security-plugin.ts:193](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L193) | A condition decides whether valibot#safeParse runs |
| 25 | `VALIBOT-006` | [src/lib/admin-security-plugin.ts:212](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L212) | A condition decides whether valibot#safeParse runs |
| 26 | `VALIBOT-006` | [src/lib/admin-security-plugin.ts:238](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L238) | A condition decides whether valibot#safeParse runs |
| 27 | `VALIBOT-006` | [src/lib/admin-security.test.ts:19](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.test.ts#L19) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-006` | [src/lib/admin-security.test.ts:28](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.test.ts#L28) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [src/lib/admin-security.test.ts:42](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.test.ts#L42) | Cannot verify valibot#safeParse ~run |
| 30 | `VALIBOT-006` | [src/lib/admin-server.ts:74](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L74) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [src/lib/admin-server.ts:81](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L81) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [src/lib/admin-server.ts:98](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L98) | Cannot verify valibot#parse ~run |
| 33 | `VALIBOT-006` | [src/lib/admin-server.ts:106](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L106) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [src/lib/admin-server.ts:121](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L121) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [src/lib/admin-server.ts:130](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L130) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [src/lib/admin-server.ts:138](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L138) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:81](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L81) | Cannot verify valibot#safeParse ~run |
| 38 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:82](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L82) | Cannot verify valibot#safeParse ~run |
| 39 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:83](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L83) | Cannot verify valibot#safeParse ~run |
| 40 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:87](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L87) | Cannot verify valibot#safeParse ~run |
| 41 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:88](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L88) | Cannot verify valibot#safeParse ~run |
| 42 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:89](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L89) | Cannot verify valibot#safeParse ~run |
| 43 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:90](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L90) | Cannot verify valibot#safeParse ~run |
| 44 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:94](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L94) | Cannot verify valibot#safeParse ~run |
| 45 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:102](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L102) | Cannot verify valibot#safeParse ~run |
| 46 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:108](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L108) | Cannot verify valibot#safeParse ~run |
| 47 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:130](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L130) | Cannot verify valibot#safeParse ~run |
| 48 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:134](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L134) | Cannot verify valibot#safeParse ~run |
| 49 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:145](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L145) | Cannot verify valibot#safeParse ~run |
| 50 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:153](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L153) | Cannot verify valibot#safeParse ~run |
| 51 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:161](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L161) | Cannot verify valibot#safeParse ~run |
| 52 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:232](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L232) | Cannot verify valibot#safeParse ~run |
| 53 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:240](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L240) | Cannot verify valibot#safeParse ~run |
| 54 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:246](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L246) | Cannot verify valibot#safeParse ~run |
| 55 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:254](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L254) | Cannot verify valibot#safeParse ~run |
| 56 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:262](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L262) | Cannot verify valibot#safeParse ~run |
| 57 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:270](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L270) | Cannot verify valibot#safeParse ~run |
| 58 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:276](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L276) | Cannot verify valibot#safeParse ~run |
| 59 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:286](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L286) | Cannot verify valibot#safeParse ~run |
| 60 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:294](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L294) | Cannot verify valibot#safeParse ~run |
| 61 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:302](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L302) | Cannot verify valibot#safeParse ~run |
| 62 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:310](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L310) | Cannot verify valibot#safeParse ~run |
| 63 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:316](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L316) | Cannot verify valibot#safeParse ~run |
| 64 | `VALIBOT-006` | [src/lib/auth-policy.test.ts:322](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.test.ts#L322) | Cannot verify valibot#safeParse ~run |
| 65 | `VALIBOT-006` | [src/lib/auth-policy.ts:418](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L418) | A condition decides whether valibot#safeParse runs |
| 66 | `VALIBOT-006` | [src/lib/auth-policy.ts:426](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L426) | A condition decides whether valibot#safeParse runs |
| 67 | `VALIBOT-006` | [src/lib/auth-server.ts:63](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-server.ts#L63) | Cannot verify valibot#parse ~run |
| 68 | `VALIBOT-006` | [src/lib/oauth-policy.test.ts:39](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.test.ts#L39) | Cannot verify valibot#safeParse ~run |
| 69 | `VALIBOT-006` | [src/lib/oauth-policy.test.ts:50](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.test.ts#L50) | Cannot verify valibot#safeParse ~run |
| 70 | `VALIBOT-006` | [src/lib/oauth-policy.test.ts:62](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.test.ts#L62) | Cannot verify valibot#safeParse ~run |
| 71 | `VALIBOT-006` | [src/lib/oauth-policy.test.ts:236](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.test.ts#L236) | Cannot verify valibot#safeParse ~run |
| 72 | `VALIBOT-006` | [src/lib/oauth-policy.test.ts:245](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.test.ts#L245) | Cannot verify valibot#safeParse ~run |
| 73 | `VALIBOT-006` | [src/lib/oauth-server.ts:108](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L108) | Cannot verify valibot#parse ~run |
| 74 | `VALIBOT-006` | [src/lib/oauth-server.ts:132](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L132) | Cannot verify valibot#parse ~run |
| 75 | `VALIBOT-006` | [src/lib/oauth-server.ts:180](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L180) | Cannot verify valibot#parse ~run |
| 76 | `VALIBOT-006` | [src/lib/oauth-server.ts:230](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L230) | Cannot verify valibot#parse ~run |
| 77 | `VALIBOT-006` | [src/lib/oauth-server.ts:252](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L252) | Cannot verify valibot#parse ~run |
| 78 | `VALIBOT-006` | [src/lib/oauth-server.ts:276](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L276) | Cannot verify valibot#parse ~run |
| 79 | `VALIBOT-006` | [src/lib/oauth-server.ts:312](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L312) | Cannot verify valibot#parse ~run |
| 80 | `VALIBOT-006` | [src/lib/oauth-server.ts:343](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L343) | Cannot verify valibot#parse ~run |
| 81 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:46](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L46) | Cannot verify valibot#parse ~run |
| 82 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:47](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L47) | Cannot verify valibot#parse ~run |
| 83 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:48](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L48) | Cannot verify valibot#parse ~run |
| 84 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:52](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L52) | Cannot verify valibot#parse ~run |
| 85 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:53](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L53) | Cannot verify valibot#parse ~run |
| 86 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:54](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L54) | Cannot verify valibot#parse ~run |
| 87 | `VALIBOT-006` | [src/lib/passkey-policy.test.ts:55](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.test.ts#L55) | Cannot verify valibot#parse ~run |
| 88 | `VALIBOT-006` | [src/lib/two-factor-challenge.test.ts:23](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/two-factor-challenge.test.ts#L23) | Cannot verify valibot#safeParse ~run |
| 89 | `VALIBOT-006` | [src/lib/two-factor-challenge.test.ts:30](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/two-factor-challenge.test.ts#L30) | Cannot verify valibot#safeParse ~run |
| 90 | `VALIBOT-006` | [src/lib/two-factor-challenge.test.ts:45](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/two-factor-challenge.test.ts#L45) | Cannot verify valibot#safeParse ~run |
| 91 | `VALIBOT-006` | [src/routes/consent.tsx:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/consent.tsx#L16) | Cannot verify valibot#parse ~run |
| 92 | `VALIBOT-006` | [src/routes/forgot-password.tsx:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/forgot-password.tsx#L16) | Cannot verify valibot#safeParse ~run |
| 93 | `VALIBOT-006` | [src/routes/logout.tsx:11](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/logout.tsx#L11) | Cannot verify valibot#safeParse ~run |
| 94 | `VALIBOT-006` | [src/routes/verify-email.tsx:15](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/verify-email.tsx#L15) | Cannot verify valibot#safeParse ~run |
| 95 | `VALIBOT-007` | [src/components/ban-account-action.tsx:43](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/ban-account-action.tsx#L43) | Cannot verify valibot#pipe ~run |
| 96 | `VALIBOT-007` | [src/components/oauth-client-dialog.tsx:86](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/oauth-client-dialog.tsx#L86) | Cannot verify valibot#pipe ~run |
| 97 | `VALIBOT-007` | [src/lib/account-security.ts:4](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.ts#L4) | Cannot verify valibot#pipe ~run |
| 98 | `VALIBOT-007` | [src/lib/account-security.ts:8](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.ts#L8) | Cannot verify valibot#pipe ~run |
| 99 | `VALIBOT-007` | [src/lib/admin-security-plugin.ts:135](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L135) | Cannot verify valibot#pipe ~run |
| 100 | `VALIBOT-007` | [src/lib/admin-security-plugin.ts:136](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L136) | Cannot verify valibot#pipe ~run |
| 101 | `VALIBOT-007` | [src/lib/admin-security.ts:32](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.ts#L32) | Cannot verify valibot#pipe ~run |
| 102 | `VALIBOT-007` | [src/lib/admin-security.ts:40](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.ts#L40) | Cannot verify valibot#pipe ~run |
| 103 | `VALIBOT-007` | [src/lib/admin-server.ts:34](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L34) | Cannot verify valibot#pipe ~run |
| 104 | `VALIBOT-007` | [src/lib/admin-server.ts:39](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L39) | Cannot verify valibot#pipe ~run |
| 105 | `VALIBOT-007` | [src/lib/auth-policy.ts:6](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L6) | Cannot verify valibot#pipe ~run |
| 106 | `VALIBOT-007` | [src/lib/auth-policy.ts:13](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L13) | Cannot verify valibot#pipe ~run |
| 107 | `VALIBOT-007` | [src/lib/auth-policy.ts:28](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L28) | Cannot verify valibot#pipe ~run |
| 108 | `VALIBOT-007` | [src/lib/auth-policy.ts:43](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L43) | Cannot verify valibot#pipe ~run |
| 109 | `VALIBOT-007` | [src/lib/auth-policy.ts:360](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L360) | Cannot verify valibot#pipe ~run |
| 110 | `VALIBOT-007` | [src/lib/auth-policy.ts:370](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L370) | Cannot verify valibot#pipe ~run |
| 111 | `VALIBOT-007` | [src/lib/auth-server.ts:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-server.ts#L16) | Cannot verify valibot#pipe ~run |
| 112 | `VALIBOT-007` | [src/lib/form-validation.test.ts:6](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/form-validation.test.ts#L6) | Cannot verify valibot#pipe ~run |
| 113 | `VALIBOT-007` | [src/lib/oauth-policy.ts:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L16) | Cannot verify valibot#pipe ~run |
| 114 | `VALIBOT-007` | [src/lib/oauth-policy.ts:34](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L34) | Cannot verify valibot#pipe ~run |
| 115 | `VALIBOT-007` | [src/lib/oauth-policy.ts:41](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L41) | Cannot verify valibot#pipe ~run |
| 116 | `VALIBOT-007` | [src/lib/oauth-policy.ts:49](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L49) | Cannot verify valibot#pipe ~run |
| 117 | `VALIBOT-007` | [src/lib/oauth-policy.ts:64](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L64) | Cannot verify valibot#pipe ~run |
| 118 | `VALIBOT-007` | [src/lib/oauth-server.ts:31](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L31) | Cannot verify valibot#pipe ~run |
| 119 | `VALIBOT-007` | [src/lib/passkey-policy.ts:5](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.ts#L5) | Cannot verify valibot#pipe ~run |
| 120 | `VALIBOT-007` | [src/lib/passkey-policy.ts:11](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.ts#L11) | Cannot verify valibot#pipe ~run |
| 121 | `VALIBOT-007` | [src/lib/two-factor-challenge.ts:5](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/two-factor-challenge.ts#L5) | Cannot verify valibot#pipe ~run |
| 122 | `VALIBOT-007` | [src/routes/consent.tsx:10](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/consent.tsx#L10) | Cannot verify valibot#pipe ~run |
| 123 | `VALIBOT-007` | [src/routes/forgot-password.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/forgot-password.tsx#L9) | Cannot verify valibot#pipe ~run |
| 124 | `VALIBOT-007` | [src/routes/verify-email.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/verify-email.tsx#L9) | Cannot verify valibot#pipe ~run |
| 125 | `VALIBOT-008` | [src/components/ban-account-action.tsx:43](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/ban-account-action.tsx#L43) | Unresolved argument of valibot#pipe |
| 126 | `VALIBOT-008` | [src/components/oauth-client-dialog.tsx:86](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/oauth-client-dialog.tsx#L86) | Unresolved argument of valibot#pipe |
| 127 | `VALIBOT-008` | [src/lib/account-security.ts:4](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.ts#L4) | Unresolved argument of valibot#pipe |
| 128 | `VALIBOT-008` | [src/lib/account-security.ts:8](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.ts#L8) | Unresolved argument of valibot#pipe |
| 129 | `VALIBOT-008` | [src/lib/admin-security-plugin.ts:135](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L135) | Unresolved argument of valibot#pipe |
| 130 | `VALIBOT-008` | [src/lib/admin-security-plugin.ts:136](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security-plugin.ts#L136) | Unresolved argument of valibot#pipe |
| 131 | `VALIBOT-008` | [src/lib/admin-security.ts:32](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.ts#L32) | Unresolved argument of valibot#pipe |
| 132 | `VALIBOT-008` | [src/lib/admin-security.ts:40](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.ts#L40) | Unresolved argument of valibot#pipe |
| 133 | `VALIBOT-008` | [src/lib/admin-server.ts:34](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L34) | Unresolved argument of valibot#pipe |
| 134 | `VALIBOT-008` | [src/lib/admin-server.ts:39](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-server.ts#L39) | Unresolved argument of valibot#pipe |
| 135 | `VALIBOT-008` | [src/lib/auth-policy.ts:6](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L6) | Unresolved argument of valibot#pipe |
| 136 | `VALIBOT-008` | [src/lib/auth-policy.ts:13](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L13) | Unresolved argument of valibot#pipe |
| 137 | `VALIBOT-008` | [src/lib/auth-policy.ts:28](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L28) | Unresolved argument of valibot#pipe |
| 138 | `VALIBOT-008` | [src/lib/auth-policy.ts:43](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L43) | Unresolved argument of valibot#pipe |
| 139 | `VALIBOT-008` | [src/lib/auth-policy.ts:360](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L360) | Unresolved argument of valibot#pipe |
| 140 | `VALIBOT-008` | [src/lib/auth-policy.ts:370](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L370) | Unresolved argument of valibot#pipe |
| 141 | `VALIBOT-008` | [src/lib/auth-server.ts:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-server.ts#L16) | Unresolved argument of valibot#pipe |
| 142 | `VALIBOT-008` | [src/lib/form-validation.test.ts:6](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/form-validation.test.ts#L6) | Unresolved argument of valibot#pipe |
| 143 | `VALIBOT-008` | [src/lib/oauth-policy.ts:16](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L16) | Unresolved argument of valibot#pipe |
| 144 | `VALIBOT-008` | [src/lib/oauth-policy.ts:34](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L34) | Unresolved argument of valibot#pipe |
| 145 | `VALIBOT-008` | [src/lib/oauth-policy.ts:41](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L41) | Unresolved argument of valibot#pipe |
| 146 | `VALIBOT-008` | [src/lib/oauth-policy.ts:49](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L49) | Unresolved argument of valibot#pipe |
| 147 | `VALIBOT-008` | [src/lib/oauth-policy.ts:64](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L64) | Unresolved argument of valibot#pipe |
| 148 | `VALIBOT-008` | [src/lib/oauth-server.ts:31](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-server.ts#L31) | Unresolved argument of valibot#pipe |
| 149 | `VALIBOT-008` | [src/lib/passkey-policy.ts:5](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.ts#L5) | Unresolved argument of valibot#pipe |
| 150 | `VALIBOT-008` | [src/lib/passkey-policy.ts:11](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/passkey-policy.ts#L11) | Unresolved argument of valibot#pipe |
| 151 | `VALIBOT-008` | [src/lib/two-factor-challenge.ts:5](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/two-factor-challenge.ts#L5) | Unresolved argument of valibot#pipe |
| 152 | `VALIBOT-008` | [src/routes/consent.tsx:10](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/consent.tsx#L10) | Unresolved argument of valibot#pipe |
| 153 | `VALIBOT-008` | [src/routes/forgot-password.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/forgot-password.tsx#L9) | Unresolved argument of valibot#pipe |
| 154 | `VALIBOT-008` | [src/routes/verify-email.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/verify-email.tsx#L9) | Unresolved argument of valibot#pipe |
| 155 | `VALIBOT-009` | [src/lib/account-security.ts:10](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/account-security.ts#L10) | Unresolved argument of valibot#regex |
| 156 | `VALIBOT-009` | [src/lib/auth-policy.ts:31](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/auth-policy.ts#L31) | Unresolved argument of valibot#regex |
| 157 | `VALIBOT-011` | [src/components/ban-account-action.tsx:47](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/ban-account-action.tsx#L47) | Unresolved argument of valibot#picklist |
| 158 | `VALIBOT-011` | [src/components/oauth-client-dialog.tsx:89](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/components/oauth-client-dialog.tsx#L89) | Unresolved argument of valibot#picklist |
| 159 | `VALIBOT-011` | [src/lib/admin-security.ts:42](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/admin-security.ts#L42) | Unresolved argument of valibot#picklist |
| 160 | `VALIBOT-015` | [src/lib/logout-presentation.ts:14](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/logout-presentation.ts#L14) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [src/lib/logout-presentation.ts:15](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/logout-presentation.ts#L15) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [src/lib/oauth-policy.ts:42](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L42) | Cannot verify valibot#array ~run |
| 163 | `VALIBOT-015` | [src/lib/oauth-policy.ts:47](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/lib/oauth-policy.ts#L47) | Cannot verify valibot#array ~run |
| 164 | `VALIBOT-015` | [src/routes/consent.tsx:11](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/consent.tsx#L11) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [src/routes/forgot-password.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/forgot-password.tsx#L9) | Cannot verify valibot#optional ~run |
| 166 | `VALIBOT-015` | [src/routes/forgot-password.tsx:10](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/forgot-password.tsx#L10) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/routes/verify-email.tsx:9](https://github.com/Jazee6/easy-auth/blob/4c5b3de55ebf884a036a0ec8b20c301cb538b7bc/src/routes/verify-email.tsx#L9) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 48 | 149 | 0 |
| `@tanstack/react-router` | 1.170.40 | 0 | 60 | 5 | 0 |
| `react` | 19.3.0 | 0 | 53 | 1 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 45 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 32 | 3 | 0 |
| `jose` | 6.2.10 | 0 | 3 | 4 | 0 |
| `@tanstack/react-table` | 9.2.4 | 0 | 5 | 1 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `better-auth` | 1.7.6 | 0 | 1 | 1 | 1 |
| `resend` | 6.30.0 | 0 | 1 | 2 | 0 |
| `@tanstack/react-query` | 5.104.0 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **253** | **167** | **3** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 17 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 16 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 2 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 14 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 14 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 3 | 4 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 51 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 76 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 30 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 30 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 9 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 7 | 3 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 5 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 8 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 27 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/oauth-provider`, `@better-auth/passkey`, `@bprogress/react`, `@cloudflare/vite-plugin`, `@react-email/components`, `@rolldown/plugin-babel`, `@simplewebauthn/browser`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/router-cli`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `bowser`, `class-variance-authority`, `cn`, `drizzle-kit`, `input-otp`, `lucide-react`, `miniflare`, `oxfmt`, `oxlint`, `react-day-picker`, `shadcn`, `tw-animate-css`, `typescript`, `uqr`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jazee6/easy-auth.git
cd easy-auth
git checkout 4c5b3de55ebf884a036a0ec8b20c301cb538b7bc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
