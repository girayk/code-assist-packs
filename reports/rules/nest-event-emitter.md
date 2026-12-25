# Rules for @nestjs/event-emitter

This page shows the evidence for each of the 1 rule for `@nestjs/event-emitter`. The rules were reviewed for release 12.0.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-EVENT-001`](#nest-event-001) | Warning | Catches known mistakes, decides in real code | 396 | 0 | 0 | 0 | 0 | 12 of 12 |

## NEST-EVENT-001

@OnEvent on a class, a getter, a property or a parameter throws a TypeError while the class is defined, because there is no method to attach the event to. ([source](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 396 checks passed and 0 stayed open. The rule reached a decision in 22 repositories.
- **New projects:** 37 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([buqiyuan/nest-admin](https://github.com/buqiyuan/nest-admin/tree/40be7066d14141783a952c9b24693bb428fee15f) with release 12.0.3: 4 of 4, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.1: 4 of 4, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.3: 4 of 4).

[All rules](../rules.md)
