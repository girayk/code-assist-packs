# nest-testing (`@nestjs/testing` v12)

Primary verified release: `12.7.2`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-testing.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-testing.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-TEST-001` | `TestingModule.get(token)` | Only static providers can be retrieved with `get`, also inside a test or setup callback that always runs | blocking |
| `NEST-TEST-002` | `Test.createTestingModule(metadata)` | Metadata argument is an object | blocking |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
