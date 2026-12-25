# Rules for @nestjs/serve-static

This page shows the evidence for each of the 2 rules for `@nestjs/serve-static`. The rules were reviewed for release 12.1.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-STATIC-001`](#nest-static-001) | Error | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-STATIC-002`](#nest-static-002) | Warning | Catches known mistakes, decides in real code | 1 | 18 | 0 | 0 | 0 | 3 of 3 |

## NEST-STATIC-001

ServeStaticModule.forRootAsync() reads its options immediately and throws a TypeError when they are null or undefined. ([source](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/serve-static.module.ts#L45-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 3 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.0: 3 of 3, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 12.1.1: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.1.1: 3 of 3).

## NEST-STATIC-002

A supplied transformIndexHtml option is invoked as a function for the SPA fallback response. ([source](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 18 stayed open. The rule reached a decision in 1 repository.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.0: 1 of 1, [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) with release 12.1.1: 1 of 1, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.1.1: 1 of 1).

[All rules](../rules.md)
