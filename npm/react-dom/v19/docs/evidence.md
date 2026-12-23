# react-dom evidence

The npm release 19.3.1 records `gitHead` `61aa00df822d0eb76d0362eb8b6fdd3527693efe`. The GitHub tag `v19.3.1` resolves to the same commit. The downloaded tarball matched the npm SHA-512 integrity value.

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
| REACT-DOM-022 | Hold | The release reports a development diagnostic when the options argument is neither nullish nor an object. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76). |
| REACT-DOM-023 | Hold | The release reports a development diagnostic when the options argument is neither undefined, null nor an object. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L177). |
| REACT-DOM-024 | Hold | The release reports a development diagnostic when the options argument is neither undefined, null nor an object. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290). |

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
- [preconnect option diagnostic](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76)
- [preloadModule option diagnostic](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L177)
- [preinitModule option diagnostic](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| Nested Simulate aliases | Member calls through named, namespace and default-nested imports (`TestUtils.Simulate.click`) are now covered via the recursive nested default-member call origin. Computed events and bare imported references remain unresolved. |
| Optional createRoot options | Explicit null is accepted by createRoot, and a non-object second argument is not rejected (its properties are simply undefined). No rule is added until the release rejects one of these values. |
| Optional flushSync callback | Omitting the callback is supported. A callback check needs to distinguish an omitted callback from an invalid supplied one. |
| Server rendering inputs | The rendering APIs accept empty React nodes and optional options. A presence check would reject empty trees. Resolve React node and server option shapes without restricting supported empty input. |
| Hydration children and DOM identity | Distinguish undefined from explicit null children. Resolve node kinds, server markup, hydration state, and root lifecycle. |

## Upstream contract audit (pinned SHA)

Full-source scan at `61aa00df822d0eb76d0362eb8b6fdd3527693efe` covered every `throw new` / `console.error` in `react-dom/src/client`, `react-dom/src/shared`, `react-dom/src/server` and `react-dom-bindings/src/shared/ReactDOMFormActions.js`, plus the paired `toThrow` / `toErrorDev` tests and the published `index.js` / `client.js` export surface.

### Added rules

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-DOM-025 | Hold | Development builds report an error when `preload` options are missing/non-object or `options.as` is not a non-empty string. The `nonEmptyString` field check on `as` also fails when the required options object is omitted. Advisory because the diagnostic is dev-only. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113). |
| REACT-DOM-026 | Hold | Development builds report an error when `preinit` `options.as` is neither `style` nor `script`. The `oneOf` field check matches the documented enum. Advisory because the diagnostic is dev-only. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228). |
| REACT-DOM-027 | Document | The official React 19 release note states `useFormState` was renamed to `useActionState` and deprecated; the export still exists, so the rule is an advisory deprecation. [Source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/blog/2024/12/05/react-19.md#L183). [Export surface](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L23). |
| REACT-DOM-028 | Hold | Development builds report an error when `preinitModule` `options.as` is present and not `'script'`. The `oneOf['script']` field check uses `objectOnly` (null/undefined/non-object options inapplicable, covered by REACT-DOM-024) and `allowMissing` (omitted `as` passes). Advisory because the diagnostic is dev-only. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L280-L285). |

## Engine gap audit (Bucket B)

| Missing primitive | Real failure (pinned source) | Impact | Minimal engine change |
| --- | --- | --- | --- |
| Undefined-only absence (null allowed) | `hydrateRoot` warns when `initialChildren` is undefined, but explicit null is accepted. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L287-L294). | medium | Add a `notUndefined` argument test; `present`/`nonNullish` also reject null, which is valid here. |
| Argument-absence contract | `prefetchDNS` rejects any second argument. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L31-L48). `root.render` rejects a second argument. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L116-L133). | medium | Add an `absent` argumentContract test (the current `absent` expect only inspects object fields, not argument presence). |
| Truthy-conditional field absence | `createRoot` warns about `options.hydrate` only when it is truthy; an `absent` field check would also flag `{ hydrate: false }`. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L192-L197). | low | Add a truthy-gated `absent` field check (current `when.present` treats `false` as present). |
| Nested optional string field | `preconnect` requires `options.crossOrigin` to be a string when options are supplied. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L70-L76). `preloadModule` requires `options.as` to be a string when present. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L166-L170). | medium | Add a path-aware string-type check on option fields with `allowMissing` (only the `function` test currently supports a field path). |
| Root lifecycle state | `root.render`/`root.unmount` throw on an unmounted root. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L110-L113). | medium | Track root lifecycle state (created vs unmounted) across calls. |
| Optional callback shape | `flushSync(fn)` invokes `fn` when supplied; a non-function crashes while omitting it is valid. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFlushSync.js#L18-L32). | low | Add an optional-function argument test (`function` with `allowMissing`). |
| Server stream lifecycle | `renderToPipeableStream`/`renderToReadableStream` throw when piping a second time. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/server/ReactDOMFizzServerNode.js#L143-L151). | low | Track stream flowing state across `pipe` calls. |

## Skipped candidates (Bucket C)

- `createRoot` does not reject a non-object second argument (its properties are simply undefined); no rule until the release rejects such a value.
- The `flushSync` legacy-mode throw is an internal build guard, not a consumer-triggerable contract. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFlushSync.js#L52-L59).
- `unstable_batchedUpdates` is a noop passthrough; `useFormStatus` performs no argument rejection.

## Best practices (added in this revision)

27 best-practice entries `REACT-DOM-BP-001`…`REACT-DOM-BP-027` were added. Each one
cites an archived official React documentation page; every cited URL is an exact
`url:` value from the archived documentation frontmatter, and every entry carries
`appliesTo`, `severity`, `when`, `guidance`, `avoid`, `prefer`, a `checklist` and a
TypeScript/TSX `example`.

| Topic | Entries | Sources |
| --- | --- | --- |
| core | `REACT-DOM-BP-001`…`004` | react-dom reference index, client, server, static, browser, flushSync, learn/manipulating-the-dom-with-refs, components/common |
| roots-and-hydration | `REACT-DOM-BP-005`…`009` | client/createRoot, client/hydrateRoot, client |
| portals-and-dom | `REACT-DOM-BP-010`…`013` | createPortal, server, components/common, components/title, components/meta, components/link |
| forms-and-status | `REACT-DOM-BP-014`…`018` | hooks/useFormStatus, components/form, requestFormReset, components/input, components/select |
| resource-preloading | `REACT-DOM-BP-019`…`022` | preload, preloadModule, preconnect, prefetchDNS, preinit, preinitModule |
| server-streaming | `REACT-DOM-BP-023`…`027` | server/renderToPipeableStream, server/renderToReadableStream, server/renderToStaticMarkup, server/renderToString, static/prerender, static/prerenderToNodeStream, server/resume |

The engine-independent API inventory that accompanies these practices lives in
[sdk-contracts.md](sdk-contracts.md) (54 rows across client roots, root entry
points, server and static renderers, removed exports and form/resource components).

### Preserved citation note

Five pre-existing rules (`REACT-DOM-008`, `009`, `011`, `012`, `027`) cite the
official documentation repository `reactjs/react.dev` at commit
`3d9862bce9612a3aefb110d6e1f623e907e8bce2` instead of the pinned `react/react`
commit. They are kept byte-identical in this revision: the documentation
repository is not part of the offline corpus, so those anchors were not re-verified
here and were deliberately not rewritten. Every other source in the pack points at
`react/react` @ `61aa00df822d0eb76d0362eb8b6fdd3527693efe`.
