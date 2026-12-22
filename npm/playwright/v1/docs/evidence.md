# Evidence ledger — `playwright@1.66.1` pack

Archive: `microsoft/playwright` at pinned commit
`4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd` (npm `playwright@1.66.1`,
dependency `playwright-core@1.66.1`). All line anchors below were read with the
offline line reader against `repo/` of that commit.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| PLAYWRIGHT-001 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12 | — (manifest rule) | `"engines": { "node": ">=20" }` in the published package manifest; archive `manifest.json` → `engines.node` is exactly `>=20`. Release notes additionally state Playwright no longer tests Node.js 20: https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L247-L247 |
| PLAYWRIGHT-002 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1252-L1254 | — (removed-symbol prohibit; absence proof below) | **Reproduced.** `page.accessibility` was removed after 3 years of deprecation (v1.57). Absent from the public type surface (`packages/playwright-core/types/types.d.ts` has no `accessibility` member on `Page`) and from the Page client class (`packages/playwright-core/src/client/page.ts` has no occurrence of `accessibility`), so `page.accessibility.snapshot()` throws `TypeError: Cannot read properties of undefined (reading 'snapshot')`. Replacement recommendation: https://playwright.dev/docs/accessibility-testing |
| PLAYWRIGHT-003 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/tests/page/page-wait-for-selector-2.spec.ts#L175-L180 | **Reproduced.** `if ((options as any).visibility) throw new Error('options.visibility is not supported, did you mean options.state?')`. The same guard exists client-side at `packages/playwright-core/src/client/frame.ts#L235-L236`. Upstream test `WA-059 should throw for visibility option` asserts the exact message. |
| PLAYWRIGHT-004 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/tests/page/page-wait-for-selector-2.spec.ts#L168-L173 | **Reproduced.** `const { state = 'visible' } = options; if (!['attached','detached','visible','hidden'].includes(state)) throw new Error('state: expected one of (attached\|detached\|visible\|hidden)')`. Upstream tests `WA-058`, `WA-060`, `WA-061` assert the message for `'foo'`, `true` and `false`. A call from the client is already rejected by the protocol validator with the same text (`ValidationError`, `packages/protocol/src/validatorPrimitives.ts#L151-L156`). The rule lists exactly the four accepted values and allows a missing option. |
| PLAYWRIGHT-005 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/tests/page/page-goto.spec.ts#L474-L479 | **Reproduced.** `verifyLoadState(name, waitUntil)` maps `'networkidle0'` → `'networkidle'`, then throws `${name}: expected one of (load\|domcontentloaded\|networkidle\|commit)` when the value is not in `kLifecycleEvents`. `Page.goto` calls `Frame.goto`, which calls it at `packages/playwright-core/src/client/frame.ts#L130`. Upstream test `NA-028 should throw if networkidle2 is passed as an option` asserts `waitUntil: expected one of (load\|domcontentloaded\|networkidle\|commit)`. The accepted list therefore includes the legacy alias `networkidle0` (proven by `NA-027 should not throw if networkidle0 is passed as an option`, same file lines 469–472). |
| PLAYWRIGHT-006 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L181-L182 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/tests/page/page-wait-for-load-state.spec.ts#L47-L52 | **Reproduced.** `async waitForLoadState(state: LifecycleEvent = 'load', options?) { state = verifyLoadState('state', state); ... }` → same throw with the `state:` prefix. Upstream test `WA-080 should throw for bad state` asserts `state: expected one of (load\|domcontentloaded\|networkidle\|commit)`. `null`, numbers and an options object as first argument throw too. Missing argument is fine (default `'load'`), hence `allowMissing: true`. |
| PLAYWRIGHT-007 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182 | — (advisory) | Release notes: "Option `devtools` from `BrowserType.launch` has been removed. Use `args: ['--auto-open-devtools-for-tabs']` instead." `grep -n 'devtools' packages/playwright-core/types/types.d.ts` returns only CDP websocket URL examples, so `devtools` is absent from `LaunchOptions` and silently ignored. |
| PLAYWRIGHT-008 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748 | — (advisory) | `launch(options?: LaunchOptions): Promise<Browser>` on `BrowserType`; `connect`, `connectOverCDP` and `launchPersistentContext` are declared the same way in the same interface. |
| PLAYWRIGHT-009 | https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323 | — (advisory) | `Browser.newContext(options?: BrowserContextOptions): Promise<BrowserContext>`; `Browser.newPage`, `Browser.close`, `BrowserContext.newPage` and `BrowserContext.close` are promise-returning members of the same public types. |

