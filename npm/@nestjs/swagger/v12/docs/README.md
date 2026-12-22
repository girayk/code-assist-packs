# `@nestjs/swagger` 12.1.3 — code-assist pack

Deterministic rules and reviewed best practices for **Nest OpenAPI 12** (`@nestjs/swagger@12.1.3`,
repo `nestjs/swagger`). Everything in this pack is derived from the pinned checkout and the
archived official documentation; every citation is a pinned `blob/<sha>/...#Lx-Ly` permalink or an
archived docs URL.

- Rules: **6** unique ids, prefix `NEST-OAS-` — **2 blocking** (NEST-OAS-001, NEST-OAS-002),
  **4 advisory** (NEST-OAS-003, NEST-OAS-004, NEST-OAS-005, NEST-OAS-006).
- Manifest declaration: `engines.node` compatibility, range `^20.19.0 || >=22.12.0`.
- Best practices: **22** entries, prefix `NEST-OAS-BP-`, across the 4 required topics.
- Engine-independent contract inventory: **60** numbered rows in [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status, zero-false-positive notes and held contracts: [`evidence.md`](evidence.md).

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| NEST-OAS-001 | `argumentContract` prefix `x-` on `@ApiExtension` argument 0 | yes | `@ApiExtension(key, value)` throws unless the extension key starts with lowercase `x-`. |
| NEST-OAS-002 | `argumentContract` prefix `x-` on `DocumentBuilder#addExtension` argument 0 | yes | `DocumentBuilder.addExtension(key, value, location)` throws unless the extension key starts with lowercase `x-`. A builder chain such as `new DocumentBuilder().setTitle('API').addExtension(...)` is followed. |
| NEST-OAS-003 | manifest `engines` / `node` compatibility range | no | The consumer `engines.node` range must intersect `^20.19.0 \|\| >=22.12.0`, the range this release declares. |
| NEST-OAS-004 | `argumentContract` `oneOf` on `DocumentBuilder#addExtension` argument 2 | no | The third argument is `ExtensionLocation = 'root' \| 'info'` (default `'root'`); any other value misplaces the extension or throws. |
| NEST-OAS-005 | `argumentContract` `array` on `DocumentBuilder#addSecurityRequirements` argument 1 | no | Scope names must be an array of strings (`SecurityRequirementObject = Record<string, string[]>`); a bare string breaks the document. |
| NEST-OAS-006 | `checks` `function` on `SwaggerModule.setup` argument 3, field `patchDocumentOnRequest` | no | `patchDocumentOnRequest` is invoked as a function while serving `swagger-ui-init.js` and the JSON/YAML routes, so it must be one. |

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 5 | Lazy document factory, keeping the docs routes out of production, the independent `ui`/`raw` switches, versioning/global-prefix ordering, `@fastify/static` on Fastify. |
| `dtos-and-cli-plugin` | 6 | Mapped-type imports, unique schema names and `@ApiSchema`, circular relations, CLI plugin file matching and shims, `@ApiPropertyOptional` / `@ApiHideProperty`. |
| `auth-and-security` | 5 | Scheme names shared between `DocumentBuilder` and the decorators, scope arrays, helper option merging, `patchDocumentOnRequest`, document-wide vs per-operation security. |
| `operations-and-responses` | 6 | `operationIdFactory`, `@ApiExtraModels` and `getSchemaPath`, `x-` extensions, global responses/parameters, OpenAPI version selection, global prefix placement. |

## Files

- [`evidence.md`](evidence.md) — one row per rule id: Block / Document / Hold, the reason, and the
  pinned source and upstream test permalinks; a section per new rule; the held/deferred contracts.
- [`sdk-contracts.md`](sdk-contracts.md) — 60 numbered, engine-independent contract rows for
  `@nestjs/swagger@12.1.3` with the detection pattern that would observe each one.

## Verification summary

- Offline citation check: every `source` / `sources` / `test` URL in `pack.json` resolves either to
  a `blob/<sha>` permalink inside the pinned checkout (`dba43d67cfebd36b782d32bccf0101a87224165c`,
  file present, line range inside the file) or to an archived docs page.
- Real-engine smoke cases (kept outside the pack): 19 cases, all passing — violating, valid
  neighbour and unknown/opaque fixtures for each new rule, plus regressions for NEST-OAS-001 and
  NEST-OAS-002.
- Manifest rule fixtures: `>=18 <20` and `^18.0.0` fire; `>=22.12 <23`, `>=18` and a missing
  `engines` field do not; a non-semver range is reported as unknown.

## Zero-false-positive notes

- Blocking is limited to the two `x-` guards that throw with paired upstream tests (NEST-OAS-001,
  NEST-OAS-002). The manifest `engines.node` rule (NEST-OAS-003) is advisory.
- NEST-OAS-003 fires only when the consumer range and the declared range are **disjoint**: a broad
  range such as `>=18` overlaps and is accepted.
- NEST-OAS-004 accepts `'root'`, `'info'` and an omitted argument (`allowMissing`), and reports
  nothing when the location is not a literal.
- NEST-OAS-005 accepts any array, the one-argument form and the whole-object requirement form.
- NEST-OAS-006 only reports a provably non-function value for `patchDocumentOnRequest`; an options
  object that comes from a variable or a spread stays unknown.
- Contracts that cannot be proved from a call site (metadata-dependent warnings, `setOpenAPIVersion`
  regex, plugin options read from `nest-cli.json`) are held and listed in `evidence.md` instead of
  being shipped as rules.
