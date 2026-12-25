# Rules for @nestjs/mongoose

This page shows the evidence for each of the 6 rules for `@nestjs/mongoose`. The rules were reviewed for release 12.0.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 6 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-MONGOOSE-001`](#nest-mongoose-001) | Error | Catches known mistakes, decides in real code | 112 | 21 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-MONGOOSE-002`](#nest-mongoose-002) | Warning | Catches known mistakes, decides in real code | 4 | 225 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MONGOOSE-003`](#nest-mongoose-003) | Error | Catches known mistakes, decides in real code | 4 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-MONGOOSE-004`](#nest-mongoose-004) | Error | Catches known mistakes, decides in real code | 20 | 39 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-MONGOOSE-005`](#nest-mongoose-005) | Warning | Catches known mistakes, decides in real code | 24 | 254 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-MONGOOSE-006`](#nest-mongoose-006) | Error | Catches known mistakes, decides in real code | 209 | 20 | 0 | 0 | 0 | 12 of 12 |

## NEST-MONGOOSE-001

MongooseModule.forFeature expects an array of model definitions. ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 112 checks passed and 21 stayed open. The rule reached a decision in 22 repositories.
- **New projects:** 8 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 3 of 3, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 3 of 3).

## NEST-MONGOOSE-002

Check that the model name is visible to the owning module on the requested Mongoose connection. ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 225 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 3 of 3 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 1 of 1, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 1 of 1).

## NEST-MONGOOSE-003

MongooseModule.forFeatureAsync expects an array of async model factory definitions; a nullish or non-array value is rejected by the provider builder before Nest can resolve anything. ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L116-L124))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 3 of 3, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 3 of 3).

## NEST-MONGOOSE-004

MongooseModule.forRootAsync() reads connectionName from its options at once, so a call without options throws a TypeError while the module file is loaded. ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20 checks passed and 39 stayed open. The rule reached a decision in 19 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 3 of 3, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 3 of 3).

## NEST-MONGOOSE-005

InjectModel builds its injection token from the model name it is given ("&lt;name>Model" or "&lt;connection>Connection/&lt;name>Model"); without a non-empty name the token cannot match any provider that forFeature/forFeatureAsync registers. ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 24 checks passed and 254 stayed open. The rule reached a decision in 16 repositories.
- **Known mistakes:** 3 of 3 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 1 of 1, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 1 of 1).

## NEST-MONGOOSE-006

SchemaFactory.createForClass delegates to DefinitionsFactory.createForClass, which throws when the target class is missing: 'Target class "undefined" passed in to the "DefinitionsFactory#createForClass()" method is "undefined".' ([source](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 209 checks passed and 20 stayed open. The rule reached a decision in 22 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Adamant-im/currencyinfo](https://github.com/Adamant-im/currencyinfo/tree/43243f0cce14e7367923d2de84948aef41d431be) with release 12.0.2: 4 of 4, [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) with release 12.0.2: 4 of 4, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 12.0.2: 4 of 4).

[All rules](../rules.md)
