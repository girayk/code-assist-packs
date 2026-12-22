# @testing-library/user-event v14 - evidence ledger

Pinned package: `@testing-library/user-event@14.6.15`. The pack's preserved
block (seven evidence URLs, the manifest declaration and the 25 selectors
`TLUE-001` to `TLUE-026`) cites the release commit
`166517a3d457b9e5a2a348aaf258e7f290fd4c8b`, which the [npm release
metadata](https://registry.npmjs.org/@testing-library/user-event/14.6.15)
records as `gitHead` and the tag `v14.6.15` resolves to. Everything added in
this enrichment - the six new selector rules `TLUE-027` to `TLUE-032`, the 15
best practices and every row of `sdk-contracts.md` - was verified against the
same archive commit. The package root is the repository root (the manifest
declares no `directory`), so every line range below is a file in that tree and
each was checked against the archive line printer.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `TLUE-001` (advisory) | [directApi.ts L11-L98](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | none asserts the missing-argument case | Preserved. Every direct API forwards argument 0 into the shared instance, which reads the element, text or pointer input from it. |
| `TLUE-002` (blocking) | [type.ts L13-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | none | `type()` requires the text as argument 1. Reproduced with the published release. |
| `TLUE-003` (blocking) | [keyboard/index.ts L13-L14](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | none | `keyboard()` requires the descriptor text as argument 0. Reproduced with the published release. |
| `TLUE-004` (blocking) | [pointer/index.ts L36-L43](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | none | `pointer()` requires the pointer input as argument 0. Reproduced with the published release. |
| `TLUE-005` (advisory) | [upload.ts L14-L30](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | none | Preserved. `upload()` requires the file or file array as argument 1. |
| `TLUE-006` (blocking) | [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20) | none | `selectOptions()`/`deselectOptions()` require the option value or element as argument 1. Reproduced with the published release. |
| `TLUE-007` (manifest, advisory) | [package.json L13-L16](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | n/a (published manifest) | Preserved. `engines.node` is `>=12`; the check compares declared semver ranges. |
| `TLUE-008` (advisory) | [directApi.ts L11-L98](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | none asserts the missing await | Preserved. Direct element APIs return the wrapped instance promise (`wrapAsync` in `setup.ts`). |
| `TLUE-009` (advisory) | [directApi.ts L43-L104](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | none | Preserved. Direct text, pointer, tab and clipboard APIs return promises; `keyboard()` and `pointer()` are declared `async`. |
| `TLUE-010` (advisory) | [api.ts L7-L24](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | none | Preserved. All 16 members of the `setup()` instance return a promise through `wrapAndBindImpl`. |
| `TLUE-011` (advisory) | [api.ts L7-L24](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | none | Preserved. Instance `click()` requires the target element as argument 0. |
| `TLUE-012` (blocking) | [type.ts L13-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | none | Instance `type()` requires the text as argument 1. Reproduced with the published release. |
| `TLUE-013` (blocking) | [keyboard/index.ts L13-L14](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | none | Instance `keyboard()` requires the descriptor text as argument 0. Reproduced with the published release. |
| `TLUE-014` (blocking) | [pointer/index.ts L36-L43](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43) | none | Instance `pointer()` requires the pointer input as argument 0. Reproduced with the published release. |
| `TLUE-015` (advisory) | [upload.ts L14-L30](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | none | Preserved. Instance `upload()` requires the files as argument 1. |
| `TLUE-016` (blocking) | [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20) | none | Instance `selectOptions()` requires the option as argument 1. Reproduced with the published release. |
| `TLUE-017` (blocking) | [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20) | none | Instance `deselectOptions()` requires the option as argument 1. Reproduced with the published release. |
| `TLUE-018` (advisory) | [click.ts L14-L19](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19) | none | Preserved. `dblClick()` requires the target element as argument 0. |
| `TLUE-019` (advisory) | [click.ts L21-L26](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L21-L26) | none | Preserved. `tripleClick()` requires the target element as argument 0. |
| `TLUE-020` (advisory) | [hover.ts L4-L6](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | none | Preserved. `hover()` requires the target element as argument 0. |
| `TLUE-021` (blocking) | [hover.ts L8-L11](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11) | none | `unhover()` requires the target element as argument 0. Reproduced with the published release. |
| `TLUE-022` (blocking) | [clear.ts L5-L8](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | none | `clear()` requires the target element as argument 0. Reproduced with the published release. |
| `TLUE-023` (blocking) | [type.ts L13-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | none | Instance `type()` requires the target element as argument 0. Reproduced with the published release. |
| `TLUE-024` (blocking) | [upload.ts L14-L30](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | none | Instance `upload()` requires the target element as argument 0. Reproduced with the published release. |
| `TLUE-025` (blocking) | [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20) | none | Instance `selectOptions()` requires the target select as argument 0. Reproduced with the published release. |
| `TLUE-026` (blocking) | [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20) | none | Instance `deselectOptions()` requires the target select as argument 0. Reproduced with the published release. |
| `TLUE-027` (advisory) | [options.ts L76-L85](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | none; the removed name is documented only in the [v13 page](https://testing-library.com/docs/user-event/v13) | `skipPointerEventsCheck` is the v13 flag for switching the pointer-events check off. Grep of `skipPointerEventsCheck` over `src/` at the archive commit: **0 hits**. `Options` has no such key, so the field is accepted by the object literal, spread into the config and never read. The v14 replacement is `pointerEventsCheck` with the [options page](https://testing-library.com/docs/user-event/options) `PointerEventsCheckLevel` values. |
| `TLUE-028` (advisory) | [setup.ts L84-L94](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | [tests/setup/index.ts L106-L106](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L106-L106) passes an options object; no test passes a non-object | `setupMain(options: Options = {})` -> `createConfig(options)` -> `getDocument(options, ...)` reads `options.document`. `setup(true)` / `setup('fast')` / `setup([])` spread to nothing and are silently inert; `setup(null)` bypasses the `{}` default and throws a `TypeError` while reading `options.document`. The contract uses `plainObject` with `allowMissing: true` so `userEvent.setup()` stays clean. |
| `TLUE-029` (advisory) | [type.ts L6-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | [tests/setup/index.ts L57-L61](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L57-L61) records `type` as the only API besides `tab` with an `optionsArg` (index 2) | `typeOptions` has exactly `skipClick`, `skipAutoClose`, `initialSelectionStart`, `initialSelectionEnd`. The third argument is destructured, so `delay`, `applyAccept`, `pointerEventsCheck` and every other setup option written there is dropped without a warning - the v13 form `userEvent.type(el, text, {delay: 10})` (see the [v13 page](https://testing-library.com/docs/user-event/v13)) is the trap. |
| `TLUE-030` (advisory) | [click.ts L4-L12](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | [tests/setup/index.ts L16-L56](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L16-L56) declares `click`, `dblClick`, `tripleClick`, `hover`, `unhover` and `keyboard` **without** an `optionsArg` | The five element APIs take only `element` and `keyboard(this, text)` takes only `text` ([keyboard/index.ts L13](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13)); a v13 `eventInit`/`options` object in that position (`click(element, eventInit, options)`) is ignored, so `user.click(el, {shiftKey: true})` clicks without `shiftKey`. |
| `TLUE-031` (advisory) | [tab.ts L3-L18](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | [tests/setup/index.ts L51-L53](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L51-L53) records `tab` with `optionsArg: 0` | `tab(this, {shift})` destructures one key. Grep of `focusTrap` over `src/`: **0 hits**; the v13 [convenience page for v13](https://testing-library.com/docs/user-event/v13) documented `tab({shift, focusTrap})`. Any option written into that object is ignored; the destination comes from `getTabDestination()` ([getTabDestination.ts L8-L60](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/focus/getTabDestination.ts#L8-L60)). |
| `TLUE-032` (advisory) | [upload.ts L10-L18](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | [tests/setup/index.ts L41-L50](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L41-L50) and [L62-L66](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/tests/setup/index.ts#L62-L66) declare `selectOptions`/`deselectOptions`/`upload` **without** an `optionsArg` | `upload(element, fileOrFiles)` declares two parameters and `selectOptions`/`deselectOptions` declare `(select, values)` ([selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20)). A v13 third argument (`{applyAccept: false}`, `{changeInit}`, `{pointerEventsCheck}`) is ignored; `uploadInit.changeInit` survives as a declared-but-unused interface. |

### Which rules block

A rule blocks only when the code certainly fails with the pinned release. An
upstream rejection test is cited when there is one; the other failures were run
with the published package.

* `TLUE-007` only compares declared version ranges, so it is advisory.
* `TLUE-002`, `TLUE-003`, `TLUE-004`, `TLUE-006`, `TLUE-012`, `TLUE-013`,
  `TLUE-014`, `TLUE-016`, `TLUE-017` and `TLUE-021` to `TLUE-026` block: the
  call rejects every time without the argument.
* The other rules are advisory:
  * `TLUE-001`, `TLUE-005`, `TLUE-011`, `TLUE-015` and `TLUE-018` to `TLUE-020`
    describe calls that do not fail every time.
  * `TLUE-008`, `TLUE-009`, `TLUE-010` (`requireAwait`) describe a discarded
    promise, not a throw; no upstream test asserts the missing await.
  * `TLUE-027` to `TLUE-032` describe keys and argument positions that v14
    *ignores*. Ignored options are inert rather than throwing: `user.click(el,
    {shiftKey: true})` still clicks, so the code works and the finding can only
    be advice. No upstream test asserts that any of these inputs is rejected.
  * `TLUE-028` is the one rule that can describe a real `TypeError`
    (`setup(null)`), but the pinned tree has **no** upstream test passing `null`
    to `setup()`, so bar (b) is not met.
* A `prohibit` rule (bar (a)) was considered for the v13-only export
  `specialChars` (grep over `src/`: 0 hits) and rejected: the pinned 14.6.15
  tree carries no removal note for it (the archived `CHANGELOG.md` is a pointer
  to the GitHub releases page), so it is not an *officially* removed symbol in
  the archive. It is documented as a `removed` contract row instead
  (`sdk-contracts.md` row 45).

## 2. Manual verification notes

* **`setup()` argument and config merge** - read `repo/src/setup/setup.ts` in
  full (184 lines). `defaultOptionsDirect` (L23-L36) and `defaultOptionsSetup`
  (L41-L44) define the twelve options; `createConfig()` (L66-L78) spreads
  `...defaults, ...options` and resolves the document through `getDocument()`
  (L176-L184); `setupMain()` (L84-L94) runs `prepareDocument`,
  `patchFocus(HTMLElement)` and `attachClipboardStubToView`; `setupDirect()`
  (L99-L117) builds a new `System()` per call; `setupSub()` (L119-L124) merges
  `{...this.config, ...options}` onto `this.system`; `wrapAndBindImpl()`
  (L126-L143) returns `wrapAsync(...)` and swallows a trailing
  `await wait(instance.config)`.
* **Instance API surface** - read `repo/src/setup/api.ts` (24 lines): exactly 16
  members. They match the 16 members already listed in `TLUE-010`, so no
  additional API needed a `requireAwait`/`argumentContract` selector; the task's
  "check for members missing from TLUE-010" found none.
* **Removed v13 names** - grepped at the archive commit over `src/`:
  `skipPointerEventsCheck` 0 hits, `focusTrap` 0 hits, `specialChars` 0 hits,
  `clickInit` 0 hits, `allModifiers` 0 hits. `changeInit` 1 hit
  (`src/utility/upload.ts` L11, inside the unused `uploadInit` interface);
  `keyboardState`/`pointerState` 3 hits each, all inside `setupDirect()` and
  `DirectOptions`. `writeToClipboard`, `skipHover`, `skipClick`, `skipAutoClose`,
  `delay`, `advanceTimers`, `applyAccept`, `autoModify`, `pointerEventsCheck`,
  `keyboardMap`, `pointerMap` and `document` are all **still live** options -
  the previous `docs/evidence.md` listed `skipHover`, `writeToClipboard` and
  `advanceTimers` as "removed or renamed option fields"; that line was wrong and
  is corrected here (all three are live in `src/options.ts` L87-L127 and
  `src/setup/setup.ts` L23-L44).
* **`type()` options** - read `repo/src/utility/type.ts` (45 lines):
  `typeOptions` (L6-L11) is the complete list of third-argument keys; the body
  destructures exactly those four (L17-L22).
* **`tab()` options** - read `repo/src/convenience/tab.ts` (18 lines) and
  `repo/src/utils/focus/getTabDestination.ts` (first 60 lines: `FOCUSABLE_SELECTOR`
  query, `tabindex` sort, radio-group pruning, `document.body` first entry).
* **`upload()`** - read `repo/src/utility/upload.ts` (81 lines):
  `TypeError` for a non-file element (L21-L27), `applyAccept` filter (L30-L34),
  `fileDialog()` early return on an unchanged selection (L36-L48), and
  `normalize()`/`isAcceptableFile()` (L57-L81).
* **`selectOptions()`** - read `repo/src/utility/selectOptions.ts` (151 lines):
  the non-multiple deselect throw (L28-L33), value resolution against
  `option.value` or `innerHTML` plus the "Value ..." throw (L38-L57), the
  `pointerEventsCheck === 0` branches (L74-L78, L108-L111), the multi-option and
  wrong-element throws (L134-L150).
* **Keyboard/pointer descriptors** - read
  `repo/src/utils/keyDef/readNextDescriptor.ts` (150 lines) and
  `repo/src/keyboard/parseKeyDef.ts` (51 lines): `bracketDict` (L1-L4), the
  printable-character fallback (L32-L48), the missing-bracket throw (L85-L105),
  `assertDescriptor` (L117-L135), and the unknown-key fallback object in
  `parseKeyDef()` (L32-L43). `repo/src/pointer/parseKeyDef.ts` (28 lines) drops
  unknown pointer names (L18-L22).
* **Clipboard** - read `repo/src/clipboard/{copy,cut,paste}.ts`,
  `repo/src/utils/dataTransfer/Clipboard.ts` (233 lines) and the clipboard stub
  installation at `repo/src/setup/setup.ts` L89-L91. Test evidence:
  `repo/tests/clipboard/cut.ts` L5-L20 asserts `cut()` returns a `DataTransfer`
  and writes to `window.navigator.clipboard`.
* **`delay`/`advanceTimers`** - read `repo/src/utils/misc/wait.ts` (12 lines):
  `if (typeof delay !== 'number') return` and
  `Promise.all([setTimeout(...), config.advanceTimers(delay)])`.
* **Options docs** - read the archived documentation pages for options, setup,
  intro, convenience, keyboard, clipboard, utility, pointer and the v13 page; the
  options page's "caution" block is the source for "since v14.1 use
  `advanceTimers` instead of `delay: null`".
* **Byte identity** - the splice tool reported
  `selectors 25->31, bestPractices 0->15, preserved selector blocks verbatim=25`;
  the `format, type, name, dependency, version, requires, evidence, manifest`
  fields and the 25 preserved selectors compare equal to git HEAD in `gates.mjs`.
* **Engine probes** - see section 5. Both probe scripts ran against the real
  `pack.js` / `engine.js`, not a mock.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **Element-shape throws.** `upload()` on a non-file input, `clear()` on a
   non-editable element, `deselectOptions()` on a non-multiple select and
   `selectOptions()` on a non-`<select>`/non-listbox element all throw
   (`sdk-contracts.md` rows 17, 22, 23, 25). The engine cannot resolve an
   element's tag/type/state from an identifier, so a selector here would be a
   guess.
2. **`PointerEventsCheckLevel` enum values.** `pointerEventsCheck` is typed
   `PointerEventsCheckLevel | number` and the docs state the levels can be
   combined ("binary flag option"). `EachTarget | EachApiCall` evaluates to `3`,
   which is a valid value but not a member of `{0,1,2,4}`, so an
   `expect: "oneOf"` check on that field would produce false positives. A
   `number` check would only fire on literals such as `'never'` while treating
   the documented enum member access as unknown - not worth a rule.
3. **`delay` value contracts.** `delay` is `number | null`, and both `0` and
   `null` are legal, so no value test is correct. The `delay: null` vs
   `advanceTimers` trade-off is advice (`TLUE-BP-013`) plus contract rows 7 and
   8.
4. **`advanceTimers` must be a function.** `checks` with `expect: "function"`
   would fire only for literals (`advanceTimers: null`); `jest.advanceTimersByTime`
   is a member access the engine reports as unknown, and a local arrow function
   is a legitimate value. The useful error (calling the function while passing
   it: `advanceTimers: jest.advanceTimersByTime()`) is a call expression, also
   unknown. Left as contract row 8 and `TLUE-BP-013`.
5. **`keyboardState`/`pointerState` on `setup()`.** They survive in
   `DirectOptions` and are read by `setupDirect()`, but `setup()` only spreads
   them into the config where nothing reads them (contract row 42). Adding
   them to `TLUE-027`'s `absent` list would also flag a wrapper that forwards
   one options object to both `setup()` and a direct call, which is inert but
   not clearly a bug; kept out to stay zero-FP.
6. **The direct API's trailing `DirectOptions`.** Every direct function except
   `clear` and `tab` accepts an options object as its last argument
   (`directApi.ts` L15-L98), so a field there is *honoured*, not ignored. A
   rule would have to model per-function arity; the honest statement is contract
   row 36 (`clear` takes no options, `tab` uses only `shift`) plus `TLUE-BP-003`.
7. **`writeToClipboard` asymmetry** (direct `false` / setup `true`) is a value
   of an option the consumer may legitimately set either way; it is contract row
   6 and `TLUE-BP-003`/`TLUE-BP-014`, not a rule.
8. **Descriptor string grammar.** The engine has no string-literal content
   matcher, so `{Enter}` vs `{enter}`, doubled brackets, `{Shift>}...{/Shift}`,
   unbalanced brackets (which throw) and unknown keys (which silently become
   `Unknown`) stay in contracts 26-29 and `TLUE-BP-011`.
9. **`tab()` focus order** depends on the queried DOM
   (`getTabDestination()`), not on the call shape - `sdk-contracts.md` row 16.
10. **`selectOptions()` accept semantics** (value vs `innerHTML`) and the
    `pointerEventsCheck === 0` branch are runtime DOM contracts (rows 21, 24).
11. **`document` resolution order** (option, element owner document, global) is
    a value contract (row 35) and `TLUE-BP-015`.
12. **`specialChars` as a `prohibit`** - see the blocking discussion above; the
    archive carries no official removal note for it.
13. **`upload()` no-op cases** (disabled element, unchanged selection, first
    file only without `multiple`) are DOM-state dependent (rows 17, 20) and
    covered as advice in `TLUE-BP-008`.
14. **`paste()` without clipboard data.** The throw is real, but it depends on
    the environment (is a clipboard stub attached, was it detached), not on the
    argument shape; `paste()` with no argument is the documented, working form.

## 4. Best-practice coverage

15 entries, `TLUE-BP-001` .. `TLUE-BP-015`, all 13 required fields populated,
three topics.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 5 | [intro page](https://testing-library.com/docs/user-event/intro), [setup page](https://testing-library.com/docs/user-event/setup), [README.md L35-L47](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/README.md#L35-L47), [setup.ts L84-L143](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L143), [directApi.ts L11-L17](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L17), [wrapAsync.ts L6-L10](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/wrapAsync.ts#L6-L10) |
| `setup-and-interactions` | 5 | [options page](https://testing-library.com/docs/user-event/options), [utility page](https://testing-library.com/docs/user-event/utility), [setup.ts L119-L124](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L119-L124), [options.ts L4-L16](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L4-L16), [cssPointerEvents.ts L48-L70](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/pointer/cssPointerEvents.ts#L48-L70), [upload.ts L14-L81](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L81), [selectOptions.ts L34-L111](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L111), [type.ts L13-L45](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L45) |
| `keyboard-clipboard-and-timers` | 5 | [keyboard page](https://testing-library.com/docs/user-event/keyboard), [clipboard page](https://testing-library.com/docs/user-event/clipboard), [options page](https://testing-library.com/docs/user-event/options), [parseKeyDef.ts L14-L50](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/parseKeyDef.ts#L14-L50), [readNextDescriptor.ts L1-L35](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/keyDef/readNextDescriptor.ts#L1-L35), [wait.ts L3-L12](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/misc/wait.ts#L3-L12), [copy.ts L5-L25](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/clipboard/copy.ts#L5-L25), [paste.ts L10-L34](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/clipboard/paste.ts#L10-L34), [setup.ts L176-L184](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L176-L184) |

The five `core` entries carry cross-cutting decisions (instance lifecycle,
awaiting, setup() over direct APIs, the real-browser boundary, fireEvent
boundary); the two non-core topics carry option and interaction mechanics. No
entry repeats a deterministic rule verbatim: where a rule carries the exact call
shape, the practice carries the decision behind it (for example `TLUE-029`
flags `{delay: 100}` in `type()`, while `TLUE-BP-013` explains which option to
set instead when fake timers are installed).

## 5. Probe scripts

Both scripts live in the enrichment work directory (not in the pack) and run
against the real `pack.js`, `engine.js` and the spliced `pack.json`:

* `probe.mjs` + `probe-cases.json` - drafted the six candidate selectors inline
  and analysed an in-memory consumer for `@testing-library/user-event@14.6.15`
  before splicing. 38 cases, all ok.
* `smoke.mjs` - the gate-4 script. It reads the real
  `npm/@testing-library/user-event/v14/pack.json`, calls
  `parsePack(JSON.parse(...))`, then `analyze({package.json, package-lock.json
  (lockfileVersion 3, packages["node_modules/@testing-library/user-event"]),
  index.ts}, [pack])` and prints a table of 39 cases covering all six new rules:
  violating source, valid neighbour, documented edge cases (including
  `userEvent.setup()` with no argument, `setup({delay: null})`,
  `setup({...dynamicOpts})`, `const p = user.click(element); await p`,
  `user.tab({shift: true})`, `user.tab({shift: false})`) and unresolved inputs
  (`dynamicOpts`, `extra`, a conditional argument). Result: 39/39 ok; every rule
  produced at least one finding; `unknown` outcomes were reported for the three
  unresolved input shapes with no finding attached.
