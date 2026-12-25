# Rules for helmet

This page shows the evidence for each of the 25 rules for `helmet`. The rules were reviewed for release 9.0.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 16 |
| Catches known mistakes, no decision in real code | 9 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`HELMET-001`](#helmet-001) | Warning | Catches known mistakes, decides in real code | 29 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`HELMET-002`](#helmet-002) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 9 of 9 |
| [`HELMET-003`](#helmet-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`HELMET-004`](#helmet-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`HELMET-005`](#helmet-005) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-006`](#helmet-006) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-007`](#helmet-007) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-008`](#helmet-008) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-009`](#helmet-009) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-010`](#helmet-010) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-011`](#helmet-011) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-012`](#helmet-012) | Error | Catches known mistakes, decides in real code | 59 | 10 | 0 | 0 | 0 | 6 of 6 |
| [`HELMET-013`](#helmet-013) | Error | Catches known mistakes, decides in real code | 42 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-014`](#helmet-014) | Error | Catches known mistakes, decides in real code | 42 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-015`](#helmet-015) | Error | Catches known mistakes, decides in real code | 42 | 10 | 0 | 0 | 0 | 9 of 9 |
| [`HELMET-016`](#helmet-016) | Error | Catches known mistakes, decides in real code | 42 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-017`](#helmet-017) | Error | Catches known mistakes, decides in real code | 42 | 10 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-018`](#helmet-018) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`HELMET-019`](#helmet-019) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`HELMET-020`](#helmet-020) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`HELMET-021`](#helmet-021) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-022`](#helmet-022) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-023`](#helmet-023) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-024`](#helmet-024) | Error | Catches known mistakes, decides in real code | 2 | 1 | 0 | 0 | 0 | 12 of 12 |
| [`HELMET-025`](#helmet-025) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |

## HELMET-001

The consumer Node.js engine declaration must overlap the range helmet 9.0.0 supports (engines.node ">=22.0.0"). ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 29 checks passed and 0 stayed open. The rule reached a decision in 29 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 1 of 1, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 1 of 1, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 1 of 1).

## HELMET-002

helmet() takes an options object or nothing. null, a string, a number or a boolean throws a TypeError at startup. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 3 of 3, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 3 of 3).

## HELMET-003

Helmet 9 no longer ships Expect-CT (removed in 7.0.0), so helmet.expectCt is undefined and calling it throws at startup. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L77-L80))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 3 of 3, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 3 of 3).

## HELMET-004

Helmet 9 no longer ships Feature-Policy (removed in 4.0.0 together with hpkp and noCache), so helmet.featurePolicy is undefined and calling it throws at startup. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/CHANGELOG.md#L300-L303))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 3 of 3, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 3 of 3).

## HELMET-005

Helmet 9 throws when both `strictTransportSecurity` and its legacy alias `hsts` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-006

Helmet 9 throws when both `xContentTypeOptions` and its legacy alias `noSniff` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-007

Helmet 9 throws when both `xDnsPrefetchControl` and its legacy alias `dnsPrefetchControl` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-008

Helmet 9 throws when both `xDownloadOptions` and its legacy alias `ieNoOpen` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-009

Helmet 9 throws when both `xFrameOptions` and its legacy alias `frameguard` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-010

Helmet 9 throws when both `xPermittedCrossDomainPolicies` and its legacy alias `permittedCrossDomainPolicies` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-011

Helmet 9 throws when both `xPoweredBy` and its legacy alias `hidePoweredBy` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-012

Helmet 9 throws when both `xXssProtection` and its legacy alias `xssFilter` are present in the same options object. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 59 checks passed and 10 stayed open. The rule reached a decision in 47 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 2 of 2, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 2 of 2).

## HELMET-013

X-Powered-By takes no options in Helmet 9: `xPoweredBy` (or its alias `hidePoweredBy`) must be true, false or undefined. Any other value, also null, throws "X-Powered-By does not take options." ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 10 stayed open. The rule reached a decision in 31 repositories.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-014

X-Download-Options takes no options in Helmet 9: `xDownloadOptions` (or its alias `ieNoOpen`) must be true, false or undefined. Any other value, also null, throws "X-Download-Options does not take options." ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 10 stayed open. The rule reached a decision in 31 repositories.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-015

Origin-Agent-Cluster takes no options in Helmet 9: `originAgentCluster` must be true, false or undefined. Any other value, also null, throws "Origin-Agent-Cluster does not take options." ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 10 stayed open. The rule reached a decision in 31 repositories.
- **Known mistakes:** 9 of 9 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 3 of 3, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 3 of 3).

## HELMET-016

X-Content-Type-Options takes no options in Helmet 9: `xContentTypeOptions` (or its alias `noSniff`) must be true, false or undefined. Any other value, also null, throws "X-Content-Type-Options does not take options." ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 10 stayed open. The rule reached a decision in 31 repositories.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-017

X-XSS-Protection takes no options in Helmet 9: `xXssProtection` (or its alias `xssFilter`) must be true, false or undefined. Any other value, also null, throws "X-XSS-Protection does not take options." ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 42 checks passed and 10 stayed open. The rule reached a decision in 31 repositories.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-018

Strict-Transport-Security maxAge must be a finite number between 0 and 3153600000 seconds (36500 days in Helmet 9). Negative values, Infinity, NaN and non-numbers throw at mount time; fractional values are accepted and floored. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L13-L22))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 6 of 6, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 6 of 6, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 6 of 6).

## HELMET-019

Strict-Transport-Security throws on the misspelled property `maxage`. The option is `maxAge`. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L27-L31))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 5 of 5, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 5 of 5).

## HELMET-020

Strict-Transport-Security throws on the misspelled property `includeSubdomains`. The option is `includeSubDomains` with an uppercase D. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L32-L36))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 5 of 5, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 5 of 5).

## HELMET-021

Referrer-Policy `policy` must be one of the eight supported tokens, or a non-empty array of them. An unknown token, an empty string, an empty array or a non-string throws when the middleware is mounted. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/referrer-policy/index.ts#L17-L45))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-022

The Cross-Origin-Embedder-Policy middleware only supports require-corp, credentialless, unsafe-none; any other value throws "Cross-Origin-Embedder-Policy does not support ..." when it is constructed. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-embedder-policy/index.ts#L7-L22))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-023

The Cross-Origin-Opener-Policy middleware only supports same-origin, same-origin-allow-popups, noopener-allow-popups, unsafe-none; any other value throws "Cross-Origin-Opener-Policy does not support ..." when it is constructed. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-opener-policy/index.ts#L11-L27))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-024

The Cross-Origin-Resource-Policy middleware only supports same-origin, same-site, cross-origin; any other value throws "Cross-Origin-Resource-Policy does not support ..." when it is constructed. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-resource-policy/index.ts#L7-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 1 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

## HELMET-025

The X-Permitted-Cross-Domain-Policies middleware only supports none, master-only, by-content-type, all; any other value throws "X-Permitted-Cross-Domain-Policies does not support ..." when it is constructed. ([source](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/x-permitted-cross-domain-policies/index.ts#L7-L23))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CoolestProjectsBelgium/mono](https://github.com/CoolestProjectsBelgium/mono/tree/c73531aeb52e627c2d54aa01651d9d53ba447574) with release 9.0.0: 4 of 4, [electerious/Ackee](https://github.com/electerious/Ackee/tree/bc120b9607bbf1e39b01eda11754b52ed467f504) with release 9.0.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 9.0.0: 4 of 4).

[All rules](../rules.md)
