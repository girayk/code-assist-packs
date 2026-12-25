# fringe4life/dollar-holler

The scan reported no problems. 159 of the 243 checks stayed open.

| | |
|---|---|
| Project | [fringe4life/dollar-holler](https://github.com/fringe4life/dollar-holler) |
| Commit | [`77520ff`](https://github.com/fringe4life/dollar-holler/tree/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 215 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 243 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 61 | The code follows the rule |
| Open | 159 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 23 | The rule does not concern this place or the installed version |
| **Total** | **243** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fringe4life__dollar-holler.csv](fringe4life__dollar-holler.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 145 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| **Total** | **159** | |

<details>
<summary>All 159 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.server.ts:44](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/auth.server.ts#L44) | Cannot verify better-auth/minimal#betterAuth secret |
| 2 | `SVELTEKIT-002` | [src/lib/features/clients/queries/clients-write.server.ts:17](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/queries/clients-write.server.ts#L17) | A condition decides whether @sveltejs/kit#error runs |
| 3 | `SVELTEKIT-002` | [src/lib/features/clients/queries/clients-write.server.ts:36](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/queries/clients-write.server.ts#L36) | A condition decides whether @sveltejs/kit#error runs |
| 4 | `SVELTEKIT-002` | [src/lib/features/clients/queries/clients-write.server.ts:52](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/queries/clients-write.server.ts#L52) | A condition decides whether @sveltejs/kit#error runs |
| 5 | `SVELTEKIT-002` | [src/lib/features/clients/queries/clients-write.server.ts:73](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/queries/clients-write.server.ts#L73) | A condition decides whether @sveltejs/kit#error runs |
| 6 | `SVELTEKIT-002` | [src/lib/features/clients/queries/clients-write.server.ts:84](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/queries/clients-write.server.ts#L84) | A condition decides whether @sveltejs/kit#error runs |
| 7 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoice-detail.server.ts:48](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoice-detail.server.ts#L48) | A condition decides whether @sveltejs/kit#error runs |
| 8 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoices-write.server.ts:25](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoices-write.server.ts#L25) | A condition decides whether @sveltejs/kit#error runs |
| 9 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoices-write.server.ts:45](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoices-write.server.ts#L45) | A condition decides whether @sveltejs/kit#error runs |
| 10 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoices-write.server.ts:68](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoices-write.server.ts#L68) | A condition decides whether @sveltejs/kit#error runs |
| 11 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoices-write.server.ts:84](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoices-write.server.ts#L84) | A condition decides whether @sveltejs/kit#error runs |
| 12 | `SVELTEKIT-002` | [src/lib/features/invoices/queries/invoices-write.server.ts:101](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/invoices-write.server.ts#L101) | A condition decides whether @sveltejs/kit#error runs |
| 13 | `SVELTEKIT-002` | [src/lib/features/settings/queries/settings.server.ts:34](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/queries/settings.server.ts#L34) | A condition decides whether @sveltejs/kit#error runs |
| 14 | `SVELTEKIT-002` | [src/lib/features/settings/queries/settings.server.ts:52](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/queries/settings.server.ts#L52) | A condition decides whether @sveltejs/kit#error runs |
| 15 | `VALIBOT-006` | [src/lib/features/auth/session-user.test.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/session-user.test.ts#L20) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [src/lib/features/auth/session-user.ts:10](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/session-user.ts#L10) | Cannot verify valibot#safeParse ~run |
| 17 | `VALIBOT-006` | [src/lib/features/invoices/queries/client-invoice-summary-roll.test.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/queries/client-invoice-summary-roll.test.ts#L21) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L21) | Cannot verify valibot#safeParse ~run |
| 19 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:32](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L32) | Cannot verify valibot#safeParse ~run |
| 20 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:42](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L42) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:47](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L47) | Cannot verify valibot#safeParse ~run |
| 22 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:56](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L56) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:67](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L67) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:79](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L79) | Cannot verify valibot#safeParse ~run |
| 25 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:92](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L92) | Cannot verify valibot#safeParse ~run |
| 26 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:104](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L104) | Cannot verify valibot#safeParse ~run |
| 27 | `VALIBOT-006` | [src/lib/features/invoices/schemas.test.ts:115](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.test.ts#L115) | Cannot verify valibot#safeParse ~run |
| 28 | `VALIBOT-006` | [src/lib/features/invoices/utils/invoice-form-line-items.test.ts:79](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/utils/invoice-form-line-items.test.ts#L79) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [src/lib/features/invoices/utils/invoice-form-line-items.ts:74](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/utils/invoice-form-line-items.ts#L74) | A condition decides whether valibot#parse runs |
| 30 | `VALIBOT-006` | [src/lib/features/line-items/utils/line-item-sync.test.ts:6](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/utils/line-item-sync.test.ts#L6) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [src/lib/features/line-items/utils/line-item-sync.test.ts:7](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/utils/line-item-sync.test.ts#L7) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [src/lib/features/line-items/utils/line-item-sync.test.ts:8](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/utils/line-item-sync.test.ts#L8) | Cannot verify valibot#parse ~run |
| 33 | `VALIBOT-006` | [src/lib/features/pagination/utils/base-filter.test.ts:6](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/pagination/utils/base-filter.test.ts#L6) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [src/lib/features/pagination/utils/parse-ulid.ts:6](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/pagination/utils/parse-ulid.ts#L6) | Cannot verify valibot#safeParse ~run |
| 35 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:14](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L14) | Cannot verify valibot#safeParse ~run |
| 36 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:18](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L18) | Cannot verify valibot#safeParse ~run |
| 37 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L20) | Cannot verify valibot#safeParse ~run |
| 38 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:29](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L29) | Cannot verify valibot#safeParse ~run |
| 39 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:37](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L37) | Cannot verify valibot#safeParse ~run |
| 40 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:38](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L38) | Cannot verify valibot#safeParse ~run |
| 41 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:44](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L44) | Cannot verify valibot#safeParse ~run |
| 42 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:45](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L45) | Cannot verify valibot#safeParse ~run |
| 43 | `VALIBOT-006` | [src/lib/schemas/ids.test.ts:46](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L46) | Cannot verify valibot#safeParse ~run |
| 44 | `VALIBOT-006` | [src/lib/server/utils/create-id.test.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/server/utils/create-id.test.ts#L9) | Cannot verify valibot#safeParse ~run |
| 45 | `VALIBOT-006` | [src/lib/server/utils/create-id.test.ts:10](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/server/utils/create-id.test.ts#L10) | Cannot verify valibot#safeParse ~run |
| 46 | `VALIBOT-006` | [src/lib/server/utils/create-id.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/server/utils/create-id.ts#L9) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [src/lib/theme/schema.ts:16](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/theme/schema.ts#L16) | Cannot verify valibot#safeParse ~run |
| 48 | `VALIBOT-006` | [src/lib/theme/schema.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/theme/schema.ts#L21) | Cannot verify valibot#safeParse ~run |
| 49 | `VALIBOT-006` | [src/lib/utils/markdown.server.ts:89](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/markdown.server.ts#L89) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:7](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L7) | Cannot verify valibot#safeParse ~run |
| 51 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:8](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L8) | Cannot verify valibot#safeParse ~run |
| 52 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:12](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L12) | Cannot verify valibot#safeParse ~run |
| 53 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L13) | Cannot verify valibot#safeParse ~run |
| 54 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:14](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L14) | Cannot verify valibot#safeParse ~run |
| 55 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:15](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L15) | Cannot verify valibot#safeParse ~run |
| 56 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:23](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L23) | Cannot verify valibot#safeParse ~run |
| 57 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:24](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L24) | Cannot verify valibot#safeParse ~run |
| 58 | `VALIBOT-006` | [src/lib/utils/zip.test.ts:28](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.test.ts#L28) | Cannot verify valibot#safeParse ~run |
| 59 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:11](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L11) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:12](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L12) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L13) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:24](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L24) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:41](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L41) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:45](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L45) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [src/lib/features/auth/schemas.ts:57](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L57) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [src/lib/features/clients/schemas.ts:16](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.ts#L16) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [src/lib/features/clients/schemas.ts:18](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.ts#L18) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [src/lib/features/invoices/schemas.server.ts:26](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L26) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:50](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L50) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:51](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L51) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:52](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L52) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:54](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L54) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:56](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L56) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:58](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L58) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/lib/features/invoices/schemas.ts:71](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L71) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [src/lib/features/settings/schemas.ts:7](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.ts#L7) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [src/lib/features/settings/schemas.ts:8](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.ts#L8) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [src/lib/schemas/ids.test.ts:36](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L36) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [src/lib/schemas/ids.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L9) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [src/lib/schemas/ids.ts:17](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L17) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [src/lib/schemas/ids.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L20) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-007` | [src/lib/schemas/ids.ts:23](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L23) | Cannot verify valibot#pipe ~run |
| 83 | `VALIBOT-007` | [src/lib/schemas/ids.ts:30](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L30) | Cannot verify valibot#pipe ~run |
| 84 | `VALIBOT-007` | [src/lib/schemas/sanitized-html.server.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/sanitized-html.server.ts#L9) | Cannot verify valibot#pipe ~run |
| 85 | `VALIBOT-007` | [src/lib/utils/zip.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L9) | Cannot verify valibot#pipe ~run |
| 86 | `VALIBOT-007` | [src/lib/utils/zip.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L13) | Cannot verify valibot#pipe ~run |
| 87 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:11](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L11) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:12](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L12) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L13) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:24](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L24) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:41](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L41) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:45](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L45) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [src/lib/features/auth/schemas.ts:57](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/auth/schemas.ts#L57) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [src/lib/features/clients/schemas.ts:16](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.ts#L16) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [src/lib/features/clients/schemas.ts:18](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.ts#L18) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [src/lib/features/invoices/schemas.server.ts:26](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L26) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:50](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L50) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:51](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L51) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:52](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L52) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:54](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L54) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:56](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L56) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:58](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L58) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [src/lib/features/invoices/schemas.ts:71](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L71) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [src/lib/features/settings/schemas.ts:7](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.ts#L7) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [src/lib/features/settings/schemas.ts:8](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.ts#L8) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [src/lib/schemas/ids.test.ts:36](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.test.ts#L36) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [src/lib/schemas/ids.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L9) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [src/lib/schemas/ids.ts:17](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L17) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [src/lib/schemas/ids.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L20) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [src/lib/schemas/ids.ts:23](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L23) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-008` | [src/lib/schemas/ids.ts:30](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L30) | Unresolved argument of valibot#pipe |
| 112 | `VALIBOT-008` | [src/lib/schemas/sanitized-html.server.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/sanitized-html.server.ts#L9) | Unresolved argument of valibot#pipe |
| 113 | `VALIBOT-008` | [src/lib/utils/zip.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L9) | Unresolved argument of valibot#pipe |
| 114 | `VALIBOT-008` | [src/lib/utils/zip.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L13) | Unresolved argument of valibot#pipe |
| 115 | `VALIBOT-009` | [src/lib/schemas/ids.ts:11](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/ids.ts#L11) | Unresolved argument of valibot#regex |
| 116 | `VALIBOT-009` | [src/lib/utils/zip.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L9) | Unresolved argument of valibot#regex |
| 117 | `VALIBOT-009` | [src/lib/utils/zip.ts:13](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L13) | Unresolved argument of valibot#regex |
| 118 | `VALIBOT-015` | [src/lib/features/clients/clients.remote.ts:61](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/clients.remote.ts#L61) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [src/lib/features/clients/schemas.server.ts:11](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L11) | Cannot verify valibot#optional ~run |
| 120 | `VALIBOT-015` | [src/lib/features/clients/schemas.server.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L21) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [src/lib/features/clients/schemas.server.ts:38](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L38) | Cannot verify valibot#array ~run |
| 122 | `VALIBOT-015` | [src/lib/features/clients/schemas.ts:17](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.ts#L17) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/lib/features/invoices/schemas.server.ts:38](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L38) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:29](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L29) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:48](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L48) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:49](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L49) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:50](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L50) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:52](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L52) | Cannot verify valibot#optional ~run |
| 129 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:53](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L53) | Cannot verify valibot#optional ~run |
| 130 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:55](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L55) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:57](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L57) | Cannot verify valibot#optional ~run |
| 132 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:58](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L58) | Cannot verify valibot#array ~run |
| 133 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:61](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L61) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:62](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L62) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:63](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L63) | Cannot verify valibot#optional ~run |
| 136 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:64](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L64) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [src/lib/features/invoices/schemas.ts:66](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.ts#L66) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [src/lib/features/line-items/schemas.server.ts:12](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L12) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [src/lib/features/line-items/schemas.server.ts:34](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L34) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [src/lib/features/line-items/schemas.server.ts:35](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L35) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [src/lib/features/pagination/schemas.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/pagination/schemas.ts#L20) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [src/lib/features/pagination/schemas.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/pagination/schemas.ts#L21) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [src/lib/features/pagination/schemas.ts:23](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/pagination/schemas.ts#L23) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [src/lib/schemas/sanitized-html.server.ts:11](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/schemas/sanitized-html.server.ts#L11) | Cannot verify valibot#nullable ~run |
| 145 | `VALIBOT-015` | [src/lib/utils/zip.ts:12](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/utils/zip.ts#L12) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-017` | [src/lib/features/clients/schemas.server.ts:10](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L10) | Cannot verify valibot#omit ~run |
| 147 | `VALIBOT-017` | [src/lib/features/clients/schemas.server.ts:15](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L15) | Cannot verify valibot#omit ~run |
| 148 | `VALIBOT-017` | [src/lib/features/clients/schemas.server.ts:20](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/clients/schemas.server.ts#L20) | Cannot verify valibot#omit ~run |
| 149 | `VALIBOT-017` | [src/lib/features/invoices/schemas.server.ts:49](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L49) | Cannot verify valibot#omit ~run |
| 150 | `VALIBOT-017` | [src/lib/features/invoices/schemas.server.ts:54](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L54) | Cannot verify valibot#omit ~run |
| 151 | `VALIBOT-017` | [src/lib/features/invoices/schemas.server.ts:59](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L59) | Cannot verify valibot#omit ~run |
| 152 | `VALIBOT-017` | [src/lib/features/invoices/schemas.server.ts:66](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/invoices/schemas.server.ts#L66) | Cannot verify valibot#omit ~run |
| 153 | `VALIBOT-017` | [src/lib/features/line-items/schemas.server.ts:10](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L10) | Cannot verify valibot#omit ~run |
| 154 | `VALIBOT-017` | [src/lib/features/line-items/schemas.server.ts:18](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L18) | Cannot verify valibot#omit ~run |
| 155 | `VALIBOT-017` | [src/lib/features/line-items/schemas.server.ts:27](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L27) | Cannot verify valibot#omit ~run |
| 156 | `VALIBOT-017` | [src/lib/features/line-items/schemas.server.ts:32](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/line-items/schemas.server.ts#L32) | Cannot verify valibot#omit ~run |
| 157 | `VALIBOT-017` | [src/lib/features/settings/schemas.server.ts:9](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.server.ts#L9) | Cannot verify valibot#omit ~run |
| 158 | `VALIBOT-017` | [src/lib/features/settings/schemas.server.ts:15](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.server.ts#L15) | Cannot verify valibot#omit ~run |
| 159 | `VALIBOT-017` | [src/lib/features/settings/schemas.server.ts:21](https://github.com/fringe4life/dollar-holler/blob/77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b/src/lib/features/settings/schemas.server.ts#L21) | Cannot verify valibot#omit ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 41 | 145 | 0 |
| `@sveltejs/kit` | 3.5.3 | 0 | 19 | 13 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 22 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `svelte` | 5.63.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **61** | **159** | **23** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 9 | 13 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 6 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 2 | 0 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 2 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 44 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 28 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 28 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 6 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 7 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 6 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 28 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 22 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 14 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alchemy.run/cloudflare`, `@alchemy.run/cloudflare-runtime`, `@alchemy.run/frontend-frameworks`, `@alchemy.run/sql`, `@better-auth/drizzle-adapter`, `@cloudflare/workers-types`, `@effect/platform-bun`, `@eslint/js`, `@eslint/mcp`, `@fontsource-variable/source-sans-3`, `@fontsource/kalam`, `@fontsource/space-mono`, `@ogygia/datashake`, `@ogygia/devtools`, `@pandacss/dev`, `@pandacss/eslint-plugin`, `@pandacss/mcp`, `@pandacss/preset-base`, `@pandacss/vite`, `@sentry/sveltekit`, `@sveltejs/mcp`, `@sveltejs/ts-content-mapper`, `@sveltejs/vite-plugin-svelte`, `@tanstack/markdown`, `@types/bun`, `@types/node`, `@typescript/native`, `@varlock/bitwarden-plugin`, `@vitejs/devtools`, `alchemy`, `bundlewatch`, `drizzle-kit`, `effect`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fallow`, `fontaine`, `globals`, `husky`, `lint-staged`, `ogygia`, `prettier`, `prettier-plugin-svelte`, `prismjs`, `rollup-plugin-visualizer`, `stylelint`, `stylelint-config-idiomatic-order`, `stylelint-config-standard`, `stylelint-prettier`, `subset-font`, `svelte-check`, `svelte-eslint-parser`, `svelte-sitemap`, `tsx`, `typescript`, `typescript-eslint`, `ulid`, `varlock`, `vite-devtools-svelte`, `vite-plugin-devtools-json`, `xss`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fringe4life/dollar-holler.git
cd dollar-holler
git checkout 77520ffa33e1a2ff9e5e19e19cc2466d5b790e9b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
