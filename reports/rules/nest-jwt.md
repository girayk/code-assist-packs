# Rules for @nestjs/jwt

This page shows the evidence for each of the 6 rules for `@nestjs/jwt`. The rules were reviewed for release 12.0.5. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NEST-JWT-001`](#nest-jwt-001) | Error | Catches known mistakes, no decision in real code | 0 | 354 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-JWT-002`](#nest-jwt-002) | Error | Catches known mistakes, decides in real code | 42 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-JWT-003`](#nest-jwt-003) | Error | Catches known mistakes, decides in real code | 80 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`NEST-JWT-004`](#nest-jwt-004) | Warning | Catches known mistakes, decides in real code | 109 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NEST-JWT-005`](#nest-jwt-005) | Warning | Catches known mistakes, decides in real code | 79 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`NEST-JWT-006`](#nest-jwt-006) | Warning | Catches known mistakes, no decision in real code | 0 | 26 | 0 | 0 | 0 | 3 of 3 |

## NEST-JWT-001

JwtService.sign() and signAsync() throw "Payload as string is not allowed with the following sign options" when the payload is text and the call or the service defaults contain a sign option such as expiresIn. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 354 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 2 of 2, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 2 of 2).

## NEST-JWT-002

JwtModule.register requires an options argument; it reads options.global and throws when no argument is supplied. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 0 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 3 of 3).

## NEST-JWT-003

JwtModule.registerAsync requires an options argument; it reads options.global and throws when no argument is supplied. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 80 checks passed and 0 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 3 of 3, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 3 of 3, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 3 of 3).

## NEST-JWT-004

JwtService.signAsync and verifyAsync return a Promise; the token or the verified payload only exists after the promise settles, so the call must be awaited or returned. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 109 checks passed and 0 stayed open. The rule reached a decision in 28 repositories.
- **Known mistakes:** 6 of 6 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 2 of 2, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 2 of 2, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 2 of 2).

## NEST-JWT-005

JwtModule.registerAsync() without useFactory, useClass or useExisting has nothing to build its options from. Nest cannot resolve JWT_MODULE_OPTIONS and the application does not start. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 79 checks passed and 1 stayed open. The rule reached a decision in 59 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 1 of 1, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 1 of 1, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 1 of 1).

## NEST-JWT-006

secretOrKeyProvider is called as a function on every sign and verify, so a non-function value makes the first token operation throw a TypeError. ([source](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 26 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([miZyind/nestjs-demo](https://github.com/miZyind/nestjs-demo/tree/4672c9b80bcd830d3c222015123ef7af3a385fa9) with release 12.0.5: 1 of 1, [squareboat/nestjs-boilerplate](https://github.com/squareboat/nestjs-boilerplate/tree/be1feb121dbe1ba638ef5be09ed8ea580798a726) with release 12.0.3: 1 of 1, [secanis/ssl-check-dashboard](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) with release 12.0.5: 1 of 1).

[All rules](../rules.md)
