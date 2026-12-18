# Release evidence for 14.6.15

The [npm release metadata](https://registry.npmjs.org/@testing-library/user-event/14.6.15) records `gitHead` `166517a3d457b9e5a2a348aaf258e7f290fd4c8b`, and the tag [`v14.6.15`](https://github.com/testing-library/user-event/tree/v14.6.15) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| TLUE-001 | Advisory | Every direct API forwards its first argument into the shared instance, which reads element, text or pointer properties from it. No upstream test asserts the missing-target error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98). |
| TLUE-002 | Advisory | `type()` forwards its second argument to the keyboard parser. No upstream test asserts the missing-text error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23). |
| TLUE-003 | Advisory | `keyboard()` parses its first argument as key descriptors. No upstream test asserts the missing-text error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14). |
| TLUE-004 | Advisory | `pointer()` parses its first argument as pointer actions. No upstream test asserts the missing-input error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43). |
| TLUE-005 | Advisory | `upload()` normalizes its second argument into a file list. No upstream test asserts the missing-files error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30). |
| TLUE-006 | Advisory | `selectOptions()` and `deselectOptions()` normalize their second argument into an option list. No upstream test asserts the missing-values error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20). |
| TLUE-007 | Manifest | The release manifest declares Node.js 12 or later. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16). |
| TLUE-008 | Advisory | Every direct API returns the Promise produced by the wrapped instance method (`wrapAsync` in `setup.ts`), so a bare expression statement discards the result and any rejection. No upstream test asserts the missing await. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98). |
| TLUE-009 | Advisory | The text, pointer, tab and clipboard APIs return the same Promise; `keyboard()` and `pointer()` are declared `async`. No upstream test asserts the missing await. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104). |
| TLUE-010 | Advisory | `userEvent.setup()` returns the same wrapped API object, and each of its methods returns a Promise. No upstream test asserts the missing await. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24). |
| TLUE-011 | Advisory | `click()` reads the target element from its first argument. No upstream test asserts the missing-target error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24). |
| TLUE-012 | Advisory | `type()` forwards its second argument to the keyboard parser. No upstream test asserts the missing-text error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23). |
| TLUE-013 | Advisory | `keyboard()` parses its first argument as key descriptors. No upstream test asserts the missing-text error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14). |
| TLUE-014 | Advisory | `pointer()` parses its first argument as pointer actions. No upstream test asserts the missing-input error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L36-L43). |
| TLUE-015 | Advisory | `upload()` normalizes its second argument into a file list. No upstream test asserts the missing-files error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30). |
| TLUE-016 | Advisory | `selectOptions()` normalizes its second argument into an option list. No upstream test asserts the missing-values error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20). |
| TLUE-017 | Advisory | `deselectOptions()` normalizes its second argument into an option list. No upstream test asserts the missing-values error. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20). |

### Scope and examples

The snippets import the default `userEvent` object from `@testing-library/user-event`. `condition` stands for an unknown boolean, `element` for an element and `files` for a file list.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| click | `userEvent.click()` | `userEvent.click(element)` | `userEvent.click(condition ? element : undefined)` |
| type | `userEvent.type(element)` | `userEvent.type(element, 'hello')` | `userEvent.type(element, condition ? 'hello' : undefined)` |
| keyboard | `userEvent.keyboard()` | `userEvent.keyboard('{Enter}')` | `userEvent.keyboard(condition ? '{Enter}' : undefined)` |
| pointer | `userEvent.pointer()` | `userEvent.pointer({ keys: '[MouseLeft]', target: element })` | `userEvent.pointer(condition ? {} : undefined)` |
| upload | `userEvent.upload(element)` | `userEvent.upload(element, files)` | `userEvent.upload(element, condition ? files : undefined)` |
| selectOptions | `userEvent.selectOptions(element)` | `userEvent.selectOptions(element, 'value')` | `userEvent.selectOptions(element, condition ? 'value' : undefined)` |
| Node range | `10.x` | `>=12` | `team-runtime` |

### Await and setup contracts

