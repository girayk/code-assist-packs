# Wecamp13/wecamp-be

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Wecamp13/wecamp-be](https://github.com/Wecamp13/wecamp-be) |
| Commit | [`bf813bd`](https://github.com/Wecamp13/wecamp-be/tree/bf813bdad1d99c4547bd07991e11ac7f4153a7b3) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 169 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,078 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 1,850 | The code follows the rule |
| Open | 218 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **2,078** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Wecamp13__wecamp-be.csv](Wecamp13__wecamp-be.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Not reviewed |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/common/interceptors/transform.interceptor.ts:10](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/common/interceptors/transform.interceptor.ts#L10)

</details>

### 2. Warning: `TYPEORM-011`, 1 place

| | |
|---|---|
| Rule | `TYPEORM-011` ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535)) |
| Severity | Warning |
| Library | `typeorm` 1.1.3 |
| Review | Not reviewed |

**Problem.** DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Use parameters: dataSource.query('SELECT * FROM users WHERE id = $1', [id]), or express the query with the query builder.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 128 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 53 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 32 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **218** | |

<details>
<summary>All 218 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/modules/media/media.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/media.module.ts#L8) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/modules/redis/redis.module.ts:6](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/redis/redis.module.ts#L6) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/modules/media/media.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/media.module.ts#L8) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/modules/redis/redis.module.ts:6](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/redis/redis.module.ts#L6) | Unresolved factory cycle |
| 5 | `NEST-DI-001` | [src/modules/media/providers/imagekit.provider.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/providers/imagekit.provider.ts#L8) | unavailable value ConfigService at src/modules/media/providers/imagekit.provider.ts:8 |
| 6 | `NEST-DI-001` | [src/modules/redis/redis.provider.ts:7](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/redis/redis.provider.ts#L7) | unavailable value ConfigService at src/modules/redis/redis.provider.ts:7 |
| 7 | `NEST-DI-002` | [src/main.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/main.ts#L12) | Unresolved lookup lifetime |
| 8 | `NEST-DI-003` | [src/main.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/main.ts#L12) | Unresolved lookup lifetime |
| 9 | `NEST-DI-006` | [src/modules/appointments/appointment-transition.service.ts:44](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointment-transition.service.ts#L44) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/appointments/appointment-transition.service.ts:46](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointment-transition.service.ts#L46) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/appointments/appointments.service.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.service.ts#L64) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/appointments/appointments.service.ts:66](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.service.ts#L66) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/appointments/appointments.service.ts:69](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.service.ts#L69) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:44](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L44) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:47](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L47) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:50](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L50) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:53](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L53) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:59](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L59) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:61](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L61) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:63](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L63) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/auth/guards/auth.guard.ts:14](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/auth.guard.ts#L14) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/auth/guards/auth.guard.ts:15](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/auth.guard.ts#L15) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/auth/guards/roles.guard.ts:17](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/roles.guard.ts#L17) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/auth/guards/roles.guard.ts:18](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/roles.guard.ts#L18) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/auth/strategies/google.strategy.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/strategies/google.strategy.ts#L8) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/clinic-services/clinic-service-status.service.ts:43](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-service-status.service.ts#L43) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/clinic-services/clinic-service-status.service.ts:44](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-service-status.service.ts#L44) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/clinic-services/clinic-service-status.service.ts:46](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-service-status.service.ts#L46) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/clinic-services/clinic-services.service.ts:33](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L33) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/clinic-services/clinic-services.service.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L35) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/clinic-services/clinic-services.service.ts:37](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L37) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/clinic-services/clinic-services.service.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L39) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/modules/clinic-services/clinic-services.service.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L41) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/clinic-services/guards/clinic-assignment.guard.ts:20](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/clinic-assignment.guard.ts#L20) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/clinic-services/guards/clinic-assignment.guard.ts:22](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/clinic-assignment.guard.ts#L22) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/clinic-services/guards/clinic-assignment.guard.ts:24](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/clinic-assignment.guard.ts#L24) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/clinic-services/guards/patch-clinic-service-body.guard.ts:19](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/patch-clinic-service-body.guard.ts#L19) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/clinics/clinics-auth.reader.ts:13](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics-auth.reader.ts#L13) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/clinics/clinics.service.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L35) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/clinics/clinics.service.ts:37](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L37) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/clinics/clinics.service.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L39) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/modules/clinics/clinics.service.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L41) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/media/media.service.ts:70](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/media.service.ts#L70) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/media/providers/imagekit.provider.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/providers/imagekit.provider.ts#L8) | unavailable value ConfigService at src/modules/media/providers/imagekit.provider.ts:8 |
| 45 | `NEST-DI-006` | [src/modules/pets/pets.service.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.service.ts#L31) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/pets/pets.service.ts:33](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.service.ts#L33) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/profile/profile.service.ts:21](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L21) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/profile/profile.service.ts:24](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L24) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/redis/redis.provider.ts:7](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/redis/redis.provider.ts#L7) | unavailable value ConfigService at src/modules/redis/redis.provider.ts:7 |
| 50 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.service.ts#L16) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:19](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.service.ts#L19) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/users/users.service.ts:24](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L24) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/users/users.service.ts:27](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L27) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/users/users.service.ts:30](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L30) | Unsupported or implicit key |
| 55 | `NEST-DI-009` | [src/modules/appointments/appointment-transition.service.ts:44](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointment-transition.service.ts#L44) | Unsupported or implicit key |
| 56 | `NEST-DI-009` | [src/modules/appointments/appointments.service.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.service.ts#L64) | Unsupported or implicit key |
| 57 | `NEST-DI-009` | [src/modules/appointments/appointments.service.ts:66](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.service.ts#L66) | Unsupported or implicit key |
| 58 | `NEST-DI-009` | [src/modules/auth/guards/roles.guard.ts:17](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/roles.guard.ts#L17) | Unsupported or implicit key |
| 59 | `NEST-DI-009` | [src/modules/auth/guards/roles.guard.ts:18](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/guards/roles.guard.ts#L18) | Unsupported or implicit key |
| 60 | `NEST-DI-009` | [src/modules/clinic-services/clinic-service-status.service.ts:44](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-service-status.service.ts#L44) | Unsupported or implicit key |
| 61 | `NEST-DI-009` | [src/modules/clinic-services/clinic-services.service.ts:33](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L33) | Unsupported or implicit key |
| 62 | `NEST-DI-009` | [src/modules/clinic-services/clinic-services.service.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L35) | Unsupported or implicit key |
| 63 | `NEST-DI-009` | [src/modules/clinic-services/clinic-services.service.ts:37](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L37) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [src/modules/clinic-services/clinic-services.service.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.service.ts#L39) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [src/modules/clinic-services/guards/clinic-assignment.guard.ts:20](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/clinic-assignment.guard.ts#L20) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [src/modules/clinic-services/guards/clinic-assignment.guard.ts:22](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/guards/clinic-assignment.guard.ts#L22) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [src/modules/clinics/clinics.service.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L35) | Unsupported or implicit key |
| 68 | `NEST-DI-009` | [src/modules/clinics/clinics.service.ts:37](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L37) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [src/modules/clinics/clinics.service.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.service.ts#L39) | Unsupported or implicit key |
| 70 | `NEST-DI-009` | [src/modules/media/providers/imagekit.provider.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/providers/imagekit.provider.ts#L8) | unavailable value ConfigService at src/modules/media/providers/imagekit.provider.ts:8 |
| 71 | `NEST-DI-009` | [src/modules/pets/pets.service.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.service.ts#L31) | Unsupported or implicit key |
| 72 | `NEST-DI-009` | [src/modules/redis/redis.provider.ts:7](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/redis/redis.provider.ts#L7) | unavailable value ConfigService at src/modules/redis/redis.provider.ts:7 |
| 73 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:172](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L172) | Unresolved callable member catch |
| 74 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:209](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L209) | Unproven argument context |
| 75 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:243](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L243) | Unproven argument context |
| 76 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:275](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L275) | Unproven argument context |
| 77 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:335](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L335) | Unproven argument context |
| 78 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:382](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L382) | Unproven argument context |
| 79 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:439](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L439) | Unproven argument context |
| 80 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:496](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L496) | Unproven argument context |
| 81 | `NEST-FILTER-001` | [src/modules/appointments/appointments.controller.ts:543](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.ts#L543) | Unproven argument context |
| 82 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:67](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L67) | Unproven argument context |
| 83 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:92](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L92) | Unproven argument context |
| 84 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:132](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L132) | Unproven argument context |
| 85 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:175](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L175) | Unproven argument context |
| 86 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:221](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L221) | Unproven argument context |
| 87 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:250](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L250) | Unproven argument context |
| 88 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:277](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L277) | Unproven argument context |
| 89 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:315](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L315) | Unproven argument context |
| 90 | `NEST-FILTER-001` | [src/modules/clinics/clinics.controller.ts:352](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.ts#L352) | Unproven argument context |
| 91 | `NEST-FILTER-001` | [src/modules/pets/pets.controller.ts:73](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.controller.ts#L73) | Unproven argument context |
| 92 | `NEST-FILTER-001` | [src/modules/pets/pets.controller.ts:112](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.controller.ts#L112) | Unresolved callable member catch |
| 93 | `NEST-FILTER-001` | [src/modules/pets/pets.controller.ts:163](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.controller.ts#L163) | Unproven argument context |
| 94 | `NEST-GLOBAL-001` | [src/modules/auth/auth.module.ts:54](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L54) | Unresolved shared registration |
| 95 | `NEST-GLOBAL-002` | [src/modules/auth/auth.module.ts:54](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L54) | Unresolved shared registration |
| 96 | `NEST-GLOBAL-003` | [src/modules/auth/auth.module.ts:54](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L54) | Unresolved shared registration |
| 97 | `NEST-INT-001` | [src/modules/media/media.controller.ts:79](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/media/media.controller.ts#L79) | Unresolved callable member intercept |
| 98 | `NEST-INT-002` | [src/main.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/main.ts#L25) | Unresolved callable member intercept |
| 99 | `NEST-JWT-001` | [src/modules/appointments/appointments.controller.spec.ts:495](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.controller.spec.ts#L495) | Unresolved payload or options |
| 100 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:111](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L111) | Unresolved payload or options |
| 101 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:115](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L115) | Unresolved payload or options |
| 102 | `NEST-JWT-001` | [src/modules/clinic-services/clinic-services.controller.spec.ts:115](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.controller.spec.ts#L115) | Unresolved payload or options |
| 103 | `NEST-JWT-001` | [src/modules/clinics/clinics.controller.spec.ts:346](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.spec.ts#L346) | Unresolved payload or options |
| 104 | `NEST-JWT-001` | [src/modules/clinics/clinics.controller.spec.ts:911](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.controller.spec.ts#L911) | Unresolved payload or options |
| 105 | `NEST-JWT-001` | [src/modules/pets/pets.controller.spec.ts:85](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.controller.spec.ts#L85) | Unresolved payload or options |
| 106 | `NEST-MOD-001` | [src/app.module.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L39) | Unresolved import marker |
| 107 | `NEST-MOD-001` | [src/app.module.ts:40](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L40) | Unresolved import marker |
| 108 | `NEST-MOD-001` | [src/app.module.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L41) | Unresolved import marker |
| 109 | `NEST-MOD-001` | [src/app.module.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L64) | Unresolved import marker |
| 110 | `NEST-MOD-001` | [src/modules/appointments/appointments.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.module.ts#L12) | Unresolved import marker |
| 111 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 112 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 113 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L35) | Unresolved import marker |
| 114 | `NEST-MOD-001` | [src/modules/clinic-services/clinic-services.module.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.module.ts#L16) | Unresolved import marker |
| 115 | `NEST-MOD-001` | [src/modules/clinics/clinics.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.module.ts#L12) | Unresolved import marker |
| 116 | `NEST-MOD-001` | [src/modules/pets/pets.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.module.ts#L9) | Unresolved import marker |
| 117 | `NEST-MOD-001` | [src/modules/profile/profile.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.module.ts#L8) | Unresolved import marker |
| 118 | `NEST-MOD-001` | [src/modules/roles/roles.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.module.ts#L8) | Unresolved import marker |
| 119 | `NEST-MOD-001` | [src/modules/users/users.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.module.ts#L9) | Unresolved import marker |
| 120 | `NEST-MOD-002` | [src/app.module.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L39) | Unresolved import marker |
| 121 | `NEST-MOD-002` | [src/app.module.ts:40](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L40) | Unresolved import marker |
| 122 | `NEST-MOD-002` | [src/app.module.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L41) | Unresolved import marker |
| 123 | `NEST-MOD-002` | [src/app.module.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L64) | Unresolved import marker |
| 124 | `NEST-MOD-002` | [src/modules/appointments/appointments.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.module.ts#L12) | Unresolved import marker |
| 125 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 126 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 127 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L35) | Unresolved import marker |
| 128 | `NEST-MOD-002` | [src/modules/clinic-services/clinic-services.module.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.module.ts#L16) | Unresolved import marker |
| 129 | `NEST-MOD-002` | [src/modules/clinics/clinics.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.module.ts#L12) | Unresolved import marker |
| 130 | `NEST-MOD-002` | [src/modules/pets/pets.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.module.ts#L9) | Unresolved import marker |
| 131 | `NEST-MOD-002` | [src/modules/profile/profile.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.module.ts#L8) | Unresolved import marker |
| 132 | `NEST-MOD-002` | [src/modules/roles/roles.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.module.ts#L8) | Unresolved import marker |
| 133 | `NEST-MOD-002` | [src/modules/users/users.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.module.ts#L9) | Unresolved import marker |
| 134 | `NEST-MOD-003` | [src/app.module.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L39) | Unresolved import marker |
| 135 | `NEST-MOD-003` | [src/app.module.ts:40](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L40) | Unresolved import marker |
| 136 | `NEST-MOD-003` | [src/app.module.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L41) | Unresolved import marker |
| 137 | `NEST-MOD-003` | [src/app.module.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L64) | Unresolved import marker |
| 138 | `NEST-MOD-003` | [src/modules/appointments/appointments.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.module.ts#L12) | Unresolved import marker |
| 139 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 140 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L31) | Unresolved import marker |
| 141 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L35) | Unresolved import marker |
| 142 | `NEST-MOD-003` | [src/modules/clinic-services/clinic-services.module.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.module.ts#L16) | Unresolved import marker |
| 143 | `NEST-MOD-003` | [src/modules/clinics/clinics.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.module.ts#L12) | Unresolved import marker |
| 144 | `NEST-MOD-003` | [src/modules/pets/pets.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.module.ts#L9) | Unresolved import marker |
| 145 | `NEST-MOD-003` | [src/modules/profile/profile.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.module.ts#L8) | Unresolved import marker |
| 146 | `NEST-MOD-003` | [src/modules/roles/roles.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.module.ts#L8) | Unresolved import marker |
| 147 | `NEST-MOD-003` | [src/modules/users/users.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.module.ts#L9) | Unresolved import marker |
| 148 | `NEST-MOD-004` | [src/app.module.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L39) | Unresolved collection entry |
| 149 | `NEST-MOD-004` | [src/app.module.ts:40](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L40) | Unresolved collection entry |
| 150 | `NEST-MOD-004` | [src/app.module.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L41) | Unresolved collection entry |
| 151 | `NEST-MOD-004` | [src/app.module.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L64) | Unresolved collection entry |
| 152 | `NEST-MOD-004` | [src/modules/appointments/appointments.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.module.ts#L12) | Unresolved collection entry |
| 153 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 154 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L31) | Unresolved collection entry |
| 155 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L35) | Unresolved collection entry |
| 156 | `NEST-MOD-004` | [src/modules/clinic-services/clinic-services.module.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.module.ts#L16) | Unresolved collection entry |
| 157 | `NEST-MOD-004` | [src/modules/clinics/clinics.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.module.ts#L12) | Unresolved collection entry |
| 158 | `NEST-MOD-004` | [src/modules/pets/pets.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.module.ts#L9) | Unresolved collection entry |
| 159 | `NEST-MOD-004` | [src/modules/profile/profile.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.module.ts#L8) | Unresolved collection entry |
| 160 | `NEST-MOD-004` | [src/modules/roles/roles.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.module.ts#L8) | Unresolved collection entry |
| 161 | `NEST-MOD-004` | [src/modules/users/users.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.module.ts#L9) | Unresolved collection entry |
| 162 | `NEST-MOD-005` | [src/app.module.ts:39](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L39) | Unresolved collection entry |
| 163 | `NEST-MOD-005` | [src/app.module.ts:40](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L40) | Unresolved collection entry |
| 164 | `NEST-MOD-005` | [src/app.module.ts:41](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L41) | Unresolved collection entry |
| 165 | `NEST-MOD-005` | [src/app.module.ts:64](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.module.ts#L64) | Unresolved collection entry |
| 166 | `NEST-MOD-005` | [src/modules/appointments/appointments.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/appointments/appointments.module.ts#L12) | Unresolved collection entry |
| 167 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:25](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 168 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:31](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L31) | Unresolved collection entry |
| 169 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:35](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L35) | Unresolved collection entry |
| 170 | `NEST-MOD-005` | [src/modules/clinic-services/clinic-services.module.ts:16](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinic-services/clinic-services.module.ts#L16) | Unresolved collection entry |
| 171 | `NEST-MOD-005` | [src/modules/clinics/clinics.module.ts:12](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/clinics/clinics.module.ts#L12) | Unresolved collection entry |
| 172 | `NEST-MOD-005` | [src/modules/pets/pets.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/pets/pets.module.ts#L9) | Unresolved collection entry |
| 173 | `NEST-MOD-005` | [src/modules/profile/profile.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.module.ts#L8) | Unresolved collection entry |
| 174 | `NEST-MOD-005` | [src/modules/roles/roles.module.ts:8](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.module.ts#L8) | Unresolved collection entry |
| 175 | `NEST-MOD-005` | [src/modules/users/users.module.ts:9](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.module.ts#L9) | Unresolved collection entry |
| 176 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:63](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L63) | Unresolved collection entry |
| 177 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:63](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L63) | Unresolved collection entry |
| 178 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:63](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L63) | Unresolved local export token |
| 179 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:63](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.module.ts#L63) | Unresolved local export token |
| 180 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/auth.strategy.ts:18](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/strategies/auth.strategy.ts#L18) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 181 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/google.strategy.ts:7](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/strategies/google.strategy.ts#L7) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 182 | `NEST-PIPE-002` | [src/main.ts:18](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/main.ts#L18) | Unresolved callable member transform |
| 183 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 184 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 185 | `TYPEORM-007` | [src/database/seeds/role.seeder.ts:28](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/seeds/role.seeder.ts#L28) | Cannot verify typeorm#DataSource.getRepository where |
| 186 | `TYPEORM-007` | [src/database/seeds/user.seeder.ts:48](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/seeds/user.seeder.ts#L48) | Cannot verify typeorm#DataSource.getRepository where |
| 187 | `TYPEORM-007` | [src/database/seeds/user.seeder.ts:58](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/seeds/user.seeder.ts#L58) | Cannot verify typeorm#DataSource.getRepository where |
| 188 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:141](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L141) | Cannot verify typeorm#Repository where |
| 189 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:159](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L159) | Cannot verify typeorm#Repository where |
| 190 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:315](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L315) | Cannot verify typeorm#Repository where |
| 191 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:338](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L338) | Cannot verify typeorm#Repository where |
| 192 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:349](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L349) | Cannot verify typeorm#Repository where |
| 193 | `TYPEORM-007` | [src/modules/profile/profile.service.ts:28](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L28) | Cannot verify typeorm#Repository where |
| 194 | `TYPEORM-007` | [src/modules/profile/profile.service.ts:51](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L51) | Cannot verify typeorm#Repository where |
| 195 | `TYPEORM-007` | [src/modules/profile/profile.service.ts:58](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L58) | Cannot verify typeorm#Repository where |
| 196 | `TYPEORM-007` | [src/modules/profile/profile.service.ts:119](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/profile/profile.service.ts#L119) | Cannot verify typeorm#Repository where |
| 197 | `TYPEORM-007` | [src/modules/roles/roles.service.ts:86](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/roles/roles.service.ts#L86) | Cannot verify typeorm#Repository where |
| 198 | `TYPEORM-007` | [src/modules/users/users.service.ts:159](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L159) | Cannot verify typeorm#Repository where |
| 199 | `TYPEORM-007` | [src/modules/users/users.service.ts:174](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L174) | Cannot verify typeorm#Repository where |
| 200 | `TYPEORM-007` | [src/modules/users/users.service.ts:228](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/users/users.service.ts#L228) | Cannot verify typeorm#Repository where |
| 201 | `TYPEORM-009` | [src/modules/auth/auth.service.ts:271](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/modules/auth/auth.service.ts#L271) | Unresolved argument of typeorm#Repository |
| 202 | `TYPEORM-011` | [src/database/migrations/clinic-services.migration.spec.ts:100](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L100) | Unresolved argument of typeorm#DataSource |
| 203 | `TYPEORM-011` | [src/database/migrations/clinic-services.migration.spec.ts:106](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L106) | Unresolved argument of typeorm#DataSource |
| 204 | `TYPEORM-011` | [src/database/migrations/clinic-services.migration.spec.ts:115](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L115) | Unresolved argument of typeorm#DataSource |
| 205 | `TYPEORM-011` | [src/database/migrations/clinic-services.migration.spec.ts:121](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L121) | Unresolved argument of typeorm#DataSource |
| 206 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:154](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L154) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 207 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:213](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L213) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 208 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:222](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L222) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 209 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:231](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L231) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 210 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:240](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L240) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 211 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:267](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L267) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 212 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:270](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L270) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 213 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:275](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L275) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 214 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:281](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L281) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 215 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:285](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L285) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 216 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:291](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L291) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 217 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:298](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L298) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 218 | `TYPEORM-012` | [src/database/migrations/clinic-services.migration.spec.ts:305](https://github.com/Wecamp13/wecamp-be/blob/bf813bdad1d99c4547bd07991e11ac7f4153a7b3/src/database/migrations/clinic-services.migration.spec.ts#L305) | Unresolved argument of typeorm#DataSource.createQueryRunner |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 1,545 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 210 | 173 | 2 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 59 | 0 | 0 |
| `typeorm` | 1.1.3 | 1 | 4 | 34 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 17 | 2 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 7 | 7 | 0 |
| `ioredis` | 6.1.0 | 0 | 4 | 0 | 3 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.10 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **1,850** | **218** | **8** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 20 | 46 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 48 | 18 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 21 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 7 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 5 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 14 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 14 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 14 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 14 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 14 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 23 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 17 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 18 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 20 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 20 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 6 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 183 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 840 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 183 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 339 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 16 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 1 | 0 | 4 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 13 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/bullmq`, `@nestjs/schedule`, `bullmq`, `passport`, `pg`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@imagekit/nodejs`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/ms`, `@types/node`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/passport-local`, `@types/qrcode`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `cron`, `dotenv`, `husky`, `ms`, `nestjs-i18n`, `oxlint`, `oxlint-tsgolint`, `passport-google-oauth20`, `passport-jwt`, `passport-local`, `prettier`, `qrcode`, `reflect-metadata`, `source-map-support`, `swagger-ui-express`, `typeorm-extension`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Wecamp13/wecamp-be.git
cd wecamp-be
git checkout bf813bdad1d99c4547bd07991e11ac7f4153a7b3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
