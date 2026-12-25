# Olympus-Work/shiftbot

The scan reported no problems. 221 of the 582 checks stayed open.

| | |
|---|---|
| Project | [Olympus-Work/shiftbot](https://github.com/Olympus-Work/shiftbot), "ShiftBot — CDC Action Zone V3 2020 Trading Bot on Binance Futures" |
| Commit | [`cd0cbce`](https://github.com/Olympus-Work/shiftbot/tree/cd0cbcea62385f7fa09c11773f09f015cad9ed9e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 582 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 336 | The code follows the rule |
| Open | 221 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 25 | The rule does not concern this place or the installed version |
| **Total** | **582** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Olympus-Work__shiftbot.csv](Olympus-Work__shiftbot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 85 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 60 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 22 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **221** | |

<details>
<summary>All 221 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.service.ts#L14) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:16](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.service.ts#L16) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:17](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.service.ts#L17) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:11](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L11) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:11](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L11) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:12](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L12) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:12](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L12) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L13) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L13) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/indicators/cdc-action-zone.service.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/indicators/cdc-action-zone.service.ts#L31) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/market-data/market-data.service.ts:27](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/market-data/market-data.service.ts#L27) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/notification-settings/notification-settings.service.ts:44](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L44) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/notification-settings/notification-settings.service.ts:46](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L46) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/strategy/strategy.service.ts:55](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/strategy/strategy.service.ts#L55) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/trading-settings/trading-settings.service.ts:21](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L21) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/trading/trading.service.ts:47](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L47) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/trading/trading.service.ts:49](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L49) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:11](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L11) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:12](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L12) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L13) | Unsupported or implicit key |
| 21 | `NEST-GLOBAL-001` | [src/app.module.ts:111](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L111) | Unresolved shared registration |
| 22 | `NEST-GLOBAL-002` | [src/app.module.ts:111](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L111) | Unresolved shared registration |
| 23 | `NEST-GLOBAL-003` | [src/app.module.ts:111](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L111) | Unresolved shared registration |
| 24 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:79](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.service.ts#L79) | Unresolved payload or options |
| 25 | `NEST-JWT-001` | [src/modules/auth/jwt-auth.guard.spec.ts:48](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.spec.ts#L48) | Unresolved payload or options |
| 26 | `NEST-JWT-001` | [src/modules/auth/jwt-auth.guard.spec.ts:61](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.spec.ts#L61) | Unresolved payload or options |
| 27 | `NEST-JWT-001` | [src/modules/auth/jwt-auth.guard.spec.ts:72](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.spec.ts#L72) | Unresolved payload or options |
| 28 | `NEST-JWT-001` | [src/modules/auth/jwt-auth.guard.spec.ts:79](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.spec.ts#L79) | Unresolved payload or options |
| 29 | `NEST-JWT-006` | [src/modules/auth/app-guard.wiring.spec.ts:33](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/app-guard.wiring.spec.ts#L33) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 30 | `NEST-JWT-006` | [src/modules/auth/throttler.wiring.spec.ts:94](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/throttler.wiring.spec.ts#L94) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 31 | `NEST-JWT-006` | [src/static-serving.spec.ts:25](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/static-serving.spec.ts#L25) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 32 | `NEST-MOD-001` | [src/app.module.ts:30](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L30) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/app.module.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L31) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/app.module.ts:38](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L38) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/modules/notification-settings/notification-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.module.ts#L7) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/modules/trading-settings/trading-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.module.ts#L7) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/modules/trading/trading.module.ts:15](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.module.ts#L15) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:30](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L30) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L31) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/app.module.ts:38](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L38) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/modules/notification-settings/notification-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.module.ts#L7) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/modules/trading-settings/trading-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.module.ts#L7) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/modules/trading/trading.module.ts:15](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.module.ts#L15) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/app.module.ts:30](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L30) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/app.module.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L31) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/app.module.ts:38](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L38) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/modules/notification-settings/notification-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.module.ts#L7) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/modules/trading-settings/trading-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.module.ts#L7) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/modules/trading/trading.module.ts:15](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.module.ts#L15) | Unresolved import marker |
| 62 | `NEST-MOD-004` | [src/app.module.ts:30](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L30) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/app.module.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L31) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/app.module.ts:38](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L38) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L14) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/modules/notification-settings/notification-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.module.ts#L7) | Unresolved collection entry |
| 70 | `NEST-MOD-004` | [src/modules/trading-settings/trading-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.module.ts#L7) | Unresolved collection entry |
| 71 | `NEST-MOD-004` | [src/modules/trading/trading.module.ts:15](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.module.ts#L15) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/app.module.ts:30](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L30) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/app.module.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L31) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/app.module.ts:38](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L38) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:13](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:14](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L14) | Unresolved collection entry |
| 79 | `NEST-MOD-005` | [src/modules/notification-settings/notification-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.module.ts#L7) | Unresolved collection entry |
| 80 | `NEST-MOD-005` | [src/modules/trading-settings/trading-settings.module.ts:7](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.module.ts#L7) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [src/modules/trading/trading.module.ts:15](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.module.ts#L15) | Unresolved collection entry |
| 82 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L37) | Unresolved collection entry |
| 83 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.module.ts#L37) | Unresolved local export token |
| 84 | `NEST-PIPE-002` | [src/main.ts:32](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/main.ts#L32) | Unresolved callable member transform |
| 85 | `NEST-PRV-001` | [src/app.module.ts:111](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L111) | Unresolved registration strategy |
| 86 | `NEST-REFLECTOR-001` | [src/modules/auth/jwt-auth.guard.ts:19](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/jwt-auth.guard.ts#L19) | Unresolved argument of @nestjs/core#Reflector |
| 87 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L31) | Unresolved application route settings |
| 88 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:98](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L98) | Unresolved application route settings |
| 89 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:113](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L113) | Unresolved application route settings |
| 90 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:136](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L136) | Unresolved application route settings |
| 91 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:150](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L150) | Unresolved application route settings |
| 92 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:156](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L156) | Unresolved application route settings |
| 93 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:162](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L162) | Unresolved application route settings |
| 94 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:168](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L168) | Unresolved application route settings |
| 95 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:179](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L179) | Unresolved application route settings |
| 96 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:215](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L215) | Unresolved application route settings |
| 97 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:256](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L256) | Unresolved application route settings |
| 98 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:263](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L263) | Unresolved application route settings |
| 99 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:313](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L313) | Unresolved application route settings |
| 100 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:319](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L319) | Unresolved application route settings |
| 101 | `NEST-RESP-001` | [src/modules/dashboard/dashboard.controller.ts:332](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L332) | Unresolved application route settings |
| 102 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L31) | Unresolved application route settings |
| 103 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:98](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L98) | Unresolved application route settings |
| 104 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:113](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L113) | Unresolved application route settings |
| 105 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:136](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L136) | Unresolved application route settings |
| 106 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:150](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L150) | Unresolved application route settings |
| 107 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:156](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L156) | Unresolved application route settings |
| 108 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:162](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L162) | Unresolved application route settings |
| 109 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:168](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L168) | Unresolved application route settings |
| 110 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:179](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L179) | Unresolved application route settings |
| 111 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:215](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L215) | Unresolved application route settings |
| 112 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:256](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L256) | Unresolved application route settings |
| 113 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:263](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L263) | Unresolved application route settings |
| 114 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:313](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L313) | Unresolved application route settings |
| 115 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:319](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L319) | Unresolved application route settings |
| 116 | `NEST-RESP-002` | [src/modules/dashboard/dashboard.controller.ts:332](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L332) | Unresolved application route settings |
| 117 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L31) | Unresolved application route settings |
| 118 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:98](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L98) | Unresolved application route settings |
| 119 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:113](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L113) | Unresolved application route settings |
| 120 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:136](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L136) | Unresolved application route settings |
| 121 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:150](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L150) | Unresolved application route settings |
| 122 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:156](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L156) | Unresolved application route settings |
| 123 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:162](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L162) | Unresolved application route settings |
| 124 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:168](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L168) | Unresolved application route settings |
| 125 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:179](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L179) | Unresolved application route settings |
| 126 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:215](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L215) | Unresolved application route settings |
| 127 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:256](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L256) | Unresolved application route settings |
| 128 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:263](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L263) | Unresolved application route settings |
| 129 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:313](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L313) | Unresolved application route settings |
| 130 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:319](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L319) | Unresolved application route settings |
| 131 | `NEST-ROUTE-001` | [src/modules/dashboard/dashboard.controller.ts:332](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L332) | Unresolved application route settings |
| 132 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L31) | Unresolved application route settings |
| 133 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:98](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L98) | Unresolved application route settings |
| 134 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:113](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L113) | Unresolved application route settings |
| 135 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:136](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L136) | Unresolved application route settings |
| 136 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:150](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L150) | Unresolved application route settings |
| 137 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:156](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L156) | Unresolved application route settings |
| 138 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:162](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L162) | Unresolved application route settings |
| 139 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:168](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L168) | Unresolved application route settings |
| 140 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:179](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L179) | Unresolved application route settings |
| 141 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:215](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L215) | Unresolved application route settings |
| 142 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:256](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L256) | Unresolved application route settings |
| 143 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:263](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L263) | Unresolved application route settings |
| 144 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:313](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L313) | Unresolved application route settings |
| 145 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:319](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L319) | Unresolved application route settings |
| 146 | `NEST-ROUTE-002` | [src/modules/dashboard/dashboard.controller.ts:332](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/dashboard/dashboard.controller.ts#L332) | Unresolved application route settings |
| 147 | `NEST-STATIC-002` | [src/app.module.ts:93](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L93) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 148 | `NEST-STATIC-002` | [src/static-serving.spec.ts:24](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/static-serving.spec.ts#L24) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |
| 149 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 150 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 151 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 152 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 153 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 154 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 155 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 156 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 157 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 158 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 159 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 160 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 161 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 162 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 163 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 164 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 165 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 166 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 167 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 168 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 169 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 170 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 171 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 172 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 173 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 174 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 175 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 176 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 177 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 178 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 179 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 180 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 181 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 182 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 183 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 184 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 185 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 186 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 187 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 188 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 189 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 190 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 191 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 192 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 193 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 194 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 195 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 196 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 197 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 198 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 199 | `NEST-THROTTLE-001` | [src/app.module.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/app.module.ts#L37) | Unresolved numeric registration |
| 200 | `TYPEORM-007` | [src/modules/auth/auth.service.ts:59](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/auth/auth.service.ts#L59) | Cannot verify typeorm#Repository where |
| 201 | `TYPEORM-007` | [src/modules/notification-settings/notification-settings.service.ts:57](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L57) | Cannot verify typeorm#Repository where |
| 202 | `TYPEORM-007` | [src/modules/notification-settings/notification-settings.service.ts:149](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L149) | Cannot verify typeorm#Repository where |
| 203 | `TYPEORM-007` | [src/modules/trading-settings/trading-settings.service.ts:26](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L26) | Cannot verify typeorm#Repository where |
| 204 | `TYPEORM-007` | [src/modules/trading-settings/trading-settings.service.ts:31](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L31) | Cannot verify typeorm#Repository where |
| 205 | `TYPEORM-007` | [src/modules/trading-settings/trading-settings.service.ts:57](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L57) | Cannot verify typeorm#Repository where |
| 206 | `TYPEORM-007` | [src/modules/trading-settings/trading-settings.service.ts:66](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L66) | Cannot verify typeorm#Repository where |
| 207 | `TYPEORM-007` | [src/modules/trading/trading.service.ts:679](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L679) | Cannot verify typeorm#Repository where |
| 208 | `TYPEORM-007` | [src/modules/trading/trading.service.ts:695](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L695) | Cannot verify typeorm#Repository where |
| 209 | `TYPEORM-009` | [src/modules/notification-settings/notification-settings.service.ts:164](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L164) | Unresolved argument of typeorm#Repository |
| 210 | `TYPEORM-009` | [src/modules/notification-settings/notification-settings.service.ts:170](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/notification-settings/notification-settings.service.ts#L170) | Unresolved argument of typeorm#Repository |
| 211 | `TYPEORM-009` | [src/modules/trading-settings/trading-settings.service.ts:61](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L61) | Unresolved argument of typeorm#Repository |
| 212 | `TYPEORM-009` | [src/modules/trading-settings/trading-settings.service.ts:72](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading-settings/trading-settings.service.ts#L72) | Unresolved argument of typeorm#Repository |
| 213 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:37](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L37) | Unresolved argument of typeorm#Repository |
| 214 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:420](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L420) | Unresolved argument of typeorm#Repository |
| 215 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:440](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L440) | Unresolved argument of typeorm#Repository |
| 216 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:453](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L453) | Unresolved argument of typeorm#Repository |
| 217 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:582](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L582) | Unresolved argument of typeorm#Repository |
| 218 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:602](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L602) | Unresolved argument of typeorm#Repository |
| 219 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:615](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L615) | Unresolved argument of typeorm#Repository |
| 220 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:729](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L729) | Unresolved argument of typeorm#Repository |
| 221 | `TYPEORM-009` | [src/modules/trading/trading.service.ts:767](https://github.com/Olympus-Work/shiftbot/blob/cd0cbcea62385f7fa09c11773f09f015cad9ed9e/src/modules/trading/trading.service.ts#L767) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 213 | 138 | 2 |
| `@nestjs/throttler` | 6.7.1 | 0 | 5 | 51 | 0 |
| `react` | 19.3.0 | 0 | 51 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 25 | 0 | 5 |
| `typeorm` | 1.1.1 | 0 | 1 | 22 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 17 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@nestjs/jwt` | 12.0.2 | 0 | 5 | 8 | 1 |
| `@nestjs/testing` | 12.1.2 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/serve-static` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **336** | **221** | **25** |

<details>
<summary>Results by rule (83 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 15 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 19 | 17 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 33 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 5 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 3 | 0 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 26 | 10 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 26 | 10 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 26 | 10 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 26 | 10 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 26 | 10 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 11 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 15 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 15 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 15 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 15 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 9 | 0 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 51 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 5 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 27 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 9 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 13 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/schedule`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/inter`, `@fontsource/ibm-plex-mono`, `@fontsource/ibm-plex-sans-thai`, `@fontsource/space-grotesk`, `@nestjs/common`, `@nestjs/platform-express`, `@tailwindcss/vite`, `@types/jest`, `@types/node`, `@types/ws`, `bcryptjs`, `ccxt`, `class-transformer`, `class-validator`, `concurrently`, `jest`, `nest-winston`, `recharts`, `reflect-metadata`, `technicalindicators`, `ts-jest`, `typescript`, `winston`, `winston-daily-rotate-file`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Olympus-Work/shiftbot.git
cd shiftbot
git checkout cd0cbcea62385f7fa09c11773f09f015cad9ed9e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