Every API returns a Promise. A bare statement call such as `userEvent.click(element)` is reported, while `await userEvent.click(element)`, `void userEvent.click(element)`, `return userEvent.click(element)`, an assignment and a `.then()` chain pass. The same check applies to the methods of `const user = userEvent.setup()` (`user.click(element)`), together with the argument contracts above (`user.click(element)`, `user.type(element, 'hello')`, `user.keyboard('{Enter}')`, `user.pointer({ target: element })`, `user.upload(element, files)`, `user.selectOptions(element, 'value')`).

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `upload()` on a non-file input | The function throws an explicit `TypeError` for a wrong element type, but the contract can only inspect argument shape, not the element's tag or type. |
| `selectOptions()` on a non-multiple select | `deselectOptions()` rejects a single select at runtime, which depends on the element's DOM state rather than on an argument. |
| Options object fields | Removed or renamed option fields (`skipHover`, `writeToClipboard`, `advanceTimers`) are object properties; the engine cannot compare option values or reject unknown fields. |

## Upstream contract audit (pinned SHA)

Full-source scan at `166517a3d457b9e5a2a348aaf258e7f290fd4c8b` covered every `throw new` / `getConfig().getElementError` in `src` and the paired tests. No argument-shape validation throws exist: every runtime throw depends on DOM element type/state, prior interaction state, string-descriptor parsing, or environment capabilities (catalogued below).

### Added rules

The instance `argumentContract` schema requires a single member per selector (`src/pack.ts`), so each element-target instance method gets its own advisory rule mirroring the direct-API group TLUE-001. TLUE-011 (`click`) is unchanged.

| Rule | Status | Evidence |
| --- | --- | --- |
| TLUE-018 | Advisory | `dblClick()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19). |
| TLUE-019 | Advisory | `tripleClick()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L21-L26). |
| TLUE-020 | Advisory | `hover()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6). |
| TLUE-021 | Advisory | `unhover()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11). |
| TLUE-022 | Advisory | `clear()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8). |
| TLUE-023 | Advisory | `type()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23). |
| TLUE-024 | Advisory | `upload()` reads the target element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30). |
| TLUE-025 | Advisory | `selectOptions()` reads the target select element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20). |
| TLUE-026 | Advisory | `deselectOptions()` reads the target select element from its first argument. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20). |

## Engine gap audit (Bucket B)

| Missing primitive | Real failure (pinned source) | Impact | Minimal engine change |
| --- | --- | --- | --- |
| DOM element type/state | `clear()` throws on a non-editable element. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L6-L8). `upload()` throws `TypeError` on a non-file input. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L21-L27). `selectOptions`/`deselectOptions` throw on a non-multiple or non-select element. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L27-L32). | high | Resolve the element's tag/type/state (e.g. from `document.createElement('input')` or a queried element) so a contract can reject the wrong element kind. |
| String-descriptor parsing | `keyboard()` throws on a malformed key descriptor. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/keyDef/readNextDescriptor.ts#L89). [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/keyDef/readNextDescriptor.ts#L123). | medium | Add a key-descriptor grammar check on string arguments (balanced `{...}` / `[...]` descriptors). |
| Prior interaction state | `pointer()` throws when no previous position exists and no target is supplied. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/pointer/index.ts#L118-L122). | medium | Track pointer state across calls within a `setup()` instance. |
| Caret/selection bounds | Selection offsets out of bounds throw. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/event/selection/resolveCaretPosition.ts#L56). | low | Resolve DOM selection/value length state. |
| Environment capability | The Clipboard API unavailable throws. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/dataTransfer/Clipboard.ts#L170). A node without a window throws. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utils/misc/getWindow.ts#L7). | low | Make environment capabilities (clipboard, window) visible to selectors. |
| Option-field value contracts | `setup()` options such as `delay` and `advanceTimers` have no runtime shape rejection. [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L48). [Source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L127). | low | Add option-field value comparison / unknown-field rejection for configuration objects. |

## Skipped candidates (Bucket C)

- `tab()`, `copy()`, `cut()` and `paste()` accept optional or no arguments; there is no required-argument contract.
- `userEvent.setup()` returns a synchronous instance, so a `requireAwait` rule on `setup` would produce false positives.
- `pointer()` accepts string, array or object input; the existing `present` contract already covers the missing-input case.