Rule ledger produced by the gate runner: 9 rules, 5 blocking, 4 advisory,
`prohibit=1`, `manifest=1`.

### Engine shape notes

* Selectors anchor on the *receiver origin chain* the engine derives from the
  import: `chromium.launch.newPage`, `chromium.launch.newContext.newPage`,
  `chromium.launchPersistentContext.newPage`, `chromium.connect.newPage`,
  `chromium.connect.newContext.newPage`, `chromium.connectOverCDP.newContext.newPage`
  for each of `chromium`/`firefox`/`webkit`, plus `default.`-prefixed variants for
  the `launch*` chains (a default import such as
  `import pw from 'playwright'` resolves to origin `playwright#default.chromium`).
  Every `from` is `"playwright"` or `"playwright/test"`; 27 names per Page-anchored
  selector (the Zod cap is 40).
* `PLAYWRIGHT-003` uses `expect: "absent"` on `options.visibility` with
  `when: { field: "visibility", truthy: true }` so that `waitForSelector(sel)` with
  no options object is `inapplicable` rather than a violation, matching the source
  guard `if ((options as any).visibility)` (truthiness, not presence).
* `PLAYWRIGHT-004` / `PLAYWRIGHT-005` use `objectOnly: true`: a text, number or boolean
  instead of the options object is ignored by Playwright, so it is `inapplicable`. The
  price is that `null` as options, which throws a `TypeError`, is not reported.
* `PLAYWRIGHT-005` / `PLAYWRIGHT-006` use `oneOf` with `allowMissing: true` so
  `page.goto(url)` and `page.waitForLoadState()` (no options / no argument) are
  never flagged.

## 2. Manual verification notes

* **PLAYWRIGHT-001** — read `packages/playwright/package.json` lines 1–51
  (`engines.node` on 10–12, exports map 14–39, `bin` 40–42, dependency
  `playwright-core: 1.66.1` on 47–49); cross-checked the archive `manifest.json`
  (`engines.node` = `>=20`, `exports` list). Read
  `docs/src/release-notes-js.md#L245-L248` for the "no longer tests on Node.js 20"
  announcement.
* **PLAYWRIGHT-002** — `grep -rn "accessibility" packages/playwright-core/src/`
  returns only browser protocol definitions (`protocol.d.ts`, `webview/protocol.d.ts`)
  and unrelated comments; `grep -n "accessibility" packages/playwright-core/src/client/page.ts`
  and `grep -n '^\s*accessibility' packages/playwright-core/types/types.d.ts`
  return nothing; `grep -rn "accessibility" docs/src/api/class-page.md` returns
  nothing, while `docs/src/accessibility-testing-js.md` recommends
  `@axe-core/playwright`. Read `docs/src/release-notes-js.md#L1252-L1254`.
* **PLAYWRIGHT-003 / 004** — read `packages/playwright-core/src/server/frames.ts`
  lines 837–845 (server-side validation) and `packages/playwright-core/src/client/frame.ts`
  lines 232–241 (client-side `visibility`/`waitFor` guards). Read
  `tests/page/page-wait-for-selector-2.spec.ts` lines 160–200 for `WA-057` …
  `WA-062`.
