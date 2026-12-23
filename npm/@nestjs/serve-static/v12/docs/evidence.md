# nest-serve-static evidence

Pinned release: `@nestjs/serve-static` `12.1.1` (commit `e54128c`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-STATIC-001` | Reproduced (blocking) | [serve-static.module.ts](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/serve-static.module.ts#L45-L55) | `forRootAsync()` reads `options.imports` of `undefined`. |
| `NEST-STATIC-002` | Document (advisory) | [express.loader.ts](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | `forRoot({ transformIndexHtml: 'no' })` calls a string for the SPA fallback. |

## Deferred

- **A RegExp cannot be told apart from a string.** With a `serveRoot`, the express loader passes `renderPath` to `validatePath`, which calls `charAt`, so a `RegExp` render path throws ([express.loader.ts](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L126-L135)). The engine resolves a RegExp literal as an unresolved value, not as a known non-string, so a `checks` entry can never report it. Impact: medium. Smallest primitive: a type-aware check for RegExp.
- **Union option types are not expressible.** `exclude` is `string[] | RegExp` and `serveStaticOptions.index` is `boolean | string | string[]` ([serve-static-options.interface.ts](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/interfaces/serve-static-options.interface.ts#L16-L100)). Impact: low. Smallest primitive: a union (`oneOf`) argument test.
- **Variadic options are only checked at the first position.** `forRoot(...options)` accepts any number of option objects, while a selector projects a single argument index. Impact: low. Smallest primitive: variadic argument projection.
