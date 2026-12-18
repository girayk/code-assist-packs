# nest-axios (`@nestjs/axios` v12)

Primary verified release: `12.0.2`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-ext-axios.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-axios.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-AXIOS-001` | `HttpModule.register(config)` | Config argument is non-nullish | advisory |
| `NEST-AXIOS-002` | `HttpModule.registerAsync(options)` | Options argument is non-nullish | advisory |
| `NEST-AXIOS-003` | `HttpService.get(url)` | URL argument is supplied | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
