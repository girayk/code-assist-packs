# nest-serve-static (`@nestjs/serve-static` v12)

Primary verified release: `12.1.1`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-ext-serve-static.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-serve-static.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-STATIC-001` | `ServeStaticModule.forRootAsync(options)` | Options argument is non-nullish | advisory |
| `NEST-STATIC-002` | `ServeStaticModule.forRoot(options)` | A supplied `transformIndexHtml` option is a function | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
