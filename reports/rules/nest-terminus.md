# Rules for @nestjs/terminus

This page shows the evidence for each of the 6 rules for `@nestjs/terminus`. The rules were reviewed for release 12.2.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 2 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-HEALTH-002`](#nest-health-002) | Error | Catches known mistakes, no decision in real code | 0 | 53 | 0 | 0 | 0 | 4 of 6 |
| [`NEST-HEALTH-003`](#nest-health-003) | Error | Catches known mistakes, no decision in real code | 0 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-HEALTH-004`](#nest-health-004) | Warning | Catches known mistakes, no decision in real code | 0 | 13 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-HEALTH-005`](#nest-health-005) | Warning | Catches known mistakes, decides in real code | 2 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-HEALTH-006`](#nest-health-006) | Error | Catches known mistakes, decides in real code | 1 | 51 | 0 | 0 | 0 | 7 of 9 |
| [`NEST-HEALTH-007`](#nest-health-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |

## NEST-HEALTH-002

checkHeap() and checkRSS() throw "Invalid size" for a text that is not a number followed directly by kb, mb, gb or tb in lower case. ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 53 stayed open. The rule reached no decision.
- **Known mistakes:** 4 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 1 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 1 of 2, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 2 of 2).
- **Missed known mistakes:** 2 stayed open.

## NEST-HEALTH-003

checkStorage() throws "Invalid size" when threshold is a text that is not a number followed directly by kb, mb, gb or tb in lower case. ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 2 of 2, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 2 of 2, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 2 of 2).

## NEST-HEALTH-004

checkStorage() without options throws a TypeError. Text, a number or a list has no threshold, so the check always reports "down". ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 13 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 1 of 1, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 1 of 1).

## NEST-HEALTH-005

pingCheck() calls verify with the response. When verify is not a function, the check does not throw; it reports "down" with "verify is not a function". ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/http/fetch.health.ts#L134-L138))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 1 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 1 of 1, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 1 of 1, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 1 of 1).

## NEST-HEALTH-006

The status key is reserved: down() writes the status itself and throws when the additional data supplies it. ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 51 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 7 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 2 of 3, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 2 of 3, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 3 of 3).
- **Missed known mistakes:** 2 stayed open.

## NEST-HEALTH-007

cacheFor() parses its duration argument, so an omitted TTL throws instead of caching the attempt. ([source](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-check-attempt.ts#L325-L331))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.1.0: 4 of 4, [dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 12.1.0: 4 of 4, [7185/lemuria](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) with release 12.2.1: 4 of 4).

[All rules](../rules.md)
