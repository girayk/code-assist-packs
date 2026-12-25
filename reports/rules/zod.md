# Rules for zod

This page shows the evidence for each of the 50 rules for `zod`. The rules were reviewed for release 4.6.7. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 33 |
| Catches known mistakes, no decision in real code | 15 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`ZOD-001`](#zod-001) | Warning | Confirmed in real code | 4,663 | 42 | 8 | 0 | 0 | 12 of 12 |
| [`ZOD-004`](#zod-004) | Warning | Catches known mistakes, decides in real code | 379 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-007`](#zod-007) | Warning | Catches known mistakes, decides in real code | 33 | 4 | 0 | 0 | 0 | 24 of 24 |
| [`ZOD-010`](#zod-010) | Warning | Catches known mistakes, decides in real code | 1 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`ZOD-013`](#zod-013) | Warning | Catches known mistakes, decides in real code | 316 | 5 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-014`](#zod-014) | Warning | Catches known mistakes, decides in real code | 20 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-015`](#zod-015) | Warning | Catches known mistakes, decides in real code | 4,143 | 46 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-016`](#zod-016) | Warning | Catches known mistakes, decides in real code | 449 | 3 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-017`](#zod-017) | Warning | Catches known mistakes, decides in real code | 526 | 24 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-018`](#zod-018) | Warning | Catches known mistakes, decides in real code | 208 | 3 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-019`](#zod-019) | Warning | Catches known mistakes, decides in real code | 1,976 | 3 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-020`](#zod-020) | Warning | Catches known mistakes, decides in real code | 224 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-021`](#zod-021) | Error | Catches known mistakes, decides in real code | 1,973 | 6 | 0 | 0 | 0 | 16 of 16 |
| [`ZOD-022`](#zod-022) | Error | Catches known mistakes, decides in real code | 224 | 1 | 0 | 0 | 0 | 16 of 16 |
| [`ZOD-023`](#zod-023) | Warning | Catches known mistakes, decides in real code | 998 | 21 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-024`](#zod-024) | Warning | Catches known mistakes, decides in real code | 105 | 2 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-025`](#zod-025) | Warning | Catches known mistakes, decides in real code | 1,013 | 6 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-026`](#zod-026) | Warning | Catches known mistakes, decides in real code | 106 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-027`](#zod-027) | Warning | Catches known mistakes, decides in real code | 78,890 | 1,104 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-028`](#zod-028) | Warning | Catches known mistakes, decides in real code | 6,232 | 28 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-029`](#zod-029) | Error | Catches known mistakes, decides in real code | 25,584 | 88 | 0 | 0 | 0 | 16 of 16 |
| [`ZOD-030`](#zod-030) | Error | Catches known mistakes, decides in real code | 2,750 | 0 | 0 | 0 | 0 | 16 of 16 |
| [`ZOD-031`](#zod-031) | Warning | Catches known mistakes, decides in real code | 28,961 | 326 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-032`](#zod-032) | Warning | Catches known mistakes, decides in real code | 2,315 | 2 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-033`](#zod-033) | Warning | Catches known mistakes, decides in real code | 15 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-034`](#zod-034) | Warning | Catches known mistakes, decides in real code | 3 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-035`](#zod-035) | Warning | Catches known mistakes, decides in real code | 11 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-036`](#zod-036) | Warning | Catches known mistakes, decides in real code | 6 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-037`](#zod-037) | Warning | Catches known mistakes, decides in real code | 11 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-038`](#zod-038) | Warning | Catches known mistakes, decides in real code | 6 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-039`](#zod-039) | Warning | Catches known mistakes, decides in real code | 21 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-040`](#zod-040) | Warning | Catches known mistakes, decides in real code | 7 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-041`](#zod-041) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 44 of 44 |
| [`ZOD-042`](#zod-042) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 44 of 44 |
| [`ZOD-043`](#zod-043) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 164 of 164 |
| [`ZOD-044`](#zod-044) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 164 of 164 |
| [`ZOD-045`](#zod-045) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 32 of 32 |
| [`ZOD-046`](#zod-046) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 32 of 32 |
| [`ZOD-047`](#zod-047) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`ZOD-048`](#zod-048) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 20 of 20 |
| [`ZOD-049`](#zod-049) | Warning | Catches known mistakes, decides in real code | 45 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-050`](#zod-050) | Warning | Catches known mistakes, decides in real code | 5 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZOD-051`](#zod-051) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 164 of 164 |
| [`ZOD-052`](#zod-052) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 164 of 164 |
| [`ZOD-053`](#zod-053) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 128 of 128 |
| [`ZOD-054`](#zod-054) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 128 of 128 |
| [`ZOD-055`](#zod-055) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 140 of 140 |
| [`ZOD-056`](#zod-056) | Warning | Confirmed in real code | 227,811 | 1,866 | 6 | 0 | 0 | 360 of 360 |
| [`ZOD-057`](#zod-057) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 152 of 152 |
| [`ZOD-058`](#zod-058) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 384 of 384 |

## ZOD-001

The typed record factory takes a key schema and a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988))

- **Verdict:** Confirmed in real code.
- **JavaScript files** are not checked from release 4.4.0 on.
- **Real code:** 4,663 checks passed and 42 stayed open. The rule reached a decision in 323 repositories.
- **Findings:** 8 right.
- **Corrected:** with v2026.12.24, 1 finding was wrong. Now it is 0.
- **New projects:** 223 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-004

The typed record factory takes a key schema and a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988))

- **Verdict:** Catches known mistakes, decides in real code.
- **JavaScript files** are not checked from release 4.4.0 on.
- **Real code:** 379 checks passed and 0 stayed open. The rule reached a decision in 19 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-007

Codec options expect decode and encode callbacks. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 33 checks passed and 4 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 24 of 24 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 6 of 6, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 6 of 6, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 6 of 6, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 6 of 6).

## ZOD-010

Codec options expect decode and encode callbacks. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 24 of 24 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 6 of 6, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 6 of 6, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 6 of 6, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 6 of 6).

## ZOD-013

lazy expects a function returning a schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 316 checks passed and 5 stayed open. The rule reached a decision in 68 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-014

lazy expects a function returning a schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 20 checks passed and 0 stayed open. The rule reached a decision in 4 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-015

union expects an array of member schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,143 checks passed and 46 stayed open. The rule reached a decision in 333 repositories.
- **New projects:** 129 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-016

union expects an array of member schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 449 checks passed and 3 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-017

tuple expects an array of positional schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 526 checks passed and 24 stayed open. The rule reached a decision in 103 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-018

tuple expects an array of positional schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 208 checks passed and 3 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-019

discriminatedUnion expects a discriminator key argument. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,976 checks passed and 3 stayed open. The rule reached a decision in 222 repositories.
- **New projects:** 86 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-020

discriminatedUnion expects a discriminator key argument. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 224 checks passed and 1 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-021

discriminatedUnion() reads its list of schemas while the schema is created and throws a TypeError when the second argument is not an array. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,973 checks passed and 6 stayed open. The rule reached a decision in 220 repositories.
- **New projects:** 85 decisions, no findings.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 4 of 4, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 4 of 4, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 4 of 4).

## ZOD-022

discriminatedUnion() reads its list of schemas while the schema is created and throws a TypeError when the second argument is not an array. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 224 checks passed and 1 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 4 of 4, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 4 of 4, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 4 of 4).

## ZOD-023

preprocess expects a callable transform. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 998 checks passed and 21 stayed open. The rule reached a decision in 152 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-024

preprocess expects a callable transform. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 105 checks passed and 2 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-025

preprocess expects a target schema as its second argument. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,013 checks passed and 6 stayed open. The rule reached a decision in 153 repositories.
- **New projects:** 19 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-026

preprocess expects a target schema as its second argument. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 106 checks passed and 1 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-027

When supplied, the typed object shape is an object mapping property names to schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 78,890 checks passed and 1,104 stayed open. The rule reached a decision in 636 repositories.
- **New projects:** 3,817 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-028

When supplied, the typed object shape is an object mapping property names to schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,232 checks passed and 28 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 68 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-029

enum() reads the entries of its first argument while the schema is created and throws a TypeError without it. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25,584 checks passed and 88 stayed open. The rule reached a decision in 549 repositories.
- **New projects:** 870 decisions, no findings.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 4 of 4, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 4 of 4, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 4 of 4).

## ZOD-030

enum() reads the entries of its first argument while the schema is created and throws a TypeError without it. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,750 checks passed and 0 stayed open. The rule reached a decision in 27 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 16 of 16 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 4 of 4, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 4 of 4, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 4 of 4).

## ZOD-031

array expects an element schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 28,961 checks passed and 326 stayed open. The rule reached a decision in 516 repositories.
- **New projects:** 1,291 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-032

array expects an element schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,315 checks passed and 2 stayed open. The rule reached a decision in 25 repositories.
- **New projects:** 27 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-033

promise expects an inner schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 15 checks passed and 1 stayed open. The rule reached a decision in 4 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-034

promise expects an inner schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-035

map expects a key schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-036

map expects a key schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-037

map expects a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 11 checks passed and 0 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-038

map expects a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-039

set expects a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-040

set expects a value schema. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-041

The optional shorthand factories ostring, onumber and oboolean were removed in Zod 4. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L674-L676))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 44 of 44 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 11 of 11, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 11 of 11, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 11 of 11, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 11 of 11).

## ZOD-042

The optional shorthand factories ostring, onumber and oboolean were removed in Zod 4. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L674-L676))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 44 of 44 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 11 of 11, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 11 of 11, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 11 of 11, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 11 of 11).

## ZOD-043

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 164 of 164 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 41 of 41, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 41 of 41, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 41 of 41, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 41 of 41).

## ZOD-044

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 164 of 164 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 41 of 41, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 41 of 41, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 41 of 41, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 41 of 41).

## ZOD-045

The ZodEffects wrapper is absent in Zod 4, including its former ZodTransformer alias. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L824-L828))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 32 of 32 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 8 of 8, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 8 of 8, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 8 of 8).

