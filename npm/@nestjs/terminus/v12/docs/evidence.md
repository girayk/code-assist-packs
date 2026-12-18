# nest-terminus evidence

Pinned release: `@nestjs/terminus` `12.2.1` (commit `b89a846`).

## Rules

| Rule | Upstream source | Counterexample |
| --- | --- | --- |
| `NEST-HEALTH-002` | [units.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/utils/units.ts#L57-L68) | `checkHeap('heap', '150MB')` throws for the unknown unit; covered by [units.spec.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/utils/units.spec.ts#L46-L71). |
| `NEST-HEALTH-003` | [units.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/utils/units.ts#L57-L68) | `checkStorage('disk', { path: '/', threshold: '50GB' })` throws; covered by [disk.health.spec.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/disk/disk.health.spec.ts#L55-L60). |
| `NEST-HEALTH-004` | [disk.health.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/disk/disk.health.ts#L64-L69) | `checkStorage('disk')` reads `options.threshold` of `undefined`. |
| `NEST-HEALTH-005` | [fetch.health.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/http/fetch.health.ts#L134-L138) | `pingCheck('x', url, { verify: 'no' })` calls a string. |

## Deferred

- **Returned-object method calls are not followed.** `checkHeap(...).cacheFor(ttl)` validates the TTL only on the returned `HealthCheckAttempt` ([health-check-attempt.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/service/health-check-attempt.ts#L325-L330)); the engine does not track return types of instance methods. Impact: medium. Smallest primitive: a result-type member selector.
- **A reserved key cannot be forbidden.** `up`/`down` reject additional data with a `status` key ([health-indicator-session.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/service/health-indicator-session.ts#L32-L39)). Impact: low. Smallest primitive: a forbidden-field check on an argument object.
- **Exclusive presence is not expressible.** Disk options require exactly one of `threshold` and `thresholdPercent` ([disk-health-options.type.ts](https://github.com/nestjs/terminus/blob/b89a846027d47685a10623098e35865cfc5daebc/lib/health-indicator/disk/disk-health-options.type.ts#L48-L51)). `exactlyOneTruthy` treats `0` as absent, though `0` is a valid threshold, so it would report false positives. Impact: low. Smallest primitive: `exactlyOnePresent`.
