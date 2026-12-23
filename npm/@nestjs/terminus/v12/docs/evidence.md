# nest-terminus evidence

Pinned release: `@nestjs/terminus` `12.2.1` (commit `b89a846`).

## Rules

| Rule | Decision | Upstream source | Counterexample |
| --- | --- | --- | --- |
| `NEST-HEALTH-002` | Reproduced (blocking) | [units.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | `checkHeap('heap', '150MB')` throws for the unknown unit; covered by [units.spec.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.spec.ts#L46-L71). |
| `NEST-HEALTH-003` | Reproduced (blocking) | [units.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | `checkStorage('disk', { path: '/', threshold: '50GB' })` throws; covered by [disk.health.spec.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.spec.ts#L55-L60). |
| `NEST-HEALTH-004` | Reproduced (advisory) | [disk.health.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | `checkStorage('disk')` reads `options.threshold` of `undefined`. |
| `NEST-HEALTH-005` | Document (advisory) | [fetch.health.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/http/fetch.health.ts#L134-L138) | `pingCheck('x', url, { verify: 'no' })` calls a string. |
| `NEST-HEALTH-006` | Reproduced (blocking) | [health-indicator-session.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | `down({ status: 'x' })` throws `"status" is a reserved key`; the shared `compose` path is asserted by [health-indicator-session.spec.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.spec.ts#L27-L31) for `up`. |
| `NEST-HEALTH-007` | Reproduced (blocking) | [health-check-attempt.ts](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-check-attempt.ts#L325-L331) | `cacheFor()` parses `undefined` as a duration and throws `Cache TTL: Invalid duration`. |

## Deferred

- **Annotation-derived receivers stay unresolved.** `HealthIndicatorService` and `MemoryHealthIndicator` are normally injected, so `service.check(...).down(...)` and `memory.checkHeap(...).cacheFor(...)` match the selector origin but their checks are reported as unresolved instead of decided. Impact: high. Smallest primitive: allow an annotation-derived instance receiver when the type is imported from the pack dependency.
- **Exclusive presence is not expressible.** Disk options require exactly one of `threshold` and `thresholdPercent` ([disk-health-options.type.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/disk/disk-health-options.type.ts#L48-L51)). `exactlyOneTruthy` treats `0` as absent, though `0` is a valid threshold, so it would report false positives. Impact: low. Smallest primitive: `exactlyOnePresent`.
