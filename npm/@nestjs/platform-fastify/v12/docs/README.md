# nest-fastify (`@nestjs/platform-fastify` v12)

Primary verified release: `12.7.2`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-http-adapters.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-http-adapters.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-UPLOAD-001` | `MultipartModule.registerAsync(options)` | Options argument is non-nullish | advisory |
| `NEST-UPLOAD-002` | `FastifyAdapter.listen(port)` | Listen argument is supplied | blocking |
| `NEST-UPLOAD-003` | `FastifyAdapter.register(plugin)` | Plugin argument is a function | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