* **PLAYWRIGHT-005 / 006** — read `packages/playwright-core/src/client/frame.ts`
  lines 129–130 (`goto`), 148 (`reload`), 181–182 (`waitForLoadState`),
  273 (`setContent`), 536–541 (`verifyLoadState`) and
  `packages/playwright-core/src/client/page.ts` lines 426, 528, 533 (the Page-level
  `reload`/`goBack`/`goForward` methods that call the same helper; `goto` goes through `Frame.goto`). Grepped
  `packages/playwright-core/src/server/frames.ts:1928` for the mirrored server
  check. Read `tests/page/page-goto.spec.ts` lines 465–480 and
  `tests/page/page-wait-for-load-state.spec.ts` lines 35–60.
* **PLAYWRIGHT-007** — grepped `docs/src/release-notes-js.md` for `removed` /
  `no longer`; read line 1182. Grepped `packages/playwright-core/types/types.d.ts`
  for `devtools` (only websocket URL samples at 17552/17603/17658 and a CDP link at
  18594) and `packages/playwright-core/src/client/browserType.ts` (no `devtools`
  option). `grep -rn "devtools:" tests/ --include=*.ts` returns no test that passes
  the removed option, which is why the rule is advisory rather than blocking.
* **PLAYWRIGHT-008 / 009** — grepped `packages/playwright-core/types/types.d.ts`
  for `launch(options?: LaunchOptions): Promise<Browser>` (17748) and
  `newContext(options?: BrowserContextOptions): Promise<BrowserContext>` (11323);
  `grep -n "^\s*newPage(\|^\s*close(options?"` located the remaining promise
  members (10405, 11335, 2433, 10289, 11258, 18911).
* **Empirical engine run** — all 9 rules were executed against the compiled engine
  (`.build/engine.js`) with a synthetic consumer package depending on
  `playwright@1.66.1`. Positive samples fired for: `await page.accessibility.snapshot()`
  (both `browser.newPage()` and `context.newPage()` chains, `'playwright'` and
  `'playwright/test'` imports, namespace import, and inline
  `chromium.launch().newPage()`), `waitForSelector(sel, { visibility: 'hidden' })`,
  `waitForSelector(sel, { state: 'foo' | true })`,
  `goto(url, { waitUntil: 'networkidle2' })`, `waitForLoadState('bad')`,
  `chromium.launch({ devtools: true })`, unawaited `browser.close()`,
  unawaited `context.newPage()` and unawaited `chromium.launch()`. Negative samples
  produced **zero** findings: `goto(url)`, `goto(url, { waitUntil: 'load' | 'commit' | 'networkidle0' })`,
  `waitForSelector(sel)`, `waitForSelector(sel, { state: 'attached' })`,
  `waitForSelector(sel, { waitFor: 'visible' })`, `waitForLoadState()`,
  `waitForLoadState('networkidle0')`, `emulateMedia({ media: 'screen' })`,
  `await browser.close()`, `void browser.close()`,
  `await browser.close().then(...)`, `return browser.close()`,
  `return chromium.launch().then(b => b.close())`, dynamic options objects, and any
  code that only uses the `test` / `expect` / `defineConfig` imports.

## 3. Engine gaps and deliberate omissions (zero false positives)

