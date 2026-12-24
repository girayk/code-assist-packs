# NickyMeuleman/brood

The scan reported 20 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [NickyMeuleman/brood](https://github.com/NickyMeuleman/brood) |
| Commit | [`ebd3d9a`](https://github.com/NickyMeuleman/brood/tree/ebd3d9abd3f12eaa55079a9943617d4794bd139a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 114 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 269 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 20 | Code Assist found that the code breaks the rule |
| Passed | 213 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **269** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NickyMeuleman__brood.csv](NickyMeuleman__brood.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 20 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.28.0 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 20 places</summary>

- [src/components/MoneyField.tsx:36](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/components/MoneyField.tsx#L36)
- [src/features/listings/add.tsx:84](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/listings/add.tsx#L84)
- [src/features/listings/add.tsx:85](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/listings/add.tsx#L85)
- [src/features/listings/add.tsx:86](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/listings/add.tsx#L86)
- [src/features/listings/add.tsx:87](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/listings/add.tsx#L87)
- [src/features/trade/BuyPage.tsx:50](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L50)
- [src/features/trade/BuyPage.tsx:51](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L51)
- [src/features/trade/BuyPage.tsx:52](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L52)
- [src/features/trade/BuyPage.tsx:53](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L53)
- [src/features/trade/BuyPage.tsx:54](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L54)
- [src/features/trade/BuyPage.tsx:55](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L55)
- [src/features/trade/BuyPage.tsx:56](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/BuyPage.tsx#L56)
- [src/features/trade/SellPage.tsx:53](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L53)
- [src/features/trade/SellPage.tsx:54](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L54)
- [src/features/trade/SellPage.tsx:55](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L55)
- [src/features/trade/SellPage.tsx:56](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L56)
- [src/features/trade/SellPage.tsx:57](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L57)
- [src/features/trade/SellPage.tsx:58](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L58)
- [src/features/trade/SellPage.tsx:59](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/trade/SellPage.tsx#L59)
- [src/hooks/use-field-hint.ts:68](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-field-hint.ts#L68)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 27 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/DateTimeField.tsx:31](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/components/DateTimeField.tsx#L31) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/DateTimeField.tsx:72](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/components/DateTimeField.tsx#L72) | Unresolved argument of date-fns#format |
| 3 | `REACT-DOM-001` | [src/main.tsx:46](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/main.tsx#L46) | Unresolved argument of react-dom/client#default.createRoot |
| 4 | `TQ-FORM-006` | [src/hooks/form.tsx:15](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/form.tsx#L15) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 5 | `TQ-QUERY-006` | [src/features/holdings/PortfolioChart.tsx:56](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/features/holdings/PortfolioChart.tsx#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/hooks/use-broker-fee.ts:15](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-broker-fee.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/hooks/use-brokers.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-brokers.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/hooks/use-currencies.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-currencies.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/hooks/use-fx.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-fx.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/hooks/use-held-positions.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-held-positions.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/hooks/use-holdings.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-holdings.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/hooks/use-instrument-lookup.ts:8](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-instrument-lookup.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [src/hooks/use-listing-candidates.ts:8](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-listing-candidates.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [src/hooks/use-listing-meta.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-listing-meta.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [src/hooks/use-listings.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-listings.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/hooks/use-mics.ts:6](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-mics.ts#L6) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/hooks/use-price.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-price.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/hooks/use-sell-preview.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-sell-preview.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-012` | [src/hooks/use-fx.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-fx.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [src/hooks/use-held-positions.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-held-positions.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [src/hooks/use-instrument-lookup.ts:8](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-instrument-lookup.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/hooks/use-listing-candidates.ts:8](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-listing-candidates.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/hooks/use-listing-meta.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-listing-meta.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/hooks/use-price.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-price.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [src/hooks/use-sell-preview.ts:7](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/hooks/use-sell-preview.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-ROUTER-004` | [src/main.tsx:11](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/main.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 27 | `TQ-ROUTER-005` | [src/main.tsx:51](https://github.com/NickyMeuleman/brood/blob/ebd3d9abd3f12eaa55079a9943617d4794bd139a/src/main.tsx#L51) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.20 | 0 | 114 | 21 | 0 |
| `react` | 19.2.4 | 0 | 59 | 0 | 0 |
| `@tanstack/react-form` | 1.28.0 | 20 | 5 | 1 | 0 |
| `zod` | 4.6.5 | 0 | 24 | 0 | 0 |
| `@tanstack/react-router` | 1.159.5 | 0 | 7 | 2 | 0 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.11 | 0 | 4 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 3 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **20** | **213** | **27** | **9** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 30 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-007`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 20 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 14 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 7 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 14 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-form-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-table-devtools`, `@tanstack/router-plugin`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-opener`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `cn`, `lucide-react`, `next-themes`, `react-day-picker`, `recharts`, `repomix`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NickyMeuleman/brood.git
cd brood
git checkout ebd3d9abd3f12eaa55079a9943617d4794bd139a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
