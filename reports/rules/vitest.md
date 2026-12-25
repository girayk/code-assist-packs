# Rules for vitest

This page shows the evidence for each of the 10 rules for `vitest`. The rules were reviewed for release 5.1.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 6 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`VITEST-001`](#vitest-001) | Error | Catches known mistakes, decides in real code | 23,263 | 40 | 0 | 0 | 0 | 6 of 6 |
| [`VITEST-002`](#vitest-002) | Error | Catches known mistakes, decides in real code | 64,501 | 556 | 0 | 0 | 0 | 15 of 15 |
| [`VITEST-003`](#vitest-003) | Error | Catches known mistakes, decides in real code | 11,445 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`VITEST-004`](#vitest-004) | Error | Catches known mistakes, decides in real code | 56,592 | 5 | 0 | 0 | 0 | 15 of 15 |
| [`VITEST-005`](#vitest-005) | Error | Confirmed in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`VITEST-006`](#vitest-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`VITEST-007`](#vitest-007) | Warning | Confirmed in real code | 686 | 0 | 1 | 0 | 0 | 3 of 3 |
| [`VITEST-008`](#vitest-008) | Error | Catches known mistakes, decides in real code | 5,952 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`VITEST-009`](#vitest-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 27 of 27 |
| [`VITEST-010`](#vitest-010) | Error | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 6 of 6 |

## VITEST-001

vi.spyOn requires a defined object or function as its first argument. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 23,263 checks passed and 40 stayed open. The rule reached a decision in 298 repositories.
- **New projects:** 337 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 2 of 2, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 2 of 2).

## VITEST-002

Lifecycle hooks require a callback function as their first argument. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 64,501 checks passed and 556 stayed open. The rule reached a decision in 380 repositories.
- **New projects:** 1,256 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 5 of 5, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 5 of 5, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 5 of 5).

## VITEST-003

vi.hoisted() throws a TypeError when its argument is not a function. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11,445 checks passed and 0 stayed open. The rule reached a decision in 182 repositories.
- **New projects:** 158 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 2 of 2, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 2 of 2).

## VITEST-004

vi.mock(), vi.unmock(), vi.doMock() and vi.doUnmock() throw a TypeError without a module path. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 56,592 checks passed and 5 stayed open. The rule reached a decision in 263 repositories.
- **New projects:** 806 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 5 of 5, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 5 of 5, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 5 of 5).

## VITEST-005

bench is no longer a top-level import from vitest in v5; it is a test-context fixture. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **New projects:** 41 decisions, 41 findings: 41 right.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 5 of 5, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 5 of 5, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 5 of 5).

## VITEST-006

test.sequential and describe.sequential were removed in v5. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L380-L400))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 5 of 5, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 5 of 5, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 5 of 5).

## VITEST-007

The consumer Node.js engine declaration must overlap the range supported by Vitest. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116))

- **Verdict:** Confirmed in real code.
- **Real code:** 686 checks passed and 0 stayed open. The rule reached a decision in 309 repositories.
- **Findings:** 1 right.
- **New projects:** 23 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 1 of 1, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 1 of 1, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 1 of 1).

## VITEST-008

vi.useFakeTimers() accepts either toFake or toNotFake, never both; passing both throws TypeError 'config.toFake and config.toNotFake cannot be used together'. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5,952 checks passed and 1 stayed open. The rule reached a decision in 226 repositories.
- **New projects:** 116 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 2 of 2, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 2 of 2).

## VITEST-009

These vitest entrypoints were removed in v5 and are no longer listed in the package exports map, so the import cannot resolve. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L33-L97))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 27 of 27 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 9 of 9, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 9 of 9, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 9 of 9).

## VITEST-010

vi.setTimerTickMode() accepts only 'manual', 'nextTimerAsync' or 'interval'; any other value throws 'Invalid tick mode: &lt;value>'. ([source](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L246-L258))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 5.0.2: 2 of 2, [aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 5.0.2: 2 of 2, [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) with release 5.1.2: 2 of 2).

Every finding with its verdict is listed in [vitest.csv](vitest.csv).

[All rules](../rules.md)