| Contract found in the pinned repo | Why it is **not** encoded as a blocking rule |
| --- | --- |
| `page.waitForSelector(sel, { waitFor: 'hidden' })` throws `options.waitFor is not supported, did you mean options.state?` (`server/frames.ts#L841-L842`), but `waitFor: 'visible'` does **not** throw | Expressible only as a second `notEquals` check on `waitFor`; that needs its own rule ID and would have taken the pack to 10 rules (outside the 5–9 target). The exact nuance is recorded in `sdk-contracts.md` row 19. |
| `page.emulateMedia({ media: 'bad' })` throws `media: expected one of (screen\|print\|no-override)`; `colorScheme: 'bad'` throws `colorScheme: expected one of (dark\|light\|no-preference\|no-override)` (`tests/page/page-emulate-media.spec.ts#L51-L55`, `#L80-L84`) | The accepted value lists include the internal `no-override` sentinel, and `null` is also legal for every field. Encoding a 5-field `oneOf` matrix would risk false positives on `null` and on the internal sentinel, so it stays documentation. |
| `page.goto`/`reload`/`goBack`/`goForward` and `frame.goto` share the `waitUntil` validation | `reload`/`goBack`/`goForward` take options as argument 0 and `goto` as argument 1; each would need its own rule ID for the same contract. Only `goto` (argument 1) is encoded. |
| `page.waitForTimeout()` | Documented API, merely discouraged ("should only be used for debugging", `types.d.ts#L5772-L5773`). It is neither removed nor deprecated, so prohibiting it would block valid code → best practice `PLAYWRIGHT-BP-009` instead. |
| Legacy selector APIs `page.$`, `page.$$`, `page.$eval`, `page.$$eval`, `page.waitForSelector`, `page.type`, `locator.type`, `page.click(selector)` | All still exist and are typed in 1.66; they merely have a preferred Locator-based alternative. Adult advice → best practices (`PLAYWRIGHT-BP-007` … `011`), not a rule. |
| `frame.waitForNavigation()` / `page.waitForNavigation()` | Deprecated in spirit but still implemented and documented (`types.d.ts#L5633`, `#L9081`); no throw, no removal → not a rule. |
| `test.extend(otherTest)` / `mergeTests(fixturesObject)` throws `Did you mean to call mergeTests()?` / `Did you mean to call test.extend() with fixtures instead?` (`packages/playwright/src/common/testType.ts#L316-L318`, `#L337-L342`; tests `tests/playwright-test/test-extend.spec.ts#L210-L232`) | The offending argument is an identifier whose runtime shape (the internal `testTypeSymbol`) the AST engine cannot prove; a `plainObject` contract would be a gap, not a finding. Documented instead (sdk-contracts rows 30–31). |
| `test.describe.configure({ mode: 'parallel' })` nested inside a serial/default describe throws `describe with parallel mode cannot be nested inside describe with serial mode`, `test.describe.parallel` inside `test.describe.serial` throws `describe.parallel cannot be nested inside describe.serial` (`testType.ts#L170-L175`, test `tests/playwright-test/test-parallel.spec.ts#L30`) | Requires nesting awareness the selector shapes cannot express without flagging legal top-level calls. Documented (sdk-contracts row 32). |
| `test.use()` called inside a test body, `test.info()`/`test.step()`/`test.setTimeout()` outside a test | Runtime-only invariants: they depend on call position relative to test execution, not on argument shapes. Documented (sdk-contracts rows 33–36). |
| `a11y`/selector engine removals `_react`, `_vue`, `:light` (`docs/src/release-notes-js.md#L1178-L1180`) | They are string literals inside `page.locator()`, not symbols; the engine has no string-literal rule kind for this. Documented. |
| `npx playwright test` breaks when `playwright` and `@playwright/test` are installed in different versions (with equal versions it runs) (`release-notes#L2796-L2797`) | A `package.json` dependency rule (not a source-code selector). Covered by best practice `PLAYWRIGHT-BP-004` and sdk-contracts row 14. |
| `page.clock.setSystemTime('invalid')` throws `Invalid date: invalid` (`tests/library/page-clock.spec.ts#L236-L237`) | Only statically detectable for unparseable string literals; valid calls accept `number \| string \| Date`, so any value list would risk false positives. Documented (sdk-contracts row 26). |
| `page.route()` handler calling `route.fulfill()`/`continue()` twice throws `Route is already handled!` (`client/network.ts#L450-L453`, test `tests/page/page-route.spec.ts#L1138-L1147`) | Needs call-sequence analysis inside a callback (the engine's `requireChain`/callback machinery is outside the selector subset this pack is allowed to use). Documented (sdk-contracts row 27). |
| `locator.filter({ has })` / `{ hasNot }` with a locator from another frame throws `Inner "has" locator must belong to the same frame.` (`client/locator.ts#L97-L108`) | Cross-object identity check; not statically provable from a single call expression. Documented (sdk-contracts row 37). |
| `first()`, `last()` or `nth()` on `page.frameLocator()` without a selector throws `Selecting the nth frame is not allowed on frameLocator().` (`client/locator.ts#L548-L551`) | Receiver type is a FrameLocator chain (`…newPage.frameLocator`), not a Page chain; adding a second anchor family for one message was not worth the name budget. Documented. |
| `browser.contexts()[0].newPage()` / `page.context().newPage()` after `browser.newPage()` throws `Please use browser.newContext()` (`client/browserContext.ts#L315-L318`, test `tests/library/browser.spec.ts#L38-L44`) | Requires knowing that the context was created by `browser.newPage()` (a one-off, owned context). The engine cannot track that ownership. Documented (sdk-contracts row 28). |
| `page.setInputFiles` payload errors (`File paths cannot be mixed with buffers`, 50 Mb buffer limit, `Either path or content property must be present`) | Array-element type mixing is not expressible with the allowed check kinds. Documented (sdk-contracts rows 39–41). |
| Config validators (`Cannot use --browser option when configuration file defines projects.`, `Tag must start with "@"`, `Either 'port' or 'url' should be specified …`, `Workers must be a positive number`, `Project '…' depends on unknown project '…'`, `--shard "…" total must be a positive number`) | Some are encodable in principle (`test`/`defineConfig` argument 0 field `oneOf`), but each throws from the config loader/CLI rather than from a library call, and the `tag` prefix check (`startsWith '@'`) has no matching `checks` predicate (the `when.startsWith` guard conditions a check on the *expected* pattern, not on rejecting a bad prefix). Documented in sdk-contracts rows 42–48 instead of shipping a rule with a false-positive edge. |
| Playwright Test fixture parameters (`test('…', async ({ page }) => …)`) | Engine limitation: destructured callback parameters (`{ page }`, `{ context }`, `{ browser }`) are not resolved to a receiver origin (`destructuredSource` only handles `const { x } = …` variable declarations), so Page/Context rules cannot fire on fixture-based specs and only fire on library-mode chains. This is the single biggest reach limitation of this pack and is a fact about the engine, not about Playwright. |
| `--shard`, `--project`, `trace: 'on-first-retry'`, `workers`, `retries`, `fullyParallel`, `test.step`, `expect.configure`, aria snapshots, `--forbid-only` | Policy/CI matters, not API contracts → best practices (topics `ci-parallelism-and-traces`, `flakiness-and-debugging`, `assertions-and-web-first`). |

## 4. Best-practices coverage

41 entries, all 8 required topics, every entry with the 13 required fields
(`id`, `topic`, `title`, `appliesTo`, `severity`, `when`, `guidance`, `avoid`,
`prefer`, `checklist`, `example`, `exampleLang`, `source`).

| Topic | Count | Primary sources |
| --- | --- | --- |
| `core` | 6 | `packages/playwright/{test.mjs,index.mjs,package.json}`, `docs/src/release-notes-js.md#L247`, `#L2521-L2527`, `#L2796-L2797`, [https://playwright.dev/docs/library](https://playwright.dev/docs/library), https://playwright.dev/docs/test-configuration |
| `locators-and-auto-waiting` | 5 | [https://playwright.dev/docs/locators](https://playwright.dev/docs/locators), [https://playwright.dev/docs/actionability](https://playwright.dev/docs/actionability), [https://playwright.dev/docs/api/class-locator](https://playwright.dev/docs/api/class-locator), https://playwright.dev/docs/frames |
| `assertions-and-web-first` | 5 | [https://playwright.dev/docs/test-assertions](https://playwright.dev/docs/test-assertions), [https://playwright.dev/docs/test-timeouts](https://playwright.dev/docs/test-timeouts), [https://playwright.dev/docs/aria-snapshots](https://playwright.dev/docs/aria-snapshots), https://playwright.dev/docs/api/class-locatorassertions |
| `fixtures-and-isolation` | 5 | [https://playwright.dev/docs/test-fixtures](https://playwright.dev/docs/test-fixtures), [https://playwright.dev/docs/test-use-options](https://playwright.dev/docs/test-use-options), [https://playwright.dev/docs/test-parallel](https://playwright.dev/docs/test-parallel), `docs/src/test-parallel-js.md#L134-L144` (test locks, new in 1.63; `-exclusive-` since 1.65) |
| `auth-and-storage-state` | 5 | `docs/src/auth.md#L79-L110`, `#L114-L116`, `#L157-L170`, [https://playwright.dev/docs/auth](https://playwright.dev/docs/auth), https://playwright.dev/docs/api-testing |
| `network-and-mocking` | 5 | [https://playwright.dev/docs/mock](https://playwright.dev/docs/mock), [https://playwright.dev/docs/network](https://playwright.dev/docs/network), `docs/src/mock.md#L15-L24`, `packages/playwright-core/types/types.d.ts#L23411-L23412` (route precedence) |
| `ci-parallelism-and-traces` | 5 | [https://playwright.dev/docs/test-sharding](https://playwright.dev/docs/test-sharding), `docs/src/test-sharding-js.md#L16-L23`, [https://playwright.dev/docs/ci](https://playwright.dev/docs/ci), [https://playwright.dev/docs/test-retries](https://playwright.dev/docs/test-retries), [https://playwright.dev/docs/trace-viewer](https://playwright.dev/docs/trace-viewer), https://playwright.dev/docs/test-projects |
| `flakiness-and-debugging` | 5 | [https://playwright.dev/docs/api/class-test](https://playwright.dev/docs/api/class-test), [https://playwright.dev/docs/test-annotations](https://playwright.dev/docs/test-annotations), [https://playwright.dev/docs/debug](https://playwright.dev/docs/debug), [https://playwright.dev/docs/test-ui-mode](https://playwright.dev/docs/test-ui-mode), [https://playwright.dev/docs/test-timeouts](https://playwright.dev/docs/test-timeouts), https://playwright.dev/docs/clock |

API names used in guidance and examples were checked against the pinned tree:
`getByRole`/`getByLabel`/`getByPlaceholder`/`getByText`/`getByTestId`
(`locators.md`), `locator.filter({ has, hasNot, hasText, visible })`
(`types.d.ts#L15676`), `first()`/`last()`/`nth()`/`or()`
(`types.d.ts#L15724`, `#L16524`, `#L16609`, `#L16637`), `expect.soft` /
`expect.configure` / `expect.poll` (`test-assertions-js.md#L188-L205`),
`toPass` + `toMatchAriaSnapshot` + `toBeOK` (`packages/playwright/types/test.d.ts#L398`,
`#L352`, `#L9640`), `test.describe.configure({ mode, lock })`
(`docs/src/test-parallel-js.md#L95-L200`), `TraceMode` values
(`packages/playwright/types/test.d.ts#L7763`), `page.clock.install/setFixedTime/
fastForward/runFor/pauseAt/resume` (`types.d.ts#L21051-L21163`),
`routeFromHAR(har, { notFound, update })` (`types.d.ts#L4529-L4545`),
`storageState({ path, indexedDB })` (`docs/src/auth.md#L115`),
`browser.newPage({ storageState: undefined })` (`docs/src/auth.md#L176`).

Total rule count: **9** (5 blocking, 4 advisory). Total best practices: **41**.
