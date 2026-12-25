# Rules for @nestjs/cache-manager

This page shows the evidence for each of the 2 rules for `@nestjs/cache-manager`. The rules were reviewed for release 12.0.5. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 1 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-CACHE-001`](#nest-cache-001) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-CACHE-002`](#nest-cache-002) | Error | Catches known mistakes, decides in real code | 17 | 0 | 0 | 0 | 0 | 9 of 9 |

## NEST-CACHE-001

CacheInterceptor stores the value that the handler returns. A handler that answers through @Res() and returns nothing is never cached. If it also returns a value, the next request is a cache hit and gets no response. ([source](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/interceptors/cache.interceptor.ts#L77-L110))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 12.0.2: 1 of 1, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 1 of 1, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.5: 1 of 1).

## NEST-CACHE-002

CacheModule.registerAsync reads its options argument immediately, so it must be supplied. ([source](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 0 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 12.0.2: 3 of 3, [sawtooth-works/saas-and-ecommerce-boilerplate-nestjs](https://github.com/sawtooth-works/saas-and-ecommerce-boilerplate-nestjs/tree/f6e6e8794970538a4f73bcfcc40cec38e19a7969) with release 12.0.0: 3 of 3, [gumilmo/wallet-test-task](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) with release 12.0.5: 3 of 3).

[All rules](../rules.md)
