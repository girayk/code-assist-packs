# nest-terminus (`@nestjs/terminus` v12)

Primary verified release: `12.2.1`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-ext-terminus.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-terminus.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-HEALTH-002` | `MemoryHealthIndicator.checkHeap/checkRSS` | Threshold string uses a supported byte unit | blocking |
| `NEST-HEALTH-003` | `DiskHealthIndicator.checkStorage` | Threshold string uses a supported byte unit | blocking |
| `NEST-HEALTH-004` | `DiskHealthIndicator.checkStorage` | Options argument is an object | advisory |
| `NEST-HEALTH-005` | `FetchHealthIndicator.pingCheck` | A supplied `verify` option is a function | advisory |
| `NEST-HEALTH-006` | `HealthIndicatorService.check(...).down(data)` | Additional data does not use the reserved `status` key | advisory |
| `NEST-HEALTH-007` | `MemoryHealthIndicator.checkHeap/checkRSS(...).cacheFor(ttl)` | Cache TTL is supplied | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
