# Rules for @tanstack/react-form

This page shows the evidence for each of the 17 rules for `@tanstack/react-form`. The rules were reviewed for release 1.33.6. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 10 |
| Catches known mistakes, no decision in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TQ-FORM-001`](#tq-form-001) | Warning | Catches known mistakes, decides in real code | 675 | 2 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-002`](#tq-form-002) | Error | Catches known mistakes, decides in real code | 44 | 0 | 0 | 0 | 0 | 10 of 10 |
| [`TQ-FORM-003`](#tq-form-003) | Error | Catches known mistakes, no decision in real code | 0 | 44 | 0 | 0 | 0 | 15 of 15 |
| [`TQ-FORM-004`](#tq-form-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`TQ-FORM-005`](#tq-form-005) | Warning | Catches known mistakes, decides in real code | 51 | 2 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-006`](#tq-form-006) | Warning | Catches known mistakes, no decision in real code | 0 | 53 | 0 | 0 | 0 | 20 of 20 |
| [`TQ-FORM-007`](#tq-form-007) | Warning | Catches known mistakes, decides in real code | 43 | 0 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-008`](#tq-form-008) | Error | Catches known mistakes, no decision in real code | 0 | 3 | 0 | 0 | 0 | 10 of 10 |
| [`TQ-FORM-009`](#tq-form-009) | Warning | Catches known mistakes, decides in real code | 646 | 31 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-010`](#tq-form-010) | Warning | Catches known mistakes, decides in real code | 252 | 4 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-011`](#tq-form-011) | Warning | Catches known mistakes, decides in real code | 250 | 6 | 0 | 0 | 0 | 10 of 10 |
| [`TQ-FORM-012`](#tq-form-012) | Warning | Catches known mistakes, decides in real code | 44 | 0 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-013`](#tq-form-013) | Warning | Catches known mistakes, decides in real code | 50 | 3 | 0 | 0 | 0 | 5 of 5 |
| [`TQ-FORM-014`](#tq-form-014) | Warning | Confirmed in real code | 0 | 0 | 776 | 0 | 0 | 4 of 4 |
| [`TQ-FORM-015`](#tq-form-015) | Warning | Catches known mistakes, no decision in real code | 0 | 13 | 0 | 0 | 0 | 25 of 25 |
| [`TQ-FORM-016`](#tq-form-016) | Warning | Catches known mistakes, decides in real code | 445 | 175 | 0 | 0 | 0 | 15 of 15 |
| [`TQ-FORM-017`](#tq-form-017) | Warning | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 10 of 10 |

## TQ-FORM-001

useForm accepts an optional form options object. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 675 checks passed and 2 stayed open. The rule reached a decision in 62 repositories.
- **New projects:** 20 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-002

useField() reads form and name from its argument and throws a TypeError when the argument is not an options object. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L167-L175))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 44 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 10 of 10 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 2 of 2, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 2 of 2, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 2 of 2).

## TQ-FORM-003

useField() throws while rendering when form or name is missing. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FieldApi.ts#L738-L741))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 44 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 3 of 3, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 3 of 3, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 3 of 3).

## TQ-FORM-004

The imported Field component passes its props to useField() and throws while rendering when form or name is missing. form.Field supplies form itself. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L645-L705))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 3 of 3, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 3 of 3, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 3 of 3).

## TQ-FORM-005

createFormHook requires one options object. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 51 checks passed and 2 stayed open. The rule reached a decision in 50 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-006

createFormHook requires fieldContext, formContext, fieldComponents and formComponents. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 53 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 4 of 4, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 4 of 4, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 4 of 4, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 4 of 4).

## TQ-FORM-007

formOptions expects a form options object. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/formOptions.ts#L23-L72))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 43 checks passed and 0 stayed open. The rule reached a decision in 10 repositories.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-008

makePathArray() takes a string field path or an array of path segments; any other argument throws "Path must be a string." ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/utils.ts#L155-L162))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 3 stayed open. The rule reached no decision.
- **Known mistakes:** 10 of 10 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 2 of 2, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 2 of 2, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 2 of 2).

## TQ-FORM-009

FormOptions only declares defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, validationLogic, listeners, onSubmit, onSubmitInvalid and transform; any other key is ignored. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 646 checks passed and 31 stayed open. The rule reached a decision in 57 repositories.
- **New projects:** 20 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-010

revalidateLogic() destructures only mode and modeAfterSubmission; any other option key is silently ignored. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 252 checks passed and 4 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-011

revalidateLogic() mode and modeAfterSubmission accept only 'change', 'blur' or 'submit'; any other value never matches the event type the logic compares against. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 250 checks passed and 6 stayed open. The rule reached a decision in 14 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 10 of 10 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 2 of 2, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 2 of 2, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 2 of 2).

## TQ-FORM-012

Field options accept mode 'value' (default) or 'array'; the array mode is what switches a field to length-only reactivity for array fields. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/types.ts#L13-L15))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 44 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-013

createFormHook() destructures only fieldComponents, fieldContext, formContext and formComponents from its options object; extra keys are ignored. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 50 checks passed and 3 stayed open. The rule reached a decision in 49 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 5 of 5 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).

## TQ-FORM-014

useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31))

- **Verdict:** Confirmed in real code.
- **Applies from** release 1.33.0 on.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 27 repositories.
- **Findings:** 776 right.
- **Corrected:** with v2026.12.24, 292 findings were wrong. Now it is 0.
- **Known mistakes:** 4 of 4 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 1 of 1, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 1 of 1, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 1 of 1, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 1 of 1).
- **Not counted:** 1 try, because the rule starts with release 1.33.0.

## TQ-FORM-015

The form-level array helpers take the field name first and a numeric index second; a missing or non-numeric index splices the wrong entry or removes nothing. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L2799-L2834))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 13 stayed open. The rule reached no decision.
- **Known mistakes:** 25 of 25 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 5 of 5, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 5 of 5, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 5 of 5, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 5 of 5, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 5 of 5).

## TQ-FORM-016

The update-options object of setFieldValue/pushFieldValue/removeFieldValue only reads dontUpdateMeta, dontValidate and dontRunListeners; any other key is ignored. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 445 checks passed and 175 stayed open. The rule reached a decision in 26 repositories.
- **Known mistakes:** 15 of 15 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 3 of 3, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 3 of 3, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 3 of 3, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 3 of 3).

## TQ-FORM-017

swapFieldValues and moveFieldValues take two numeric indices after the field name; a missing or non-numeric second index swaps or moves against the wrong slot. ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L2839-L2898))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 10 of 10 caught ([alextheman231/components](https://github.com/alextheman231/components/tree/53b771fa97b9066c098873aba28b031e24643103) with release 1.33.6: 2 of 2, [idoleg/blog-example](https://github.com/idoleg/blog-example/tree/749af7ae67052c1d408bdb4fa1b508a646e5ef2c) with release 1.33.6: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.9.0: 2 of 2, [tgdrive/teldrive](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) with release 1.33.5: 2 of 2, [significa/foundations](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) with release 1.33.5: 2 of 2).

Every finding with its verdict is listed in [tanstack-react-form.csv](tanstack-react-form.csv).

[All rules](../rules.md)
