# Release evidence for 18.0.3

The [npm release metadata](https://registry.npmjs.org/react-i18next/18.0.3) records `gitHead` `def28df2de356b218131e7618d7b30b0fbae389f`, and the annotated tag [`v18.0.3`](https://github.com/i18next/react-i18next/tree/v18.0.3) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| REACT-I18NEXT-001 | Hold | The provider forwards its `i18n` prop into context. Without it, `useTranslation` warns `NO_I18NEXT_INSTANCE` instead of throwing, so the rule is advisory. The upstream test renders the provider with an instance. [Source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) and [upstream test](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/I18nextProvider.spec.jsx#L43-L52). |
| REACT-I18NEXT-002 | Manifest | The release manifest declares Node.js 22 or later. The check compares declared semver ranges. [Source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171). |

### Scope and examples

The snippets use a configured i18next instance `instance` and an application component `App`. `condition` stands for an unknown boolean.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Provider | `<I18nextProvider><App /></I18nextProvider>` | `<I18nextProvider i18n={instance}><App /></I18nextProvider>` | `<I18nextProvider i18n={condition ? instance : undefined}><App /></I18nextProvider>` |
| Node range | `18.x` | `>=22` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `Translation` render prop | The component calls `children(t, ...)`, which throws for a non-function child. The engine reads JSX attributes, not JSX children, so the child value is not available as a field. |
| Missing i18n instance in hooks | `useTranslation` and `useSSR` warn when neither props nor context supply an instance. That depends on provider context, not on a call argument. |
| `shouldUnescape` prop | React-i18next 18 ignores it and warns. The check contract can assert that a field is present or has a shape, but cannot assert that a field is absent. |
| `react-i18next/icu.macro` | The Babel macro and its placeholder exports were removed in 18.0.0. It is a module path, not an exported call name. |
| AMD build | `dist/amd` is no longer published. The pack contract describes call names, not build artifacts. |
