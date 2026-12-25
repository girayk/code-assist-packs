# ever-co/demand

The scan reported 259 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [ever-co/demand](https://github.com/ever-co/demand), "Ever Demand - Open-Source Commerce Platform for On-Demand Economy and Digital Marketplaces" |
| Commit | [`4aa4fd1`](https://github.com/ever-co/demand/tree/4aa4fd1c00665567773df160c6aa679ceab726f0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,756 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 926 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 259 | Code Assist found that the code breaks the rule |
| Passed | 523 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 79 | The rule does not concern this place or the installed version |
| **Total** | **926** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ever-co__demand.csv](ever-co__demand.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 259 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 251, Confirmed by reading the code: 8 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 259 places</summary>

- [packages/admin-web-angular/src/app/@core/auth/admin-auth-strategy.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/auth/admin-auth-strategy.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/admins.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/admins.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/carriers-orders.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/carriers-orders.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/carriers.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/carriers.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/currencies.service.ts:6](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/currencies.service.ts#L6)
- [packages/admin-web-angular/src/app/@core/data/data.service.ts:3](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/data.service.ts#L3)
- [packages/admin-web-angular/src/app/@core/data/device.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/device.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/geo-location-orders.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/geo-location-orders.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/geo-location.service.ts:7](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/geo-location.service.ts#L7)
- [packages/admin-web-angular/src/app/@core/data/invites-requests.service.ts:6](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/invites-requests.service.ts#L6)
- [packages/admin-web-angular/src/app/@core/data/invites.service.ts:6](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/invites.service.ts#L6)
- [packages/admin-web-angular/src/app/@core/data/orders.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/orders.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/products.service.ts:7](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/products.service.ts#L7)
- [packages/admin-web-angular/src/app/@core/data/productsCategory.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/productsCategory.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/state.service.ts:3](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/state.service.ts#L3)
- [packages/admin-web-angular/src/app/@core/data/users.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/users.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/data/warehouseOrders.service.ts:7](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/warehouseOrders.service.ts#L7)
- [packages/admin-web-angular/src/app/@core/data/warehouses.service.ts:6](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/data/warehouses.service.ts#L6)
- [packages/admin-web-angular/src/app/@core/services/dashboard/layout.service.ts:3](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/services/dashboard/layout.service.ts#L3)
- [packages/admin-web-angular/src/app/@core/services/server-settings.service.ts:5](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/services/server-settings.service.ts#L5)
- [packages/admin-web-angular/src/app/@core/utils/analytics.service.ts:4](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40core/utils/analytics.service.ts#L4)
- [packages/admin-web-angular/src/app/@shared/carrier/carriers-table/carriers-table.component.ts:17](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/carrier/carriers-table/carriers-table.component.ts#L17)
- [packages/admin-web-angular/src/app/@shared/carrier/forms/basic-info/basic-info-form.component.ts:22](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/carrier/forms/basic-info/basic-info-form.component.ts#L22)
- [packages/admin-web-angular/src/app/@shared/forms/google-map/google-map.component.ts:10](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/forms/google-map/google-map.component.ts#L10)
- [packages/admin-web-angular/src/app/@shared/invite/by-code/by-code-modal.component.ts:7](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/invite/by-code/by-code-modal.component.ts#L7)
- [packages/admin-web-angular/src/app/@shared/payment-gateways/payment-gateways.component.ts:13](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/payment-gateways/payment-gateways.component.ts#L13)
- [packages/admin-web-angular/src/app/@shared/payment-gateways/stripe-gateway/stripe-gateway.component.ts:16](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/payment-gateways/stripe-gateway/stripe-gateway.component.ts#L16)
- [packages/admin-web-angular/src/app/@shared/product/categories/categories-table/categories-table.component.ts:17](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/categories/categories-table/categories-table.component.ts#L17)
- [packages/admin-web-angular/src/app/@shared/product/categories/category-create/category-create.component.ts:9](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/categories/category-create/category-create.component.ts#L9)
- [packages/admin-web-angular/src/app/@shared/product/categories/category-edit/category-edit.component.ts:4](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/categories/category-edit/category-edit.component.ts#L4)
- [packages/admin-web-angular/src/app/@shared/product/forms/basic-info/basic-info-form.component.ts:34](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/forms/basic-info/basic-info-form.component.ts#L34)
- [packages/admin-web-angular/src/app/@shared/product/forms/products-table/products-table.component.ts:14](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/forms/products-table/products-table.component.ts#L14)
- [packages/admin-web-angular/src/app/@shared/product/product-create/product-create.component.ts:13](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/product/product-create/product-create.component.ts#L13)
- [packages/admin-web-angular/src/app/@shared/render-component/created/created.component.ts:12](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/render-component/created/created.component.ts#L12)
- [packages/admin-web-angular/src/app/@shared/render-component/store-products-table/store-order-product-amount/store-order-product-amount.component.ts:15](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/render-component/store-products-table/store-order-product-amount/store-order-product-amount.component.ts#L15)
- [packages/admin-web-angular/src/app/@shared/render-component/warehouse-table/elapsed/elapsed.component.ts:12](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/render-component/warehouse-table/elapsed/elapsed.component.ts#L12)
- [packages/admin-web-angular/src/app/@shared/user/forms/basic-info/basic-info-form.component.ts:24](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/user/forms/basic-info/basic-info-form.component.ts#L24)
- [packages/admin-web-angular/src/app/@shared/warehouse-product/forms/add-warehouse-products-table/add-warehouse-products-table.component.ts:10](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse-product/forms/add-warehouse-products-table/add-warehouse-products-table.component.ts#L10)
- [packages/admin-web-angular/src/app/@shared/warehouse-product/forms/warehouse-products-table/warehouse-products-table.component.ts:17](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse-product/forms/warehouse-products-table/warehouse-products-table.component.ts#L17)
- [packages/admin-web-angular/src/app/@shared/warehouse-product/warehouse-product-create/warehouse-product-create.component.ts:10](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse-product/warehouse-product-create/warehouse-product-create.component.ts#L10)
- [packages/admin-web-angular/src/app/@shared/warehouse/+warehouse-order-modal/warehouse-order-modal.component.ts:20](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse/%2Bwarehouse-order-modal/warehouse-order-modal.component.ts#L20)
- [packages/admin-web-angular/src/app/@shared/warehouse/customer-warehouses-table/customer-warehouses-table.component.ts:16](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse/customer-warehouses-table/customer-warehouses-table.component.ts#L16)
- [packages/admin-web-angular/src/app/@shared/warehouse/forms/basic-info/basic-info-form.component.ts:16](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse/forms/basic-info/basic-info-form.component.ts#L16)
- [packages/admin-web-angular/src/app/@shared/warehouse/forms/warehouse-manage-tabs/delivery-areas/warehouse-manage-tabs-delivery-areas.component.ts:10](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse/forms/warehouse-manage-tabs/delivery-areas/warehouse-manage-tabs-delivery-areas.component.ts#L10)
- [packages/admin-web-angular/src/app/@shared/warehouse/forms/warehouse-manage-tabs/details/warehouse-manage-tabs-details.component.ts:17](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40shared/warehouse/forms/warehouse-manage-tabs/details/warehouse-manage-tabs-details.component.ts#L17)
- [packages/admin-web-angular/src/app/@theme/components/header/header.component.ts:10](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40theme/components/header/header.component.ts#L10)
- [packages/admin-web-angular/src/app/@theme/components/layout-direction-switcher/layout-direction-switcher.component.ts:8](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40theme/components/layout-direction-switcher/layout-direction-switcher.component.ts#L8)
- [packages/admin-web-angular/src/app/@theme/layouts/one-column/one-column.layout.ts:3](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40theme/layouts/one-column/one-column.layout.ts#L3)
- [packages/admin-web-angular/src/app/@theme/layouts/sample/sample.layout.ts:2](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40theme/layouts/sample/sample.layout.ts#L2)
- [packages/admin-web-angular/src/app/@theme/layouts/three-columns/three-columns.layout.ts:3](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/%40theme/layouts/three-columns/three-columns.layout.ts#L3)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [packages/core/src/services/geo-locations/GeoLocationsService.ts:97](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/geo-locations/GeoLocationsService.ts#L97) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-009` | [packages/core/src/services/geo-locations/GeoLocationsService.ts:97](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/geo-locations/GeoLocationsService.ts#L97) | A condition decides whether axios#default.get runs |
| 3 | `AXIOS-012` | [packages/core/src/services/geo-locations/GeoLocationsService.ts:97](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/geo-locations/GeoLocationsService.ts#L97) | A condition decides whether axios#default.get runs |
| 4 | `JWT-001` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-001` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [packages/core/src/services/auth/AuthService.ts:256](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/auth/AuthService.ts#L256) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [packages/core/src/test/unit/services/WarehousesCarriersService.updatePassword.spec.ts:226](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/test/unit/services/WarehousesCarriersService.updatePassword.spec.ts#L226) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [packages/core/src/test/unit/services/WarehousesService.writeAuth.spec.ts:56](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/test/unit/services/WarehousesService.writeAuth.spec.ts#L56) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-003` | [packages/core/src/services/auth/AuthService.ts:278](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/auth/AuthService.ts#L278) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-003` | [packages/core/src/tenant/tenant-resolver.ts:87](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.ts#L87) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-003` | [packages/core/src/test/unit/services/AuthService.issueToken.spec.ts:81](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/test/unit/services/AuthService.issueToken.spec.ts#L81) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-006` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 15 | `JWT-006` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 16 | `JWT-007` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 17 | `JWT-007` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 18 | `JWT-008` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign algorithm |
| 19 | `JWT-008` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign algorithm |
| 20 | `JWT-011` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 21 | `JWT-011` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 22 | `JWT-012` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 23 | `JWT-012` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 24 | `JWT-015` | [packages/core/src/tenant/tenant-resolver.spec.ts:35](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L35) | Cannot verify jsonwebtoken#default.sign header |
| 25 | `JWT-015` | [packages/core/src/tenant/tenant-resolver.spec.ts:83](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-resolver.spec.ts#L83) | Cannot verify jsonwebtoken#default.sign header |
| 26 | `MONGOOSE-010` | [packages/common/src/@pyro/db/schema.ts:107](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/common/src/%40pyro/db/schema.ts#L107) | Cannot verify mongoose#Schema background |
| 27 | `MONGOOSE-010` | [packages/common/src/@pyro/db/schema.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/common/src/%40pyro/db/schema.ts#L111) | Cannot verify mongoose#Schema background |
| 28 | `MONGOOSE-010` | [packages/common/src/@pyro/db/schema.ts:119](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/common/src/%40pyro/db/schema.ts#L119) | Cannot verify mongoose#Schema background |
| 29 | `NEST-ASYNC-CONTEXT-001` | [packages/core/src/tenant/tenant-context.ts:62](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-context.ts#L62) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 30 | `NEST-ASYNC-CONTEXT-001` | [packages/core/src/tenant/tenant-context.ts:67](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-context.ts#L67) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 31 | `NEST-ASYNC-CONTEXT-001` | [packages/core/src/tenant/tenant-context.ts:78](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-context.ts#L78) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 32 | `NEST-ASYNC-CONTEXT-001` | [packages/core/src/tenant/tenant-context.ts:133](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/tenant/tenant-context.ts#L133) | A condition decides whether node:async_hooks#AsyncLocalStorage runs |
| 33 | `NEST-CQRS-004` | [packages/core/src/services/users/UserCommandService.ts:51](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/users/UserCommandService.ts#L51) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 34 | `NEST-GQL-005` | [packages/core/src/app.module.ts:84](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/app.module.ts#L84) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 35 | `NEST-GUARD-001` | [packages/core/src/controllers/product/product.controller.ts:26](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/controllers/product/product.controller.ts#L26) | Unresolved callable member canActivate |
| 36 | `NEST-GUARD-001` | [packages/core/src/graphql/devices/device.resolver.ts:46](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/graphql/devices/device.resolver.ts#L46) | Unresolved callable member canActivate |
| 37 | `NEST-GUARD-001` | [packages/core/src/test/unit/session-middleware.spec.ts:55](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/test/unit/session-middleware.spec.ts#L55) | Unresolved callable member canActivate |
| 38 | `NEST-PASSPORT-001` | [packages/core/src/auth/jwt.strategy.ts:11](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/auth/jwt.strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 39 | `NEST-PASSPORT-001` | [packages/core/src/test/unit/session-middleware.spec.ts:28](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/test/unit/session-middleware.spec.ts#L28) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 40 | `PASSPORT-003` | [packages/core/src/services/services.app.ts:318](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/services.app.ts#L318) | A condition decides whether passport#default.use runs |
| 41 | `PASSPORT-003` | [packages/core/src/services/services.app.ts:324](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/services.app.ts#L324) | A condition decides whether passport#default.use runs |
| 42 | `REACT-001` | [packages/shop-mobile-expo/src/components/HtmlView.web.tsx:11](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/components/HtmlView.web.tsx#L11) | Unresolved argument of react#default.createElement |
| 43 | `REACT-001` | [packages/shop-mobile-expo/src/test/drawerMock.tsx:40](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/test/drawerMock.tsx#L40) | A condition decides whether react#createElement runs |
| 44 | `REACT-018` | [packages/shop-mobile-expo/src/hooks/useObservable.ts:17](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/hooks/useObservable.ts#L17) | Unresolved argument of react#useEffect |
| 45 | `REACT-I18NEXT-001` | [packages/shop-mobile-expo/src/App.tsx:97](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/App.tsx#L97) | Cannot verify react-i18next#I18nextProvider i18n |
| 46 | `RTK-001` | [packages/shop-mobile-expo/src/store/index.ts:14](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/store/index.ts#L14) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 47 | `RTK-009` | [packages/shop-mobile-expo/src/store/session.ts:58](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/store/session.ts#L58) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 48 | `RTK-009` | [packages/shop-mobile-expo/src/store/ui.ts:33](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/store/ui.ts#L33) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 49 | `RXJS-006` | [packages/admin-web-angular/src/app/pages/+setup/+merchants/components/products/products.component.ts:130](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/pages/%2Bsetup/%2Bmerchants/components/products/products.component.ts#L130) | A condition decides whether rxjs#firstValueFrom runs |
| 50 | `RXJS-006` | [packages/admin-web-angular/src/app/pages/+warehouses/+warehouse/products-table/products-table.component.ts:109](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/admin-web-angular/src/app/pages/%2Bwarehouses/%2Bwarehouse/products-table/products-table.component.ts#L109) | A condition decides whether rxjs#firstValueFrom runs |
| 51 | `RXJS-006` | [packages/shop-mobile-expo/src/screens/MerchantsScreen.tsx:39](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/screens/MerchantsScreen.tsx#L39) | A condition decides whether rxjs#firstValueFrom runs |
| 52 | `RXJS-006` | [packages/shop-mobile-expo/src/screens/ProductsScreen.tsx:112](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-expo/src/screens/ProductsScreen.tsx#L112) | A condition decides whether rxjs#firstValueFrom runs |
| 53 | `RXJS-006` | [packages/shop-mobile-ionic/src/app/pages/+products/products.page.ts:349](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-ionic/src/app/pages/%2Bproducts/products.page.ts#L349) | A condition decides whether rxjs#firstValueFrom runs |
| 54 | `RXJS-006` | [packages/shop-mobile-ionic/src/app/pages/+products/products.page.ts:502](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/shop-mobile-ionic/src/app/pages/%2Bproducts/products.page.ts#L502) | A condition decides whether rxjs#firstValueFrom runs |
| 55 | `RXJS-008` | [packages/common-angular/src/lib/router/ObservableResponseSubscriber.ts:44](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/common-angular/src/lib/router/ObservableResponseSubscriber.ts#L44) | Unresolved argument of rxjs#throwError |
| 56 | `RXJS-008` | [packages/core/src/@pyro/io/listener/handler/observable.ts:55](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/%40pyro/io/listener/handler/observable.ts#L55) | A condition decides whether rxjs#throwError runs |
| 57 | `SOCKETIO-004` | [packages/core/src/services/services.app.ts:619](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/services.app.ts#L619) | A condition decides whether socket.io#Server runs |
| 58 | `SOCKETIO-004` | [packages/core/src/services/services.app.ts:623](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/services.app.ts#L623) | Unresolved argument of socket.io#Server |
| 59 | `SOCKETIO-009` | [packages/core/src/@pyro/io/router/handler.ts:53](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/%40pyro/io/router/handler.ts#L53) | Unresolved argument of socket.io#Server |
| 60 | `STRIPE-002` | [packages/core/src/helpers/stripe.ts:15](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/helpers/stripe.ts#L15) | Unresolved argument of stripe#default |
| 61 | `STRIPE-002` | [packages/core/src/services/billing/BillingService.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/billing/BillingService.ts#L111) | Unresolved condition argument of stripe#default |
| 62 | `STRIPE-003` | [packages/core/src/services/billing/BillingService.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/billing/BillingService.ts#L111) | Unresolved argument of stripe#default |
| 63 | `STRIPE-008` | [packages/core/src/services/billing/BillingService.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/billing/BillingService.ts#L111) | Unresolved condition argument of stripe#default |
| 64 | `STRIPE-009` | [packages/core/src/services/billing/BillingService.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/billing/BillingService.ts#L111) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 65 | `STRIPE-010` | [packages/core/src/services/billing/BillingService.ts:111](https://github.com/ever-co/demand/blob/4aa4fd1c00665567773df160c6aa679ceab726f0/packages/core/src/services/billing/BillingService.ts#L111) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 259 | 99 | 8 | 5 |
| `react` | 19.3.0, 19.3.1 | 0 | 97 | 3 | 0 |
| `supertest` | 7.3.2 | 0 | 83 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 46 | 22 | 13 |
| `vitest` | 5.1.2 | 0 | 47 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 42 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 27 | 0 | 5 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 22 |
| `@nestjs/core` | 12.6.2 | 0 | 11 | 7 | 0 |
| `passport` | 0.7.0 | 0 | 14 | 2 | 0 |
| `stripe` | 23.2.0 | 0 | 7 | 6 | 1 |
| `@reduxjs/toolkit` | 2.15.0 | 0 | 10 | 3 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 11 | 1 | 0 |
| `axios` | 1.21.1 | 0 | 4 | 3 | 1 |
| `express` | 5.3.0 | 0 | 7 | 0 | 1 |
| `mongoose` | 9.13.1 | 0 | 4 | 3 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 3 | 0 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 3 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 1 | 1 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/testing` | 12.6.2 | 0 | 2 | 0 | 0 |
| `i18next` | 27.2.9 | 0 | 2 | 0 | 0 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 1 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **259** | **523** | **65** | **79** |

<details>
<summary>Results by rule (132 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 8 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 2 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 1 | 0 | 2 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 4 | 2 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 4 | 2 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 4 | 2 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 4 | 2 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 1 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 3 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 4 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 11 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 10 | 3 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 4 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 0 | 2 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 4 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 4 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 9 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 45 | 1 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 41 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 2 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 2 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 2 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 2 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 74 | 6 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 23 | 2 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 259 | 0 | 0 | 5 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 4 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 2 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 25 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 25 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 2 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 33 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 6 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `date-fns`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 218 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/google-maps`, `@angular/localize`, `@angular/material`, `@angular/platform-browser`, `@angular/router`, `@angular/service-worker`, `@apollo/client`, `@as-integrations/express5`, `@aws-sdk/client-cloudwatch-logs`, `@babel/core`, `@capacitor-mlkit/barcode-scanning`, `@capacitor/android`, `@capacitor/app`, `@capacitor/app-launcher`, `@capacitor/browser`, `@capacitor/camera`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/device`, `@capacitor/dialog`, `@capacitor/geolocation`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/local-notifications`, `@capacitor/network`, `@capacitor/preferences`, `@capacitor/screen-orientation`, `@capacitor/splash-screen`, `@capacitor/status-bar`, `@captemulation/get-parameter-names`, `@commitlint/cli`, `@commitlint/config-conventional`, `@emotion/react`, `@emotion/styled`, `@expo/metro-runtime`, `@expo/vector-icons`, `@faker-js/faker`, `@fortawesome/angular-fontawesome`, `@fortawesome/fontawesome-free`, `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-tools/load-files`, `@graphql-tools/merge`, `@graphql-tools/schema`, `@graphql-typed-document-node/core`, `@ionic/angular`, `@ionic/storage-angular`, `@jest/test-sequencer`, `@mui/material`, `@nebular/auth`, `@nebular/eva-icons`, `@nebular/security`, `@nebular/theme`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@ng-bootstrap/ng-bootstrap`, `@ng-select/ng-select`, `@ngx-translate/core`, `@ngx-translate/http-loader`, `@playwright/test`, `@popperjs/core`, `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, `@react-native/jest-preset`, `@react-navigation/drawer`, `@react-navigation/native`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@stripe/stripe-react-native`, `@testing-library/dom`, `@testing-library/react-native`, `@types/bcrypt`, `@types/bunyan`, `@types/cors`, `@types/errorhandler`, `@types/express`, `@types/express-session`, `@types/google.maps`, `@types/is-url`, `@types/jest`, `@types/jsonwebtoken`, `@types/lodash`, `@types/lodash-es`, `@types/method-override`, `@types/module-alias`, `@types/morgan`, `@types/node`, `@types/passport`, `@types/passport-facebook`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pem`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/request-ip`, `@types/supertest`, `@types/underscore`, `@types/ws`, `@vis.gl/react-google-maps`, `angular2-smart-table`, `apollo-angular`, `babel-plugin-styled-components`, `bcrypt`, `bootstrap`, `bulma`, `bunyan`, `bunyan-prettystream`, `class-transformer`, `class-validator`, `concurrently`, `cross-env`, `dotenv`, `echarts`, `envalid`, `errorhandler`, `eva-icons`, `expo`, `expo-camera`, `expo-constants`, `expo-crypto`, `expo-font`, `expo-linking`, `expo-localization`, `expo-location`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `express-handlebars`, `express-session`, `gatsby`, `gatsby-plugin-emotion`, `gatsby-plugin-manifest`, `gatsby-plugin-sass`, `gatsby-plugin-styled-components`, `graphql-subscriptions`, `graphql-ws`, `handlebars`, `highlight.js`, `husky`, `inversify`, `ionic-selectable`, `ionicons`, `ipstack`, `is-url`, `jest`, `jest-expo`, `jsbarcode`, `jsdom`, `lerna`, `lodash`, `lodash-es`, `masonry-layout`, `method-override`, `mixpanel-browser`, `module-alias`, `mongodb`, `morgan`, `ng2-file-upload`, `ngx-echarts`, `ngx-highlightjs`, `ngx-infinite-scroll`, `ngx-masonry`, `ngx-pagination`, `ngx-progressbar`, `nuka-carousel`, `pace-js`, `passport-facebook`, `passport-google-oauth20`, `passport-jwt`, `pem`, `prettier`, `qrcode`, `react-native`, `react-native-gesture-handler`, `react-native-maps`, `react-native-paper`, `react-native-qrcode-svg`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-web`, `react-native-webview`, `react-native-worklets`, `react-redux`, `reflect-metadata`, `request-ip`, `rimraf`, `roboto-fontface`, `sass`, `sift`, `socket.io-client`, `styled-components`, `swiper`, `test-renderer`, `ts-jest`, `tslib`, `typeface-exo`, `typescript`, `underscore`, `underscore.string`, `uuid`, `ws`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ever-co/demand.git
cd demand
git checkout 4aa4fd1c00665567773df160c6aa679ceab726f0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
