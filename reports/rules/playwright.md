# Rules for playwright

This page shows the evidence for each of the 9 rules for `playwright`. The rules were reviewed for release 1.66.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 7 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`PLAYWRIGHT-001`](#playwright-001) | Warning | Catches known mistakes, decides in real code | 83 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`PLAYWRIGHT-002`](#playwright-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 171 of 171 |
| [`PLAYWRIGHT-003`](#playwright-003) | Error | Catches known mistakes, decides in real code | 1 | 6 | 0 | 0 | 0 | 168 of 168 |
| [`PLAYWRIGHT-004`](#playwright-004) | Error | Catches known mistakes, decides in real code | 4 | 6 | 0 | 0 | 0 | 171 of 171 |
| [`PLAYWRIGHT-005`](#playwright-005) | Error | Catches known mistakes, decides in real code | 119 | 21 | 0 | 0 | 0 | 171 of 171 |
| [`PLAYWRIGHT-006`](#playwright-006) | Error | Catches known mistakes, decides in real code | 14 | 1 | 0 | 0 | 0 | 171 of 171 |
| [`PLAYWRIGHT-007`](#playwright-007) | Warning | Catches known mistakes, decides in real code | 337 | 28 | 0 | 0 | 0 | 36 of 36 |
| [`PLAYWRIGHT-008`](#playwright-008) | Warning | Catches known mistakes, decides in real code | 391 | 0 | 0 | 0 | 0 | 108 of 108 |
| [`PLAYWRIGHT-009`](#playwright-009) | Warning | Confirmed in real code | 676 | 0 | 1 | 0 | 0 | 486 of 486 |

## PLAYWRIGHT-001

playwright 1.66.1 declares engines.node ">=20"; the consumer package.json engines.node range must overlap a Node.js version that the package supports. Playwright 1.66 no longer tests Node.js 20 (docs/src/release-notes-js.md), so run Node.js 22, 24 or 26 ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 83 checks passed and 0 stayed open. The rule reached a decision in 60 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 1 of 1, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 1 of 1, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 1 of 1).

## PLAYWRIGHT-002

`page.accessibility` was removed in Playwright 1.57: there is no `accessibility` member on Page in packages/playwright-core/types/types.d.ts or in the Page client class, so `page.accessibility.snapshot()` throws `TypeError: Cannot read properties of undefined (reading 'snapshot')` at runtime ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1252-L1254))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 171 of 171 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 57 of 57, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 57 of 57, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 57 of 57).

## PLAYWRIGHT-003

waitForSelector rejects the `visibility` option from before version 1.0: a truthy options.visibility throws `options.visibility is not supported, did you mean options.state?` (also checked client-side in packages/playwright-core/src/client/frame.ts#L235-L236) ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 6 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 168 of 168 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 56 of 56, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 56 of 56, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 56 of 56).

## PLAYWRIGHT-004

waitForSelector accepts only state 'attached' \| 'detached' \| 'visible' \| 'hidden'; any other value (including true/false) throws `state: expected one of (attached\|detached\|visible\|hidden)` ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 6 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 171 of 171 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 57 of 57, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 57 of 57, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 57 of 57).

## PLAYWRIGHT-005

page.goto validates options.waitUntil through verifyLoadState: anything other than load\|domcontentloaded\|networkidle\|commit throws `waitUntil: expected one of (load\|domcontentloaded\|networkidle\|commit)` (the legacy alias 'networkidle0' is mapped to 'networkidle' and does not throw) ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 119 checks passed and 21 stayed open. The rule reached a decision in 34 repositories.
- **Known mistakes:** 171 of 171 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 57 of 57, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 57 of 57, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 57 of 57).

## PLAYWRIGHT-006

page.waitForLoadState(state) validates its first argument with verifyLoadState and throws `state: expected one of (load\|domcontentloaded\|networkidle\|commit)` for every other value, also for null and for an options object as first argument such as waitForLoadState({ timeout: 5000 }) ('networkidle0' is mapped to 'networkidle' and does not throw) ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L181-L182))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14 checks passed and 1 stayed open. The rule reached a decision in 6 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 171 of 171 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 57 of 57, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 57 of 57, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 57 of 57).

## PLAYWRIGHT-007

`devtools` was removed from BrowserType.launch() options in Playwright 1.58 (release notes: "Option `devtools` from BrowserType.launch has been removed") and is absent from LaunchOptions in packages/playwright-core/types/types.d.ts, so it is silently ignored ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 337 checks passed and 28 stayed open. The rule reached a decision in 74 repositories.
- **New projects:** 28 decisions, no findings.
- **Known mistakes:** 36 of 36 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 12 of 12, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 12 of 12, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 12 of 12).

## PLAYWRIGHT-008

chromium/firefox/webkit .launch(), .launchPersistentContext(), .connect() and .connectOverCDP() all return a Promise (types.d.ts `launch(options?): Promise&lt;Browser>`); calling them without await gives a promise and not a browser, a failed launch is an unhandled rejection, and a browser without a handle keeps the Node.js process running ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 391 checks passed and 0 stayed open. The rule reached a decision in 87 repositories.
- **New projects:** 38 decisions, no findings.
- **Known mistakes:** 108 of 108 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 36 of 36, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 36 of 36, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 36 of 36).

## PLAYWRIGHT-009

Browser.close(), Browser.newContext(), Browser.newPage(), BrowserContext.newPage() and BrowserContext.close() are asynchronous (Promise-returning); dropping the awaited call tears down or opens a context concurrently with the rest of the test ([source](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323))

- **Verdict:** Confirmed in real code.
- **Real code:** 676 checks passed and 0 stayed open. The rule reached a decision in 67 repositories.
- **Findings:** 1 right.
- **New projects:** 54 decisions, no findings.
- **Known mistakes:** 486 of 486 caught ([coder/code-server](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) with release 1.65.1: 162 of 162, [svecosystem/runed](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) with release 1.55.0: 162 of 162, [kiruna-labs/petal](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) with release 1.65.2: 162 of 162).

Every finding with its verdict is listed in [playwright.csv](playwright.csv).

[All rules](../rules.md)
