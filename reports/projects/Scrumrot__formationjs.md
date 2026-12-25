# Scrumrot/formationjs

The scan reported 49 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Scrumrot/formationjs](https://github.com/Scrumrot/formationjs), "A CLI form code generator: pick your stack, hand it schemas, get components." |
| Commit | [`36eaf76`](https://github.com/Scrumrot/formationjs/tree/36eaf7608ab1c48d9a21839a6325488a3120a399) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,866 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 49 | Code Assist found that the code breaks the rule |
| Passed | 5,083 | The code follows the rule |
| Open | 163 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 571 | The rule does not concern this place or the installed version |
| **Total** | **5,866** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Scrumrot__formationjs.csv.gz](Scrumrot__formationjs.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 49 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.6 |
| Review | Confirmed by a script: 48, Confirmed by reading the code: 1 |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 49 places</summary>

- [examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts:218](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts#L218)
- [examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts:367](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts#L367)
- [examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts:368](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts#L368)
- [examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts:369](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts#L369)
- [examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts:141](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts#L141)
- [examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts:283](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts#L283)
- [examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts:284](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts#L284)
- [examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts:285](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts#L285)
- [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:265](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L265)
- [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:418](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L418)
- [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:473](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L473)
- [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:474](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L474)
- [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:475](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L475)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:385](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L385)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:602](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L602)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:645](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L645)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:703](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L703)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:704](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L704)
- [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:705](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L705)
- [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:356](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L356)
- [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:589](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L589)
- [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:644](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L644)
- [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:645](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L645)
- [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:646](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L646)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:533](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L533)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:784](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L784)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:827](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L827)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:885](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L885)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:886](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L886)
- [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:887](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L887)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:255](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L255)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:395](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L395)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:438](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L438)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:496](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L496)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:497](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L497)
- [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:498](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L498)
- [examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts:194](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts#L194)
- [examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts:378](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts#L378)
- [examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts:379](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts#L379)
- [examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts:380](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts#L380)
- [examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts:308](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts#L308)
- [examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts:521](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts#L521)
- [examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts:522](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts#L522)
- [examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts:523](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts#L523)
- [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:356](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L356)
- [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:589](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L589)
- [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:644](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L644)
- [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:645](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L645)
- [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:646](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L646)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 106 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 57 | It is added in a way that the source does not show completely. |
| **Total** | **163** | |

<details>
<summary>All 163 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/golden-api/followed/express/src/app.ts:612](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/followed/express/src/app.ts#L612) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [examples/golden-api/followed/express/src/app.ts:613](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/followed/express/src/app.ts#L613) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:576](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L576) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:577](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L577) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:578](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L578) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:579](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L579) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:580](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L580) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:581](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L581) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:582](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L582) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:583](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L583) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:584](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L584) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [examples/golden-api/src/express/app.ts:585](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/app.ts#L585) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [examples/golden-api/src/routes.test.ts:138](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/routes.test.ts#L138) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [examples/golden-app-express/src/app.ts:373](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/app.ts#L373) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-015` | [examples/golden-api/followed/express/src/messages/routes.ts:534](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/followed/express/src/messages/routes.ts#L534) | A condition decides whether express#Router runs |
| 16 | `EXPRESS-015` | [examples/golden-api/followed/express/src/messages/routes.ts:558](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/followed/express/src/messages/routes.ts#L558) | Unresolved argument of express#Router |
| 17 | `EXPRESS-015` | [examples/golden-api/followed/express/src/threads/routes.ts:561](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/followed/express/src/threads/routes.ts#L561) | Unresolved argument of express#Router |
| 18 | `EXPRESS-015` | [examples/golden-api/src/express/books/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/books/routes.ts#L509) | Unresolved argument of express#Router |
| 19 | `EXPRESS-015` | [examples/golden-api/src/express/categories/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/categories/routes.ts#L509) | Unresolved argument of express#Router |
| 20 | `EXPRESS-015` | [examples/golden-api/src/express/customers/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/customers/routes.ts#L509) | Unresolved argument of express#Router |
| 21 | `EXPRESS-015` | [examples/golden-api/src/express/devices/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/devices/routes.ts#L509) | Unresolved argument of express#Router |
| 22 | `EXPRESS-015` | [examples/golden-api/src/express/meetings/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/meetings/routes.ts#L509) | Unresolved argument of express#Router |
| 23 | `EXPRESS-015` | [examples/golden-api/src/express/orders/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/orders/routes.ts#L509) | Unresolved argument of express#Router |
| 24 | `EXPRESS-015` | [examples/golden-api/src/express/products/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/products/routes.ts#L509) | Unresolved argument of express#Router |
| 25 | `EXPRESS-015` | [examples/golden-api/src/express/seats/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/seats/routes.ts#L509) | Unresolved argument of express#Router |
| 26 | `EXPRESS-015` | [examples/golden-api/src/express/tags/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/tags/routes.ts#L509) | Unresolved argument of express#Router |
| 27 | `EXPRESS-015` | [examples/golden-api/src/express/tickets/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/express/tickets/routes.ts#L509) | Unresolved argument of express#Router |
| 28 | `EXPRESS-015` | [examples/golden-app-express/src/resources/tasks/routes.ts:509](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/resources/tasks/routes.ts#L509) | Unresolved argument of express#Router |
| 29 | `FASTIFY-014` | [examples/golden-api/src/routes.test.ts:4624](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/routes.test.ts#L4624) | Cannot verify fastify#default handlerTimeout |
| 30 | `FASTIFY-016` | [examples/golden-api/src/routes.test.ts:4624](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/routes.test.ts#L4624) | Cannot verify fastify#default bodyLimit |
| 31 | `JOSE-007` | [examples/golden-app-fullstack-oidc/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/auth.ts#L1083) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 32 | `JOSE-007` | [examples/golden-app-oidc/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/auth.ts#L1083) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 33 | `JOSE-007` | [showcase/bellpull/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/auth.ts#L1083) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 34 | `JOSE-009` | [examples/golden-app-fullstack-oidc/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/auth.ts#L1083) | Unresolved argument of jose#createRemoteJWKSet |
| 35 | `JOSE-009` | [examples/golden-app-oidc/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/auth.ts#L1083) | Unresolved argument of jose#createRemoteJWKSet |
| 36 | `JOSE-009` | [showcase/bellpull/src/auth.ts:1083](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/auth.ts#L1083) | Unresolved argument of jose#createRemoteJWKSet |
| 37 | `JOSE-011` | [examples/golden-app-fullstack-oidc/test/auth.test.ts:71](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/test/auth.test.ts#L71) | Unresolved argument of jose#SignJWT |
| 38 | `JOSE-011` | [examples/golden-app-oidc/test/auth.test.ts:71](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/test/auth.test.ts#L71) | Unresolved argument of jose#SignJWT |
| 39 | `JOSE-011` | [showcase/bellpull/test/auth.test.ts:71](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/test/auth.test.ts#L71) | Unresolved argument of jose#SignJWT |
| 40 | `PG-002` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 41 | `PG-002` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 42 | `PG-002` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 43 | `PG-002` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 44 | `PG-002` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 45 | `PG-002` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 46 | `PG-002` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 47 | `PG-002` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 48 | `PG-004` | [examples/golden-rust/spec/serving.ts:177](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-rust/spec/serving.ts#L177) | Unresolved condition argument of pg#Client |
| 49 | `PG-005` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 50 | `PG-005` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 51 | `PG-005` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 52 | `PG-005` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 53 | `PG-005` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 54 | `PG-005` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 55 | `PG-005` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 56 | `PG-005` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 57 | `PG-006` | [examples/golden-api/src/examples.test.ts:94](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/examples.test.ts#L94) | Unresolved argument of pg#Pool |
| 58 | `PG-006` | [examples/golden-api/src/followed.test.ts:822](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/followed.test.ts#L822) | Unresolved argument of pg#Pool |
| 59 | `PG-006` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 60 | `PG-006` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 61 | `PG-006` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 62 | `PG-006` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 63 | `PG-006` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 64 | `PG-006` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 65 | `PG-006` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 66 | `PG-006` | [examples/golden-rust/spec/serving.ts:177](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-rust/spec/serving.ts#L177) | Unresolved argument of pg#Client |
| 67 | `PG-006` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 68 | `PG-008` | [examples/golden-api/src/examples.test.ts:94](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/examples.test.ts#L94) | Cannot verify pg#Pool text |
| 69 | `PG-008` | [examples/golden-api/src/followed.test.ts:822](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/followed.test.ts#L822) | Cannot verify pg#Pool text |
| 70 | `PG-008` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 71 | `PG-008` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 72 | `PG-008` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 73 | `PG-008` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 74 | `PG-008` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 75 | `PG-008` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 76 | `PG-008` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 77 | `PG-008` | [examples/golden-rust/spec/serving.ts:177](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-rust/spec/serving.ts#L177) | Cannot verify pg#Client text |
| 78 | `PG-008` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 79 | `PG-010` | [examples/golden-api/src/examples.test.ts:94](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/examples.test.ts#L94) | Unresolved condition argument of pg#Pool |
| 80 | `PG-010` | [examples/golden-api/src/followed.test.ts:822](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/followed.test.ts#L822) | Unresolved condition argument of pg#Pool |
| 81 | `PG-010` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 82 | `PG-010` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 83 | `PG-010` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 84 | `PG-010` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 85 | `PG-010` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 86 | `PG-010` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 87 | `PG-010` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 88 | `PG-010` | [examples/golden-rust/spec/serving.ts:177](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-rust/spec/serving.ts#L177) | Unresolved condition argument of pg#Client |
| 89 | `PG-010` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 90 | `PG-011` | [examples/golden-app-express/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 91 | `PG-011` | [examples/golden-app-express/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 92 | `PG-011` | [examples/golden-app-fastify/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 93 | `PG-011` | [examples/golden-app-fastify/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 94 | `PG-011` | [examples/golden-app-fullstack-client-certificate/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 95 | `PG-011` | [examples/golden-app-fullstack-client-certificate/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 96 | `PG-011` | [examples/golden-app-fullstack-oidc/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 97 | `PG-011` | [examples/golden-app-fullstack-oidc/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 98 | `PG-011` | [examples/golden-app-fullstack/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 99 | `PG-011` | [examples/golden-app-fullstack/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 100 | `PG-011` | [examples/golden-app-oidc/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 101 | `PG-011` | [examples/golden-app-oidc/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 102 | `PG-011` | [examples/golden-app/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 103 | `PG-011` | [examples/golden-app/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 104 | `PG-011` | [examples/golden-rust/spec/serving.ts:172](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-rust/spec/serving.ts#L172) | Cannot verify pg#Client sslnegotiation |
| 105 | `PG-011` | [showcase/bellpull/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L117) | Cannot verify pg#Client sslnegotiation |
| 106 | `PG-011` | [showcase/bellpull/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L320) | Cannot verify pg#Client sslnegotiation |
| 107 | `PG-014` | [examples/golden-app-express/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 108 | `PG-014` | [examples/golden-app-express/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 109 | `PG-014` | [examples/golden-app-fastify/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 110 | `PG-014` | [examples/golden-app-fastify/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 111 | `PG-014` | [examples/golden-app-fullstack-client-certificate/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 112 | `PG-014` | [examples/golden-app-fullstack-client-certificate/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 113 | `PG-014` | [examples/golden-app-fullstack-oidc/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 114 | `PG-014` | [examples/golden-app-fullstack-oidc/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 115 | `PG-014` | [examples/golden-app-fullstack/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 116 | `PG-014` | [examples/golden-app-fullstack/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 117 | `PG-014` | [examples/golden-app-oidc/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 118 | `PG-014` | [examples/golden-app-oidc/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 119 | `PG-014` | [examples/golden-app/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 120 | `PG-014` | [examples/golden-app/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 121 | `PG-014` | [showcase/bellpull/src/database.ts:117](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L117) | Cannot verify pg#Client ssl |
| 122 | `PG-014` | [showcase/bellpull/src/database.ts:320](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L320) | Cannot verify pg#Client ssl |
| 123 | `PG-019` | [examples/golden-api/src/examples.test.ts:94](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/examples.test.ts#L94) | Unresolved argument of pg#Pool |
| 124 | `PG-019` | [examples/golden-api/src/followed.test.ts:822](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-api/src/followed.test.ts#L822) | Unresolved argument of pg#Pool |
| 125 | `PG-019` | [examples/golden-app-express/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-express/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 126 | `PG-019` | [examples/golden-app-fastify/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fastify/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 127 | `PG-019` | [examples/golden-app-fullstack-client-certificate/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-client-certificate/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 128 | `PG-019` | [examples/golden-app-fullstack-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 129 | `PG-019` | [examples/golden-app-fullstack/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-fullstack/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 130 | `PG-019` | [examples/golden-app-oidc/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app-oidc/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 131 | `PG-019` | [examples/golden-app/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden-app/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 132 | `PG-019` | [showcase/bellpull/src/database.ts:518](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/database.ts#L518) | A condition decides whether pg#Pool runs |
| 133 | `REACT-016` | [showcase/bellpull/src/web/inbox/QuestionCard.tsx:41](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/showcase/bellpull/src/web/inbox/QuestionCard.tsx#L41) | Unresolved argument of react#useEffect |
| 134 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/BookingForm/form.ts:281](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/BookingForm/form.ts#L281) | Cannot verify react-hook-form#useController name |
| 135 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/ConsentForm/form.ts:204](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/ConsentForm/form.ts#L204) | Cannot verify react-hook-form#useController name |
| 136 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/DeliveryForm/form.ts:336](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/DeliveryForm/form.ts#L336) | Cannot verify react-hook-form#useController name |
| 137 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/NewPetForm/form.ts:464](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/NewPetForm/form.ts#L464) | Cannot verify react-hook-form#useController name |
| 138 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/OrderForm/form.ts:438](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/OrderForm/form.ts#L438) | Cannot verify react-hook-form#useController name |
| 139 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/ProfileForm/form.ts:637](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/ProfileForm/form.ts#L637) | Cannot verify react-hook-form#useController name |
| 140 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/SharingForm/form.ts:323](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/SharingForm/form.ts#L323) | Cannot verify react-hook-form#useController name |
| 141 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/VisitForm/form.ts:254](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/VisitForm/form.ts#L254) | Cannot verify react-hook-form#useController name |
| 142 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/given/resources/answers/AnswerForm/form.ts:360](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/given/resources/answers/AnswerForm/form.ts#L360) | Cannot verify react-hook-form#useController name |
| 143 | `RHF-012` | [examples/golden/src/generated/react-hook-form-mui9/resources/orders/OrderForm/form.ts:442](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/react-hook-form-mui9/resources/orders/OrderForm/form.ts#L442) | Cannot verify react-hook-form#useController name |
| 144 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts:314](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/BookingForm/form.ts#L314) | Cannot verify @tanstack/react-form#useField form, name |
| 145 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts:237](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ConsentForm/form.ts#L237) | Cannot verify @tanstack/react-form#useField form, name |
| 146 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts:376](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/DeliveryForm/form.ts#L376) | Cannot verify @tanstack/react-form#useField form, name |
| 147 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts:504](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/NewPetForm/form.ts#L504) | Cannot verify @tanstack/react-form#useField form, name |
| 148 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts:478](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/OrderForm/form.ts#L478) | Cannot verify @tanstack/react-form#useField form, name |
| 149 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts:673](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/ProfileForm/form.ts#L673) | Cannot verify @tanstack/react-form#useField form, name |
| 150 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts:359](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/SharingForm/form.ts#L359) | Cannot verify @tanstack/react-form#useField form, name |
| 151 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts:290](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/VisitForm/form.ts#L290) | Cannot verify @tanstack/react-form#useField form, name |
| 152 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts:410](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/given/resources/answers/AnswerForm/form.ts#L410) | Cannot verify @tanstack/react-form#useField form, name |
| 153 | `TQ-FORM-003` | [examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts:478](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/generated/tanstack-form-mui9/resources/orders/OrderForm/form.ts#L478) | Cannot verify @tanstack/react-form#useField form, name |
| 154 | `VITEST-002` | [examples/golden/src/resource-details-page.test.tsx:27](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/examples/golden/src/resource-details-page.test.tsx#L27) | Unresolved argument of vitest#afterEach |
| 155 | `ZOD-015` | [packages/schema-zod/src/zod-schema.ts:183](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L183) | A condition decides whether zod#z.union runs |
| 156 | `ZOD-015` | [packages/schema-zod/src/zod-schema.ts:184](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L184) | A condition decides whether zod#z.union runs |
| 157 | `ZOD-019` | [packages/schema-zod/src/zod-schema.ts:185](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L185) | A condition decides whether zod#z.discriminatedUnion runs |
| 158 | `ZOD-021` | [packages/schema-zod/src/zod-schema.ts:185](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L185) | A condition decides whether zod#z.discriminatedUnion runs |
| 159 | `ZOD-023` | [packages/schema-zod/src/zod-schema.ts:206](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L206) | A condition decides whether zod#z.preprocess runs |
| 160 | `ZOD-025` | [packages/schema-zod/src/zod-schema.ts:206](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L206) | A condition decides whether zod#z.preprocess runs |
| 161 | `ZOD-027` | [packages/schema-zod/src/zod-schema.ts:139](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L139) | Unresolved argument of zod#z.object |
| 162 | `ZOD-029` | [packages/schema-zod/src/zod-schema.ts:130](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L130) | A condition decides whether zod#z.enum runs |
| 163 | `ZOD-056` | [packages/schema-zod/src/zod-schema.ts:67](https://github.com/Scrumrot/formationjs/blob/36eaf7608ab1c48d9a21839a6325488a3120a399/packages/schema-zod/src/zod-schema.ts#L67) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,642 | 0 | 343 |
| `@testing-library/user-event` | 14.6.10 | 0 | 1,309 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 949 | 9 | 127 |
| `react` | 19.3.1 | 0 | 461 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 137 | 93 | 5 |
| `express` | 5.3.0 | 0 | 172 | 28 | 8 |
| `vitest` | 5.1.2 | 0 | 191 | 1 | 0 |
| `zustand` | 5.1.0 | 0 | 108 | 0 | 0 |
| `@tanstack/react-form` | 1.33.6 | 49 | 20 | 10 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 70 |
| `react-hook-form` | 7.92.0 | 0 | 60 | 10 | 0 |
| `jose` | 6.2.19 | 0 | 12 | 9 | 0 |
| `fastify` | 5.12.8 | 0 | 9 | 2 | 2 |
| `react-dom` | 19.3.1 | 0 | 10 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 10 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 6 |
| `astro` | 7.5.0 | 0 | 3 | 0 | 0 |
| **Total** | | **49** | **5,083** | **163** | **571** |

<details>
<summary>Results by rule (114 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 14 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 3 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 3 |
| [`EXPRESS-012`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L878-L882) | 0 | 13 | 0 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 49 | 14 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 26 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 81 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 3 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 6 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 6 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 3 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 3 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 3 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 9 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 6 | 8 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 8 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 6 | 8 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 11 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 11 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 15 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 11 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 17 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 9 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 16 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 9 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 9 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 9 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 10 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 10 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 23 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 10 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 11 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 11 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 157 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 57 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 220 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 10 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 10 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 10 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 331 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 13 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 10 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 331 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 13 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 331 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 294 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 302 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 331 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 13 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 326 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 191 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 91 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 8 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 9 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 17 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 91 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 9 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 129 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 129 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 91 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 199 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 10 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-002`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useField.tsx#L167-L175) | 0 | 10 | 0 | 0 |
| [`TQ-FORM-003`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FieldApi.ts#L738-L741) | 0 | 0 | 10 | 0 |
| [`TQ-FORM-012`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/types.ts#L13-L15) | 0 | 10 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 49 | 0 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 10 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 78 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 86 | 1 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 15 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 12 | 2 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 8 | 1 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 8 | 1 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 24 | 1 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 24 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 222 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 76 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 80 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 495 | 1 | 127 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 10 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 49 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 49 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `hono` 4.13.27 (rules cover 5.x), `vite` 7.3.8 (rules cover 8.x).
- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@vitejs/plugin-react`, `express`, `fastify`, `hono`, `jose`, `pg`, `react`, `react-dom`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@astrojs/starlight`, `@changesets/cli`, `@clack/prompts`, `@electric-sql/pglite`, `@emotion/cache`, `@emotion/react`, `@emotion/styled`, `@fontsource-variable/bricolage-grotesque`, `@fontsource/ibm-plex-mono`, `@hono/node-server`, `@hookform/resolvers`, `@modelcontextprotocol/sdk`, `@mui/material`, `@seriousme/openapi-schema-validator`, `@testing-library/dom`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `ajv`, `ajv-formats`, `class-variance-authority`, `cn`, `commander`, `esbuild`, `formstand`, `jiti`, `jsdom`, `lucide-react`, `mui7`, `oauth4webapi`, `picocolors`, `prettier`, `radix-ui`, `tsx`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Scrumrot/formationjs.git
cd formationjs
git checkout 36eaf7608ab1c48d9a21839a6325488a3120a399
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
