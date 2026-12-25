# Rules for @nestjs/swagger

This page shows the evidence for each of the 6 rules for `@nestjs/swagger`. The rules were reviewed for release 12.1.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-OAS-001`](#nest-oas-001) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-OAS-002`](#nest-oas-002) | Error | Catches known mistakes, decides in real code | 41 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-OAS-003`](#nest-oas-003) | Warning | Catches known mistakes, decides in real code | 122 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-OAS-004`](#nest-oas-004) | Warning | Catches known mistakes, decides in real code | 41 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-OAS-005`](#nest-oas-005) | Warning | Catches known mistakes, decides in real code | 15 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-OAS-006`](#nest-oas-006) | Warning | Catches known mistakes, decides in real code | 5 | 28 | 0 | 0 | 0 | 3 of 3 |

## NEST-OAS-001

ApiExtension keys must start with the lowercase x- prefix. ([source](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/decorators/api-extension.decorator.ts#L16-L33))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 2 of 2, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 2 of 2).

## NEST-OAS-002

DocumentBuilder.addExtension keys must start with the lowercase x- prefix. ([source](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 6 of 6 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 2 of 2, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 2 of 2, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 2 of 2).

## NEST-OAS-003

The consumer Node.js engine declaration must overlap the range declared by @nestjs/swagger 12 (^20.19.0 \|\| >=22.12.0). ([source](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 122 checks passed and 0 stayed open. The rule reached a decision in 77 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 1 of 1).

## NEST-OAS-004

The third argument of DocumentBuilder.addExtension is ExtensionLocation = 'root' \| 'info' (default 'root'). Any other value writes the extension onto this.document[location] instead of the document root: a name no document field matches throws a TypeError, and an array-valued field such as tags or servers drops the property when the document is serialized. ([source](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 41 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 1 of 1).

## NEST-OAS-005

addSecurityRequirements(name, requirements) copies requirements verbatim into the security requirement object, which is a Record&lt;string, string[]>; a non-array second argument produces a document that fails OpenAPI validation. Omit it to document the scheme without scopes. ([source](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 1 of 1).

## NEST-OAS-006

SwaggerCustomOptions.patchDocumentOnRequest is called as a function while serving swagger-ui-init.js (and again for the JSON/YAML definition routes), so a truthy non-function value throws on the first documentation request. ([source](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 28 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 3 of 3 caught ([CatsMiaow/nestjs-project-structure](https://github.com/CatsMiaow/nestjs-project-structure/tree/1a75480c6ffd0dbe9ba0562ed9f2367070125c24) with release 12.0.2: 1 of 1, [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) with release 12.0.1: 1 of 1, [darraghoriordan/nest-backend-libs](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) with release 12.1.3: 1 of 1).

[All rules](../rules.md)
