# Rules for @sentry/node

This page shows the evidence for each of the 9 rules for `@sentry/node`. The rules were reviewed for release 11.28.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 2 |
| Catches known mistakes, no decision in real code | 5 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SENTRY-NODE-001`](#sentry-node-001) | Warning | Catches known mistakes, decides in real code | 21 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SENTRY-NODE-002`](#sentry-node-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`SENTRY-NODE-003`](#sentry-node-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`SENTRY-NODE-004`](#sentry-node-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 18 of 18 |
| [`SENTRY-NODE-005`](#sentry-node-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 24 of 24 |
| [`SENTRY-NODE-006`](#sentry-node-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 15 of 15 |
| [`SENTRY-NODE-007`](#sentry-node-007) | Warning | Confirmed in real code | 20 | 13 | 1 | 0 | 0 | 24 of 24 |
| [`SENTRY-NODE-008`](#sentry-node-008) | Warning | Catches known mistakes, decides in real code | 35 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SENTRY-NODE-009`](#sentry-node-009) | Warning | Confirmed in real code | 0 | 0 | 2 | 0 | 0 | 15 of 15 |

## SENTRY-NODE-001

@sentry/node 11.28.0 declares engines.node ">=20.19.0 &lt;22.0.0 \|\| >=22.12.0 &lt;23.0.0 \|\| >=23.2.0". Node.js 18 is no longer supported, Node 22 needs 22.12+ and Node 23 needs 23.2+. The consumer package.json engines.node range must overlap a supported version. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 0 stayed open. The rule reached a decision in 17 repositories.
- **Known mistakes:** 3 of 3 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 1 of 1, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 1 of 1, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 1 of 1).

## SENTRY-NODE-002

startTransaction() was removed in 8.x in favor of startSpan()/startSpanManual()/startInactiveSpan(), and Sentry.configureScope() was removed in 8.x in favor of getCurrentScope(). Neither is exported by @sentry/node 11.x, so the call throws TypeError: Sentry.startTransaction is not a function. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/src/index.ts#L1-L268))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 4 of 4, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 4 of 4, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 4 of 4).

## SENTRY-NODE-003

getCurrentHub() and getCurrentHubShim() were removed in 9.x (together with the Hub class) and are not exported by @sentry/node 11.x, so calling them throws TypeError: Sentry.getCurrentHub is not a function. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/docs/migration/v8-to-v9.md#L267))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 3 of 3, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 3 of 3, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 3 of 3).

## SENTRY-NODE-004

The Sentry.Handlers facade is not part of the @sentry/node 11.x export surface (verified absent from packages/node/src/index.ts), so Sentry.Handlers.requestHandler() throws TypeError: Cannot read properties of undefined (reading 'requestHandler'). ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/docs/migration/v7-to-v8.md#L600-L610))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 18 of 18 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 6 of 6, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 6 of 6, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 6 of 6).

## SENTRY-NODE-005

v11 removed or renamed these @sentry/node exports: otlpIntegration->openTelemetryIntegration, inboundFiltersIntegration->eventFiltersIntegration, instrumentLangGraph->instrumentStateGraph; connectIntegration, generateInstrumentOnce and preloadOpenTelemetry were deleted. Calling them throws TypeError: Sentry.&lt;name> is not a function. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/src/index.ts#L1-L268))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 24 of 24 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 8 of 8, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 8 of 8, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 8 of 8).

## SENTRY-NODE-006

The @sentry/node/init, @sentry/node/preload and @sentry/node/loader entry points were removed in v11 and are absent from the package exports map, so importing them fails with ERR_PACKAGE_PATH_NOT_EXPORTED. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1652-L1654))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 15 of 15 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 5 of 5, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 5 of 5).

## SENTRY-NODE-007

sendDefaultPii, skipOpenTelemetrySetup, enableLogs and enableMetrics were removed in v11 and are no longer read (they are absent from the v11 Options/NodeOptions types), so passing them is silently ignored while the v11 defaults collect more data than v10 did. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565))

- **Verdict:** Confirmed in real code.
- **Real code:** 20 checks passed and 13 stayed open. The rule reached a decision in 12 repositories.
- **Findings:** 1 right.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 24 of 24 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 8 of 8, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 8 of 8, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 8 of 8).

## SENTRY-NODE-008

Sentry.flush(timeout?) and Sentry.close(timeout?) both return Promise&lt;boolean>; an unawaited call does not wait for buffered envelopes, so events, logs and metrics can be lost when process.exit() runs or a serverless invocation is frozen right after it. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 35 checks passed and 0 stayed open. The rule reached a decision in 16 repositories.
- **Known mistakes:** 6 of 6 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 2 of 2, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 2 of 2, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 2 of 2).

## SENTRY-NODE-009

The framework error-handler setup helpers are deprecated in v11: expressIntegration(), fastifyIntegration(), koaIntegration() and hapiIntegration() capture route errors themselves. They still work but are documented for removal in the next major version. ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 2 repositories.
- **Findings:** 2 right.
- **New projects:** 1 decision, 1 finding: 1 right.
- **Known mistakes:** 15 of 15 caught ([CraigChat/craig](https://github.com/CraigChat/craig/tree/7d63b19ef6b468b0a4df9420925aeffd6281c1b1) with release 11.28.0: 5 of 5, [bengmathew/tpaw](https://github.com/bengmathew/tpaw/tree/cd1614fb74e744a52d4a5304168da557e544ae17) with release 11.28.0: 5 of 5, [miroslavpejic85/mirotalkc2c](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) with release 11.29.0: 5 of 5).

Every finding with its verdict is listed in [sentry-node.csv](sentry-node.csv).

[All rules](../rules.md)
