# Rules for @nestjs/graphql

This page shows the evidence for each of the 6 rules for `@nestjs/graphql`. The rules were reviewed for release 14.2.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-GQL-001`](#nest-gql-001) | Error | Catches known mistakes, decides in real code | 147 | 3 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-GQL-002`](#nest-gql-002) | Error | Catches known mistakes, decides in real code | 15 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-GQL-003`](#nest-gql-003) | Error | Catches known mistakes, decides in real code | 15 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-GQL-004`](#nest-gql-004) | Error | Catches known mistakes, decides in real code | 157 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-GQL-005`](#nest-gql-005) | Error | Catches known mistakes, no decision in real code | 0 | 135 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-GQL-006`](#nest-gql-006) | Error | Catches known mistakes, no decision in real code | 0 | 48 | 0 | 0 | 0 | 9 of 9 |

## NEST-GQL-001

registerEnumType requires a nonempty string name. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 147 checks passed and 3 stayed open. The rule reached a decision in 12 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

## NEST-GQL-002

createUnionType requires a nonempty string name. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

## NEST-GQL-003

Union member types must be supplied as a function. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

## NEST-GQL-004

ResolveField cannot attach resolver metadata to an accessor descriptor. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 157 checks passed and 0 stayed open. The rule reached a decision in 15 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

## NEST-GQL-005

GraphQLModule.forRoot() throws 'Missing "driver" option' at once when the options have no driver. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 135 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

## NEST-GQL-006

GraphQLModule.forRootAsync() reads driver from the async options object, not from the factory result, and throws 'Missing "driver" option' at once when it is not there. ([source](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 48 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 14.0.3: 3 of 3, [thisismydesign/next-nest](https://github.com/thisismydesign/next-nest/tree/ac575c026215d365fd789289f65807a40d6c4ee7) with release 14.1.0: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 14.2.2: 3 of 3).

[All rules](../rules.md)
