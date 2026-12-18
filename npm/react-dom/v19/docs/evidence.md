# react-dom evidence

The [npm release 19.3.1](https://registry.npmjs.org/react-dom/19.3.1) records `gitHead` `61aa00df822d0eb76d0362eb8b6fdd3527693efe`. The GitHub tag `v19.3.1` resolves to the same commit. The downloaded tarball matched the npm SHA-512 integrity value.

The selectors share a rule ID across named, namespace, and supported default import forms. They check missing and statically nullish arguments. An opaque supplied expression satisfies presence without establishing its runtime type.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-DOM-001 | Paired | The test asserts that passing a React element instead of a container throws. The container guard also rejects missing and null containers. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L194-L198). |
| REACT-DOM-002 | Paired | The open-source test asserts that a comment node throws. The same container guard rejects missing and null containers. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L380-L393). |
| REACT-DOM-003 | Paired | The test asserts that both null and a text node throw. The check observes the presence of the second argument. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMFiber-test.js#L949-L956). |

## Release and implementation references

- [React DOM npm manifest and React peer range](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/package.json#L1-L24)
- [Public React DOM entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L10-L26)
- [Public client entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/client.js#L10)
- [Shared DOM container guard](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom-bindings/src/client/ReactDOMContainer.js#L19-L29)
- [Release notes for the legacy DOM exports](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315)
- [Development diagnostic for missing hydration children](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L395-L401)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| `render`, `hydrate`, `unmountComponentAtNode`, `findDOMNode` | The public npm entry point omits these exports. A prohibition still needs an upstream test that asserts absence or failed public use. |
| DOM identity and lifecycle | Resolve node kinds, server markup, hydration state, and root render and unmount ordering. |
| Hydration children | Distinguish an omitted or undefined child argument from an explicitly supplied null child. The current presence predicate treats both as absent. |
