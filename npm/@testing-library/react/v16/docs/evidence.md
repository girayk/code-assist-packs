# Release evidence for 16.3.3

The [npm release metadata](https://registry.npmjs.org/@testing-library/react/16.3.3) records `gitHead` `20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800`, and the tag [`v16.3.3`](https://github.com/testing-library/react-testing-library/tree/v16.3.3) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| TLR-001 | Advisory | `render()` reads the first argument as the element to mount and forwards it into the React root. No upstream test asserts the missing-element error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251). |
| TLR-002 | Advisory | `renderHook()` calls the first argument as a callback inside its test component. No upstream test asserts the missing-callback error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331). |
| TLR-003 | Advisory | `configure()` destructures its argument after optionally calling it as a callback. No upstream test asserts the missing-config error. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24). |
| TLR-004 | Manifest | The release manifest declares Node.js 18 or later. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10). |
| TLR-005 | Paired | `render()` throws when the options object supplies `onUncaughtError`, and the upstream test asserts the thrown message. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257). [Upstream test](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L33-L50). |

### Scope and examples

The snippets import from `@testing-library/react`. `condition` stands for an unknown boolean and `App` for a component.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| render | `render()` | `render(<App />)` | `render(condition ? <App /> : undefined)` |
| renderHook | `renderHook()` | `renderHook(() => useCounter())` | `renderHook(condition ? () => useCounter() : undefined)` |
| configure | `configure()` | `configure({ reactStrictMode: true })` | `configure(condition ? {} : undefined)` |
| render legacyRoot (React 19) | `render(<App />, { legacyRoot: true })` | `render(<App />, { legacyRoot: false })` | `render(<App />, { legacyRoot: dyn })` |
| renderHook legacyRoot (React 19) | `renderHook(() => {}, { legacyRoot: true })` | `renderHook(() => {}, { legacyRoot: false })` | `renderHook(() => {}, { legacyRoot: dyn })` |
| Node range | `16.x` | `>=18` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Non-element `container` or `baseElement` | The DOM append fails at runtime, but the contract would need to check a nested option field's type. |

## Upstream contract audit (pinned SHA)

Full-source scan at `20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800` covered every `throw new` / `console.error` in `src/pure.js`, `src/act-compat.js` and `src/config.js`, plus the paired `toThrow` tests.

### Added rules

| Rule | Status | Evidence |
| --- | --- | --- |
| TLR-006 | Paired | `renderHook()` forwards its options to `render()`, which throws when `onUncaughtError` is supplied; the upstream test asserts the thrown message. The `absent` field check catches the option while allowing it to be omitted or explicitly undefined. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257). [Upstream test](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L33-L50). |
| TLR-007 | Paired | `render()` throws for a truthy `legacyRoot` when the installed `react-dom` is 19+ (`ReactDOM.render` was removed). Gated by `when.dependencyRanges{react-dom: '>=19.0.0'}` — the companion that actually owns `ReactDOM.render` (`import ReactDOM from 'react-dom'`, pure.js L2), so a React-18 companion keeps the rule inactive. The `falsy` expect passes `legacyRoot: false`/omitted and flags only a guaranteed-truthy value (a dynamic value stays unknown). The upstream React-19 test asserts the throw. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267). [Upstream test](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/render.js#L233-L239). |
| TLR-008 | Advisory | `renderHook()` has the same truthy-`legacyRoot` React-19 throw and the same `react-dom` gate; the renderHook test file does not exercise `legacyRoot`, so no paired rejection test and the rule is advisory. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341). |

## Engine gap audit (Bucket B)

| Missing primitive | Real failure (pinned source) | Impact | Minimal engine change |
| --- | --- | --- | --- |
| Component-shape test for option fields | A non-component `wrapper` crashes when React creates the element. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L96-L101). | medium | A `function` test would reject valid `memo`/`forwardRef` component objects (false positive); add a component-shape test and a nested-field path for non-function option contracts. |
| Nested option field type (element) | A non-element `container`/`baseElement` fails the DOM append. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L274). | medium | Add a path-aware element/presence check on option fields with `allowMissing`, so an omitted option passes but a supplied non-element fails. |
| Undefined-only absence (null allowed) | `rerender(undefined)` silently renders nothing, but `rerender(null)` is a valid React node; a `present` contract would reject null. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L360). | low | Add a `notUndefined` argument test (distinct from `present`/`nonNullish`, which also reject null). |
| Companion-owned async contract | `waitFor`, `findBy*` and `waitForElementToBeRemoved` are re-exported from `@testing-library/dom` and return Promises. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L370). | medium | The Promise contract lives in the `@testing-library/dom` companion, whose exact release this pack does not pin; bind the companion release and source `requireAwait` evidence from the companion pack. |

## Skipped candidates (Bucket C)

- The `Attempted to hydrate a non-hydrateable root` throw is an internal bug guard unreachable from consumer code. [Source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L134-L138).
- `act` supports a synchronous `act(() => {})` call, so a `requireAwait` rule would produce false positives.
- `fireEvent` is synchronous and returns no Promise.
