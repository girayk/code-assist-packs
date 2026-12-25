# emil-devel/sveltekit-betterauth-prisma

The scan reported no problems. 57 of the 106 checks stayed open.

| | |
|---|---|
| Project | [emil-devel/sveltekit-betterauth-prisma](https://github.com/emil-devel/sveltekit-betterauth-prisma), "User management with Better-Auth authentication and Roles (User, Redacteur, Admin). Realized with: Sveltekit, Skeleton UI, SuperForms, Valibot, Prisma, Postgres Database." |
| Commit | [`f9a9954`](https://github.com/emil-devel/sveltekit-betterauth-prisma/tree/f9a995403ad3c5d195637c290ace0d52753484d5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 106 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 33 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **106** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [emil-devel__sveltekit-betterauth-prisma.csv](emil-devel__sveltekit-betterauth-prisma.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 57 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:93](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/auth.ts#L93) | Cannot verify better-auth#betterAuth secret |
| 2 | `VALIBOT-007` | [src/lib/valibot/index.ts:18](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L18) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/lib/valibot/index.ts:23](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L23) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/lib/valibot/index.ts:39](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L39) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/lib/valibot/index.ts:41](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L41) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/lib/valibot/index.ts:58](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L58) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/lib/valibot/index.ts:77](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L77) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/lib/valibot/index.ts:99](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L99) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/lib/valibot/index.ts:130](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L130) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/lib/valibot/index.ts:153](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L153) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-008` | [src/lib/valibot/index.ts:18](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L18) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/lib/valibot/index.ts:23](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L23) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/lib/valibot/index.ts:39](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L39) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/lib/valibot/index.ts:41](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L41) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/lib/valibot/index.ts:58](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L58) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/lib/valibot/index.ts:77](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L77) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/lib/valibot/index.ts:99](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L99) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [src/lib/valibot/index.ts:130](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L130) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [src/lib/valibot/index.ts:153](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L153) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-009` | [src/lib/valibot/index.ts:28](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L28) | Unresolved argument of valibot#regex |
| 21 | `VALIBOT-009` | [src/lib/valibot/index.ts:33](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L33) | Unresolved argument of valibot#regex |
| 22 | `VALIBOT-009` | [src/lib/valibot/index.ts:35](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L35) | Unresolved argument of valibot#regex |
| 23 | `VALIBOT-009` | [src/lib/valibot/index.ts:36](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L36) | Unresolved argument of valibot#regex |
| 24 | `VALIBOT-009` | [src/lib/valibot/index.ts:37](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L37) | Unresolved argument of valibot#regex |
| 25 | `VALIBOT-009` | [src/lib/valibot/index.ts:44](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L44) | Unresolved argument of valibot#regex |
| 26 | `VALIBOT-009` | [src/lib/valibot/index.ts:45](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L45) | Unresolved argument of valibot#regex |
| 27 | `VALIBOT-009` | [src/lib/valibot/index.ts:46](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L46) | Unresolved argument of valibot#regex |
| 28 | `VALIBOT-009` | [src/lib/valibot/index.ts:47](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L47) | Unresolved argument of valibot#regex |
| 29 | `VALIBOT-009` | [src/lib/valibot/index.ts:63](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L63) | Unresolved argument of valibot#regex |
| 30 | `VALIBOT-009` | [src/lib/valibot/index.ts:68](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L68) | Unresolved argument of valibot#regex |
| 31 | `VALIBOT-009` | [src/lib/valibot/index.ts:70](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L70) | Unresolved argument of valibot#regex |
| 32 | `VALIBOT-009` | [src/lib/valibot/index.ts:71](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L71) | Unresolved argument of valibot#regex |
| 33 | `VALIBOT-009` | [src/lib/valibot/index.ts:72](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L72) | Unresolved argument of valibot#regex |
| 34 | `VALIBOT-009` | [src/lib/valibot/index.ts:104](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L104) | Unresolved argument of valibot#regex |
| 35 | `VALIBOT-009` | [src/lib/valibot/index.ts:109](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L109) | Unresolved argument of valibot#regex |
| 36 | `VALIBOT-009` | [src/lib/valibot/index.ts:111](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L111) | Unresolved argument of valibot#regex |
| 37 | `VALIBOT-009` | [src/lib/valibot/index.ts:113](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L113) | Unresolved argument of valibot#regex |
| 38 | `VALIBOT-009` | [src/lib/valibot/index.ts:115](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L115) | Unresolved argument of valibot#regex |
| 39 | `VALIBOT-009` | [src/lib/valibot/index.ts:117](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L117) | Unresolved argument of valibot#regex |
| 40 | `VALIBOT-009` | [src/lib/valibot/index.ts:119](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L119) | Unresolved argument of valibot#regex |
| 41 | `VALIBOT-009` | [src/lib/valibot/index.ts:121](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L121) | Unresolved argument of valibot#regex |
| 42 | `VALIBOT-009` | [src/lib/valibot/index.ts:123](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L123) | Unresolved argument of valibot#regex |
| 43 | `VALIBOT-009` | [src/lib/valibot/index.ts:135](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L135) | Unresolved argument of valibot#regex |
| 44 | `VALIBOT-009` | [src/lib/valibot/index.ts:139](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L139) | Unresolved argument of valibot#regex |
| 45 | `VALIBOT-009` | [src/lib/valibot/index.ts:140](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L140) | Unresolved argument of valibot#regex |
| 46 | `VALIBOT-009` | [src/lib/valibot/index.ts:141](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L141) | Unresolved argument of valibot#regex |
| 47 | `VALIBOT-009` | [src/lib/valibot/index.ts:142](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L142) | Unresolved argument of valibot#regex |
| 48 | `VALIBOT-009` | [src/lib/valibot/index.ts:143](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L143) | Unresolved argument of valibot#regex |
| 49 | `VALIBOT-009` | [src/lib/valibot/index.ts:144](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L144) | Unresolved argument of valibot#regex |
| 50 | `VALIBOT-009` | [src/lib/valibot/index.ts:145](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L145) | Unresolved argument of valibot#regex |
| 51 | `VALIBOT-009` | [src/lib/valibot/index.ts:146](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L146) | Unresolved argument of valibot#regex |
| 52 | `VALIBOT-009` | [src/lib/valibot/index.ts:156](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L156) | Unresolved argument of valibot#regex |
| 53 | `VALIBOT-009` | [src/lib/valibot/index.ts:161](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L161) | Unresolved argument of valibot#regex |
| 54 | `VALIBOT-015` | [src/lib/valibot/index.ts:98](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L98) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/lib/valibot/index.ts:129](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L129) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [src/lib/valibot/index.ts:152](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L152) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/lib/valibot/index.ts:168](https://github.com/emil-devel/sveltekit-betterauth-prisma/blob/f9a995403ad3c5d195637c290ace0d52753484d5/src/lib/valibot/index.ts#L168) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.3.0 | 0 | 25 | 56 | 0 |
| `nodemailer` | 7.0.13 | 0 | 0 | 0 | 9 |
| `@prisma/client` | 7.5.0 | 0 | 7 | 0 | 0 |
| `@sveltejs/kit` | 2.55.0 | 0 | 0 | 0 | 6 |
| `better-auth` | 1.5.5 | 0 | 1 | 1 | 1 |
| `svelte` | 5.53.13 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **33** | **57** | **16** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 4 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 9 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 9 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 34 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 9 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-012`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/enum/enum.ts#L120-L134) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.55.0 (rules cover 3.x), `nodemailer` 7.0.13 (rules cover 10.x), `vite` 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@friendofsvelte/tipex`, `@lucide/svelte`, `@prisma/adapter-pg`, `@skeletonlabs/skeleton`, `@skeletonlabs/skeleton-svelte`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/node`, `@types/nodemailer`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `prisma`, `svelte-check`, `sveltekit-flash-message`, `sveltekit-superforms`, `typescript`, `typescript-eslint`, `vite-plugin-devtools-json`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/emil-devel/sveltekit-betterauth-prisma.git
cd sveltekit-betterauth-prisma
git checkout f9a995403ad3c5d195637c290ace0d52753484d5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
