# nest-fastify evidence

Pinned release: `@nestjs/platform-fastify` `12.7.2` (`@nestjs/nest` tag `v12.7.2`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-UPLOAD-001` | Reproduced (blocking) | [multipart.module.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/multipart/multipart.module.ts) | `MultipartModule.registerAsync()` reads `options.imports`. |
| `NEST-UPLOAD-002` | Reproduced (blocking) | [fastify-adapter.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L810-L861) | `adapter.listen()` derives port `NaN` and throws `ERR_SOCKET_BAD_PORT`; invalid ports are covered by [fastify-adapter.spec.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/test/adapters/fastify-adapter.spec.ts#L3273-L3286). |
| `NEST-UPLOAD-003` | Reproduced (advisory) | [fastify-adapter.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L1194-L1212) | `adapter.register('no')` hands a string to Fastify as a plugin. |

## Deferred

- **Nested values of an options object are not checked.** `multipart.limits` is projected by key, but `fileSize`, `files`, `fields` and `parts` must also be numbers; a string limit reaches `@fastify/multipart` unchanged ([fastify-adapter.ts](https://github.com/nestjs/nest/blob/v12.7.2/packages/platform-fastify/adapters/fastify-adapter.ts#L1224-L1248)). Impact: medium. Smallest primitive: a nested field value check.
