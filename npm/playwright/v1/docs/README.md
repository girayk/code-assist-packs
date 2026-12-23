# playwright — offline code-assist pack (v1)

Pinned package: `playwright@1.66.1` (`npm`), upstream repo `microsoft/playwright`
at commit `4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd`.

The `playwright` package is the browser-automation entry point published by
Microsoft. It has two entry points for application code: `.` (the whole `playwright-core`
browser API — `chromium`, `firefox`, `webkit`, `devices`, `request`, `selectors`,
`errors`) and `./test` (the Playwright Test runner: `test`, `expect`,
`defineConfig`, `mergeTests`, `mergeExpects`, plus the browser types). Every
example and every deterministic selector in this pack therefore imports the
browser API from `'playwright'` and the test-runner API from `'playwright/test'`;
`@playwright/test` is a *different* package that re-exports the same runtime and
must not be imported by a project that only depends on `playwright`.

This pack adds 9 deterministic rules and 41 best practices for teams writing
automation or Playwright Test suites against `playwright` 1.66.1.

## Deterministic rules (9 total: 5 blocking, 4 advisory)

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| PLAYWRIGHT-001 | manifest `engines.node` | no (advisory) | Published `engines.node` is `>=20`; the consumer `package.json` range must overlap a Node.js version the package supports. Note: 1.66 no longer *tests* Node.js 20 (use 22/24/26). |
| PLAYWRIGHT-002 | `instance` prohibit (`page.accessibility.*`) | yes (removed symbol, reproduced) | `page.accessibility` was removed in 1.57 and is absent from the public types and the Page client, so `page.accessibility.snapshot()` throws a `TypeError` at runtime. |
| PLAYWRIGHT-003 | `instance` checks (`waitForSelector` options) | yes (reproduced, paired rejection test) | A truthy `options.visibility` throws `options.visibility is not supported, did you mean options.state?`. |
| PLAYWRIGHT-004 | `instance` checks (`waitForSelector` options) | yes (reproduced, paired rejection test) | `options.state` must be `attached`/`detached`/`visible`/`hidden`, otherwise `state: expected one of (attached|detached|visible|hidden)` is thrown. A text, number or boolean instead of the options object is ignored by Playwright and not reported. |
| PLAYWRIGHT-005 | `instance` checks (`goto` options) | yes (reproduced, paired rejection test) | `goto(url, { waitUntil })` must be `load`/`domcontentloaded`/`networkidle`/`commit` (`networkidle0` is accepted as a legacy alias and mapped to `networkidle`). A text, number or boolean instead of the options object is ignored by Playwright and not reported. |
| PLAYWRIGHT-006 | `instance` argumentContract (`waitForLoadState(state)`) | yes (reproduced, paired rejection test) | The first argument of `waitForLoadState` is validated by `verifyLoadState`: anything other than `load`/`domcontentloaded`/`networkidle`/`commit` throws `state: expected one of (load|domcontentloaded|networkidle|commit)`. |
| PLAYWRIGHT-007 | `call` checks (`chromium/firefox/webkit.launch`) | no (advisory) | The `devtools` launch option was removed in 1.58 and is silently ignored; use `args: ['--auto-open-devtools-for-tabs']`. |
| PLAYWRIGHT-008 | `call` requireAwait (launch/connect family) | no (advisory) | `chromium.launch()`, `.launchPersistentContext()`, `.connect()`, `.connectOverCDP()` return promises; dropping the `await` gives a promise instead of a browser, and nobody can close the browser that starts. |
| PLAYWRIGHT-009 | `instance` requireAwait (browser/context lifecycle) | no (advisory) | `browser.close()`, `browser.newContext()`, `browser.newPage()`, `context.newPage()`, `context.close()` are asynchronous and must be awaited. |

