# Release evidence for 16.3.3

The [npm release metadata](https://registry.npmjs.org/@testing-library/react/16.3.3) records `gitHead` `20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800`, and the tag [`v16.3.3`](https://github.com/testing-library/react-testing-library/tree/v16.3.3) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| TLR-001 | Advisory | `render()` reads the first argument as the element to mount and forwards it into the React root. No upstream test asserts the missing-element error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251). |
| TLR-002 | Advisory | `renderHook()` calls the first argument as a callback inside its test component. No upstream test asserts the missing-callback error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331). |
| TLR-003 | Advisory | `configure()` destructures its argument after optionally calling it as a callback. No upstream test asserts the missing-config error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24). |
| TLR-004 | Manifest | The release manifest declares Node.js 18 or later. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10). |

### Scope and examples

The snippets import from `@testing-library/react`. `condition` stands for an unknown boolean and `App` for a component.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| render | `render()` | `render(<App />)` | `render(condition ? <App /> : undefined)` |
| renderHook | `renderHook()` | `renderHook(() => useCounter())` | `renderHook(condition ? () => useCounter() : undefined)` |
| configure | `configure()` | `configure({ reactStrictMode: true })` | `configure(condition ? {} : undefined)` |
| Node range | `16.x` | `>=18` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `render(ui, { onUncaughtError })` | The renderer rejects this option explicitly, but the engine can only require option fields, not forbid them. |
| `render(ui, { legacyRoot: true })` with React 19 | The rejection depends on the installed React version and on an option value, neither of which is visible to the selector contract. |
| Non-element `container` or `baseElement` | The DOM append fails at runtime, but the contract would need to check a nested option field's type. |
