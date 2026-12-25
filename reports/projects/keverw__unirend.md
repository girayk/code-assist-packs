# keverw/unirend

The scan reported no problems. 121 of the 373 checks stayed open.

| | |
|---|---|
| Project | [keverw/unirend](https://github.com/keverw/unirend), "A lightweight toolkit for working with both SSG (Static Site Generation) and SSR (Server-Side Rendering) in your Vite + React projects." |
| Commit | [`0f63538`](https://github.com/keverw/unirend/tree/0f635384ef05e62266d9586097279e22ec97b3fd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 422 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 373 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 172 | The code follows the rule |
| Open | 121 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 80 | The rule does not concern this place or the installed version |
| **Total** | **373** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [keverw__unirend.csv](keverw__unirend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 112 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **121** | |

<details>
<summary>All 121 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-003` | [src/lib/built-in-plugins/security-headers.test.ts:3285](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3285) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-011` | [src/lib/built-in-plugins/domain-validation.test.ts:1903](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L1903) | Unresolved argument of fastify#default |
| 3 | `FASTIFY-011` | [src/lib/internal/api-server.ts:291](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/api-server.ts#L291) | Unresolved argument of fastify#default |
| 4 | `FASTIFY-014` | [src/lib/built-in-plugins/domain-validation.test.ts:1915](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L1915) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/lib/built-in-plugins/domain-validation.test.ts:2047](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2047) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/lib/built-in-plugins/domain-validation.test.ts:2094](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2094) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3296](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3296) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3434](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3434) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3485](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3485) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3519](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3519) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3569](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3569) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3613](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3613) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3650](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3650) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3654](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3654) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3658](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3658) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3851](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3851) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3904](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3904) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:3942](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3942) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:4005](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4005) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:4044](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4044) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:4079](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4079) | Cannot verify fastify#default handlerTimeout |
| 22 | `FASTIFY-014` | [src/lib/built-in-plugins/security-headers.test.ts:4870](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4870) | Cannot verify fastify#default handlerTimeout |
| 23 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:553](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L553) | Cannot verify fastify#default handlerTimeout |
| 24 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:731](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L731) | Cannot verify fastify#default handlerTimeout |
| 25 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:765](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L765) | Cannot verify fastify#default handlerTimeout |
| 26 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:841](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L841) | Cannot verify fastify#default handlerTimeout |
| 27 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:987](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L987) | Cannot verify fastify#default handlerTimeout |
| 28 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:1133](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1133) | Cannot verify fastify#default handlerTimeout |
| 29 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:1176](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1176) | Cannot verify fastify#default handlerTimeout |
| 30 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:1204](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1204) | Cannot verify fastify#default handlerTimeout |
| 31 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:1242](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1242) | Cannot verify fastify#default handlerTimeout |
| 32 | `FASTIFY-014` | [src/lib/internal/security-headers-validation.test.ts:1298](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1298) | Cannot verify fastify#default handlerTimeout |
| 33 | `FASTIFY-014` | [src/lib/internal/server-utils.test.ts:279](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L279) | Cannot verify fastify#default handlerTimeout |
| 34 | `FASTIFY-014` | [src/lib/internal/server-utils.test.ts:821](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L821) | Cannot verify fastify#default handlerTimeout |
| 35 | `FASTIFY-014` | [src/lib/internal/server-utils.test.ts:1660](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1660) | Cannot verify fastify#default handlerTimeout |
| 36 | `FASTIFY-014` | [src/lib/internal/server-utils.test.ts:1693](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1693) | Cannot verify fastify#default handlerTimeout |
| 37 | `FASTIFY-016` | [src/lib/built-in-plugins/domain-validation.test.ts:1915](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L1915) | Cannot verify fastify#default bodyLimit |
| 38 | `FASTIFY-016` | [src/lib/built-in-plugins/domain-validation.test.ts:2047](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2047) | Cannot verify fastify#default bodyLimit |
| 39 | `FASTIFY-016` | [src/lib/built-in-plugins/domain-validation.test.ts:2094](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2094) | Cannot verify fastify#default bodyLimit |
| 40 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3296](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3296) | Cannot verify fastify#default bodyLimit |
| 41 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3434](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3434) | Cannot verify fastify#default bodyLimit |
| 42 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3485](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3485) | Cannot verify fastify#default bodyLimit |
| 43 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3519](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3519) | Cannot verify fastify#default bodyLimit |
| 44 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3569](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3569) | Cannot verify fastify#default bodyLimit |
| 45 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3613](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3613) | Cannot verify fastify#default bodyLimit |
| 46 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3650](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3650) | Cannot verify fastify#default bodyLimit |
| 47 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3654](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3654) | Cannot verify fastify#default bodyLimit |
| 48 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3658](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3658) | Cannot verify fastify#default bodyLimit |
| 49 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3851](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3851) | Cannot verify fastify#default bodyLimit |
| 50 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3904](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3904) | Cannot verify fastify#default bodyLimit |
| 51 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:3942](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3942) | Cannot verify fastify#default bodyLimit |
| 52 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:4005](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4005) | Cannot verify fastify#default bodyLimit |
| 53 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:4044](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4044) | Cannot verify fastify#default bodyLimit |
| 54 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:4079](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4079) | Cannot verify fastify#default bodyLimit |
| 55 | `FASTIFY-016` | [src/lib/built-in-plugins/security-headers.test.ts:4870](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4870) | Cannot verify fastify#default bodyLimit |
| 56 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:553](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L553) | Cannot verify fastify#default bodyLimit |
| 57 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:731](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L731) | Cannot verify fastify#default bodyLimit |
| 58 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:765](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L765) | Cannot verify fastify#default bodyLimit |
| 59 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:841](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L841) | Cannot verify fastify#default bodyLimit |
| 60 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:987](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L987) | Cannot verify fastify#default bodyLimit |
| 61 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:1133](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1133) | Cannot verify fastify#default bodyLimit |
| 62 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:1176](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1176) | Cannot verify fastify#default bodyLimit |
| 63 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:1204](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1204) | Cannot verify fastify#default bodyLimit |
| 64 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:1242](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1242) | Cannot verify fastify#default bodyLimit |
| 65 | `FASTIFY-016` | [src/lib/internal/security-headers-validation.test.ts:1298](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1298) | Cannot verify fastify#default bodyLimit |
| 66 | `FASTIFY-016` | [src/lib/internal/server-utils.test.ts:279](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L279) | Cannot verify fastify#default bodyLimit |
| 67 | `FASTIFY-016` | [src/lib/internal/server-utils.test.ts:821](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L821) | Cannot verify fastify#default bodyLimit |
| 68 | `FASTIFY-016` | [src/lib/internal/server-utils.test.ts:1660](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1660) | Cannot verify fastify#default bodyLimit |
| 69 | `FASTIFY-016` | [src/lib/internal/server-utils.test.ts:1693](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1693) | Cannot verify fastify#default bodyLimit |
| 70 | `FASTIFY-021` | [src/lib/built-in-plugins/domain-validation.test.ts:1915](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L1915) | Cannot verify fastify#default schema.body |
| 71 | `FASTIFY-021` | [src/lib/built-in-plugins/domain-validation.test.ts:2047](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2047) | Cannot verify fastify#default schema.body |
| 72 | `FASTIFY-021` | [src/lib/built-in-plugins/domain-validation.test.ts:2094](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/domain-validation.test.ts#L2094) | Cannot verify fastify#default schema.body |
| 73 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3296](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3296) | Cannot verify fastify#default schema.body |
| 74 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3434](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3434) | Cannot verify fastify#default schema.body |
| 75 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3485](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3485) | Cannot verify fastify#default schema.body |
| 76 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3519](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3519) | Cannot verify fastify#default schema.body |
| 77 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3569](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3569) | Cannot verify fastify#default schema.body |
| 78 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3613](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3613) | Cannot verify fastify#default schema.body |
| 79 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3650](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3650) | Cannot verify fastify#default schema.body |
| 80 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3654](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3654) | Cannot verify fastify#default schema.body |
| 81 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3658](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3658) | Cannot verify fastify#default schema.body |
| 82 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3851](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3851) | Cannot verify fastify#default schema.body |
| 83 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3904](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3904) | Cannot verify fastify#default schema.body |
| 84 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:3942](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L3942) | Cannot verify fastify#default schema.body |
| 85 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:4005](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4005) | Cannot verify fastify#default schema.body |
| 86 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:4044](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4044) | Cannot verify fastify#default schema.body |
| 87 | `FASTIFY-021` | [src/lib/built-in-plugins/security-headers.test.ts:4079](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/built-in-plugins/security-headers.test.ts#L4079) | Cannot verify fastify#default schema.body |
| 88 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:553](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L553) | Cannot verify fastify#default schema.body |
| 89 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:731](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L731) | Cannot verify fastify#default schema.body |
| 90 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:765](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L765) | Cannot verify fastify#default schema.body |
| 91 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:841](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L841) | Cannot verify fastify#default schema.body |
| 92 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:987](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L987) | Cannot verify fastify#default schema.body |
| 93 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:1133](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1133) | Cannot verify fastify#default schema.body |
| 94 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:1176](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1176) | Cannot verify fastify#default schema.body |
| 95 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:1204](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1204) | Cannot verify fastify#default schema.body |
| 96 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:1242](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1242) | Cannot verify fastify#default schema.body |
| 97 | `FASTIFY-021` | [src/lib/internal/security-headers-validation.test.ts:1298](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/security-headers-validation.test.ts#L1298) | Cannot verify fastify#default schema.body |
| 98 | `FASTIFY-021` | [src/lib/internal/server-utils.test.ts:279](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L279) | Cannot verify fastify#default schema.body |
| 99 | `FASTIFY-021` | [src/lib/internal/server-utils.test.ts:821](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L821) | Cannot verify fastify#default schema.body |
| 100 | `FASTIFY-021` | [src/lib/internal/server-utils.test.ts:1660](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1660) | Cannot verify fastify#default schema.body |
| 101 | `FASTIFY-021` | [src/lib/internal/server-utils.test.ts:1693](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/server-utils.test.ts#L1693) | Cannot verify fastify#default schema.body |
| 102 | `REACT-001` | [src/lib/internal/UnirendHead/UnirendHead.test.tsx:602](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/UnirendHead.test.tsx#L602) | Unresolved argument of react#default.createElement |
| 103 | `REACT-001` | [src/lib/internal/UnirendHead/UnirendHeadDuplicateWarning.test.tsx:382](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/UnirendHeadDuplicateWarning.test.tsx#L382) | Unresolved argument of react#default.createElement |
| 104 | `REACT-001` | [src/lib/internal/UnirendHead/UnirendHeadEnvelope.test.tsx:238](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/UnirendHeadEnvelope.test.tsx#L238) | Unresolved argument of react#default.createElement |
| 105 | `REACT-001` | [src/lib/internal/UnirendHead/UnirendHeadEnvelope.test.tsx:242](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/UnirendHeadEnvelope.test.tsx#L242) | Unresolved argument of react#default.createElement |
| 106 | `REACT-001` | [src/lib/internal/UnirendHead/page-metadata-tags.ts:358](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/page-metadata-tags.ts#L358) | A condition decides whether react#default.createElement runs |
| 107 | `REACT-001` | [src/lib/internal/UnirendHead/page-metadata-tags.ts:393](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/page-metadata-tags.ts#L393) | A condition decides whether react#default.createElement runs |
| 108 | `REACT-001` | [src/lib/internal/UnirendHead/page-metadata-tags.ts:932](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/page-metadata-tags.ts#L932) | A condition decides whether react#default.createElement runs |
| 109 | `REACT-001` | [src/lib/internal/UnirendHead/page-metadata-tags.ts:952](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/page-metadata-tags.ts#L952) | A condition decides whether react#default.createElement runs |
| 110 | `REACT-002` | [src/lib/internal/UnirendHead/head-children.ts:85](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/UnirendHead/head-children.ts#L85) | A condition decides whether react#default.cloneElement runs |
| 111 | `REACT-DOM-001` | [src/lib/mount-app.ts:163](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/mount-app.ts#L163) | A condition decides whether react-dom/client#createRoot runs |
| 112 | `REACT-DOM-002` | [src/lib/mount-app.ts:157](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/mount-app.ts#L157) | A condition decides whether react-dom/client#hydrateRoot runs |
| 113 | `REACT-ROUTER-005` | [src/lib/mount-app.ts:94](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/mount-app.ts#L94) | Unresolved argument of react-router#createBrowserRouter |
| 114 | `REACT-ROUTER-006` | [src/lib/base-render.ts:78](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/base-render.ts#L78) | Unresolved argument of react-router#createStaticHandler |
| 115 | `REACT-ROUTER-007` | [src/lib/base-render.ts:136](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/base-render.ts#L136) | Unresolved argument of react-router#createStaticRouter |
| 116 | `REACT-ROUTER-008` | [src/lib/router-utils/page-data-loader-helpers.ts:90](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/router-utils/page-data-loader-helpers.ts#L90) | Unresolved argument of react-router#redirect |
| 117 | `REACT-ROUTER-008` | [src/lib/router-utils/page-data-loader-helpers.ts:292](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/router-utils/page-data-loader-helpers.ts#L292) | A condition decides whether react-router#redirect runs |
| 118 | `REACT-ROUTER-008` | [src/lib/router-utils/page-data-loader-helpers.ts:297](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/router-utils/page-data-loader-helpers.ts#L297) | Unresolved argument of react-router#redirect |
| 119 | `REACT-ROUTER-010` | [src/lib/internal/WrapAppElement/WrapRouter.tsx:20](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/WrapAppElement/WrapRouter.tsx#L20) | Cannot verify react-router#RouterProvider router |
| 120 | `REACT-ROUTER-010` | [src/lib/internal/WrapAppElement/WrapStaticRouter.tsx:26](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/lib/internal/WrapAppElement/WrapStaticRouter.tsx#L26) | Cannot verify react-router#StaticRouterProvider router |
| 121 | `VITE-002` | [src/config-vite/config-vite.ts:90](https://github.com/keverw/unirend/blob/0f635384ef05e62266d9586097279e22ec97b3fd/src/config-vite/config-vite.ts#L90) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.12.1 | 0 | 62 | 101 | 66 |
| `react` | 19.2.8 | 0 | 76 | 9 | 0 |
| `@vitejs/plugin-react` | 6.1.0 | 0 | 29 | 0 | 14 |
| `react-router` | 8.3.0 | 0 | 3 | 8 | 0 |
| `vite` | 8.2.2 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 2 | 0 |
| **Total** | | **0** | **172** | **121** | **80** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 1 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 7 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 7 | 0 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 46 | 2 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 33 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 33 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 33 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 33 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 32 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 8 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 15 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 27 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 0 | 3 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 2 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 7 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 7 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cookie`, `@fastify/formbody`, `@fastify/multipart`, `@fastify/websocket`, `@prettier/plugin-php`, `@types/bun`, `@types/node`, `@types/picomatch`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `cheerio`, `cspell`, `domhandler`, `entities`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-check-file`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-unicorn`, `fastify-tsconfig`, `get-port`, `ignore`, `lifecycleion`, `markdown-toc-gen`, `picomatch`, `prettier`, `punycode`, `qs`, `range_check`, `rollup-plugin-visualizer`, `semver`, `sort-package-json`, `tsup`, `typescript`, `typescript-eslint`, `ulid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/keverw/unirend.git
cd unirend
git checkout 0f635384ef05e62266d9586097279e22ec97b3fd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
