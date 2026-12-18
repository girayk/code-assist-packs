# react evidence

The [npm release 19.3.1](https://registry.npmjs.org/react/19.3.1) records `gitHead` `61aa00df822d0eb76d0362eb8b6fdd3527693efe`. The GitHub tag `v19.3.1` resolves to the same commit. The downloaded tarball matched the npm SHA-512 integrity value.

The selectors share a rule ID across named, namespace, and supported default import forms. They check missing and statically nullish arguments. An opaque supplied expression satisfies presence without establishing its runtime type.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-001 | Paired | The test renders elements created with undefined and null types and asserts the resulting invalid-type errors. The check observes the presence of the type. [Renderer rejection](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiber.js#L683-L720). [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/ReactElementValidator-test.internal.js#L253-L345). |
| REACT-002 | Paired | The test asserts that null and undefined both throw. The check observes the presence of the element. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/__tests__/ReactElementClone-test.js#L383-L395). |
| REACT-003 | Hold | The test asserts development console diagnostics for missing and null inputs. The call still returns a memo wrapper. [Source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29). [Upstream test](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/__tests__/ReactMemo-test.js#L376-L390). |

## Release and implementation references

- [React npm manifest](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/package.json#L1-L10)
- [Public React entry point](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/index.js#L27-L77)
- [Release notes for createFactory](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L302-L307)

## Deferred (needs engine or evidence support)

| Area | Remaining work |
| --- | --- |
| `createFactory` | The public npm entry point omits this export. A prohibition still needs an upstream test that asserts absence or failed public use. |
| React types and Hooks | Resolve element and component identity and Hook call contexts before checking component shapes, Hook order, or dependency arrays. |
