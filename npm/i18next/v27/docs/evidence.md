# Release evidence for 27.2.12

The [npm release metadata](https://registry.npmjs.org/i18next/27.2.12) records `gitHead` `96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8`, and the annotated tag [`v27.2.12`](https://github.com/i18next/i18next/tree/v27.2.12) resolves to the same commit.

| Rule | Status | Evidence |
| --- | --- | --- |
| I18NEXT-001 | Paired | `use()` throws for a missing module and for a module without a type. The upstream test asserts the undefined-module message. [Source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) and [upstream test](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/i18next.use.test.js#L5-L10). |
| I18NEXT-002 | Paired | The resource store requires language, namespace and key as separate strings. The upstream test asserts that the removed dotted form throws. [Source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L13-L19) and [upstream test](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L79-L84). |
| I18NEXT-003 | Document | The same guard rejects a missing or non-string namespace on `addResourceBundle()`. The upstream test covers the object form. [Source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) and [upstream test](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L85-L88). |
| I18NEXT-004 | Document | The same guard rejects a missing or non-string namespace on `addResources()`. The upstream test covers the object form. [Source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L95-L96) and [upstream test](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L89-L89). |
| I18NEXT-006 | Manifest | The release manifest declares Node.js 22 or later. The check compares declared semver ranges. [Source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61). |

### Scope and examples

The snippets use the default instance `i18next` and a `module` value of type backend. `condition` stands for an unknown boolean.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| use | `i18next.use()` | `i18next.use(module)` | `i18next.use(condition ? module : undefined)` |
| addResource | `i18next.addResource('en', 'translation')` | `i18next.addResource('en', 'translation', 'title', 'Hello')` | `i18next.addResource('en', 'translation', condition ? 'title' : undefined, 'Hello')` |
| addResourceBundle | `i18next.addResourceBundle('en')` | `i18next.addResourceBundle('en', 'translation', { title: 'Hello' })` | `i18next.addResourceBundle('en', condition ? 'translation' : undefined, {})` |
| addResources | `i18next.addResources('en')` | `i18next.addResources('en', 'translation', { title: 'Hello' })` | `i18next.addResources('en', condition ? 'translation' : undefined, {})` |
| Node range | `18.x` | `>=22` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `getResource` dotted form | The read method has no separate-argument guard, so the removed dotted form is not rejected. |
| `on()` without an event | The event emitter calls `events.split(' ')`, which throws for a missing event, but no upstream test covers it and `off()` explicitly accepts no argument. |
| `loadNamespaces()` and `loadLanguages()` | Both call methods on the argument without a guard after initialization; there is no upstream rejection test. |
| `init(null)` | A `null` options value slips past the `{}` default and is read as an object. The `present` contract cannot separate `null` from an omitted argument. |
| Removed v27 options | `compatibilityJSON`, `initImmediate`, `showSupportNotice` and the `*Escaped` interpolation options are removed, but they are option fields rather than call names, so the selector contract cannot see them. |
