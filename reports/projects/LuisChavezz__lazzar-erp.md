# LuisChavezz/lazzar-erp

The scan reported 88 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [LuisChavezz/lazzar-erp](https://github.com/LuisChavezz/lazzar-erp) |
| Commit | [`c32539d`](https://github.com/LuisChavezz/lazzar-erp/tree/c32539d87dfac2334bc9c1f04848dbca2599a0d2) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 3,666 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 20,295 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 88 | Code Assist found that the code breaks the rule |
| Passed | 4,206 | The code follows the rule |
| Open | 1,858 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14,143 | The rule does not concern this place or the installed version |
| **Total** | **20,295** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LuisChavezz__lazzar-erp.csv.gz](LuisChavezz__lazzar-erp.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 88 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.28.5 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 88 places</summary>

- [src/features/absences/hooks/useAbsenceForm.ts:315](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/absences/hooks/useAbsenceForm.ts#L315)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:76](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L76)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:77](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L77)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:78](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L78)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:79](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L79)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:80](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L80)
- [src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx:81](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/accounts-receivable/components/RegisterPendingInvoiceDialog.tsx#L81)
- [src/features/bank-accounts/hooks/useBankAccountForm.ts:187](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/bank-accounts/hooks/useBankAccountForm.ts#L187)
- [src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts:179](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts#L179)
- [src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts:183](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts#L183)
- [src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts:187](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/bank-reconciliations/hooks/usePrepararConciliacionForm.ts#L187)
- [src/features/bom/components/BomStep2.tsx:62](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/bom/components/BomStep2.tsx#L62)
- [src/features/collections/components/CreateCobroForm.tsx:123](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/components/CreateCobroForm.tsx#L123)
- [src/features/collections/components/CreateCobroForm.tsx:124](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/components/CreateCobroForm.tsx#L124)
- [src/features/collections/components/CreateCobroForm.tsx:125](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/components/CreateCobroForm.tsx#L125)
- [src/features/collections/hooks/useCreateCobroForm.ts:496](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/hooks/useCreateCobroForm.ts#L496)
- [src/features/collections/hooks/useCreateCobroForm.ts:497](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/hooks/useCreateCobroForm.ts#L497)
- [src/features/collections/hooks/useCreateCobroForm.ts:500](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/hooks/useCreateCobroForm.ts#L500)
- [src/features/collections/hooks/useCreateCobroForm.ts:502](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/hooks/useCreateCobroForm.ts#L502)
- [src/features/collections/hooks/useCreateCobroForm.ts:542](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/collections/hooks/useCreateCobroForm.ts#L542)
- [src/features/corte-manga/hooks/useCorteMangaStep1Form.ts:104](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/corte-manga/hooks/useCorteMangaStep1Form.ts#L104)
- [src/features/credit-notes/components/CreditNoteForm.tsx:132](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L132)
- [src/features/credit-notes/components/CreditNoteForm.tsx:133](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L133)
- [src/features/credit-notes/components/CreditNoteForm.tsx:134](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L134)
- [src/features/credit-notes/components/CreditNoteForm.tsx:135](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L135)
- [src/features/credit-notes/components/CreditNoteForm.tsx:136](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L136)
- [src/features/credit-notes/components/CreditNoteForm.tsx:137](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L137)
- [src/features/credit-notes/components/CreditNoteForm.tsx:138](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L138)
- [src/features/credit-notes/components/CreditNoteForm.tsx:139](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L139)
- [src/features/credit-notes/components/CreditNoteForm.tsx:145](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/credit-notes/components/CreditNoteForm.tsx#L145)
- [src/features/customers/components/CustomerForm.tsx:114](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/customers/components/CustomerForm.tsx#L114)
- [src/features/customers/components/CustomerForm.tsx:115](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/customers/components/CustomerForm.tsx#L115)
- [src/features/customers/components/CustomerForm.tsx:116](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/customers/components/CustomerForm.tsx#L116)
- [src/features/embroidery/hooks/useEmbroideryStep1Form.ts:106](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/embroidery/hooks/useEmbroideryStep1Form.ts#L106)
- [src/features/google/components/GoogleCalendarEventForm.tsx:28](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/google/components/GoogleCalendarEventForm.tsx#L28)
- [src/features/opportunities/hooks/useOpportunityForm.ts:282](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/opportunities/hooks/useOpportunityForm.ts#L282)
- [src/features/opportunities/hooks/useOpportunityForm.ts:283](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/opportunities/hooks/useOpportunityForm.ts#L283)
- [src/features/orders/hooks/usePedidoMesaControlEditForm.ts:1556](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/orders/hooks/usePedidoMesaControlEditForm.ts#L1556)
- [src/features/orders/hooks/usePedidoProgramacionForm.ts:159](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/orders/hooks/usePedidoProgramacionForm.ts#L159)
- [src/features/payments/components/PaymentForm.tsx:72](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/payments/components/PaymentForm.tsx#L72)
- [src/features/payments/components/PaymentForm.tsx:73](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/payments/components/PaymentForm.tsx#L73)
- [src/features/payroll/hooks/usePayrollForm.ts:399](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/payroll/hooks/usePayrollForm.ts#L399)
- [src/features/payroll/hooks/usePayrollForm.ts:400](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/payroll/hooks/usePayrollForm.ts#L400)
- [src/features/picking/components/PickingWizardStep1.tsx:148](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/picking/components/PickingWizardStep1.tsx#L148)
- [src/features/picking/components/PickingWizardStep1.tsx:149](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/picking/components/PickingWizardStep1.tsx#L149)
- [src/features/picking/components/PickingWizardStep1.tsx:153](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/picking/components/PickingWizardStep1.tsx#L153)
- [src/features/picking/components/PickingWizardStep1.tsx:157](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/picking/components/PickingWizardStep1.tsx#L157)
- [src/features/picking/components/PickingWizardStep1.tsx:161](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/picking/components/PickingWizardStep1.tsx#L161)
- [src/features/polizas/components/PolizaForm.tsx:134](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/polizas/components/PolizaForm.tsx#L134)
- [src/features/polizas/components/PolizaForm.tsx:137](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/src/features/polizas/components/PolizaForm.tsx#L137)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 728 | It depends on a condition that the source does not settle. |
| No separate reason recorded | 710 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 244 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 151 | Another function builds it. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **1,858** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/LuisChavezz/lazzar-erp/blob/c32539d87dfac2334bc9c1f04848dbca2599a0d2/next.config.ts#L1))

To see all 1,858 open checks, filter [LuisChavezz__lazzar-erp.csv.gz](LuisChavezz__lazzar-erp.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 56 | 1,648 | 14,128 |
| `react` | 19.2.3 | 0 | 1,301 | 9 | 0 |
| `@tanstack/react-query` | 5.90.20 | 0 | 947 | 135 | 0 |
| `zod` | 4.6.7 | 0 | 945 | 2 | 2 |
| `axios` | 1.20.0 | 0 | 596 | 0 | 4 |
| `@tanstack/react-form` | 1.28.5 | 88 | 335 | 38 | 0 |
| `date-fns` | 4.1.0 | 0 | 8 | 24 | 0 |
| `zustand` | 5.0.11 | 0 | 13 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 9 |
| `next-auth` | 4.24.15 | 0 | 5 | 2 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **88** | **4,206** | **1,858** | **14,143** |

<details>
<summary>Results by rule (93 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 588 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 8 | 15 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 8 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 364 | 6,865 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 124 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 364 | 6,865 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 256 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 128 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 102 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 7 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 55 | 31 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 129 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 228 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 5 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 136 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 127 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 4 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 125 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 11 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 27 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 13 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 14 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 244 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 219 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 623 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 14 | 3 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 81 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 81 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 88 | 0 | 0 | 0 |
| [`TQ-FORM-015`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L2799-L2834) | 0 | 0 | 8 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 173 | 30 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 271 | 18 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-004`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/usePrefetchQuery.tsx#L38-L55) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 14 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 25 | 32 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 23 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 20 | 22 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 132 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 52 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 269 | 20 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 53 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 52 | 4 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 7 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 1 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 10 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 10 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 145 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 43 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 40 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 687 | 1 | 2 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/react`, `@faker-js/faker`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/react`, `@fullcalendar/timegrid`, `@playwright/test`, `@radix-ui/themes`, `@react-email/components`, `@react-email/render`, `@react-email/tailwind`, `@react-pdf/renderer`, `@tailwindcss/postcss`, `@tanstack/eslint-plugin-query`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/speed-insights`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-next`, `lucide-react`, `radix-ui`, `react-color-palette`, `react-hot-toast`, `react-number-format`, `react-qr-code`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LuisChavezz/lazzar-erp.git
cd lazzar-erp
git checkout c32539d87dfac2334bc9c1f04848dbca2599a0d2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