## ZOD-046

The ZodEffects wrapper is absent in Zod 4, including its former ZodTransformer alias. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L824-L828))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 32 of 32 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 8 of 8, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 8 of 8, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 8 of 8).

## ZOD-047

The dedicated ZodBranded class was removed in Zod 4. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L869-L871))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 5 of 5, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 5 of 5, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 5 of 5, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 5 of 5).

## ZOD-048

The dedicated ZodBranded class was removed in Zod 4. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L869-L871))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 20 of 20 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 5 of 5, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 5 of 5, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 5 of 5, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 5 of 5).

## ZOD-049

If supplied, function factory options are an object describing the input and output schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 0 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-050

If supplied, function factory options are an object describing the input and output schemas. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 12 of 12 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 3 of 3, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 3 of 3, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 3 of 3).

## ZOD-051

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 164 of 164 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 41 of 41, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 41 of 41, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 41 of 41, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 41 of 41).

## ZOD-052

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 164 of 164 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 41 of 41, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 41 of 41, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 41 of 41, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 41 of 41).

## ZOD-053

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 128 of 128 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 32 of 32, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 32 of 32, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 32 of 32, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 32 of 32).

## ZOD-054

Zod 4 removed public static schema create factories. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L684-L690))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 128 of 128 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 32 of 32, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 32 of 32, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 32 of 32, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 32 of 32).

