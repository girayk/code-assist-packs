# nest-passport (`@nestjs/passport` v12)

Primary verified release: `12.0.2`.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nestjs-ext-passport.md](https://github.com/girayk/code-assist/blob/main/docs/research/nestjs-ext-passport.md)
- [nestjs-integrations-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nestjs-integrations-coverage.md)

## Rules

| Rule | API | Check | Severity |
| --- | --- | --- | --- |
| `NEST-PASSPORT-001` | `PassportStrategy(Strategy)` | First argument is a strategy constructor | advisory |
| `NEST-PASSPORT-002` | `PassportModule.registerAsync(options)` | Options are non-nullish before `imports` is read | advisory |

Upstream proof and deferred engine gaps: [evidence.md](evidence.md).
