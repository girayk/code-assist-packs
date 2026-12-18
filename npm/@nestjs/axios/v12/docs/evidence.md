# nest-axios evidence

Pinned release: `@nestjs/axios` `12.0.2` (commit `9cb7ec4`).

## Rules

| Rule | Upstream source | Counterexample |
| --- | --- | --- |
| `NEST-AXIOS-001` | [http.module.ts](https://github.com/nestjs/axios/blob/9cb7ec434e114609bf4a542a7eb264bc6e0c49cf/lib/http.module.ts#L33-L41) | `HttpModule.register()` reads `config.global`. |
| `NEST-AXIOS-002` | [http.module.ts](https://github.com/nestjs/axios/blob/9cb7ec434e114609bf4a542a7eb264bc6e0c49cf/lib/http.module.ts#L50-L55) | `HttpModule.registerAsync()` reads `options.global` and `options.imports`. |
| `NEST-AXIOS-003` | [http.service.ts](https://github.com/nestjs/axios/blob/9cb7ec434e114609bf4a542a7eb264bc6e0c49cf/lib/http.service.ts#L22-L27) | `HttpService.get()` sends a request without a URL. |

## Deferred

- **No at-least-one primitive.** `registerAsync` requires one of `useFactory`, `useClass` or `useExisting`; otherwise the provider is registered with an `undefined` injection token ([http.module.ts](https://github.com/nestjs/axios/blob/9cb7ec434e114609bf4a542a7eb264bc6e0c49cf/lib/http.module.ts#L71-L101)). Impact: medium. Smallest primitive: `atLeastOnePresent` over an argument object.
