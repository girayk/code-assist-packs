# react-dom evidence

The [npm release 19.3.1](https://registry.npmjs.org/react-dom/19.3.1) records `gitHead` `61aa00df822d0eb76d0362eb8b6fdd3527693efe`. The GitHub tag `v19.3.1` resolves to the same commit. The downloaded tarball matched the npm SHA-512 integrity value.

Selectors share IDs across equivalent import forms. Presence checks accept opaque supplied expressions. Shape checks keep an indeterminate value unresolved. Removal rules target resolved call origins and use the official release or migration note with the published export surface.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-DOM-001 | Paired | The test asserts that passing a React element instead of a container throws. The container guard also rejects missing and null containers. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L194-L198). |
| REACT-DOM-002 | Paired | The open-source test asserts that a comment node throws. The same container guard rejects missing and null containers. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L380-L393). |
| REACT-DOM-003 | Paired | The test asserts that both null and a text node throw. The check observes the presence of the second argument. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMFiber-test.js#L949-L956). |
| REACT-DOM-004 | Document | The removal of render is documented, and the React DOM entry point omits it. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315). |
| REACT-DOM-005 | Document | The removal of hydrate is documented, and the React DOM entry point omits it. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315). |
| REACT-DOM-006 | Document | The removal of unmountComponentAtNode is documented, and the React DOM entry point omits it. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315). |
| REACT-DOM-007 | Document | The public findDOMNode export was removed. The implementation may still have internal callers. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315). |
| REACT-DOM-008 | Document | The official reference lists renderToNodeStream as removed, and the published server entry point omits it. The release notes record only the static variant, so this rule rests on the official removal list and the export surface. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react-dom/index.md#L51-L60). [Release notes](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L444-L447). |
| REACT-DOM-009 | Document | The official reference and the release notes record the removal, and the published server entry point omits it. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react-dom/index.md#L51-L60). [Release notes](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L444-L447). |
| REACT-DOM-010 | Hold | The wrapper logs the deprecation before delegating in both development and production. The public wrapper still exists. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23). |
| REACT-DOM-011 | Document | The official migration guide and the release notes list the removed helpers. The published test-utils entry exports act alone. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/warnings/react-dom-test-utils.md#L71-L87). [Release notes](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L444-L447). |
| REACT-DOM-012 | Document | The migration guide demonstrates replacing Simulate.click, and the release notes record the test-utils removal. The public module omits Simulate entirely. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/warnings/react-dom-test-utils.md#L47-L69). [Release notes](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L444-L447). |
| REACT-DOM-013 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31). |
| REACT-DOM-014 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75). |
| REACT-DOM-015 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120). |
| REACT-DOM-016 | Hold | The release reports a development diagnostic when required options are omitted, null, or non-object. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120). |
| REACT-DOM-017 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L178). |
| REACT-DOM-018 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230). |
| REACT-DOM-019 | Hold | The release reports a development diagnostic when required options are omitted, null, or non-object. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230). |
| REACT-DOM-020 | Hold | The release reports a development diagnostic for an empty or non-string href. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290). |
| REACT-DOM-021 | Paired | The runtime throws for unmanaged forms, and the test also checks a non-form DOM element. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/ReactDOMSharedInternals.js#L27-L36). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMForm-test.js#L1948-L1977). |

## Release and implementation references

- [React DOM npm manifest and React peer range](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/package.json#L1-L24)
- [Public React DOM entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L10-L26)
- [Public client entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/client.js#L10)
- [Shared DOM container guard](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom-bindings/src/client/ReactDOMContainer.js#L19-L29)
- [Release notes for the legacy DOM exports](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315)
- [Release notes for test-utils and static stream removals](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L444-L447)
- [Development diagnostic for missing hydration children](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/__tests__/ReactDOMRoot-test.js#L395-L401)
- [Node server exports](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/server.node.js#L10-L49)
- [Browser server exports](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/server.browser.js#L10-L39)
- [Test utilities entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/test-utils.js#L9-L10)
- [Callback-free flushSync implementation](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFlushSync.js#L18-L32)
- [Nullable createRoot options](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L190-L218)
- [String and static rendering wrappers](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/server/ReactDOMLegacyServerNode.js#L18-L42)
- [Node pipeable rendering wrapper](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/server/ReactDOMFizzServerNode.js#L135-L151)
- [Readable rendering wrapper](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/server/ReactDOMFizzServerNode.js#L211-L223)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| Nested Simulate aliases | Common member calls through named and namespace imports are covered. Follow nested default-member access, computed events, and bare imported references. |
| Optional options | Explicit null is accepted by the module hint helpers and createRoot. The existing optional object predicate rejects null. Check options and supported as values when a null-aware shape check is available. |
| Optional flushSync callback | Omitting the callback is supported. A callback check needs to distinguish an omitted callback from an invalid supplied one. |
| Server rendering inputs | The rendering APIs accept empty React nodes and optional options. A presence check would reject empty trees. Resolve React node and server option shapes without restricting supported empty input. |
| Hydration children and DOM identity | Distinguish undefined from explicit null children. Resolve node kinds, server markup, hydration state, and root lifecycle. |
