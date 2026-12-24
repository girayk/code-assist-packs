# getlago/lago-front

The scan reported 284 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [getlago/lago-front](https://github.com/getlago/lago-front), "Front application of Lago" |
| Commit | [`a006d24`](https://github.com/getlago/lago-front/tree/a006d245b70dcff050e5d8207bd274e9f7a8caa4) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 3,773 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29,208 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 284 | Code Assist found that the code breaks the rule |
| Passed | 26,273 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,608 | The rule does not concern this place or the installed version |
| **Total** | **29,208** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [getlago__lago-front.csv.gz](getlago__lago-front.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 284 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.6 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 284 places</summary>

- [src/components/Filters/graphql/filtersElements/FiltersItemMetadata.tsx:33](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/Filters/graphql/filtersElements/FiltersItemMetadata.tsx#L33)
- [src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx:48](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx#L48)
- [src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx:49](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx#L49)
- [src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx:50](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/Filters/graphql/filtersElements/NumericRangeFilterFields.tsx#L50)
- [src/components/additionalIntegrationSettings/AdditionalIntegrationSettingsDrawerContent.tsx:41](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/additionalIntegrationSettings/AdditionalIntegrationSettingsDrawerContent.tsx#L41)
- [src/components/additionalIntegrationSettings/AdditionalIntegrationSettingsDrawerContent.tsx:42](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/additionalIntegrationSettings/AdditionalIntegrationSettingsDrawerContent.tsx#L42)
- [src/components/aiAgent/ChatPromptEditor.tsx:62](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/aiAgent/ChatPromptEditor.tsx#L62)
- [src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx:203](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx#L203)
- [src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx:204](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx#L204)
- [src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx:205](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx#L205)
- [src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx:206](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx#L206)
- [src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx:207](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/appliedRateCard/AppliedRateCardDrawerContent.tsx#L207)
- [src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx:76](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx#L76)
- [src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx:77](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx#L77)
- [src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx:78](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx#L78)
- [src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx:79](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx#L79)
- [src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx:83](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/appliedRateCards/drawers/ratePhase/RatePhaseFormFields.tsx#L83)
- [src/components/billableMetrics/customExpressionDrawer/CustomExpressionDrawerActions.tsx:45](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/billableMetrics/customExpressionDrawer/CustomExpressionDrawerActions.tsx#L45)
- [src/components/catalogWallets/WalletScopeFields.tsx:45](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/WalletScopeFields.tsx#L45)
- [src/components/catalogWallets/\_\_tests\_\_/WalletScopeFields.test.tsx:90](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/__tests__/WalletScopeFields.test.tsx#L90)
- [src/components/catalogWallets/drawer/WalletDrawerContent.tsx:78](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/drawer/WalletDrawerContent.tsx#L78)
- [src/components/catalogWallets/drawer/WalletDrawerContent.tsx:79](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/drawer/WalletDrawerContent.tsx#L79)
- [src/components/catalogWallets/drawer/WalletDrawerContent.tsx:80](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/drawer/WalletDrawerContent.tsx#L80)
- [src/components/catalogWallets/drawer/WalletDrawerContent.tsx:81](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/drawer/WalletDrawerContent.tsx#L81)
- [src/components/catalogWallets/drawer/WalletDrawerContent.tsx:82](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/catalogWallets/drawer/WalletDrawerContent.tsx#L82)
- [src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx:53](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx#L53)
- [src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx:54](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx#L54)
- [src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx:58](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx#L58)
- [src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx:62](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDatesAndPurchaseOrderFields.tsx#L62)
- [src/components/contracts/drawers/contract/ContractDrawerContent.tsx:93](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDrawerContent.tsx#L93)
- [src/components/contracts/drawers/contract/ContractDrawerContent.tsx:94](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDrawerContent.tsx#L94)
- [src/components/contracts/drawers/contract/ContractDrawerContent.tsx:95](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDrawerContent.tsx#L95)
- [src/components/contracts/drawers/contract/ContractDrawerContent.tsx:96](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDrawerContent.tsx#L96)
- [src/components/contracts/drawers/contract/ContractDrawerContent.tsx:97](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/ContractDrawerContent.tsx#L97)
- [src/components/contracts/drawers/contract/\_\_tests\_\_/ContractDrawerContent.test.tsx:97](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/__tests__/ContractDrawerContent.test.tsx#L97)
- [src/components/contracts/drawers/contract/\_\_tests\_\_/ContractDrawerContent.test.tsx:271](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contract/__tests__/ContractDrawerContent.test.tsx#L271)
- [src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx:71](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx#L71)
- [src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx:72](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx#L72)
- [src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx:73](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx#L73)
- [src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx:74](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contractAlert/ContractAlertDrawerContent.tsx#L74)
- [src/components/contracts/drawers/contractAttachedObject/ContractAttachedObjectDrawerContent.tsx:50](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/contracts/drawers/contractAttachedObject/ContractAttachedObjectDrawerContent.tsx#L50)
- [src/components/customerConnections/ConnectionDrawerProviderContent.tsx:79](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/ConnectionDrawerProviderContent.tsx#L79)
- [src/components/customerConnections/ConnectionDrawerProviderContent.tsx:80](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/ConnectionDrawerProviderContent.tsx#L80)
- [src/components/customerConnections/ConnectionDrawerProviderContent.tsx:81](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/ConnectionDrawerProviderContent.tsx#L81)
- [src/components/customerConnections/ProviderSelectionSection.tsx:59](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/ProviderSelectionSection.tsx#L59)
- [src/components/customerConnections/QuickbooksCustomerIdField.tsx:47](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/QuickbooksCustomerIdField.tsx#L47)
- [src/components/customerConnections/StripePaymentProviderContent.tsx:21](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerConnections/StripePaymentProviderContent.tsx#L21)
- [src/components/customerPortal/wallet/WalletPage.tsx:95](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customerPortal/wallet/WalletPage.tsx#L95)
- [src/components/customers/AddCouponToCustomerDialog.tsx:201](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customers/AddCouponToCustomerDialog.tsx#L201)
- [src/components/customers/AddCouponToCustomerDialog.tsx:202](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/customers/AddCouponToCustomerDialog.tsx#L202)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TLR-005` | [src/pages/createCustomers/\_\_tests\_\_/CreateCustomer.test.tsx:199](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/createCustomers/__tests__/CreateCustomer.test.tsx#L199) | Cannot verify @testing-library/react#render onUncaughtError |
| 2 | `TLR-005` | [src/pages/settings/\_\_tests\_\_/Integrations.test.tsx:343](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/__tests__/Integrations.test.tsx#L343) | Cannot verify @testing-library/react#render onUncaughtError |
| 3 | `TLR-005` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:165](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L165) | Cannot verify @testing-library/react#render onUncaughtError |
| 4 | `TLR-005` | [src/test-utils.tsx:67](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/test-utils.tsx#L67) | Cannot verify @testing-library/react#render onUncaughtError |
| 5 | `TLR-014` | [src/pages/createCustomers/\_\_tests\_\_/CreateCustomer.test.tsx:199](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/createCustomers/__tests__/CreateCustomer.test.tsx#L199) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 6 | `TLR-014` | [src/pages/settings/\_\_tests\_\_/Integrations.test.tsx:343](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/__tests__/Integrations.test.tsx#L343) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 7 | `TLR-014` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:165](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L165) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 8 | `TLR-014` | [src/test-utils.tsx:67](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/test-utils.tsx#L67) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 9 | `TLUE-001` | [src/pages/admin/adminOrganizationDetail/\_\_tests\_\_/useRequestDeletionDialog.test.tsx:160](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/admin/adminOrganizationDetail/__tests__/useRequestDeletionDialog.test.tsx#L160) | Unresolved argument of @testing-library/user-event#default.type |
| 10 | `TLUE-002` | [src/pages/admin/adminOrganizationDetail/\_\_tests\_\_/useRequestDeletionDialog.test.tsx:160](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/admin/adminOrganizationDetail/__tests__/useRequestDeletionDialog.test.tsx#L160) | Unresolved argument of @testing-library/user-event#default.type |
| 11 | `TLUE-011` | [src/components/designSystem/\_\_tests\_\_/Drawer.test.tsx:246](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/designSystem/__tests__/Drawer.test.tsx#L246) | Unresolved argument of @testing-library/user-event#default.setup |
| 12 | `TLUE-011` | [src/components/dialogs/\_\_tests\_\_/BaseDialog.test.tsx:151](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/BaseDialog.test.tsx#L151) | Unresolved argument of @testing-library/user-event#default.setup |
| 13 | `TLUE-011` | [src/components/dialogs/\_\_tests\_\_/DialogOpeningDialog.test.tsx:306](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/DialogOpeningDialog.test.tsx#L306) | Unresolved argument of @testing-library/user-event#default.setup |
| 14 | `TLUE-011` | [src/components/dialogs/\_\_tests\_\_/FormDialogOpeningDialog.test.tsx:503](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/FormDialogOpeningDialog.test.tsx#L503) | Unresolved argument of @testing-library/user-event#default.setup |
| 15 | `TLUE-011` | [src/components/dialogs/\_\_tests\_\_/PremiumWarningDialog.test.tsx:205](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/PremiumWarningDialog.test.tsx#L205) | Unresolved argument of @testing-library/user-event#default.setup |
| 16 | `TLUE-011` | [src/components/plans/chargeAccordion/\_\_tests\_\_/ChargeFilter.test.tsx:103](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/plans/chargeAccordion/__tests__/ChargeFilter.test.tsx#L103) | Unresolved argument of @testing-library/user-event#default.setup |
| 17 | `TLUE-011` | [src/pages/creditNoteDetails/metadataEditDrawer/\_\_tests\_\_/MetadataEditDrawer.test.tsx:351](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/creditNoteDetails/metadataEditDrawer/__tests__/MetadataEditDrawer.test.tsx#L351) | Unresolved argument of @testing-library/user-event#default.setup |
| 18 | `TLUE-011` | [src/pages/creditNoteDetails/metadataEditDrawer/\_\_tests\_\_/MetadataEditDrawer.test.tsx:409](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/creditNoteDetails/metadataEditDrawer/__tests__/MetadataEditDrawer.test.tsx#L409) | Unresolved argument of @testing-library/user-event#default.setup |
| 19 | `TLUE-011` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:433](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L433) | Unresolved argument of @testing-library/user-event#default.setup |
| 20 | `TLUE-011` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:484](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L484) | Unresolved argument of @testing-library/user-event#default.setup |
| 21 | `TLUE-011` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:175](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L175) | Unresolved argument of @testing-library/user-event#default.setup |
| 22 | `TLUE-011` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:364](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L364) | Unresolved argument of @testing-library/user-event#default.setup |
| 23 | `TLUE-011` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:765](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L765) | Unresolved argument of @testing-library/user-event#default.setup |
| 24 | `TLUE-012` | [packages/ui/src/components/\_\_tests\_\_/combobox.test.tsx:392](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/packages/ui/src/components/__tests__/combobox.test.tsx#L392) | Unresolved argument of @testing-library/user-event#default.setup |
| 25 | `TLUE-023` | [packages/ui/src/components/\_\_tests\_\_/combobox.test.tsx:392](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/packages/ui/src/components/__tests__/combobox.test.tsx#L392) | Unresolved argument of @testing-library/user-event#default.setup |
| 26 | `TLUE-029` | [packages/ui/src/components/\_\_tests\_\_/combobox.test.tsx:392](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/packages/ui/src/components/__tests__/combobox.test.tsx#L392) | Cannot verify @testing-library/user-event#default.setup delay, advanceTimers, applyAccept, autoModify, document, keyboardMap, pointerMap, pointerEventsCheck, sk |
| 27 | `TLUE-030` | [src/components/designSystem/\_\_tests\_\_/Drawer.test.tsx:246](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/designSystem/__tests__/Drawer.test.tsx#L246) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 28 | `TLUE-030` | [src/components/dialogs/\_\_tests\_\_/BaseDialog.test.tsx:151](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/BaseDialog.test.tsx#L151) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 29 | `TLUE-030` | [src/components/dialogs/\_\_tests\_\_/DialogOpeningDialog.test.tsx:306](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/DialogOpeningDialog.test.tsx#L306) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 30 | `TLUE-030` | [src/components/dialogs/\_\_tests\_\_/FormDialogOpeningDialog.test.tsx:503](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/FormDialogOpeningDialog.test.tsx#L503) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 31 | `TLUE-030` | [src/components/dialogs/\_\_tests\_\_/PremiumWarningDialog.test.tsx:205](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/dialogs/__tests__/PremiumWarningDialog.test.tsx#L205) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 32 | `TLUE-030` | [src/components/plans/chargeAccordion/\_\_tests\_\_/ChargeFilter.test.tsx:103](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/plans/chargeAccordion/__tests__/ChargeFilter.test.tsx#L103) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 33 | `TLUE-030` | [src/pages/creditNoteDetails/metadataEditDrawer/\_\_tests\_\_/MetadataEditDrawer.test.tsx:351](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/creditNoteDetails/metadataEditDrawer/__tests__/MetadataEditDrawer.test.tsx#L351) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 34 | `TLUE-030` | [src/pages/creditNoteDetails/metadataEditDrawer/\_\_tests\_\_/MetadataEditDrawer.test.tsx:409](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/creditNoteDetails/metadataEditDrawer/__tests__/MetadataEditDrawer.test.tsx#L409) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 35 | `TLUE-030` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:433](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L433) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 36 | `TLUE-030` | [src/pages/settings/teamAndSecurity/authentication/\_\_tests\_\_/Authentication.test.tsx:484](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/authentication/__tests__/Authentication.test.tsx#L484) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 37 | `TLUE-030` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:175](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L175) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 38 | `TLUE-030` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:364](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L364) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 39 | `TLUE-030` | [src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/\_\_tests\_\_/RolePermissionsForm.test.tsx:765](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/pages/settings/teamAndSecurity/roles/common/rolePermissionsForm/__tests__/RolePermissionsForm.test.tsx#L765) | Cannot verify @testing-library/user-event#default.setup ctrlKey, shiftKey, altKey, metaKey, skipHover, skipClick, delay, advanceTimers, applyAccept, autoModify, |
| 40 | `TQ-FORM-006` | [src/hooks/forms/useAppform.ts:20](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/hooks/forms/useAppform.ts#L20) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 41 | `YUP-002` | [src/components/creditNote/useCreditNoteFormCalculation.ts:223](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/components/creditNote/useCreditNoteFormCalculation.ts#L223) | Unresolved argument of yup#array |
| 42 | `YUP-002` | [src/formValidation/feesSchema.ts:51](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/formValidation/feesSchema.ts#L51) | Unresolved argument of yup#array |
| 43 | `YUP-002` | [src/formValidation/metadataSchema.ts:18](https://github.com/getlago/lago-front/blob/a006d245b70dcff050e5d8207bd274e9f7a8caa4/src/formValidation/metadataSchema.ts#L18) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.15 | 0 | 12,628 | 31 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 12,257 | 8 | 263 |
| `react` | 18.3.1 | 0 | 0 | 0 | 2,144 |
| `zod` | 4.6.7 | 0 | 1,028 | 0 | 1 |
| `@tanstack/react-form` | 1.33.6 | 284 | 354 | 1 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 180 |
| `yup` | 1.7.1 | 0 | 3 | 3 | 3 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 7 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 6 |
| `@tanstack/react-table` | 9.3.1 | 0 | 3 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 3 |
| `react-router` | 7.18.7 | 0 | 0 | 0 | 1 |
| **Total** | | **284** | **26,273** | **43** | **2,608** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 67 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 67 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 15 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 15 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 15 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 25 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 7 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 34 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 28 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 3 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 118 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 3 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 4 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 0 | 4 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 23 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 362 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 468 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1,058 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 0 | 0 | 5 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 5 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 6 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 794 | 0 | 263 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1,768 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 33 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,053 | 4 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,768 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3,058 | 0 | 0 |
| [`TLR-010`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 954 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,053 | 4 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1,768 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1,141 | 1 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 212 | 1 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 44 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 929 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 260 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 2,235 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1,559 | 13 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 381 | 1 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 105 | 0 | 0 |
| [`TLUE-014`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | 0 | 4 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 2 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 7 | 0 | 0 |
| [`TLUE-018`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19) | 0 | 2 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 38 | 0 | 0 |
| [`TLUE-021`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11) | 0 | 6 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 77 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 381 | 1 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 2 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 7 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1,549 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1,549 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 381 | 1 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 1,710 | 13 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 35 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 173 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 173 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 284 | 0 | 0 | 0 |
| [`TQ-TABLE-004`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/createTableHook.tsx#L704-L723) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 3 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 3 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 14 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 214 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 64 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 66 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 653 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.15.0 (rules cover 17.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-router` 7.18.7 (rules cover 8.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.8 (rules cover 8.x).
- **No rule pack.** 138 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@base-ui/react`, `@ebay/nice-modal-react`, `@emotion/react`, `@emotion/styled`, `@eslint/compat`, `@eslint/js`, `@fontsource/ibm-plex-mono`, `@fontsource/inter`, `@fragaria/address-formatter`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-react-apollo`, `@llm-ui/code`, `@llm-ui/markdown`, `@llm-ui/react`, `@mui/material`, `@mui/x-date-pickers`, `@nangohq/frontend`, `@parcel/watcher`, `@rails/actioncable`, `@sentry/react`, `@sentry/vite-plugin`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/react-vite`, `@superset-ui/embedded-sdk`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tiptap/core`, `@tiptap/extension-blockquote`, `@tiptap/extension-bullet-list`, `@tiptap/extension-code-block`, `@tiptap/extension-color`, `@tiptap/extension-heading`, `@tiptap/extension-highlight`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-mention`, `@tiptap/extension-ordered-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@trivago/prettier-plugin-sort-imports`, `@types/apollo-upload-client`, `@types/istanbul-lib-coverage`, `@types/jest`, `@types/lodash`, `@types/luxon`, `@types/node`, `@types/prismjs`, `@types/rails__actioncable`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@vitejs/plugin-react-swc`, `ace-builds`, `apollo-link-timeout`, `apollo-upload-client`, `apollo3-cache-persist`, `autoprefixer`, `babel-jest`, `baseline-browser-mapping`, `class-variance-authority`, `cssnano`, `cypress`, `cypress-on-fix`, `cypress-split`, `cypress-vite`, `decimal.js`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-tailwindcss`, `formik`, `gettext-extractor`, `glob`, `globals`, `html-react-parser`, `husky`, `istanbul-lib-coverage`, `istanbul-lib-source-maps`, `jest`, `jest-environment-jsdom`, `jest-junit`, `lago-expression`, `localforage`, `lodash`, `lodash-es`, `lucide-react`, `luxon`, `npm-run-all2`, `postcss`, `postcss-preset-env`, `prettier`, `prettier-plugin-tailwindcss`, `prismjs`, `react-ace`, `react-markdown`, `react-resizable-panels`, `recharts`, `remark-gfm`, `sanitize-html`, `shiki`, `storybook`, `tailwind-merge`, `tippy.js`, `tiptap-markdown`, `typescript`, `typescript-eslint`, `vite-plugin-html`, `vite-plugin-istanbul`, `vite-plugin-svgr`, `vite-plugin-wasm`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/getlago/lago-front.git
cd lago-front
git checkout a006d245b70dcff050e5d8207bd274e9f7a8caa4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
