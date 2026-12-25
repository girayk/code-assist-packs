# Rules for @nestjs/axios

This page shows the evidence for each of the 3 rules for `@nestjs/axios`. The rules were reviewed for release 12.0.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-AXIOS-001`](#nest-axios-001) | Error | Catches known mistakes, decides in real code | 18 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-AXIOS-002`](#nest-axios-002) | Error | Catches known mistakes, decides in real code | 7 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-AXIOS-003`](#nest-axios-003) | Warning | Catches known mistakes, decides in real code | 0 | 80 | 0 | 0 | 0 | 2 of 3 |

## NEST-AXIOS-001

HttpModule.register reads its options immediately and requires a non-nullish argument. ([source](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 18 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.1: 3 of 3, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 12.0.2: 3 of 3, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.0.2: 3 of 3).

## NEST-AXIOS-002

HttpModule.registerAsync reads its options immediately and requires a non-nullish argument. ([source](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.1: 3 of 3, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 12.0.2: 3 of 3, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.0.2: 3 of 3).

## NEST-AXIOS-003

HttpService.get() without a URL sends a request with no address. It fails with "Invalid URL" unless the axios instance has a baseURL; then it requests the base URL itself. ([source](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 0 checks passed and 80 stayed open. The rule reached no decision.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 2 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.1: 0 of 1, [rubiin/ultimate-nest](https://github.com/rubiin/ultimate-nest/tree/f6298c98cadfe31b602d8a8f580f768a3c2530e3) with release 12.0.2: 1 of 1, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.0.2: 1 of 1).
- **Missed known mistakes:** 1 stayed open.

[All rules](../rules.md)
