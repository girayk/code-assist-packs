# Rules for @testing-library/user-event

This page shows the evidence for each of the 32 rules for `@testing-library/user-event`. The rules were reviewed for release 14.6.15. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 3 |
| Catches known mistakes, decides in real code | 29 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TLUE-001`](#tlue-001) | Warning | Catches known mistakes, decides in real code | 22,293 | 48 | 0 | 0 | 0 | 90 of 90 |
| [`TLUE-002`](#tlue-002) | Error | Catches known mistakes, decides in real code | 2,939 | 12 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-003`](#tlue-003) | Error | Catches known mistakes, decides in real code | 1,378 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-004`](#tlue-004) | Error | Catches known mistakes, decides in real code | 25 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-005`](#tlue-005) | Warning | Catches known mistakes, decides in real code | 143 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-006`](#tlue-006) | Error | Catches known mistakes, decides in real code | 370 | 2 | 0 | 0 | 0 | 21 of 21 |
| [`TLUE-007`](#tlue-007) | Warning | Catches known mistakes, decides in real code | 77 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TLUE-008`](#tlue-008) | Warning | Confirmed in real code | 19,382 | 0 | 8 | 0 | 0 | 81 of 81 |
| [`TLUE-009`](#tlue-009) | Warning | Confirmed in real code | 4,848 | 0 | 1 | 0 | 0 | 63 of 63 |
| [`TLUE-010`](#tlue-010) | Warning | Catches known mistakes, decides in real code | 43,328 | 22 | 0 | 0 | 0 | 144 of 144 |
| [`TLUE-011`](#tlue-011) | Warning | Catches known mistakes, decides in real code | 30,261 | 143 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-012`](#tlue-012) | Error | Catches known mistakes, decides in real code | 6,260 | 143 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-013`](#tlue-013) | Error | Catches known mistakes, decides in real code | 2,610 | 4 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-014`](#tlue-014) | Error | Catches known mistakes, decides in real code | 91 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-015`](#tlue-015) | Warning | Catches known mistakes, decides in real code | 330 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-016`](#tlue-016) | Error | Catches known mistakes, decides in real code | 368 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-017`](#tlue-017) | Error | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-018`](#tlue-018) | Warning | Catches known mistakes, decides in real code | 42 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-019`](#tlue-019) | Warning | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-020`](#tlue-020) | Warning | Catches known mistakes, decides in real code | 465 | 3 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-021`](#tlue-021) | Error | Catches known mistakes, decides in real code | 63 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-022`](#tlue-022) | Error | Catches known mistakes, decides in real code | 1,652 | 14 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-023`](#tlue-023) | Error | Catches known mistakes, decides in real code | 6,260 | 143 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-024`](#tlue-024) | Error | Catches known mistakes, decides in real code | 330 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-025`](#tlue-025) | Error | Catches known mistakes, decides in real code | 368 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-026`](#tlue-026) | Error | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`TLUE-027`](#tlue-027) | Warning | Catches known mistakes, decides in real code | 21,675 | 33 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-028`](#tlue-028) | Warning | Catches known mistakes, decides in real code | 21,675 | 33 | 0 | 0 | 0 | 9 of 9 |
| [`TLUE-029`](#tlue-029) | Warning | Confirmed in real code | 6,257 | 143 | 3 | 0 | 0 | 99 of 99 |
| [`TLUE-030`](#tlue-030) | Warning | Catches known mistakes, decides in real code | 33,444 | 151 | 0 | 0 | 0 | 702 of 702 |
| [`TLUE-031`](#tlue-031) | Warning | Catches known mistakes, decides in real code | 700 | 1 | 0 | 0 | 0 | 117 of 117 |
| [`TLUE-032`](#tlue-032) | Warning | Catches known mistakes, decides in real code | 700 | 0 | 0 | 0 | 0 | 324 of 324 |

## TLUE-001

Direct user-event APIs require the target element (or keyboard text or pointer input) as their first argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22,293 checks passed and 48 stayed open. The rule reached a decision in 103 repositories.
- **New projects:** 1,148 decisions, no findings.
- **Known mistakes:** 90 of 90 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 30 of 30, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 30 of 30, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 30 of 30).

## TLUE-002

userEvent.type() rejects with a TypeError without a text to type. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,939 checks passed and 12 stayed open. The rule reached a decision in 68 repositories.
- **New projects:** 130 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-003

userEvent.keyboard() rejects with a TypeError without keyboard text. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,378 checks passed and 1 stayed open. The rule reached a decision in 41 repositories.
- **New projects:** 31 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-004

userEvent.pointer() rejects with a TypeError without pointer input. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25 checks passed and 0 stayed open. The rule reached a decision in 9 repositories.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-005

userEvent.upload() requires a file or an array of files as its second argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 143 checks passed and 0 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-006

selectOptions() and deselectOptions() reject without a value, because no option matches undefined. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 370 checks passed and 2 stayed open. The rule reached a decision in 21 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 21 of 21 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 7 of 7, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 7 of 7, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 7 of 7).

## TLUE-007

The consumer Node.js engine declaration must overlap the range supported by @testing-library/user-event. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 77 checks passed and 0 stayed open. The rule reached a decision in 73 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 1 of 1, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 1 of 1).

## TLUE-008

Direct user-event APIs return a Promise, so an unawaited statement drops the interaction result and any rejection. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98))

- **Verdict:** Confirmed in real code.
- **Real code:** 19,382 checks passed and 0 stayed open. The rule reached a decision in 102 repositories.
- **Findings:** 8 right.
- **New projects:** 1,018 decisions, no findings.
- **Known mistakes:** 81 of 81 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 27 of 27, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 27 of 27, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 27 of 27).

## TLUE-009

Direct user-event APIs return a Promise, so an unawaited statement drops the interaction result and any rejection. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104))

- **Verdict:** Confirmed in real code.
- **Real code:** 4,848 checks passed and 0 stayed open. The rule reached a decision in 74 repositories.
- **Findings:** 1 right.
- **New projects:** 167 decisions, no findings.
- **Known mistakes:** 63 of 63 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 21 of 21, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 21 of 21, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 21 of 21).

