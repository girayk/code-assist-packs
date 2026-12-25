# sadmann7/skateshop

The scan reported no problems. 233 of the 4,446 checks stayed open.

| | |
|---|---|
| Project | [sadmann7/skateshop](https://github.com/sadmann7/skateshop) |
| Commit | [`4665c4c`](https://github.com/sadmann7/skateshop/tree/4665c4c2e795b85655ca81383b75c86f57a91e69) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 822 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,446 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,535 | The code follows the rule |
| Open | 233 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,678 | The rule does not concern this place or the installed version |
| **Total** | **4,446** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sadmann7__skateshop.csv.gz](sadmann7__skateshop.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 96 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 51 | It comes from other components or from a condition. |
| An export or result cannot be read | 35 | Another function builds it. |
| The call cannot be followed | 31 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 12 | It depends on a condition that the source does not settle. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **233** | |

<details>
<summary>All 233 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [packages/db/src/members.ts:44](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/members.ts#L44) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [packages/db/src/schema/search-config.ts:15](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/search-config.ts#L15) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-008` | [packages/db/src/orders.ts:225](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/orders.ts#L225) | Unresolved argument of drizzle-orm#sql.raw |
| 4 | `DRIZZLE-008` | [packages/db/src/sales.ts:41](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/sales.ts#L41) | Unresolved argument of drizzle-orm#sql.raw |
| 5 | `DRIZZLE-008` | [packages/db/src/sales.ts:41](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/sales.ts#L41) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-008` | [packages/db/src/schema/products.ts:61](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/products.ts#L61) | Unresolved argument of drizzle-orm#sql.raw |
| 7 | `DRIZZLE-008` | [packages/db/src/schema/products.ts:61](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/products.ts#L61) | Unresolved argument of drizzle-orm#sql.raw |
| 8 | `DRIZZLE-008` | [packages/db/src/schema/search-config.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/search-config.ts#L13) | Unresolved argument of drizzle-orm#sql.raw |
| 9 | `DRIZZLE-008` | [packages/db/src/schema/search-config.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/search-config.ts#L13) | Unresolved argument of drizzle-orm#sql.raw |
| 10 | `DRIZZLE-008` | [packages/db/src/schema/stores.ts:58](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/schema/stores.ts#L58) | Unresolved argument of drizzle-orm#sql.raw |
| 11 | `NEXT-ACTION-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/actions.ts:8](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/actions.ts#L8) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/payments-onboarding.tsx:39](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/payments-onboarding.tsx#L39) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [apps/web/src/lib/connect-appearance.ts:5](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L5) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [apps/web/src/lib/connect-appearance.ts:33](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L33) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [apps/web/src/lib/connect-appearance.ts:40](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L40) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [apps/web/src/lib/connect-appearance.ts:107](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L107) | Conditional module reachability |
| 17 | `NEXT-CACHE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/actions.ts:8](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/actions.ts#L8) | Conditional module reachability |
| 18 | `NEXT-CACHE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/payments-onboarding.tsx:39](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/payments-onboarding.tsx#L39) | Conditional module reachability |
| 19 | `NEXT-CACHE-001` | [apps/web/src/lib/connect-appearance.ts:5](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L5) | Conditional module reachability |
| 20 | `NEXT-CACHE-001` | [apps/web/src/lib/connect-appearance.ts:33](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L33) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [apps/web/src/lib/connect-appearance.ts:40](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L40) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [apps/web/src/lib/connect-appearance.ts:107](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/connect-appearance.ts#L107) | Conditional module reachability |
| 23 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/(shell)/dashboard/new/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/%28shell%29/dashboard/new/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/analytics/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/analytics/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/collections/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/collections/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/customers/\[customerId\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/customers/%5BcustomerId%5D/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/discounts/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/discounts/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/layout.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/\[orderId\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/%5BorderId%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/developers/api-keys/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/developers/api-keys/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/shipping/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/shipping/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/home/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/home/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/navigation/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/navigation/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/layout.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [apps/web/src/app/(platform)/packing-slips/\[slug\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/packing-slips/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/\[post\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/%5Bpost%5D/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/collections/\[collection\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/collections/%5Bcollection%5D/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/gift-cards/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/gift-cards/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/pages/\[page\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/pages/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/search/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/search/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/customers/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/customers/export/route.ts#L20) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/export/route.ts#L20) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/session/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/session/route.ts#L13) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/products/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/products/export/route.ts#L20) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/products/import/preview/route.ts:27](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/products/import/preview/route.ts#L27) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/search/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/search/route.ts#L9) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [apps/web/src/app/api/cron/order-emails/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/cron/order-emails/route.ts#L9) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [apps/web/src/app/api/cron/webhooks/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/cron/webhooks/route.ts#L13) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [apps/web/src/app/api/uploadthing/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/uploadthing/route.ts#L20) | Unresolved entry GET |
| 57 | `NEXT-HANDLER-001` | [apps/web/src/app/api/uploadthing/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/uploadthing/route.ts#L20) | Unresolved entry POST |
| 58 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/orders/\[orderId\]/fulfillment/route.ts:21](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/%5BorderId%5D/fulfillment/route.ts#L21) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/orders/\[orderId\]/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/%5BorderId%5D/route.ts#L11) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/orders/route.ts:14](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/route.ts#L14) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/products/\[productId\]/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/products/%5BproductId%5D/route.ts#L11) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/products/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/products/route.ts#L11) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [apps/web/src/app/api/v1/variants/\[variantId\]/inventory/route.ts:25](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/variants/%5BvariantId%5D/inventory/route.ts#L25) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [apps/web/src/app/api/webhooks/clerk/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/clerk/route.ts#L13) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [apps/web/src/app/api/webhooks/stripe/connect/route.ts:24](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/stripe/connect/route.ts#L24) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [apps/web/src/app/api/webhooks/stripe/route.ts:10](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/stripe/route.ts#L10) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/rss.xml/route.ts:15](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/rss.xml/route.ts#L15) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/restore/\[token\]/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/restore/%5Btoken%5D/route.ts#L9) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/unsubscribe/\[token\]/one-click/route.ts:6](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/unsubscribe/%5Btoken%5D/one-click/route.ts#L6) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/unsubscribe/\[token\]/one-click/route.ts:24](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/unsubscribe/%5Btoken%5D/one-click/route.ts#L24) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/icon/route.tsx:17](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/icon/route.tsx#L17) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/og/route.tsx:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/og/route.tsx#L20) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/post/\[post\]/og/route.tsx:26](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/post/%5Bpost%5D/og/route.tsx#L26) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/product/\[product\]/og/route.tsx:25](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/product/%5Bproduct%5D/og/route.tsx#L25) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/product/\[product\]/quick-view/route.ts:19](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/product/%5Bproduct%5D/quick-view/route.ts#L19) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/search/route.ts:16](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/search/route.ts#L16) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/robots.txt/route.ts:12](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/robots.txt/route.ts#L12) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/sitemap.xml/route.ts:49](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/sitemap.xml/route.ts#L49) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [apps/web/src/app/sitemap-home.xml/route.ts:6](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/sitemap-home.xml/route.ts#L6) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [apps/web/src/app/sitemap.xml/route.ts:39](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/sitemap.xml/route.ts#L39) | Unresolved result flow for GET |
| 81 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/(shell)/dashboard/page.tsx:354](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/%28shell%29/dashboard/page.tsx#L354) | Cannot verify next/image#default width, height |
| 82 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/collections/collection-products.tsx:277](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/collections/collection-products.tsx#L277) | Cannot verify next/image#default width, height |
| 83 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/command-menu.tsx:564](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/command-menu.tsx#L564) | Cannot verify next/image#default width, height |
| 84 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/\[orderId\]/page.tsx:519](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/%5BorderId%5D/page.tsx#L519) | Cannot verify next/image#default width, height |
| 85 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/appearance-form.tsx:193](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/appearance-form.tsx#L193) | Cannot verify next/image#default width, height |
| 86 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/home/section-form.tsx:1210](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/home/section-form.tsx#L1210) | Cannot verify next/image#default width, height |
| 87 | `NEXT-IMAGE-001` | [apps/web/src/app/(platform)/packing-slips/\[slug\]/page.tsx:186](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/packing-slips/%5Bslug%5D/page.tsx#L186) | Cannot verify next/image#default width, height |
| 88 | `NEXT-IMAGE-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/page.tsx:351](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/page.tsx#L351) | Cannot verify next/image#default width, height |
| 89 | `NEXT-IMAGE-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/orders/\[token\]/page.tsx:294](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/orders/%5Btoken%5D/page.tsx#L294) | Cannot verify next/image#default width, height |
| 90 | `NEXT-IMAGE-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/orders/\[token\]/page.tsx:502](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/orders/%5Btoken%5D/page.tsx#L502) | Cannot verify next/image#default width, height |
| 91 | `NEXT-IMAGE-001` | [apps/web/src/components/account-avatar.tsx:40](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/account-avatar.tsx#L40) | Cannot verify next/image#default width, height |
| 92 | `NEXT-IMAGE-001` | [apps/web/src/components/store-header.tsx:109](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-header.tsx#L109) | Cannot verify next/image#default width, height |
| 93 | `NEXT-IMAGE-001` | [apps/web/src/components/store-mobile-menu.tsx:157](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-mobile-menu.tsx#L157) | Cannot verify next/image#default width, height |
| 94 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/customers/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/customers/export/route.ts#L20) | Unsupported invocation path |
| 95 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/export/route.ts#L20) | Unresolved invocation target |
| 96 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/payments/session/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/payments/session/route.ts#L13) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/products/export/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/products/export/route.ts#L20) | Unsupported invocation expression |
| 98 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/products/import/preview/route.ts:27](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/products/import/preview/route.ts#L27) | Unsupported invocation expression |
| 99 | `NEXT-ISR-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/search/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/search/route.ts#L9) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [apps/web/src/app/api/cron/order-emails/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/cron/order-emails/route.ts#L9) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [apps/web/src/app/api/cron/webhooks/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/cron/webhooks/route.ts#L13) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [apps/web/src/app/api/uploadthing/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/uploadthing/route.ts#L20) | Unresolved entry GET |
| 103 | `NEXT-ISR-001` | [apps/web/src/app/api/uploadthing/route.ts:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/uploadthing/route.ts#L20) | Unresolved entry POST |
| 104 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/orders/\[orderId\]/fulfillment/route.ts:21](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/%5BorderId%5D/fulfillment/route.ts#L21) | Unsupported invocation expression |
| 105 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/orders/\[orderId\]/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/%5BorderId%5D/route.ts#L11) | Unsupported invocation expression |
| 106 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/orders/route.ts:14](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/orders/route.ts#L14) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/products/\[productId\]/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/products/%5BproductId%5D/route.ts#L11) | Unsupported invocation expression |
| 108 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/products/route.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/products/route.ts#L11) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [apps/web/src/app/api/v1/variants/\[variantId\]/inventory/route.ts:25](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/v1/variants/%5BvariantId%5D/inventory/route.ts#L25) | Unsupported invocation expression |
| 110 | `NEXT-ISR-001` | [apps/web/src/app/api/webhooks/clerk/route.ts:13](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/clerk/route.ts#L13) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [apps/web/src/app/api/webhooks/stripe/connect/route.ts:24](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/stripe/connect/route.ts#L24) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [apps/web/src/app/api/webhooks/stripe/route.ts:10](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/api/webhooks/stripe/route.ts#L10) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/rss.xml/route.ts:15](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/rss.xml/route.ts#L15) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/restore/\[token\]/route.ts:9](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/restore/%5Btoken%5D/route.ts#L9) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/unsubscribe/\[token\]/one-click/route.ts:6](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/unsubscribe/%5Btoken%5D/one-click/route.ts#L6) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/unsubscribe/\[token\]/one-click/route.ts:24](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/unsubscribe/%5Btoken%5D/one-click/route.ts#L24) | Unsupported invocation expression |
| 117 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/icon/route.tsx:17](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/icon/route.tsx#L17) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/og/route.tsx:20](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/og/route.tsx#L20) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/post/\[post\]/og/route.tsx:26](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/post/%5Bpost%5D/og/route.tsx#L26) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/product/\[product\]/og/route.tsx:25](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/product/%5Bproduct%5D/og/route.tsx#L25) | Unsupported invocation expression |
| 121 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/product/\[product\]/quick-view/route.ts:19](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/product/%5Bproduct%5D/quick-view/route.ts#L19) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/meta/search/route.ts:16](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/meta/search/route.ts#L16) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/robots.txt/route.ts:12](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/robots.txt/route.ts#L12) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/sitemap.xml/route.ts:49](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/sitemap.xml/route.ts#L49) | Unsupported invocation expression |
| 125 | `NEXT-ISR-001` | [apps/web/src/app/sitemap-home.xml/route.ts:6](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/sitemap-home.xml/route.ts#L6) | Unsupported invocation expression |
| 126 | `NEXT-ISR-001` | [apps/web/src/app/sitemap.xml/route.ts:39](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/sitemap.xml/route.ts#L39) | Unsupported invocation expression |
| 127 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/command-menu.tsx:344](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/command-menu.tsx#L344) | Cannot verify next/link#default href, as |
| 128 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/overview-dashboard.tsx:414](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/overview-dashboard.tsx#L414) | Cannot verify next/link#default href, as |
| 129 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/developers/page.tsx:52](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/developers/page.tsx#L52) | Cannot verify next/link#default href, as |
| 130 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/setup-checklist.tsx:221](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/setup-checklist.tsx#L221) | Cannot verify next/link#default href, as |
| 131 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/store-nav.tsx:209](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/store-nav.tsx#L209) | Cannot verify next/link#default href, as |
| 132 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/store-nav.tsx:243](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/store-nav.tsx#L243) | Cannot verify next/link#default href, as |
| 133 | `NEXT-LINK-001` | [apps/web/src/app/(platform)/packing-slips/\[slug\]/packing-slip-toolbar.tsx:37](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/packing-slips/%5Bslug%5D/packing-slip-toolbar.tsx#L37) | Cannot verify next/link#default href, as |
| 134 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/buy-form.tsx:325](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/buy-form.tsx#L325) | Cannot verify next/link#default href, as |
| 135 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/buy-form.tsx:357](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/buy-form.tsx#L357) | Cannot verify next/link#default href, as |
| 136 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/page.tsx:173](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/page.tsx#L173) | Cannot verify next/link#default href, as |
| 137 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/page.tsx:294](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/page.tsx#L294) | Cannot verify next/link#default href, as |
| 138 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/page.tsx:381](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/page.tsx#L381) | Cannot verify next/link#default href, as |
| 139 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/\[post\]/page.tsx:144](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/%5Bpost%5D/page.tsx#L144) | Cannot verify next/link#default href, as |
| 140 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/\[post\]/page.tsx:151](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/%5Bpost%5D/page.tsx#L151) | Cannot verify next/link#default href, as |
| 141 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/page.tsx:286](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/page.tsx#L286) | Cannot verify next/link#default href, as |
| 142 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/post-card.tsx:72](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/post-card.tsx#L72) | Cannot verify next/link#default href, as |
| 143 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/cart-line.tsx:69](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/cart-line.tsx#L69) | Cannot verify next/link#default href, as |
| 144 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/cart-line.tsx:116](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/cart-line.tsx#L116) | Cannot verify next/link#default href, as |
| 145 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/cart-sheet.tsx:77](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/cart-sheet.tsx#L77) | Cannot verify next/link#default href, as |
| 146 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/cart-view.tsx:756](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/cart-view.tsx#L756) | Cannot verify next/link#default href, as |
| 147 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/cart-view.tsx:881](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/cart-view.tsx#L881) | Cannot verify next/link#default href, as |
| 148 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/unsubscribe/\[token\]/stop-reminders.tsx:101](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/unsubscribe/%5Btoken%5D/stop-reminders.tsx#L101) | Cannot verify next/link#default href, as |
| 149 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/checkout/page.tsx:284](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/checkout/page.tsx#L284) | Cannot verify next/link#default href, as |
| 150 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/collection-nav.tsx:41](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/collection-nav.tsx#L41) | Cannot verify next/link#default href, as |
| 151 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/collections/\[collection\]/page.tsx:159](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/collections/%5Bcollection%5D/page.tsx#L159) | Cannot verify next/link#default href, as |
| 152 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/home-sections.tsx:74](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/home-sections.tsx#L74) | Cannot verify next/link#default href, as |
| 153 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/home-sections.tsx:298](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/home-sections.tsx#L298) | Cannot verify next/link#default href, as |
| 154 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/not-found.tsx:36](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/not-found.tsx#L36) | Cannot verify next/link#default href, as |
| 155 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/orders/\[token\]/page.tsx:422](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/orders/%5Btoken%5D/page.tsx#L422) | Cannot verify next/link#default href, as |
| 156 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/pages/\[page\]/page.tsx:107](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/pages/%5Bpage%5D/page.tsx#L107) | Cannot verify next/link#default href, as |
| 157 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/product-tile.tsx:77](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/product-tile.tsx#L77) | Cannot verify next/link#default href, as |
| 158 | `NEXT-LINK-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/quick-view.tsx:201](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/quick-view.tsx#L201) | Cannot verify next/link#default href, as |
| 159 | `NEXT-LINK-001` | [apps/web/src/components/auth/email-link-verification.tsx:61](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/auth/email-link-verification.tsx#L61) | Cannot verify next/link#default href, as |
| 160 | `NEXT-LINK-001` | [apps/web/src/components/auth/sign-in-form.tsx:366](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/auth/sign-in-form.tsx#L366) | Cannot verify next/link#default href, as |
| 161 | `NEXT-LINK-001` | [apps/web/src/components/auth/sign-up-form.tsx:240](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/auth/sign-up-form.tsx#L240) | Cannot verify next/link#default href, as |
| 162 | `NEXT-LINK-001` | [apps/web/src/components/cart-provider.tsx:124](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/cart-provider.tsx#L124) | Cannot verify next/link#default href, as |
| 163 | `NEXT-LINK-001` | [apps/web/src/components/store-footer.tsx:38](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-footer.tsx#L38) | Cannot verify next/link#default href, as |
| 164 | `NEXT-LINK-001` | [apps/web/src/components/store-footer.tsx:48](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-footer.tsx#L48) | Cannot verify next/link#default href, as |
| 165 | `NEXT-LINK-001` | [apps/web/src/components/store-footer.tsx:154](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-footer.tsx#L154) | Cannot verify next/link#default href, as |
| 166 | `NEXT-LINK-001` | [apps/web/src/components/store-header-nav.tsx:100](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-header-nav.tsx#L100) | Cannot verify next/link#default href, as |
| 167 | `NEXT-LINK-001` | [apps/web/src/components/store-header.tsx:103](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-header.tsx#L103) | Cannot verify next/link#default href, as |
| 168 | `NEXT-LINK-001` | [apps/web/src/components/store-header.tsx:166](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-header.tsx#L166) | Cannot verify next/link#default href, as |
| 169 | `NEXT-LINK-001` | [apps/web/src/components/store-mobile-menu.tsx:150](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-mobile-menu.tsx#L150) | Cannot verify next/link#default href, as |
| 170 | `NEXT-LINK-001` | [apps/web/src/components/store-mobile-menu.tsx:214](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-mobile-menu.tsx#L214) | Cannot verify next/link#default href, as |
| 171 | `NEXT-LINK-001` | [apps/web/src/components/store-mobile-menu.tsx:243](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-mobile-menu.tsx#L243) | Cannot verify next/link#default href, as |
| 172 | `NEXT-LINK-001` | [apps/web/src/components/store-search.tsx:317](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/components/store-search.tsx#L317) | Cannot verify next/link#default href, as |
| 173 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/(shell)/dashboard/new/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/%28shell%29/dashboard/new/page.tsx#L1) | Unresolved nested view calls |
| 174 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/analytics/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/analytics/page.tsx#L1) | Unresolved nested view calls |
| 175 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/collections/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/collections/page.tsx#L1) | Unresolved nested view calls |
| 176 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/customers/\[customerId\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/customers/%5BcustomerId%5D/page.tsx#L1) | Unresolved nested view calls |
| 177 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/discounts/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/discounts/page.tsx#L1) | Unresolved nested view calls |
| 178 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/layout.tsx#L1) | Unresolved nested view calls |
| 179 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/\[orderId\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/%5BorderId%5D/page.tsx#L1) | Unresolved nested view calls |
| 180 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/developers/api-keys/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/developers/api-keys/page.tsx#L1) | Unresolved nested view calls |
| 181 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/shipping/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/shipping/page.tsx#L1) | Unresolved nested view calls |
| 182 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/home/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/home/page.tsx#L1) | Unresolved nested view calls |
| 183 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/navigation/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/navigation/page.tsx#L1) | Unresolved nested view calls |
| 184 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/page.tsx#L1) | Unresolved nested view calls |
| 185 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/layout.tsx#L1) | Unresolved nested view calls |
| 186 | `NEXT-RSC-001` | [apps/web/src/app/(platform)/packing-slips/\[slug\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/packing-slips/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 187 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/\[product\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/%5Bproduct%5D/page.tsx#L1) | Unresolved nested view calls |
| 188 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/page.tsx#L1) | Unresolved nested view calls |
| 189 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/\[post\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/%5Bpost%5D/page.tsx#L1) | Unresolved nested view calls |
| 190 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/blog/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/blog/page.tsx#L1) | Unresolved nested view calls |
| 191 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/cart/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/cart/page.tsx#L1) | Unresolved nested view calls |
| 192 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/collections/\[collection\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/collections/%5Bcollection%5D/page.tsx#L1) | Unresolved nested view calls |
| 193 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/gift-cards/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/gift-cards/page.tsx#L1) | Unresolved nested view calls |
| 194 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/layout.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 195 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/page.tsx#L1) | Unresolved nested view calls |
| 196 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/pages/\[page\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/pages/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 197 | `NEXT-RSC-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/search/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/search/page.tsx#L1) | Unresolved nested view calls |
| 198 | `NEXT-SCRIPT-001` | [apps/web/src/app/s/\[slug\]/\[locale\]/page.tsx:1](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/page.tsx#L1) | Unsupported view flow |
| 199 | `REACT-009` | [apps/web/src/app/(platform)/dashboard/\[slug\]/shipping/shipping-rate-row.tsx:138](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/shipping/shipping-rate-row.tsx#L138) | A condition decides whether react#startTransition runs |
| 200 | `REACT-012` | [apps/web/src/app/(platform)/dashboard/\[slug\]/gift-cards/gift-card-settings.tsx:33](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/gift-cards/gift-card-settings.tsx#L33) | Unresolved argument of react#useActionState |
| 201 | `REACT-012` | [apps/web/src/app/(platform)/dashboard/\[slug\]/orders/\[orderId\]/ship-order-form.tsx:27](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/orders/%5BorderId%5D/ship-order-form.tsx#L27) | Unresolved argument of react#useActionState |
| 202 | `REACT-012` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/archive-store.tsx:32](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/archive-store.tsx#L32) | Unresolved argument of react#useActionState |
| 203 | `REACT-012` | [apps/web/src/app/(platform)/dashboard/\[slug\]/settings/settings-save-form.tsx:64](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/settings/settings-save-form.tsx#L64) | Unresolved argument of react#useActionState |
| 204 | `REACT-012` | [apps/web/src/app/(platform)/dashboard/\[slug\]/shipping/shipping-rate-form.tsx:29](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/shipping/shipping-rate-form.tsx#L29) | Unresolved argument of react#useActionState |
| 205 | `REACT-012` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/address-book.tsx:271](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/address-book.tsx#L271) | Unresolved argument of react#useActionState |
| 206 | `REACT-012` | [apps/web/src/app/s/\[slug\]/\[locale\]/account/sign-in-form.tsx:56](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/account/sign-in-form.tsx#L56) | Unresolved argument of react#useActionState |
| 207 | `REACT-012` | [apps/web/src/app/s/\[slug\]/\[locale\]/gift-cards/gift-card-form.tsx:52](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/s/%5Bslug%5D/%5Blocale%5D/gift-cards/gift-card-form.tsx#L52) | Unresolved argument of react#useActionState |
| 208 | `REACT-013` | [packages/ui/src/components/data-grid/data-grid-cell.tsx:244](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/components/data-grid/data-grid-cell.tsx#L244) | Unresolved argument of react#useSyncExternalStore |
| 209 | `REACT-DOM-003` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/editor-frame.tsx:77](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/editor-frame.tsx#L77) | A condition decides whether react-dom#createPortal runs |
| 210 | `REACT-DOM-003` | [apps/web/src/app/(platform)/dashboard/\[slug\]/storefront/editor-frame.tsx:82](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/app/%28platform%29/dashboard/%5Bslug%5D/storefront/editor-frame.tsx#L82) | A condition decides whether react-dom#createPortal runs |
| 211 | `RESEND-004` | [apps/web/src/lib/email.ts:56](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/email.ts#L56) | Unresolved argument of resend#Resend |
| 212 | `RESEND-005` | [apps/web/src/lib/email.ts:59](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/email.ts#L59) | Cannot verify resend#Resend idempotencyKey |
| 213 | `STRIPE-002` | [apps/web/e2e/helpers.ts:54](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/e2e/helpers.ts#L54) | Unresolved argument of stripe#Stripe |
| 214 | `STRIPE-002` | [apps/web/src/lib/stripe.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/stripe.ts#L11) | Unresolved argument of stripe#Stripe |
| 215 | `STRIPE-002` | [packages/db/src/seed.ts:560](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L560) | Unresolved argument of stripe#Stripe |
| 216 | `STRIPE-002` | [packages/db/src/seed.ts:655](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L655) | A condition decides whether stripe#Stripe runs |
| 217 | `STRIPE-003` | [apps/web/src/lib/stripe.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/stripe.ts#L11) | Unresolved argument of stripe#Stripe |
| 218 | `STRIPE-003` | [packages/db/src/seed.ts:655](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L655) | A condition decides whether stripe#Stripe runs |
| 219 | `STRIPE-008` | [apps/web/src/lib/stripe.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/stripe.ts#L11) | Unresolved argument of stripe#Stripe |
| 220 | `STRIPE-008` | [packages/db/src/seed.ts:655](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L655) | A condition decides whether stripe#Stripe runs |
| 221 | `STRIPE-009` | [apps/web/src/lib/stripe.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/stripe.ts#L11) | Cannot verify stripe#Stripe authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEvent |
| 222 | `STRIPE-009` | [packages/db/src/seed.ts:655](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L655) | A condition decides whether stripe#Stripe runs |
| 223 | `STRIPE-010` | [apps/web/src/lib/stripe.ts:11](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/src/lib/stripe.ts#L11) | Cannot verify stripe#Stripe appInfo |
| 224 | `STRIPE-010` | [packages/db/src/seed.ts:655](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/db/src/seed.ts#L655) | A condition decides whether stripe#Stripe runs |
| 225 | `STRIPE-015` | [apps/web/e2e/gift-cards.spec.ts:274](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/e2e/gift-cards.spec.ts#L274) | Unresolved argument of stripe#Stripe |
| 226 | `STRIPE-015` | [apps/web/e2e/gift-cards.spec.ts:302](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/apps/web/e2e/gift-cards.spec.ts#L302) | Unresolved argument of stripe#Stripe |
| 227 | `TQ-TABLE-001` | [packages/ui/src/hooks/use-data-grid.ts:780](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-grid.ts#L780) | Unresolved argument of @tanstack/react-table#useTable |
| 228 | `TQ-TABLE-002` | [packages/ui/src/hooks/use-data-grid.ts:780](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-grid.ts#L780) | Cannot verify @tanstack/react-table#useTable features |
| 229 | `TQ-TABLE-002` | [packages/ui/src/hooks/use-data-table.ts:307](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-table.ts#L307) | Cannot verify @tanstack/react-table#useTable features |
| 230 | `TQ-TABLE-009` | [packages/ui/src/hooks/use-data-grid.ts:780](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-grid.ts#L780) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 231 | `TQ-TABLE-009` | [packages/ui/src/hooks/use-data-table.ts:307](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-table.ts#L307) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 232 | `TQ-TABLE-011` | [packages/ui/src/hooks/use-data-grid.ts:780](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-grid.ts#L780) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 233 | `TQ-TABLE-011` | [packages/ui/src/hooks/use-data-table.ts:307](https://github.com/sadmann7/skateshop/blob/4665c4c2e795b85655ca81383b75c86f57a91e69/packages/ui/src/hooks/use-data-table.ts#L307) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 779 | 188 | 2,674 |
| `react` | 19.3.1 | 0 | 475 | 10 | 0 |
| `zod` | 4.6.7 | 0 | 176 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 67 | 10 | 0 |
| `@clerk/nextjs` | 7.11.0 | 0 | 26 | 0 | 0 |
| `stripe` | 23.2.0 | 0 | 4 | 14 | 4 |
| `@tanstack/react-table` | 9.3.1 | 0 | 5 | 7 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 2 | 0 |
| `resend` | 6.42.0 | 0 | 1 | 2 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,535** | **233** | **2,678** |

<details>
<summary>Results by rule (81 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 16 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 2 | 0 | 0 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 7 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 25 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 8 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 34 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 80 | 6 | 1,166 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 93 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 20 | 6 | 1,246 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 136 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 43 | 25 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 33 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 13 | 22 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 33 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 116 | 46 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 68 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 2 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 5 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 240 | 25 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 33 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 99 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 65 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 8 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 7 | 1 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 21 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 23 | 8 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 13 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 14 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 101 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 38 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 222 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 9 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 2 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 4 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 2 | 2 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 2 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 2 | 2 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 2 | 2 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 1 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 50 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 16 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 83 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@base-ui/utils`, `@clerk/backend`, `@clerk/testing`, `@electric-sql/pglite`, `@floating-ui/react-dom`, `@opencoredev/domain-sdk`, `@playwright/test`, `@react-email/render`, `@stripe/connect-js`, `@stripe/react-connect-js`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@tailwindcss/node`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-table`, `@tiptap/extensions`, `@tiptap/html`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@ui-sdk/core`, `@ui-sdk/react`, `@uploadthing/react`, `@uploadthing/shared`, `@vercel/edge-config`, `@vercel/functions`, `@vercel/speed-insights`, `class-variance-authority`, `cn`, `drizzle-kit`, `happy-dom`, `image-size`, `lucide-react`, `next-themes`, `nuqs`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-email`, `recharts`, `sanitize-html`, `shadcn`, `tldts`, `turbo`, `tw-animate-css`, `typescript`, `uploadthing`, `use-intl`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sadmann7/skateshop.git
cd skateshop
git checkout 4665c4c2e795b85655ca81383b75c86f57a91e69
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
