# GuilhemTardy/louvillard

The scan reported no problems. 67 of the 737 checks stayed open.

| | |
|---|---|
| Project | [GuilhemTardy/louvillard](https://github.com/GuilhemTardy/louvillard) |
| Commit | [`76fd37e`](https://github.com/GuilhemTardy/louvillard/tree/76fd37e75c63866f880702f8da244b5a590ed847) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 81 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 737 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 196 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 474 | The rule does not concern this place or the installed version |
| **Total** | **737** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GuilhemTardy__louvillard.csv](GuilhemTardy__louvillard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 21 | It comes from other components or from a condition. |
| An export or result cannot be read | 19 | Another function builds it. |
| The call cannot be followed | 19 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(site)/a-propos/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/a-propos/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/(site)/acces/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/acces/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(site)/commande/\[ref\]/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/commande/%5Bref%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(site)/contact/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/contact/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(site)/evenements/\[slug\]/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/evenements/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(site)/evenements/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/evenements/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(site)/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/admin/commandes/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/commandes/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/admin/layout.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-HANDLER-001` | [src/app/api/access/route.ts:8](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/access/route.ts#L8) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/access/route.ts:38](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/access/route.ts#L38) | Unresolved result flow for DELETE |
| 13 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/photos/process/route.ts:19](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/process/route.ts#L19) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:30](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L30) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:58](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L58) | Unresolved result flow for PATCH |
| 16 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:87](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L87) | Unresolved result flow for DELETE |
| 17 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/route.ts:5](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 18 | `NEXT-HANDLER-001` | [src/app/api/admin/events/\[slug\]/route.ts:17](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/route.ts#L17) | Unresolved result flow for DELETE |
| 19 | `NEXT-HANDLER-001` | [src/app/api/admin/events/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/route.ts#L7) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/admin/session/route.ts:5](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/session/route.ts#L5) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/admin/session/route.ts:20](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/session/route.ts#L20) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/admin/upload/route.ts:8](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/upload/route.ts#L8) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/checkout/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/checkout/route.ts#L7) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/contact/route.ts:6](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/contact/route.ts#L6) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/orders/\[ref\]/photos/\[id\]/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/%5Bref%5D/photos/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/orders/\[ref\]/zip/route.ts:9](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/%5Bref%5D/zip/route.ts#L9) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/orders/recover/route.ts:13](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/recover/route.ts#L13) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/photos/\[slug\]/\[id\]/\[variant\]/route.ts:24](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/photos/%5Bslug%5D/%5Bid%5D/%5Bvariant%5D/route.ts#L24) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/stripe/webhook/route.ts:14](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/stripe/webhook/route.ts#L14) | Unresolved result flow for POST |
| 30 | `NEXT-ISR-001` | [src/app/api/access/route.ts:8](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/access/route.ts#L8) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [src/app/api/access/route.ts:38](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/access/route.ts#L38) | Unresolved invocation target |
| 32 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/photos/process/route.ts:19](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/process/route.ts#L19) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:30](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L30) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:58](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L58) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/photos/route.ts:87](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/photos/route.ts#L87) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/route.ts:5](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/route.ts#L5) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [src/app/api/admin/events/\[slug\]/route.ts:17](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/%5Bslug%5D/route.ts#L17) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [src/app/api/admin/events/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/events/route.ts#L7) | Unresolved invocation target |
| 39 | `NEXT-ISR-001` | [src/app/api/admin/session/route.ts:5](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/session/route.ts#L5) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [src/app/api/admin/session/route.ts:20](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/session/route.ts#L20) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [src/app/api/admin/upload/route.ts:8](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/admin/upload/route.ts#L8) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [src/app/api/checkout/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/checkout/route.ts#L7) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/contact/route.ts:6](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/contact/route.ts#L6) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [src/app/api/orders/\[ref\]/photos/\[id\]/route.ts:7](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/%5Bref%5D/photos/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [src/app/api/orders/\[ref\]/zip/route.ts:9](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/%5Bref%5D/zip/route.ts#L9) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [src/app/api/orders/recover/route.ts:13](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/orders/recover/route.ts#L13) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/photos/\[slug\]/\[id\]/\[variant\]/route.ts:24](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/photos/%5Bslug%5D/%5Bid%5D/%5Bvariant%5D/route.ts#L24) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/stripe/webhook/route.ts:14](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/api/stripe/webhook/route.ts#L14) | Unresolved invocation target |
| 49 | `NEXT-LINK-001` | [src/components/admin/admin-nav.tsx:29](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/components/admin/admin-nav.tsx#L29) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [src/components/site-header.tsx:67](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/components/site-header.tsx#L67) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [src/components/site-header.tsx:116](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/components/site-header.tsx#L116) | Cannot verify next/link#default href, as |
| 52 | `NEXT-RSC-001` | [src/app/(site)/a-propos/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/a-propos/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [src/app/(site)/acces/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/acces/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [src/app/(site)/commande/\[ref\]/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/commande/%5Bref%5D/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [src/app/(site)/contact/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/contact/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [src/app/(site)/evenements/\[slug\]/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/evenements/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [src/app/(site)/evenements/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/evenements/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/(site)/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [src/app/admin/commandes/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/commandes/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/admin/layout.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-SCRIPT-001` | [src/app/admin/commandes/page.tsx:1](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/app/admin/commandes/page.tsx#L1) | Unsupported view flow |
| 63 | `STRIPE-002` | [src/lib/orders.ts:16](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/lib/orders.ts#L16) | Unresolved argument of stripe#default |
| 64 | `STRIPE-003` | [src/lib/orders.ts:16](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/lib/orders.ts#L16) | Unresolved argument of stripe#default |
| 65 | `STRIPE-008` | [src/lib/orders.ts:16](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/lib/orders.ts#L16) | Unresolved argument of stripe#default |
| 66 | `STRIPE-009` | [src/lib/orders.ts:16](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/lib/orders.ts#L16) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 67 | `STRIPE-010` | [src/lib/orders.ts:16](https://github.com/GuilhemTardy/louvillard/blob/76fd37e75c63866f880702f8da244b5a590ed847/src/lib/orders.ts#L16) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 151 | 62 | 474 |
| `react` | 19.2.8 | 0 | 45 | 0 | 0 |
| `stripe` | 23.0.0 | 0 | 0 | 5 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **196** | **67** | **474** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 180 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 29 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 180 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 36 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 10 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 12 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 19 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 19 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 36 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 44 | 10 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 19 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 32 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 0 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/archiver`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/blob`, `@vercel/speed-insights`, `archiver`, `eslint`, `eslint-config-next`, `exifr`, `motion`, `qrcode`, `server-only`, `sharp`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GuilhemTardy/louvillard.git
cd louvillard
git checkout 76fd37e75c63866f880702f8da244b5a590ed847
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
