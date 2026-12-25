# Rules for react-hook-form

This page shows the evidence for each of the 12 rules for `react-hook-form`. The rules were reviewed for release 7.93.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 12 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`RHF-001`](#rhf-001) | Error | Catches known mistakes, decides in real code | 1,836 | 104 | 0 | 0 | 0 | 9 of 9 |
| [`RHF-002`](#rhf-002) | Error | Catches known mistakes, decides in real code | 112 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-003`](#rhf-003) | Error | Catches known mistakes, decides in real code | 151 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-004`](#rhf-004) | Warning | Catches known mistakes, decides in real code | 72 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`RHF-005`](#rhf-005) | Warning | Catches known mistakes, decides in real code | 1,787 | 77 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-006`](#rhf-006) | Warning | Catches known mistakes, decides in real code | 1,796 | 68 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-007`](#rhf-007) | Warning | Catches known mistakes, decides in real code | 1,796 | 68 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-008`](#rhf-008) | Warning | Catches known mistakes, decides in real code | 1,797 | 67 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-009`](#rhf-009) | Warning | Catches known mistakes, decides in real code | 1,784 | 80 | 0 | 0 | 0 | 30 of 30 |
| [`RHF-010`](#rhf-010) | Error | Catches known mistakes, decides in real code | 1,523 | 417 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-011`](#rhf-011) | Warning | Catches known mistakes, decides in real code | 123 | 28 | 0 | 0 | 0 | 6 of 6 |
| [`RHF-012`](#rhf-012) | Error | Catches known mistakes, decides in real code | 36 | 76 | 0 | 0 | 0 | 9 of 9 |

## RHF-001

Controller requires a render prop that returns the controlled element. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,836 checks passed and 104 stayed open. The rule reached a decision in 62 repositories.
- **New projects:** 73 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 3 of 3, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 3 of 3).

## RHF-002

useController() requires a props object. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 112 checks passed and 0 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-003

useFieldArray() requires a props object. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 151 checks passed and 0 stayed open. The rule reached a decision in 46 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-004

The declared Node.js range must overlap the range supported by this release of react-hook-form. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 72 checks passed and 0 stayed open. The rule reached a decision in 68 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 1 of 1, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 1 of 1, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 1 of 1).

## RHF-005

useForm({ mode }) must be one of the five keys of VALIDATION_MODE: 'onSubmit' (default), 'onBlur', 'onChange', 'onTouched' or 'all'. Any other string is outside FormMode; the validation flags derived from it never match, so validation silently happens only on submit. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,787 checks passed and 77 stayed open. The rule reached a decision in 141 repositories.
- **New projects:** 211 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-006

useForm({ reValidateMode }) is typed Exclude&lt;Mode, 'onTouched' \| 'all'>, so only 'onChange' (default), 'onBlur' and 'onSubmit' are valid re-validation triggers after a failed submit. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,796 checks passed and 68 stayed open. The rule reached a decision in 144 repositories.
- **New projects:** 211 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-007

useForm({ criteriaMode }) is CriteriaMode = 'firstError' \| 'all'. Any other value behaves like 'firstError': only the first failing rule of a field is reported and errors[name].types is missing. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,796 checks passed and 68 stayed open. The rule reached a decision in 144 repositories.
- **New projects:** 211 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-008

useForm(options) only reads the UseFormProps keys; an unknown option such as defaultNames, resolverOptions or shouldValidate is ignored at runtime, so the intended behaviour never takes effect. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,797 checks passed and 67 stayed open. The rule reached a decision in 145 repositories.
- **New projects:** 211 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-009

disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation and progressive are boolean options of UseFormProps; a truthy non-boolean literal such as the string 'false' is read as true by the option logic. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,784 checks passed and 80 stayed open. The rule reached a decision in 144 repositories.
- **New projects:** 211 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 10 of 10, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 10 of 10, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 10 of 10).

## RHF-010

&lt;Controller> requires a string name. useController splits the name while it renders, so a missing name throws TypeError: Cannot read properties of undefined (reading 'split'). ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,523 checks passed and 417 stayed open. The rule reached a decision in 54 repositories.
- **New projects:** 43 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-011

useFieldArray({ name, control? }) requires name (FieldArrayPath) to locate the array in the form values. Without it the hook still runs, but the rows are stored and submitted under the key "undefined" and the intended array never changes. ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 123 checks passed and 28 stayed open. The rule reached a decision in 42 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 2 of 2, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 2 of 2).

## RHF-012

useController({ name, control?, rules?, defaultValue? }) requires a string name. The hook splits the name while it renders, so a missing name throws TypeError: Cannot read properties of undefined (reading 'split'). ([source](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 36 checks passed and 76 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 7.53.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 7.57.0: 3 of 3, [jhaals/yopass](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) with release 7.94.0: 3 of 3).

[All rules](../rules.md)
