# ThePawject/animal-registry-frontend

The scan reported 15 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [ThePawject/animal-registry-frontend](https://github.com/ThePawject/animal-registry-frontend) |
| Commit | [`8c366a6`](https://github.com/ThePawject/animal-registry-frontend/tree/8c366a671e0e7ba0457eee37fa765d14e853278e) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 196 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 427 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 15 | Code Assist found that the code breaks the rule |
| Passed | 337 | The code follows the rule |
| Open | 42 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **427** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThePawject__animal-registry-frontend.csv](ThePawject__animal-registry-frontend.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 15 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 15 places</summary>

- [src/components/AddAnimalForm.tsx:196](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L196)
- [src/components/AddAnimalForm.tsx:197](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L197)
- [src/components/AddAnimalForm.tsx:201](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L201)
- [src/components/AddAnimalForm.tsx:202](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L202)
- [src/components/FormComponents.tsx:54](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/FormComponents.tsx#L54)
- [src/components/FormComponents.tsx:89](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/FormComponents.tsx#L89)
- [src/components/FormComponents.tsx:120](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/FormComponents.tsx#L120)
- [src/components/FormComponents.tsx:157](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/FormComponents.tsx#L157)
- [src/components/FormComponents.tsx:177](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/FormComponents.tsx#L177)
- [src/components/tabs/AnimalEditTab.tsx:258](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L258)
- [src/components/tabs/AnimalEditTab.tsx:259](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L259)
- [src/components/tabs/AnimalEditTab.tsx:263](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L263)
- [src/components/tabs/AnimalEditTab.tsx:305](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L305)
- [src/components/tabs/AnimalEditTab.tsx:311](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L311)
- [src/components/tabs/AnimalEditTab.tsx:312](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L312)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **42** | |

<details>
<summary>All 42 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-006` | [src/hooks/Form.ts:11](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/hooks/Form.ts#L11) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 2 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:231](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L231) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 3 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:627](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L627) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 4 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:641](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L641) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 5 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:644](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L644) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 6 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:685](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L685) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 7 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:687](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L687) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 8 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:690](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L690) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 9 | `TQ-FORM-016` | [src/components/AddAnimalForm.tsx:696](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/AddAnimalForm.tsx#L696) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 10 | `TQ-FORM-016` | [src/components/modals/VaccinationModal.tsx:202](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/modals/VaccinationModal.tsx#L202) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 11 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:294](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L294) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 12 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:741](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L741) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 13 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:745](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L745) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 14 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:747](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L747) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 15 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:751](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L751) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 16 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:769](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L769) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 17 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:775](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L775) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 18 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:779](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L779) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 19 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:813](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L813) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 20 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:820](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L820) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 21 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:823](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L823) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 22 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:837](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L837) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 23 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:838](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L838) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 24 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:840](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L840) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 25 | `TQ-FORM-016` | [src/components/tabs/AnimalEditTab.tsx:841](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/tabs/AnimalEditTab.tsx#L841) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 26 | `TQ-QUERY-002` | [src/integrations/tanstack-query/root-provider.tsx:18](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/integrations/tanstack-query/root-provider.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-006` | [src/api/animals/queries.ts:33](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/animals/queries.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/api/animals/queries.ts:43](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/animals/queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/api/features/queries.ts:10](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/features/queries.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [src/api/municipalities/queries.ts:20](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/municipalities/queries.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [src/api/vaccinations/queries.ts:19](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/vaccinations/queries.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [src/api/vaccinations/queries.ts:30](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/vaccinations/queries.ts#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [src/routes/\_app/animal.$animalId/events/index.tsx:16](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/routes/_app/animal.%24animalId/events/index.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [src/routes/\_app/animal.$animalId/medical-records/index.tsx:19](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/routes/_app/animal.%24animalId/medical-records/index.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [src/routes/\_app/animal.$animalId/vaccinations/index.tsx:17](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/routes/_app/animal.%24animalId/vaccinations/index.tsx#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-012` | [src/api/animals/queries.ts:33](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/animals/queries.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/api/municipalities/queries.ts:20](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/municipalities/queries.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/api/vaccinations/queries.ts:19](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/vaccinations/queries.ts#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [src/api/vaccinations/queries.ts:30](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/api/vaccinations/queries.ts#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-ROUTER-004` | [src/router.tsx:12](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/router.tsx#L12) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 41 | `TQ-ROUTER-005` | [src/components/RouterWithAuth.tsx:17](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/RouterWithAuth.tsx#L17) | Cannot verify @tanstack/react-router#RouterProvider router |
| 42 | `VITEST-002` | [src/components/Breadcrumbs.test.tsx:23](https://github.com/ThePawject/animal-registry-frontend/blob/8c366a671e0e7ba0457eee37fa765d14e853278e/src/components/Breadcrumbs.test.tsx#L23) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.104.1 | 0 | 109 | 14 | 0 |
| `@tanstack/react-form` | 1.33.5 | 15 | 39 | 25 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 51 | 0 | 16 |
| `react` | 19.3.0 | 0 | 60 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 36 | 0 | 1 |
| `@tanstack/react-router` | 1.170.41 | 0 | 30 | 2 | 0 |
| `vitest` | 5.0.3 | 0 | 11 | 1 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 10 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **15** | **337** | **42** | **33** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 34 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 34 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 6 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 10 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 6 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 10 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 6 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 15 | 0 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 19 | 24 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 33 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 5 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 33 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-006`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 21 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 1 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `vite` 7.3.7 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth0/auth0-react`, `@base-ui/react`, `@cloudflare/vite-plugin`, `@content-collections/core`, `@content-collections/vite`, `@faker-js/faker`, `@playwright/test`, `@radix-ui/react-checkbox`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/eslint-config`, `@tanstack/react-devtools`, `@tanstack/react-pacer`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@tanstack/store`, `@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `embla-carousel-autoplay`, `embla-carousel-react`, `eslint`, `framer-motion`, `jsdom`, `lucide-react`, `marked`, `pdfjs-dist`, `prettier`, `radix-ui`, `streamdown`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vite-tsconfig-paths`, `web-vitals`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThePawject/animal-registry-frontend.git
cd animal-registry-frontend
git checkout 8c366a671e0e7ba0457eee37fa765d14e853278e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
