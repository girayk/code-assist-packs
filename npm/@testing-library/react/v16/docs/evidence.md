# @testing-library/react v16 - evidence ledger

Pinned package: `@testing-library/react@16.3.3`. The pack's preserved block
(seven evidence URLs, the manifest declaration and the seven selectors
`TLR-001` to `TLR-008`) cites the pinned commit
`20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800`, which the [npm release
metadata](https://registry.npmjs.org/@testing-library/react/16.3.3) records as
`gitHead` and the tag `v16.3.3` resolves to. The offline archive resolves to the
same SHA, so everything added in this enrichment - the seven new selector
rules, the 18 best practices and every row of `sdk-contracts.md` - was verified
against that same tree. The package root is the repository root, so every line
range below is a file in that tree, and each range was checked against the
offline line printer.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `TLR-001` (advisory) | [pure.js L238-L251](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | none | Preserved. `render()` reads its first argument as the UI to mount and forwards it into the React root; no upstream test asserts an error for a missing element. |
| `TLR-002` (advisory) | [pure.js L330-L331](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | none | Preserved. `renderHook()` calls its first argument as a callback inside its test component; nothing validates it. |
| `TLR-003` (advisory) | [config.js L17-L24](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | none | Preserved. `configure()` calls its argument when it is a function and then destructures the result; no rejection test. |
| `TLR-004` (manifest, advisory) | [package.json L8-L10](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | n/a (published manifest) | Preserved. `engines.node` is `>=18`; the check compares declared semver ranges. |
| `TLR-005` (blocking) | [pure.js L253-L257](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | [error-handlers.js L33-L50](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L33-L50) | Preserved. `if (onUncaughtError !== undefined) throw new Error('onUncaughtError is not supported. The \`render\` call will already throw on uncaught errors.')`; the test asserts the exact message and that the callback was called 0 times. |
| `TLR-006` (blocking) | [pure.js L253-L257](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257), forwarding at [pure.js L330-L358](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L358) | [error-handlers.js L117-L134](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L117-L134) | Preserved. `renderHook()` destructures `initialProps` and forwards the rest to `render()`, so the same throw fires; the test asserts the same message. |
| `TLR-007` (blocking, `react-dom >=19`) | [pure.js L258-L266](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L266) | [render.js L233-L239](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/render.js#L233-L239) | Preserved. The guard is `legacyRoot && typeof ReactDOM.render !== 'function'`; the React-19 test asserts the message with `toThrowErrorMatchingInlineSnapshot`. |
| `TLR-008` (advisory, `react-dom >=19`) | [pure.js L333-L341](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | [renderHook.js L95-L113](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/renderHook.js#L95-L113) | Preserved as advisory. `renderHook()` duplicates the guard (`Error.captureStackTrace(error, renderHook)`); a paired React-19 test does exist, but the rule is preserved byte-identically and was not re-authored. |
| `TLR-009` (advisory) | [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | none (companion package) | New. `export * from '@testing-library/dom'` re-exports `waitFor`, which the archived cheatsheet lists as "(Promise)". A bare `waitFor(cb)` statement discards the resolved value and the timeout rejection. |
| `TLR-010` (advisory) | [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | none (companion package) | New. Same re-export for `waitForElementToBeRemoved`, also documented as "(Promise)". |
| `TLR-011` (advisory) | [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | none (companion package) | New. `screen` is `within(document.body)` (shown by the custom-render recipe in the archived setup page), so `screen.findBy*` / `screen.findAllBy*` resolve to `@testing-library/react#screen.<query>` and return promises ("Await? Yes" in the cheatsheet table). All 16 find* names are enumerated because the engine's member patterns cannot express a `findBy*` prefix. |
| `TLR-012` (advisory) | [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | none (companion package) | New. `instance` selector on `within`: `within(el).findByRole(...)` and an aliased `const q = within(el); q.findAllByRole(...)` are both tracked (the engine's `receiver` follows `via: "result"`), and only the 16 find* members are matched, so `within(el).getByText(...)` stays clean. |
| `TLR-013` (advisory) | [pure.js L234](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | none (companion package) | New. `render()` returns `{...getQueriesForElement(baseElement, queries)}`, so `const view = render(<App />); view.findByText(...)` and the inline `render(<App />).findAllByRole(...)` are promise-returning query calls. |
| `TLR-014` (advisory) | [pure.js L238-L251](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | none | New. The options parameter destructures exactly ten keys; `expect: "allowedKeys"` flags any other statically present key on a literal object and leaves spreads and variables as `unknown`. |
| `TLR-015` (advisory) | [pure.js L330-L341](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | none | New. `renderHook()` destructures `initialProps` and forwards the rest to `render()`, so the allowlist is the same ten keys plus `initialProps`. |

### Why only three blocking rules

The blocking bar allows a rule without `"advisory": true` only when it is (a)
an official removed symbol `prohibit`, or (b) a runtime throw with a paired
upstream rejection test permalink.

* `TLR-004` only compares declared version ranges, so it is advisory.
* `TLR-005`, `TLR-006` and `TLR-007` are preserved blocking rules: each is a
  synchronous `throw` in `src/pure.js` with a paired upstream test asserting the
  exact message and argument condition. They are grandfathered byte-identically
  and were not re-authored.
* Every new rule is advisory on purpose:
  * `TLR-009` to `TLR-013` (`requireAwait`) have no upstream test in this
    repository asserting the consequence of discarding the promise - the
    promise contract lives in the `@testing-library/dom` companion, whose
    release this pack does not pin (see the engine gap note below). A bare call
    is also legal JavaScript; only the later assertion fails.
  * `TLR-014` and `TLR-015` describe option keys that are *ignored*, not
    rejected. Ignored keys are inert code, so they cannot block.
* `TLR-008` is a real React-19 throw with a paired test, but it is a preserved
  rule and its `advisory` flag was kept exactly as recorded.

## 2. Manual verification notes

* **Byte-identity** - `pack.json` was extended only through the splice helper,
  which refused to write unless the merged object deep-equalled the old object
  plus the appended arrays and every preserved selector's raw text was still
  present verbatim. Output: `selectors 7->14, bestPractices 0->18, preserved
  selector blocks verbatim=7`. The catalog gate reports
  `version/requires/evidence/manifest + 7 preserved selectors identical to HEAD;
  total selectors 14`.
* **Re-export resolution for `waitFor`** - the concern was whether a selector
  `from: "@testing-library/react"` can bind a name that the package only
  re-exports (`export * from '@testing-library/dom'`, [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371)).
  It can: the engine keys call sites on the *consumer's* import specifier, not
  on the package's own module graph (`src/language.ts` `origin()` returns
  `specifier + "#" + importedName` for a named import from a bare specifier).
  Probed with the real engine (`node probe.mjs`): a bare `waitFor(cb)` and
  `waitForElementToBeRemoved(cb)` fire; `await`, `return`, `void`,
  `const p = f(); await p`, `f().then(...)` and `Promise.all([f()])` are clean;
  a namespace import (`rtl.waitFor(cb)`), a `const w = waitFor; w(cb)` alias,
  an optional call `waitFor?.(cb)` and a local barrel `export {waitFor} from
  '@testing-library/react'` all still fire; `const w = cond ? waitFor : other;
  w(cb)` creates no site at all.
* **`screen.findBy*` binding** - `names: ["screen.findByText", ...]` produces
  origin `@testing-library/react#screen.findByText`, which matches the call
  site `screen.findByText('x')` (`callOrigin` walks the property access and
  prepends the receiver's origin). 16 names are listed (`findBy*` and
  `findAllBy*` for role, label, placeholder, text, displayValue, altText,
  title and testId, the exact query families enumerated in the archived
  cheatsheet); the engine's member patterns require a wildcard to be a full dot
  segment, so `findBy*` cannot be abbreviated.
* **`within(el)` / `render(ui)` instances** - `receiver()` in `src/sites.ts`
  follows call results (`via: "result"`) and const aliases, so
  `within(row).findByText(...)`, `const q = within(row); q.findAllByRole(...)`,
  `const view = render(<App />); view.findByText(...)` and
  `render(<App />).findAllByRole(...)` are all tracked; the synchronous
  `within(row).getByText(...)` and `view.queryByText(...)` are not matched.
* **Synchronous siblings stay out** - a negative-control source calling
  `act(() => {})`, `fireEvent.click(el)`, `fireEvent.mouseEnter(el)`,
  `cleanup()`, `configure({reactStrictMode: true})`, `within(row)`,
  `render(<div />)` and `renderHook(() => {})` as bare statements produced 0
  findings for `TLR-009` to `TLR-013`. `act` is deliberately excluded from
  `requireAwait`: `src/act-compat.js` returns a thenable only when the callback
  returned one, and the docs show synchronous `act(() => {})` usage.
* **`configure()` options** - read `src/config.js` in full (34 lines) and the
  archived API page. `configure` only owns `reactStrictMode`; every other key
  is forwarded to the companion's `configure`, whose accepted-key list lives in
  `@testing-library/dom` and is not in the offline archive. No `checks` rule
  was written for `configure()` option keys for that reason. One real quirk was
  found and documented instead (contract row 33): a `configure({asyncUtilTimeout: 500})`
  style delta stores `reactStrictMode: undefined`, silently clearing an earlier
  `configure({reactStrictMode: true})`.
* **`render()` / `renderHook()` option validation** - read `src/pure.js`
  L238-L315 and `src/__tests__/*`: the only two option rejections are
  `onUncaughtError` (`TLR-005`/`TLR-006`) and `legacyRoot` on React 19
  (`TLR-007`/`TLR-008`). There is no validation of `container`, `baseElement`,
  `wrapper` or `queries`; a bad `wrapper` fails inside `React.createElement` and
  a bad `container` fails inside `createRoot`, neither with an upstream
  rejection test, so both stay advisory-free and are documented as contracts
  (rows 19 and 10-12).
* **Grep sweep** - searched `src/`, `types/` and `src/__tests__/` for
  `throw new`, `toThrow`, `toThrowErrorMatchingInlineSnapshot` and
  `console.error`. Every hit is accounted for: `src/pure.js` L136-L138 (the
  internal "Attempted to hydrate a non-hydrateable root" bug guard),
  L253-L257 and L258-L266/L333-L341 (the rules above), `src/act-compat.js`
  L25 (global object lookup), and the tests listed in the table.
* **Smoke script** (`work-tlr/smoke-new.mjs`, not part of the pack) loads the
  real `pack.json` with `parsePack`, builds a lockfileVersion 3 consumer with
  `@testing-library/react@16.3.3` and `react-dom@19.0.0`, and asserts four
  cases per new rule plus a negative control and a "every new rule is declared"
  check. Result: 7 rules, all `(a)` violating cases fire with the expected
  finding counts, `(b)` valid neighbours, `(c)` documented edge cases and the
  negative control produce 0 findings, and the `(d)` unresolved cases produce
  no finding.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **`requireAwait` cannot produce an `unknown` evaluation for a pure promise
   rule.** In `src/sites.ts` L1166-L1206 the only `gap()` on that path is the
   `requireAwaitUnlessCallback` branch ("Unresolved callback argument"), so a
   rule without that flag emits `pass`/`violation` only. Adding
   `requireAwaitUnlessCallback` to `waitFor` would exempt the most common
   violating form (`waitFor(() => ...)`, whose last argument *is* an arrow), so
   the flag was left off and the unresolved case is asserted at the consumer
   level instead: an unresolvable callee creates no site, and a consumer without
   lock evidence surfaces in `report.unknown` with no finding. `TLR-014`/`TLR-015`
   do emit a genuine `unknown` evaluation for a dynamically typed options
   object, and the smoke script asserts both shapes.
2. **Companion-owned async contracts.** `waitFor`, `waitForElementToBeRemoved`,
   the query sets and `screen`/`within` are re-exports from
   `@testing-library/dom`, which this pack does not pin (`requires` is empty and
   the companion release is not in the evidence block). The promise contract is
   therefore quoted from the archived cheatsheet and the rules stay advisory.
3. **`configure()` option keys.** `src/config.js` forwards every key except
   `reactStrictMode` to the companion's `configure`, whose option list is not in
   the offline archive, so no allowlist rule was written; and the
   `reactStrictMode: undefined` reset described above is cross-call state the
   AST engine cannot see. Documented as contract row 33 and `TLR-BP-017`.
4. **Component-shape and element-type option checks.** `wrapper` must be a
   component constructor and `container`/`baseElement` must be elements; the
   engine has no component-shape test (`function` would wrongly reject
   `memo`/`forwardRef` objects) and no nested option-field type test, so
   `TLR-014` only enforces the key allowlist. Contract rows 10-12 and 19.
5. **`onUncaughtError: undefined` is explicitly allowed.** The guard is
   `onUncaughtError !== undefined`, and the `expect: "absent"` check used by
   `TLR-005`/`TLR-006` treats an explicit `undefined` as absent, which matches
   the runtime.
6. **`cleanup()` semantics are not expressible as a call shape.** Whether a
   suite needs a manual `cleanup()` depends on the runner (global `afterEach`,
   `node:test`, Vitest globals, Mocha watch mode) and on
   `RTL_SKIP_AUTO_CLEANUP`; only best practice `TLR-BP-013` and contract rows
   21-25 cover it.
7. **`act` is sync-or-async** - no `requireAwait` rule for `act`, `fireEvent`,
   `render`, `renderHook`, `cleanup`, `within` or `configure`. Verified with the
   negative-control source above.
8. **Re-enabling `reactStrictMode` after a DTL `configure()` call**, and the
   `hydrate` + `container` pairing (a hydrated root needs server markup in the
   container), depend on runtime values, not on call shapes. Contract rows 10,
   17 and 33.
9. **Jest fake-timer behaviour** (`jestFakeTimersAreEnabled`, the 0 ms advance
   inside `asyncWrapper`) is a runtime interaction between the test runner and
   the library; it is documented as contract row 31 and in `TLR-BP-010` instead
   of a rule.
10. **The `unstable_advanceTimersWrapper` override** is public companion API
    (`configure({unstable_advanceTimersWrapper})`); React Testing Library
    installs its own `act`-wrapping version at import time, but a consumer may
    legitimately replace it, so no rule was written. Contract row 32.
11. **`rerender(undefined)` / `rerender(null)`** - `renderRoot` accepts any
    React node, and a `present`-style contract cannot distinguish "renders
    nothing" from a valid `null` child. Documented as contract row 14.
12. **`renderHook`'s callback must call the hook unconditionally**, and the
    `result.current` snapshot is only refreshed in an effect; both are runtime
    behaviour, covered by contract rows 35-37 and `TLR-BP-014`.

## 4. Best-practices coverage

18 entries, `TLR-BP-001` .. `TLR-BP-018`, all 13 required fields populated, three
topics.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet), [api](https://testing-library.com/docs/react-testing-library/api), [intro](https://testing-library.com/docs/react-testing-library/intro), [faq](https://testing-library.com/docs/react-testing-library/faq), [setup](https://testing-library.com/docs/react-testing-library/setup), [pure.js L96-L100](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L96-L100), [pure.js L268-L275](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L268-L275), [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371), [package.json L65-L79](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L65-L79), [multi-base.js L18-L39](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/multi-base.js#L18-L39) |
| `queries-and-async` | 6 | [cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet), [faq](https://testing-library.com/docs/react-testing-library/faq), [example-intro](https://testing-library.com/docs/react-testing-library/example-intro), [pure.js L16-L28](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L16-L28), [pure.js L39-L61](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L39-L61), [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371), [fire-event.js L7-L36](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/fire-event.js#L7-L36), [multi-base.js L26-L38](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/multi-base.js#L26-L38) |
| `hooks-and-cleanup` | 6 | [api](https://testing-library.com/docs/react-testing-library/api), [setup](https://testing-library.com/docs/react-testing-library/setup), [cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet), [index.js L1-L39](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/index.js#L1-L39), [pure.js L39-L76](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L39-L76), [pure.js L90-L94](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L90-L94), [pure.js L177-L195](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L177-L195), [pure.js L317-L366](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L317-L366), [act-compat.js L36-L81](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/act-compat.js#L36-L81), [stopwatch.js L42-L53](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/stopwatch.js#L42-L53), [cleanup.js L30-L42](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/cleanup.js#L30-L42), [render.js L266-L298](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/render.js#L266-L298), [renderHook.js L131-L140](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/renderHook.js#L131-L140) |

All 14 archived documentation pages were inspected; the seven pinned-repo
markdown files (`other/MAINTAINING.md`, `other/manual-releases.md`,
`other/USERS.md`, `CHANGELOG.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`,
`README.md`) contain maintainer material and code samples only, so no best
practice cites them, and the archived pages are distinct (no duplicate-page
dedupe was needed - the two doc channels are the 7 web pages plus the 7 repo
markdown files listed in the archive index).

Examples are TSX against React 18/19 with `@testing-library/dom` 10. No best
practice repeats a deterministic rule's wiring advice: `TLR-009` to `TLR-013`
carry the exact call shapes (`requireAwait` on `waitFor`,
`waitForElementToBeRemoved`, `screen.find*`, `within(...).find*`,
`render(...).find*`) and `TLR-014`/`TLR-015` carry the option-key allowlist,
while the best practices carry query strategy, async discipline, interaction
choice, cleanup ownership and act hygiene.

## 5. Probe scripts

All probe scripts live in the agent's work directory, not in this pack:

* `probe.mjs` - generic runner: `node probe.mjs <selectors.json> <code.tsx>`
  parses selector objects with the real `parsePack` and analyses an in-memory
  consumer, printing findings and evaluations. Used to confirm that
  `names: ["screen.findByText"]` binds, that `requireAwait` fires for `waitFor`,
  and that the 16-name enumeration works.
* `probe2.mjs` - variant matrix for origin resolution (namespace import, barrel
  re-export, const alias, optional call, ternary callee, missing lock evidence).
* `edge.mjs` - zero-false-positive matrix for `TLR-014`/`TLR-015`
  (`{...options, wrapper}`, `{...options}`, `options`, a custom render helper
  that spreads its own options, `{queries: {...customQueries}}`,
  `renderHook(cb, options)`), confirming that only the literal
  `{onUncaughtError: () => {}}` case produced a finding (from the preserved
  `TLR-005`).
* `smoke-new.mjs` - the gate 4 script described above.
