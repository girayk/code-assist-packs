# Evidence — `@nestjs/swagger` 12.1.3 pack

Pinned checkout: `nestjs/swagger` @ `dba43d67cfebd36b782d32bccf0101a87224165c`
(`manifest.json` of the release: version `12.1.3`, `engines.node: ^20.19.0 || >=22.12.0`,
`exports` for `.`, `./plugin`, `./package.json`). Every link below is either a pinned
`blob/<sha>/...#Lx-Ly` permalink from that checkout or the archived official documentation page
(kept with its `.md` suffix exactly as published). Status meanings:

- **Block** — allowed to fail a build: a manifest `engines.node` match, a `prohibit` on a symbol
  verified absent from the package, or a runtime `throw` with a paired upstream test.
- **Document** — a real contract that is not provable under the blocking bar; shipped as
  `advisory: true`.
- **Hold** — a contract that is known but deliberately not encoded (reason given).

The two pre-existing rules (NEST-OAS-001, NEST-OAS-002) are preserved byte-identically in
`pack.json`, including their original permalinks; the rows below also point at the same lines in
the pinned checkout.

## Rule rows

| Rule | Status | Why | Source / test |
| --- | --- | --- | --- |
| NEST-OAS-001 | Block (c) | `@ApiExtension(extensionKey, ...)` throws `Extension key is not prefixed. Please ensure you prefix it with \`x-\`.` when the key does not start with `x-`, and the decorator spec asserts that message for the same condition. | [api-extension.decorator.ts#L19-L24](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/decorators/api-extension.decorator.ts#L19-L24); test [api-extension.decorator.spec.ts#L175-L202](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/test/decorators/api-extension.decorator.spec.ts#L175-L202) |
| NEST-OAS-002 | Block (c) | `DocumentBuilder.addExtension` repeats the same guard (`!extensionKey.startsWith('x-')`) and throws `Extension key is not prefixed. Please ensure you prefix it with \`x-\`.`, asserted by the schema-validation e2e test. | [document-builder.ts#L153-L162](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L162); test [validate-schema.e2e-spec.ts#L418-L424](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/e2e/validate-schema.e2e-spec.ts#L418-L424) |
| NEST-OAS-003 | Block (a) | `package.json` declares `engines.node: "^20.19.0 \|\| >=22.12.0"`; the manifest declaration rule requires the consumer's `engines.node` range to intersect it. | [package.json#L38-L40](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) |
| NEST-OAS-004 | Document (advisory) | `addExtension`'s third argument is typed `ExtensionLocation = 'root' \| 'info'`; any other value writes into `this.document[location]`, which is a TypeError for a name the document does not have and a silently dropped property for array-valued fields such as `tags`/`servers`. The guard is a TypeScript union, not a runtime throw with an upstream test, so the rule stays advisory. | [document-builder.ts#L153-L171](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171), [open-api-spec.interface.ts#L334](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/interfaces/open-api-spec.interface.ts#L334), [document.base.ts#L3-L14](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/fixtures/document.base.ts#L3-L14) |
| NEST-OAS-005 | Document (advisory) | `addSecurityRequirements(name, requirements = [])` stores the second argument verbatim as `{ [name]: requirements }`, and `SecurityRequirementObject` is `Record<string, string[]>`. A provable non-array value cannot be expressed by the type system alone in plain JS and never throws at call time, so the rule is advisory. | [document-builder.ts#L219-L235](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235), [open-api-spec.interface.ts#L332](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/interfaces/open-api-spec.interface.ts#L332) |
| NEST-OAS-006 | Document (advisory) | `SwaggerCustomOptions.patchDocumentOnRequest` is invoked as a function while serving `swagger-ui-init.js` and again for the JSON/YAML definition routes. A truthy non-function value throws a TypeError on the first documentation request, but the check happens per request and no upstream test asserts it, so the rule stays advisory. | [swagger-custom-options.interface.ts#L63-L67](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/interfaces/swagger-custom-options.interface.ts#L63-L67), [swagger-module.ts#L378-L398](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398), [swagger-module.ts#L483-L503](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L483-L503) |

## NEST-OAS-003 — manifest `engines.node`

Selector: `manifest.declarations[0]` with `feature: "nodeEngineCompatibility"`, `field: "engines"`,
`member: "node"`, `compatibility.range: "^20.19.0 || >=22.12.0"` (the exact string from the
release manifest and from `repo/package.json`).

Behaviour: the engine intersects the consumer's declared `engines.node` range with the declared
range and reports a finding only when the two are disjoint (`semver.intersects`). A range that is
invalid semver leaves the check unknown instead of firing.

Zero-false-positive notes:

- `>=18` does **not** fire: it overlaps `^20.19.0 || >=22.12.0` (Node 20.19+ and 22.12+ satisfy
  both). Disjoint ranges such as `>=18 <20` or `^18.0.0` fire.
- Compatible neighbours `^20.19.0` and `>=22.12 <23` pass.
- A project without an `engines` field is inapplicable (no finding), and a non-semver string
  (`not-a-range`) is reported as unknown, not as a violation.

Smoke fixtures (`work-swagger/cases.json`): `>=18 <20` and `^18.0.0` fire; `>=22.12 <23`, `>=18`
and a missing `engines` field do not; `not-a-range` produces `unknown`. Every manifest fixture also
contains a `@ApiProperty()` DTO so the pack's `openApi` selector has a site.

## NEST-OAS-004 — `DocumentBuilder.addExtension` location argument

Selector: `kind: "instance"`, `names: ["DocumentBuilder"]`, `members: ["addExtension"]`,
`argumentContract` on `argument: 2` with `test: { kind: "oneOf", values: ["root", "info"],
allowMissing: true }`.

Why advisory: the union is enforced by TypeScript only. At runtime a location that names no
document field (`this.document['foo']`) throws a TypeError on assignment; an array-valued field
(`tags`, `servers`) accepts the property and then loses it during `JSON.stringify`. Neither path is
asserted by an upstream test, so the blocking bar is not met.

Zero-false-positive notes: `allowMissing: true` covers the documented default `'root'`; `'root'` and
`'info'` are accepted; any unresolved third argument (variable, spread, function scope) evaluates
to unknown and produces no finding.

Smoke fixtures: `addExtension('x-trace', {...}, 'tags')` fires; `'info'`, `'root'` and an omitted
third argument do not; a location read from `process.env` yields `unknown`.

## NEST-OAS-005 — `DocumentBuilder.addSecurityRequirements` scopes argument

Selector: `kind: "instance"`, `names: ["DocumentBuilder"]`, `members: ["addSecurityRequirements"]`,
`argumentContract` on `argument: 1` with `test: { kind: "array", allowMissing: true }`.

Why advisory: the value is copied verbatim into the document-level `security` array. A non-array
does not throw at call time; it produces a document that violates the Security Requirement Object
shape. No upstream rejection test exists.

Zero-false-positive notes: the default `requirements = []` is covered by `allowMissing: true`; the
whole-object form `addSecurityRequirements({ api_key: [] })` leaves argument 1 missing and is
accepted; an array of any length passes; an unresolved variable is unknown.

Smoke fixtures: `addSecurityRequirements('oauth2', 'pets:write')` fires; `['pets:write']`, the
one-argument form and the object form do not; a variable scope list yields `unknown`.

## NEST-OAS-006 — `SwaggerModule.setup` `patchDocumentOnRequest`

Selector: `kind: "call"`, `names: ["SwaggerModule.setup"]`, `from: "@nestjs/swagger"`, one `checks`
entry on `argument: 3`, `fields: ["patchDocumentOnRequest"]`, `expect: "function"`,
`allowMissing: true`.

Why advisory: the option is a documented callback (`SwaggerCustomOptions`), and the failure surfaces
when a documentation route is requested rather than at setup time; no upstream test asserts it.

Zero-false-positive notes: the option is optional (`allowMissing: true`), arrow functions and
function references satisfy `function`, a spread argument or an options variable makes the site
unknown, and only a provably non-function literal is reported.

Smoke fixtures: `setup('api', app, factory, { patchDocumentOnRequest: true })` fires; an arrow
function and an omitted option do not; `setup` called with an options variable yields `unknown`.

## Held contracts (deliberately not encoded as rules)

| Contract | Status | Why it is held | Evidence |
| --- | --- | --- | --- |
| `DocumentBuilder.setBasePath()` deprecation | Hold | The method logs a warning on every call regardless of its arguments; no argument test kind can flag the call itself, and a per-call rule would fire on correct legacy code. Covered by NEST-OAS-BP-004 / BP-021. | [document-builder.ts#L121-L129](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L121-L129) |
| `DocumentBuilder.setOpenAPIVersion()` non-`x.y.z` warning | Hold | The guard is a regular expression (`/^\d+\.\d+\.\d+$/`) and only warns; no regex or semver argument test kind exists in the engine. Covered by NEST-OAS-BP-021. | [document-builder.ts#L69-L82](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L69-L82) |
| `addExtension` key guard | Hold (already covered) | Same condition as NEST-OAS-002; a third rule for the same call would double-report. | [document-builder.ts#L153-L162](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L162) |
| `SwaggerModule.createDocument` duplicate-DTO warning | Hold | Depends on resolved model metadata, not on call arguments; it also depends on two classes resolving to the same schema name at scan time. Covered by NEST-OAS-BP-007. | [schema-object-factory.ts#L506-L514](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/services/schema-object-factory.ts#L506-L514) |
| Circular dependency throw | Hold | The throw is real and has `type: () => ClassType` as the documented fix, but it depends on resolved type metadata, not on an argument the selector can read. Covered by NEST-OAS-BP-008. | [schema-object-factory.ts#L727-L747](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/services/schema-object-factory.ts#L727-L747) |
| `@ApiTags()` hierarchy-field warning | Hold | The warning depends on object field contents (`parent`/`kind`) inside a decorator argument and never throws. Covered by NEST-OAS-BP-021. | [api-use-tags.decorator.ts#L11-L21](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/decorators/api-use-tags.decorator.ts#L11-L21) |
| Webhook collision warning in `createDocument` | Hold | Fires only when a `@ApiWebhook` handler resolves to the same path and method as a route in a pre-3.1 document — resolved metadata, no call-site evidence. Covered by NEST-OAS-BP-021. | [swagger-module.ts#L194-L208](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L194-L208) |
| CLI plugin `program` throw | Hold | `before()` throws when no `ts.Program` is supplied, but the call site lives in the build tooling (nest-cli or a webpack/jest transformer), not in application code, and the `isolatedModules` cause is a compiler setting. Covered by NEST-OAS-BP-009. | [compiler-plugin.ts#L11-L24](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/plugin/compiler-plugin.ts#L11-L24) |
| Plugin `.ts` suffix warning | Hold | The warning is raised inside `mergePluginOptions` from `nest-cli.json` data, not from a TypeScript call site. Covered by NEST-OAS-BP-009. | [merge-options.ts#L65-L93](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/plugin/merge-options.ts#L65-L93) |
| `useGlobalPrefix` / `ignoreGlobalPrefix` mismatch | Hold | Whether a prefix is missing is a property of two different call sites (`setGlobalPrefix` on the app, `setup` options) and of the generated path strings, not of one argument. Covered by NEST-OAS-BP-022. | [swagger-module.ts#L540-L558](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L540-L558), [swagger-scanner.ts#L89-L91](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-scanner.ts#L89-L91) |
| `raw`/`ui` boolean shape | Hold | A wrong value is any non-boolean, but the engine's `oneOf` test cannot express "boolean or `['json']`/`['yaml']`" without risking a false positive on the documented array form. Covered by NEST-OAS-BP-003. | [swagger-module.ts#L560-L561](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L560-L561), [swagger-custom-options.interface.ts#L28-L37](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/interfaces/swagger-custom-options.interface.ts#L28-L37) |
| `@ApiProperty` option field shapes (`required`, `isArray`, `enum`, `pattern`) | Hold | Each field accepts several documented shapes (for example `enum` takes an array, a TS enum object or a lazy function) and the decorator normalizes them; any single-shape check would flag valid code. Covered by NEST-OAS-BP-011 and rows 49-50 of `sdk-contracts.md`. | [api-property.decorator.ts#L63-L127](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/decorators/api-property.decorator.ts#L63-L127) |
| `@ApiQuery`/`@ApiParam` `extensions` keys | Hold | The decorators prefix missing `x-` themselves, so there is no violation to flag; a rule requiring `x-` would be wrong here. | [api-query.decorator.ts#L76-L84](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/decorators/api-query.decorator.ts#L76-L84) |

## Deliberately out of scope

- Generic NestJS HTTP topics (guards, interceptors, pipes, versioning semantics themselves) are
  outside this pack; only their effect on the generated document is covered.
- `SwaggerModule` UI asset layout, `swagger-ui-dist` content and the generated HTML are documented
  where they change a consumer decision (BP-002, BP-003, BP-005) and otherwise left to row 38 of
  `sdk-contracts.md`.
- Type-only contracts (interfaces such as `SwaggerDocumentOptions`, `SwaggerCustomOptions`,
  `OpenApiSpec`) are inventoried in `sdk-contracts.md` rather than encoded as rules, because the
  engine observes call sites, not type assignments.
