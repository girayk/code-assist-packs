# twinstae/coaching-sospeso

The scan reported no problems. 73 of the 292 checks stayed open.

| | |
|---|---|
| Project | [twinstae/coaching-sospeso](https://github.com/twinstae/coaching-sospeso) |
| Commit | [`3a9d274`](https://github.com/twinstae/coaching-sospeso/tree/3a9d274c257e4f44eea03c962390696010bbb22a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 156 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 292 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 156 | The code follows the rule |
| Open | 73 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 63 | The rule does not concern this place or the installed version |
| **Total** | **292** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [twinstae__coaching-sospeso.csv](twinstae__coaching-sospeso.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **73** | |

<details>
<summary>All 73 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RHF-012` | [src/shared/form/Checkbox.tsx:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/Checkbox.tsx#L19) | Cannot verify react-hook-form#useController name |
| 2 | `RHF-012` | [src/shared/form/DatePicker.tsx:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/DatePicker.tsx#L19) | Cannot verify react-hook-form#useController name |
| 3 | `RHF-012` | [src/shared/form/PhoneField.tsx:23](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/PhoneField.tsx#L23) | Cannot verify react-hook-form#useController name |
| 4 | `RHF-012` | [src/shared/form/Select.tsx:31](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/Select.tsx#L31) | Cannot verify react-hook-form#useController name |
| 5 | `RHF-012` | [src/shared/form/TextField.tsx:21](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/TextField.tsx#L21) | Cannot verify react-hook-form#useController name |
| 6 | `RHF-012` | [src/shared/form/Textarea.tsx:25](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/shared/form/Textarea.tsx#L25) | Cannot verify react-hook-form#useController name |
| 7 | `VALIBOT-006` | [src/adapters/drizzle/drizzleAccountRepository.ts:47](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L47) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/adapters/drizzle/drizzlePaymentRepository.ts:32](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzlePaymentRepository.ts#L32) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [src/adapters/drizzle/drizzleSospesoRepository.ts:83](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleSospesoRepository.ts#L83) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [src/adapters/env.public.ts:11](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/env.public.ts#L11) | Cannot verify valibot#safeParse ~run |
| 11 | `VALIBOT-006` | [src/adapters/env.secret.ts:26](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/env.secret.ts#L26) | Cannot verify valibot#safeParse ~run |
| 12 | `VALIBOT-006` | [src/adapters/payplePaymentApi.ts:49](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/payplePaymentApi.ts#L49) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [src/adapters/payplePaymentApi.ts:85](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/payplePaymentApi.ts#L85) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [src/adapters/payplePaymentApi.ts:116](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/payplePaymentApi.ts#L116) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [src/routing/href.ts:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/href.ts#L12) | A condition decides whether valibot#parse runs |
| 16 | `VALIBOT-006` | [src/routing/parseRouteParams.ts:35](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/parseRouteParams.ts#L35) | A condition decides whether valibot#safeParse runs |
| 17 | `VALIBOT-006` | [src/routing/parseRouteParams.ts:52](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/parseRouteParams.ts#L52) | A condition decides whether valibot#safeParse runs |
| 18 | `VALIBOT-007` | [src/adapters/drizzle/drizzleAccountRepository.ts:16](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L16) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/adapters/drizzle/drizzlePaymentRepository.ts:14](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzlePaymentRepository.ts#L14) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/adapters/drizzle/drizzleSospesoRepository.ts:25](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleSospesoRepository.ts#L25) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/auth/schema.ts:3](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L3) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/auth/schema.ts:9](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L9) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/auth/schema.ts:17](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L17) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/components/SospesoApplyingForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoApplyingForm.tsx#L10) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/components/SospesoApplyingForm.tsx:13](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoApplyingForm.tsx#L13) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/components/SospesoConsumingForm.tsx:14](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoConsumingForm.tsx#L14) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/components/SospesoConsumingForm.tsx:15](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoConsumingForm.tsx#L15) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/components/SospesoIssuingForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoIssuingForm.tsx#L10) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/components/auth/SignUpForm.tsx:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L12) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/components/auth/SignUpForm.tsx:17](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L17) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/components/auth/SignUpForm.tsx:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L19) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/components/auth/UpdateUserForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/UpdateUserForm.tsx#L10) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/components/auth/UpdateUserForm.tsx:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/UpdateUserForm.tsx#L12) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/routing/routes.ts:24](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L24) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/routing/routes.ts:75](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L75) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/routing/routes.ts:113](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L113) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/routing/routes.ts:146](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L146) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [src/routing/routes.ts:155](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L155) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-008` | [src/adapters/drizzle/drizzleAccountRepository.ts:16](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L16) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/adapters/drizzle/drizzlePaymentRepository.ts:14](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzlePaymentRepository.ts#L14) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/adapters/drizzle/drizzleSospesoRepository.ts:25](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleSospesoRepository.ts#L25) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [src/auth/schema.ts:3](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L3) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [src/auth/schema.ts:9](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L9) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [src/auth/schema.ts:17](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L17) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/components/SospesoApplyingForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoApplyingForm.tsx#L10) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/components/SospesoApplyingForm.tsx:13](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoApplyingForm.tsx#L13) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/components/SospesoConsumingForm.tsx:14](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoConsumingForm.tsx#L14) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/components/SospesoConsumingForm.tsx:15](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoConsumingForm.tsx#L15) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/components/SospesoIssuingForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/SospesoIssuingForm.tsx#L10) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [src/components/auth/SignUpForm.tsx:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L12) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [src/components/auth/SignUpForm.tsx:17](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L17) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [src/components/auth/SignUpForm.tsx:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/SignUpForm.tsx#L19) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [src/components/auth/UpdateUserForm.tsx:10](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/UpdateUserForm.tsx#L10) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/components/auth/UpdateUserForm.tsx:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/components/auth/UpdateUserForm.tsx#L12) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [src/routing/routes.ts:24](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L24) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [src/routing/routes.ts:75](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L75) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [src/routing/routes.ts:113](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L113) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [src/routing/routes.ts:146](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L146) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [src/routing/routes.ts:155](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L155) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-009` | [src/auth/schema.ts:12](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L12) | Unresolved argument of valibot#regex |
| 61 | `VALIBOT-009` | [src/auth/schema.ts:13](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L13) | Unresolved argument of valibot#regex |
| 62 | `VALIBOT-009` | [src/auth/schema.ts:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/auth/schema.ts#L19) | Unresolved argument of valibot#regex |
| 63 | `VALIBOT-013` | [src/routing/routes.ts:26](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L26) | Unresolved argument of valibot#transform |
| 64 | `VALIBOT-015` | [src/adapters/drizzle/drizzleAccountRepository.ts:11](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L11) | Cannot verify valibot#array ~run |
| 65 | `VALIBOT-015` | [src/adapters/drizzle/drizzleAccountRepository.ts:18](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L18) | Cannot verify valibot#undefinedable ~run |
| 66 | `VALIBOT-015` | [src/adapters/drizzle/drizzleAccountRepository.ts:19](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleAccountRepository.ts#L19) | Cannot verify valibot#undefinedable ~run |
| 67 | `VALIBOT-015` | [src/adapters/drizzle/drizzleSospesoRepository.ts:28](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleSospesoRepository.ts#L28) | Cannot verify valibot#array ~run |
| 68 | `VALIBOT-015` | [src/adapters/drizzle/drizzleSospesoRepository.ts:37](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/adapters/drizzle/drizzleSospesoRepository.ts#L37) | Cannot verify valibot#undefinedable ~run |
| 69 | `VALIBOT-015` | [src/routing/routes.ts:40](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L40) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [src/routing/routes.ts:41](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L41) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [src/routing/routes.ts:42](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L42) | Cannot verify valibot#undefinedable ~run |
| 72 | `VALIBOT-015` | [src/routing/routes.ts:123](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L123) | Cannot verify valibot#optional ~run |
| 73 | `VALIBOT-015` | [src/routing/routes.ts:146](https://github.com/twinstae/coaching-sospeso/blob/3a9d274c257e4f44eea03c962390696010bbb22a/src/routing/routes.ts#L146) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 48 | 67 | 0 |
| `zod` | 4.1.5 | 0 | 46 | 0 | 0 |
| `drizzle-orm` | 0.44.5 | 0 | 0 | 0 | 44 |
| `@testing-library/user-event` | 14.6.1 | 0 | 33 | 0 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 11 | 6 | 0 |
| `@vitejs/plugin-react` | 5.0.2 | 0 | 0 | 0 | 12 |
| `react` | 19.1.1 | 0 | 11 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 3 | 0 | 1 |
| `astro` | 5.13.5 | 0 | 0 | 0 | 3 |
| `better-auth` | 1.3.13 | 0 | 2 | 0 | 1 |
| `date-fns` | 4.1.0 | 0 | 2 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 2 |
| `playwright` | 1.55.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.12 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **156** | **73** | **63** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 1 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 12 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 23 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 6 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 6 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 15 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 3 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 12 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 3 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 11 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 21 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 21 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 10 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 7 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 10 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 31 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 28 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.0.2 (rules cover 6.x), `astro` 5.13.5 (rules cover 7.x), `drizzle-orm` 0.44.5 (rules cover 0.x), `vite` 7.1.3 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ariakit/react`, `@astrojs/check`, `@astrojs/react`, `@astrojs/vercel`, `@faker-js/faker`, `@hookform/resolvers`, `@libsql/client`, `@playwright/test`, `@sentry/astro`, `@sentry/browser`, `@storybook/builder-vite`, `@storybook/react`, `@storybook/react-vite`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@total-typescript/ts-reset`, `@tryghost/content-api`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/tryghost__content-api`, `@typescript-eslint/parser`, `@vitest/browser`, `@vitest/coverage-istanbul`, `@vitest/ui`, `autoprefixer`, `babel-plugin-react-compiler`, `clsx`, `daisyui`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-astro`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-compiler`, `jsx-email`, `lucide-react`, `marked`, `nanoid`, `postcss`, `prettier`, `prettier-plugin-astro`, `react-compiler-runtime`, `react-toastify`, `sanitize-html`, `storybook`, `typescript`, `unleash-client`, `unleash-proxy-client`, `vite-plugin-svgr`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/twinstae/coaching-sospeso.git
cd coaching-sospeso
git checkout 3a9d274c257e4f44eea03c962390696010bbb22a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
