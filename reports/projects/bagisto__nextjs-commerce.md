# bagisto/nextjs-commerce

The scan reported no problems. 92 of the 2,281 checks stayed open.

| | |
|---|---|
| Project | [bagisto/nextjs-commerce](https://github.com/bagisto/nextjs-commerce) |
| Commit | [`6cd5acd`](https://github.com/bagisto/nextjs-commerce/tree/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 371 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,281 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 588 | The code follows the rule |
| Open | 92 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,601 | The rule does not concern this place or the installed version |
| **Total** | **2,281** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bagisto__nextjs-commerce.csv](bagisto__nextjs-commerce.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 40 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 25 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **92** | |

<details>
<summary>All 92 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/components/cart/CartDrawerPanel.tsx:243](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/cart/CartDrawerPanel.tsx#L243) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/catalog/product/BookingProductSelector.tsx:614](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/BookingProductSelector.tsx#L614) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/components/catalog/product/BundleProductSelector.tsx:23](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/BundleProductSelector.tsx#L23) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/components/catalog/product/DownloadableProductSelector.tsx:17](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/DownloadableProductSelector.tsx#L17) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/catalog/product/GroupedProductSelector.tsx:14](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/GroupedProductSelector.tsx#L14) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/common/icons/cart/CloseCart.tsx:4](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/cart/CloseCart.tsx#L4) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:5](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L5) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:27](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L27) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:48](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L48) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:67](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L67) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:89](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L89) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/components/common/icons/product-icons.tsx:114](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L114) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/components/customer/AccountDrawer.tsx:204](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/AccountDrawer.tsx#L204) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/components/theme/theme-switch/ThemeSwitch.tsx:78](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/theme/theme-switch/ThemeSwitch.tsx#L78) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/components/ui/CustomSlotSelect.tsx:24](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/ui/CustomSlotSelect.tsx#L24) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/components/ui/CustomSlotSelect.tsx:148](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/ui/CustomSlotSelect.tsx#L148) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/graphql/customer/queries/GetAllWishlists.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetAllWishlists.ts#L1) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/graphql/customer/queries/GetCompareIds.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetCompareIds.ts#L1) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/graphql/customer/queries/GetCustomerAddress.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetCustomerAddress.ts#L1) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/graphql/customer/queries/GetWishlistIds.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetWishlistIds.ts#L1) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [src/components/cart/CartDrawerPanel.tsx:243](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/cart/CartDrawerPanel.tsx#L243) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [src/components/catalog/product/BookingProductSelector.tsx:614](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/BookingProductSelector.tsx#L614) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [src/components/catalog/product/BundleProductSelector.tsx:23](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/BundleProductSelector.tsx#L23) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [src/components/catalog/product/DownloadableProductSelector.tsx:17](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/DownloadableProductSelector.tsx#L17) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [src/components/catalog/product/GroupedProductSelector.tsx:14](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/product/GroupedProductSelector.tsx#L14) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [src/components/common/icons/cart/CloseCart.tsx:4](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/cart/CloseCart.tsx#L4) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:5](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L5) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:27](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L27) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:48](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L48) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:67](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L67) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:89](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L89) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [src/components/common/icons/product-icons.tsx:114](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/icons/product-icons.tsx#L114) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [src/components/customer/AccountDrawer.tsx:204](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/AccountDrawer.tsx#L204) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [src/components/theme/theme-switch/ThemeSwitch.tsx:78](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/theme/theme-switch/ThemeSwitch.tsx#L78) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [src/components/ui/CustomSlotSelect.tsx:24](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/ui/CustomSlotSelect.tsx#L24) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [src/components/ui/CustomSlotSelect.tsx:148](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/ui/CustomSlotSelect.tsx#L148) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [src/graphql/customer/queries/GetAllWishlists.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetAllWishlists.ts#L1) | Conditional module reachability |
| 38 | `NEXT-CACHE-001` | [src/graphql/customer/queries/GetCompareIds.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetCompareIds.ts#L1) | Conditional module reachability |
| 39 | `NEXT-CACHE-001` | [src/graphql/customer/queries/GetCustomerAddress.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetCustomerAddress.ts#L1) | Conditional module reachability |
| 40 | `NEXT-CACHE-001` | [src/graphql/customer/queries/GetWishlistIds.ts:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/graphql/customer/queries/GetWishlistIds.ts#L1) | Conditional module reachability |
| 41 | `NEXT-FETCH-001` | [src/app/(public)/\[page\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [src/app/(public)/account/addresses/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/addresses/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [src/app/(public)/account/downloadable-products/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/downloadable-products/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [src/app/(public)/account/orders/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/orders/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/(public)/account/orders/view/\[orderId\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/orders/view/%5BorderId%5D/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [src/app/(public)/account/reviews/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/reviews/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [src/app/(public)/account/wishlist/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/wishlist/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [src/app/(public)/categories/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/categories/page.tsx#L1) | Unsupported view flow |
| 49 | `NEXT-FETCH-001` | [src/app/(public)/compare/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/compare/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-FETCH-001` | [src/app/(public)/search/\[collection\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/search/%5Bcollection%5D/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-FETCH-001` | [src/app/(public)/search/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/search/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 55 | `NEXT-HANDLER-001` | [src/app/api/graphql/route.ts:57](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/graphql/route.ts#L57) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/revalidate/route.ts:5](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/revalidate/route.ts#L5) | Unresolved result for POST |
| 57 | `NEXT-IMAGE-001` | [src/app/(public)/cart/page.tsx:103](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/cart/page.tsx#L103) | Cannot verify next/image#default width, height |
| 58 | `NEXT-IMAGE-001` | [src/components/catalog/review/AddProductReview.tsx:146](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/catalog/review/AddProductReview.tsx#L146) | Cannot verify next/image#default width, height |
| 59 | `NEXT-IMAGE-001` | [src/components/common/ImageZoom.tsx:76](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/ImageZoom.tsx#L76) | Cannot verify next/image#default width, height |
| 60 | `NEXT-IMAGE-001` | [src/components/common/ImageZoom.tsx:119](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/ImageZoom.tsx#L119) | Cannot verify next/image#default width, height |
| 61 | `NEXT-IMAGE-001` | [src/components/common/NextImage.tsx:38](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/common/NextImage.tsx#L38) | Cannot verify next/image#default width, height |
| 62 | `NEXT-IMAGE-001` | [src/components/customer/ProfileEditForm.tsx:136](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/ProfileEditForm.tsx#L136) | Cannot verify next/image#default width, height |
| 63 | `NEXT-IMAGE-001` | [src/components/theme/ui/grid/Tile.tsx:79](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/theme/ui/grid/Tile.tsx#L79) | Cannot verify next/image#default width, height |
| 64 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 65 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 66 | `NEXT-ISR-001` | [src/app/api/graphql/route.ts:57](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/graphql/route.ts#L57) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [src/app/api/revalidate/route.ts:4](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/revalidate/route.ts#L4) | Unresolved invocation target |
| 68 | `NEXT-LINK-001` | [src/components/customer/AccountDrawer.tsx:139](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/AccountDrawer.tsx#L139) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [src/components/customer/AccountSidebar.tsx:101](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/AccountSidebar.tsx#L101) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [src/components/customer/ProfileDrawer.tsx:209](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/ProfileDrawer.tsx#L209) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [src/components/customer/ShortcutsDrawer.tsx:208](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/customer/ShortcutsDrawer.tsx#L208) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [src/components/layout/AccountBreadcrumbs.tsx:72](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/layout/AccountBreadcrumbs.tsx#L72) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [src/components/layout/footer/index.tsx:80](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/layout/footer/index.tsx#L80) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [src/components/layout/navbar/MobileNavHeader.tsx:42](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/components/layout/navbar/MobileNavHeader.tsx#L42) | Cannot verify next/link#default href, as |
| 75 | `NEXT-RSC-001` | [src/app/(public)/\[page\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/%5Bpage%5D/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [src/app/(public)/account/addresses/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/addresses/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [src/app/(public)/account/downloadable-products/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/downloadable-products/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [src/app/(public)/account/orders/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/orders/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [src/app/(public)/account/orders/view/\[orderId\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/orders/view/%5BorderId%5D/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [src/app/(public)/account/reviews/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/reviews/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [src/app/(public)/account/wishlist/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/account/wishlist/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [src/app/(public)/categories/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/categories/page.tsx#L1) | Unsupported view flow |
| 83 | `NEXT-RSC-001` | [src/app/(public)/compare/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/compare/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [src/app/(public)/search/\[collection\]/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/search/%5Bcollection%5D/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [src/app/(public)/search/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/search/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-SCRIPT-001` | [src/app/(public)/categories/page.tsx:1](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/%28public%29/categories/page.tsx#L1) | Unsupported view flow |
| 88 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 89 | `NEXTAUTH-002` | [src/utils/auth.ts:103](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/utils/auth.ts#L103) | Cannot verify next-auth#default providers |
| 90 | `NEXTAUTH-003` | [src/proxy.ts:11](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/proxy.ts#L11) | A condition decides whether next-auth/jwt#getToken runs |
| 91 | `RTK-009` | [src/store/slices/cart-slice.ts:31](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/store/slices/cart-slice.ts#L31) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 92 | `RTK-009` | [src/store/slices/user-slice.ts:15](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/src/store/slices/user-slice.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 341 | 87 | 1,601 |
| `react` | 19.2.8 | 0 | 157 | 0 | 0 |
| `react-hook-form` | 7.87.0 | 0 | 70 | 0 | 0 |
| `@reduxjs/toolkit` | 2.12.0 | 0 | 11 | 2 | 0 |
| `next-auth` | 4.24.15 | 0 | 7 | 3 | 0 |
| `graphql` | 17.0.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **588** | **92** | **1,601** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 24 | 20 | 705 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 27 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 20 | 731 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 52 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 14 | 12 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 3 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 19 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 10 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 7 | 37 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 50 | 7 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 157 | 12 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 6 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 47 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 82 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 2 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 13 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 13 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 13 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 13 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 13 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 2 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 2 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 2 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 2 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 2 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@heroicons/react`, `@heroui/accordion`, `@heroui/drawer`, `@heroui/react`, `@heroui/select`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `clsx`, `eslint`, `eslint-config-next`, `framer-motion`, `lint-staged`, `lucide-react`, `next-themes`, `react-redux`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bagisto/nextjs-commerce.git
cd nextjs-commerce
git checkout 6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
