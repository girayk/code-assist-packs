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

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Missing `await` | Every user-event API returns a promise. The engine has no notion of an unawaited result, so `userEvent.click(element)` without `await` cannot be reported. |
| Methods returned by `userEvent.setup()` | The instance is created at runtime, so `const user = userEvent.setup(); user.click(element)` is not linked back to the package origin. |
| `upload()` on a non-file input | The function throws an explicit `TypeError` for a wrong element type, but the contract can only inspect argument shape, not the element's tag or type. |
| `selectOptions()` on a non-multiple select | `deselectOptions()` rejects a single select at runtime, which depends on the element's DOM state rather than on an argument. |
| Options object fields | Removed or renamed option fields (`skipHover`, `writeToClipboard`, `advanceTimers`) are object properties; the engine cannot compare option values or reject unknown fields. |
