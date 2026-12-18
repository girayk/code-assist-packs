# nest-swagger evidence (`@nestjs/swagger` 12.1.3)

Upstream pinned at commit `37db774e171896d77b61c85e3c8218648a5e835d`.

## Rules

| ID | API | kind | mode | why |
| --- | --- | --- | --- | --- |
| NEST-OAS-001 | `@ApiExtension(key, ...)` | prefix `x-` | blocking | Decorator throws when the key is not prefixed with `x-` (lib/decorators/api-extension.decorator.ts L16-L33; test/decorators/api-extension.decorator.spec.ts L175-L202). |
| NEST-OAS-002 | `DocumentBuilder#addExtension(key, ...)` | prefix `x-` | blocking | Method throws "Extension key is not prefixed" (lib/document-builder.ts L153-L171); asserted by e2e/validate-schema.e2e-spec.ts L418-L424. |

## Deferred

- `DocumentBuilder#setBasePath`: logs a deprecation warning on every call (lib/document-builder.ts L121-L129). No argumentContract test kind flags a call regardless of its arguments, so it is not exactly expressible.
- `DocumentBuilder#setOpenAPIVersion`: only warns when the version does not match `x.x.x`; no regex/semver test kind exists.
- `getSchemaPath`: returns an empty schema name for non-function values instead of throwing; no rejection.
- `SwaggerModule.createDocument` / `SwaggerModule.setup`: no argument guards in the pinned source; duplicate-DTO and webhook-conflict warnings depend on resolved metadata, not call arguments.
- `@ApiTags` hierarchy fields warning: depends on object field contents (`parent`/`kind`) and does not throw; not expressible with the available kinds.
- schema-object-factory L727-L747 throw: depends on resolved type metadata, not a call-site argument (already listed as evidence for the pack).
