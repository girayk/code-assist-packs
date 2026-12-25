# SGI-Ingenieria/Acad-IA

The scan reported 72 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [SGI-Ingenieria/Acad-IA](https://github.com/SGI-Ingenieria/Acad-IA) |
| Commit | [`bbf96ac`](https://github.com/SGI-Ingenieria/Acad-IA/tree/bbf96ac79c01e6e1d6787318cfe929ea9c159e44) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 681 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,632 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 72 | Code Assist found that the code breaks the rule |
| Passed | 2,176 | The code follows the rule |
| Open | 378 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **2,632** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SGI-Ingenieria__Acad-IA.csv](SGI-Ingenieria__Acad-IA.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 69 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.2 |
| Review | Confirmed by a script: 68, Confirmed by reading the code: 1 |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 69 places</summary>

- [src/components/asignaturas/wizard/PasoBasicosClonadoInterno.tsx:20](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoBasicosClonadoInterno.tsx#L20)
- [src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx:56](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L56)
- [src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx:57](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L57)
- [src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx:61](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L61)
- [src/components/asignaturas/wizard/PasoDetallesPanel.tsx:37](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoDetallesPanel.tsx#L37)
- [src/components/asignaturas/wizard/PasoDetallesPanel.tsx:38](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoDetallesPanel.tsx#L38)
- [src/components/asignaturas/wizard/PasoFuenteClonadoInterno.tsx:55](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoFuenteClonadoInterno.tsx#L55)
- [src/components/asignaturas/wizard/PasoResumenCard.tsx:21](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/PasoResumenCard.tsx#L21)
- [src/components/asignaturas/wizard/WizardControls.tsx:71](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/WizardControls.tsx#L71)
- [src/components/asignaturas/wizard/WizardControls.tsx:72](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/asignaturas/wizard/WizardControls.tsx#L72)
- [src/components/planes/wizard/PasoAclaracionesIA.tsx:66](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAclaracionesIA.tsx#L66)
- [src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx:44](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx#L44)
- [src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx:48](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx#L48)
- [src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx:52](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoCarreraForm.tsx#L52)
- [src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx:80](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx#L80)
- [src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx:84](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx#L84)
- [src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx:88](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PasoTipoPlanForm.tsx#L88)
- [src/components/planes/wizard/PasoAmbito/PrefillAmbitoPlan.tsx:38](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PrefillAmbitoPlan.tsx#L38)
- [src/components/planes/wizard/PasoAmbito/PrefillAmbitoPlan.tsx:42](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoAmbito/PrefillAmbitoPlan.tsx#L42)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:428](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L428)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:429](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L429)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:433](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L433)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:437](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L437)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:441](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L441)
- [src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx:445](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoBasicosForm/PasoBasicosForm.tsx#L445)
- [src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx:46](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx#L46)
- [src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx:47](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx#L47)
- [src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx:48](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx#L48)
- [src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx:52](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoDetallesPanel/PasoDetallesPanel.tsx#L52)
- [src/components/planes/wizard/PasoFuenteClonadoInterno.tsx:88](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoFuenteClonadoInterno.tsx#L88)
- [src/components/planes/wizard/PasoResumenCard.tsx:33](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/PasoResumenCard.tsx#L33)
- [src/components/planes/wizard/WizardControls.tsx:104](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/components/planes/wizard/WizardControls.tsx#L104)
- [src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx:71](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx#L71)
- [src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx:72](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx#L72)
- [src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx:76](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/asignaturas/nueva/NuevaAsignaturaModalContainer.tsx#L76)
- [src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx:92](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx#L92)
- [src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx:93](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx#L93)
- [src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx:96](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx#L96)
- [src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx:99](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/NuevaBibliografiaModalContainer.tsx#L99)
- [src/features/bibliografia/nueva/pasos/BibliotecaStep.tsx:47](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BibliotecaStep.tsx#L47)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:119](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L119)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:120](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L120)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:121](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L121)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:122](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L122)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:123](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L123)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:124](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L124)
- [src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx:125](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/BusquedaReferenciasStep.tsx#L125)
- [src/features/bibliografia/nueva/pasos/DatosBasicosManualStep.tsx:25](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/DatosBasicosManualStep.tsx#L25)
- [src/features/bibliografia/nueva/pasos/DatosBasicosManualStep.tsx:29](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/DatosBasicosManualStep.tsx#L29)
- [src/features/bibliografia/nueva/pasos/FormatoYCitasStep.tsx:65](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/src/features/bibliografia/nueva/pasos/FormatoYCitasStep.tsx#L65)

The list of checks contains all of them.

</details>

### 2. Warning: `ZOD-001`, 3 places

| | |
|---|---|
| Rule | `ZOD-001` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988)) |
| Severity | Warning |
| Library | `zod` 4.4.3 |
| Review | Confirmed by reading the code |

**Problem.** The typed record factory takes a key schema and a value schema.

**Fix.** Pass both schemas, using a string key schema to preserve the shorthand behavior.

<details>
<summary>All 3 places</summary>

- [supabase/functions/carbone-io-wrapper/download-report.ts:27](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/supabase/functions/carbone-io-wrapper/download-report.ts#L27)
- [supabase/functions/learning-object-generate/index.ts:248](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/supabase/functions/learning-object-generate/index.ts#L248)
- [supabase/functions/learning-object-generate/index.ts:262](https://github.com/SGI-Ingenieria/Acad-IA/blob/bbf96ac79c01e6e1d6787318cfe929ea9c159e44/supabase/functions/learning-object-generate/index.ts#L262)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 347 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 31 | It is added in a way that the source does not show completely. |
| **Total** | **378** | |

To see all 378 open checks, filter [SGI-Ingenieria__Acad-IA.csv](SGI-Ingenieria__Acad-IA.csv) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.1 | 0 | 799 | 315 | 0 |
| `react` | 19.2.7 | 0 | 813 | 5 | 0 |
| `zod` | 4.4.3 | 3 | 436 | 6 | 0 |
| `@tanstack/react-router` | 1.170.16 | 0 | 103 | 15 | 0 |
| `@tanstack/react-form` | 1.33.2 | 69 | 9 | 1 | 0 |
| `date-fns` | 4.4.0 | 0 | 8 | 20 | 0 |
| `@supabase/supabase-js` | 2.110.1 | 0 | 7 | 14 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.2.7 | 0 | 1 | 2 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.6 | 0 | 0 | 0 | 0 |
| **Total** | | **72** | **2,176** | **378** | **6** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 7 | 10 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 10 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 3 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 151 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 190 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 447 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 7 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 7 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 7 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-007`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 69 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 215 | 10 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 28 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 104 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 24 | 57 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 81 | 28 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 196 | 29 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 81 | 28 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 81 | 28 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 81 | 28 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-007`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 17 | 5 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-012`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteMaskFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 4 | 5 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 55 | 2 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-019`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1589-L1598) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 20 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 3 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 112 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 28 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 40 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 247 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `vite` 7.3.5 (rules cover 8.x), `vitest` 3.2.6 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `openai`, so their rules did not run.
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/functions`, `@dnd-kit/react`, `@gsap/react`, `@playwright/test`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@stepperize/react`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/eslint-config`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/dom`, `@tiptap/extension-character-count`, `@tiptap/extension-link`, `@tiptap/extension-text-align`, `@tiptap/extension-underline`, `@tiptap/extensions`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/bun`, `@types/canvas-confetti`, `@types/color`, `@types/node`, `@types/react`, `@types/react-dom`, `canvas-confetti`, `citeproc`, `class-variance-authority`, `clsx`, `cmdk`, `color`, `driver.js`, `embla-carousel-react`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `fflate`, `gsap`, `html2canvas`, `isomorphic-dompurify`, `jsdom`, `lucide-react`, `motion`, `pptxgenjs`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-day-picker`, `react-markdown`, `remark-gfm`, `shadcn`, `sonner`, `supabase`, `tailwind-merge`, `tus-js-client`, `tw-animate-css`, `typescript`, `use-debounce`, `vaul`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SGI-Ingenieria/Acad-IA.git
cd Acad-IA
git checkout bbf96ac79c01e6e1d6787318cfe929ea9c159e44
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