## ZOD-055

Zod 4 dropped the combined string format methods ip() and cidr(); use ipv4()/ipv6() and cidrv4()/cidrv6() instead. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L497-L506))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 140 of 140 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 35 of 35, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 35 of 35, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 35 of 35, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 35 of 35).

## ZOD-056

Zod 4 dropped the errorMap, invalid_type_error and required_error params; the unified error param replaces all three. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92))

- **Verdict:** Confirmed in real code.
- **Real code:** 227,811 checks passed and 1,866 stayed open. The rule reached a decision in 664 repositories.
- **Findings:** 6 right.
- **New projects:** 11,401 decisions, no findings.
- **Known mistakes:** 360 of 360 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 90 of 90, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 90 of 90, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 90 of 90, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 90 of 90).

## ZOD-057

Zod 4 removed the .nonstrict() and .deepPartial() object methods: nonstrict() was a deprecated alias for strip(), deepPartial() moved to the top-level z.deepPartial(). ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L461-L467))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 152 of 152 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 38 of 38, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 38 of 38, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 38 of 38, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 38 of 38).

## ZOD-058

pick(), omit(), partial(), exactPartial() and merge() throw on an object schema that has a refinement. ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L754-L761))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 384 of 384 caught ([chaofanx/TripMap](https://github.com/chaofanx/TripMap/tree/3620e02f6fdc1cff82fe48e40ddf677c34438410) with release 4.6.7: 96 of 96, [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 4.3.6: 96 of 96, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 4.4.3: 96 of 96, [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) with release 4.6.7: 96 of 96).

Every finding with its verdict is listed in [zod.csv](zod.csv).

[All rules](../rules.md)