## TLUE-010

Every API returned by userEvent.setup() returns a Promise, so an unawaited statement drops the interaction result and any rejection. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 43,328 checks passed and 22 stayed open. The rule reached a decision in 133 repositories.
- **New projects:** 1,270 decisions, no findings.
- **Known mistakes:** 144 of 144 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 48 of 48, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 48 of 48, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 48 of 48).

## TLUE-011

click() from userEvent.setup() requires the target element as its first argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 30,261 checks passed and 143 stayed open. The rule reached a decision in 131 repositories.
- **New projects:** 906 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-012

type() from userEvent.setup() rejects with a TypeError without a text to type. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,260 checks passed and 143 stayed open. The rule reached a decision in 101 repositories.
- **New projects:** 229 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-013

keyboard() from userEvent.setup() rejects with a TypeError without keyboard text. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,610 checks passed and 4 stayed open. The rule reached a decision in 90 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-014

pointer() from userEvent.setup() rejects with a TypeError without pointer input. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 91 checks passed and 0 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-015

upload() from userEvent.setup() requires a file or an array of files as its second argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 330 checks passed and 0 stayed open. The rule reached a decision in 32 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-016

selectOptions() from userEvent.setup() rejects without a value, because no option matches undefined. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 368 checks passed and 0 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-017

deselectOptions() from userEvent.setup() rejects without a value, because no option matches undefined. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-018

dblClick() from userEvent.setup() requires the target element as its first argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 0 stayed open. The rule reached a decision in 8 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-019

tripleClick() from userEvent.setup() requires the target element as its first argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L21-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-020

hover() from userEvent.setup() requires the target element as its first argument. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 465 checks passed and 3 stayed open. The rule reached a decision in 41 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-021

unhover() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 63 checks passed and 1 stayed open. The rule reached a decision in 18 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-022

clear() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,652 checks passed and 14 stayed open. The rule reached a decision in 78 repositories.
- **New projects:** 40 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-023

type() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,260 checks passed and 143 stayed open. The rule reached a decision in 101 repositories.
- **New projects:** 229 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-024

upload() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 330 checks passed and 0 stayed open. The rule reached a decision in 32 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-025

selectOptions() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 368 checks passed and 0 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-026

deselectOptions() from userEvent.setup() rejects with a TypeError without the target element. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 4 of 4, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 4 of 4, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 4 of 4).

## TLUE-027

`skipPointerEventsCheck` is a v13 option that v14 ignores: `Options` carries no such key and nothing in src/ reads it. v14 replaced it with the `pointerEventsCheck` level. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21,675 checks passed and 33 stayed open. The rule reached a decision in 142 repositories.
- **New projects:** 717 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-028

`userEvent.setup(options?: Options)` takes only an options object. Any other value is spread into the config unchanged (a boolean, string or array is inert) and `null` throws while reading `options.document`. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21,675 checks passed and 33 stayed open. The rule reached a decision in 142 repositories.
- **New projects:** 717 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 3 of 3, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 3 of 3, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 3 of 3).

## TLUE-029

`type(element, text, options)` on a `setup()` instance destructures only `skipClick`, `skipAutoClose`, `initialSelectionStart` and `initialSelectionEnd`; every other option in that object, notably `delay`, is silently ignored. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23))

- **Verdict:** Confirmed in real code.
- **Real code:** 6,257 checks passed and 143 stayed open. The rule reached a decision in 101 repositories.
- **Findings:** 3 right.
- **New projects:** 229 decisions, no findings.
- **Known mistakes:** 99 of 99 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 33 of 33, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 33 of 33, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 33 of 33).

## TLUE-030

On a `setup()` instance `click`, `dblClick`, `tripleClick`, `hover` and `unhover` read only the element and `keyboard` reads only the text; the v13 trailing `eventInit`/`options` object is silently ignored. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 33,444 checks passed and 151 stayed open. The rule reached a decision in 131 repositories.
- **New projects:** 960 decisions, no findings.
- **Known mistakes:** 702 of 702 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 234 of 234, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 234 of 234, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 234 of 234).

## TLUE-031

`tab()` destructures only `{ shift?: boolean }` from its first argument. The v13 `focusTrap` option, and any setup option written there, is silently ignored; focus order comes from `getTabDestination()`. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 700 checks passed and 1 stayed open. The rule reached a decision in 64 repositories.
- **New projects:** 26 decisions, no findings.
- **Known mistakes:** 117 of 117 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 39 of 39, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 39 of 39, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 39 of 39).

## TLUE-032

`upload(element, files)`, `selectOptions(element, values)` and `deselectOptions(element, values)` declare no third parameter, so a v13 options object (`applyAccept`, `changeInit`, `pointerEventsCheck`) in that position is silently ignored. ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 700 checks passed and 0 stayed open. The rule reached a decision in 53 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 324 of 324 caught ([svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 14.6.1: 108 of 108, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 14.6.1: 108 of 108, [aws-samples/aws-smart-product-onboarding](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) with release 14.6.15: 108 of 108).

Every finding with its verdict is listed in [testing-library-user-event.csv](testing-library-user-event.csv).

[All rules](../rules.md)