`PLAYWRIGHT-002` to `PLAYWRIGHT-006` check pages that the code opens itself and the
`page` that `test`, `test.only`, `test.beforeEach` and `test.afterEach` of
`playwright/test` pass to a test. A `test` made with `test.extend()` is not followed,
because the project can replace the page there.

Blocking rules are either a verified removed symbol (`PLAYWRIGHT-002`) or a
runtime throw with an upstream rejection test
(`PLAYWRIGHT-003` … `PLAYWRIGHT-006`). Everything else is `advisory: true`.
Reasoning, grep transcripts and the deliberate zero-false-positive omissions are
in [`evidence.md`](./evidence.md).

## Best practices (41 entries, 8 topics)

| Topic | Entries | IDs |
| --- | --- | --- |
| `core` | 6 | PLAYWRIGHT-BP-001 … 006 |
| `locators-and-auto-waiting` | 5 | PLAYWRIGHT-BP-007 … 011 |
| `assertions-and-web-first` | 5 | PLAYWRIGHT-BP-012 … 016 |
| `fixtures-and-isolation` | 5 | PLAYWRIGHT-BP-017 … 021 |
| `auth-and-storage-state` | 5 | PLAYWRIGHT-BP-022 … 026 |
| `network-and-mocking` | 5 | PLAYWRIGHT-BP-027 … 031 |
| `ci-parallelism-and-traces` | 5 | PLAYWRIGHT-BP-032 … 036 |
| `flakiness-and-debugging` | 5 | PLAYWRIGHT-BP-037 … 041 |

`core` renders inline in the main guide (`renderGuide`): all 9 rule IDs and all 6
`core` practices appear in the inline guide. The other seven topics render as
separate topic guides through `renderTopicGuides`, and the inline guide carries a
topic index for them. Every entry has the 13 required fields (`id`, `topic`,
`title`, `appliesTo`, `severity`, `when`, `guidance`, `avoid`, `prefer`,
`checklist`, `example`, `exampleLang`, `source`), a runnable TypeScript/JSON/
Bash/YAML example using the real `'playwright'` / `'playwright/test'` import
specifiers, and 1–3 supporting citations.

## Files

* `pack.json` — the pack itself (manifest declaration, 7 selectors producing 8
  selector rules, 41 best practices).
* [`sdk-contracts.md`](./sdk-contracts.md) — engine-independent contract
  inventory (52 numbered rows: export surface, removed symbols, runtime throws,
  behavioural limits, config validators, with the pinned source or test for each).
* [`evidence.md`](./evidence.md) — evidence ledger for every deterministic rule,
  manual verification notes, engine gaps / deliberate omissions, and best-practice
  coverage.

## Pinned sources used most

* `packages/playwright/package.json` — `engines.node`, exports map, dependency on
  `playwright-core@1.66.1`:
  https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12
* `packages/playwright/test.mjs` — the `playwright/test` re-export list:
  https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/test.mjs#L19-L35
* `docs/src/release-notes-js.md` — removals (`page.accessibility`, `devtools`,
  Node 20 no longer tested):
  https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1252-L1254
* `packages/playwright-core/src/server/frames.ts` — `waitForSelector` option
  validation:
  https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L837-L845
* Official documentation pages archived with this pack, e.g.
  [https://playwright.dev/docs/locators](https://playwright.dev/docs/locators), [https://playwright.dev/docs/test-assertions](https://playwright.dev/docs/test-assertions),
  [https://playwright.dev/docs/auth](https://playwright.dev/docs/auth), [https://playwright.dev/docs/mock](https://playwright.dev/docs/mock),
  [https://playwright.dev/docs/test-sharding](https://playwright.dev/docs/test-sharding),
  [https://playwright.dev/docs/test-parallel](https://playwright.dev/docs/test-parallel), [https://playwright.dev/docs/debug](https://playwright.dev/docs/debug),
  [https://playwright.dev/docs/clock](https://playwright.dev/docs/clock).
* npm registry page: https://www.npmjs.com/package/playwright
