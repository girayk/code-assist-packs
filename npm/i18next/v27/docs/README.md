# i18next v27 code-assist pack

Pinned package: **i18next@27.2.12** (npm, the `i18next` core package). The
pack pins the 27.2.12 release metadata (`gitHead`
`96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8`, the commit the annotated tag
`v27.2.12` resolves to) and preserves the six evidence URLs recorded with that
release. Every rule, best practice and contract added in this enrichment was
verified against the archive commit `a18852cce4b6426382bf38c3f72801b9d2b54566`,
the tree npm published as **27.2.15** - the same v27 line, 27.2.13 to 27.2.15
carry only the fixes called out in the rows that cite them (per-call
interpolation options are restored on the shared interpolator, the flat-key
lookup of very long keys, the formatter cache). The package root is the
repository root, so citations point at `src/`, `typescript/`, `index.d.ts`,
`package.json`, `CHANGELOG.md` and `test/**` in those commits.

This pack teaches an assistant to write correct code against i18next 27 core:
the single-instance model and `createInstance()`/`cloneInstance()`, the
promise-returning lifecycle (`init`, `changeLanguage`, `loadNamespaces`,
`loadLanguages`, `reloadResources`), resource loading (bundled `resources` vs.
a backend, `addResourceBundle`/`addResources`/`addResource` with separate
language/namespace/key arguments, `partialBundledLanguages`), interpolation and
formatting (`escapeValue`, `{{- var}}`, `skipOnVariables`, `services.formatter`,
built-in Intl formats), plurals and context (`count`, `Intl.PluralRules`,
ordinal and context forms, `defaultValue`), namespaces and backend plugins
(separators, `maxParallelReads`/`maxRetries`, `saveMissing`, safe language
codes), and the TypeScript surface (`CustomTypeOptions`, `ResourceNamespaceMap`,
`strictInterpolationChecks`, `ParseKeysWithoutVariables`, `enableSelector`,
`getFixedT`/`keyPrefix`). React bindings (`useTranslation`, `Trans`, `useSSR`)
belong to `react-i18next` and are only referenced as a boundary.

It ships 15 deterministic AST rules for the contracts that are provable in the
pinned source, plus 30 best-practice entries organised into 5 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

15 rules: **4 blocking** (`I18NEXT-001` to `I18NEXT-004`) and **11 advisory**
(the `I18NEXT-006` manifest rule and `I18NEXT-007` to `I18NEXT-016`). The four
preserved selector rules are blocking because each one is a runtime throw with a
paired upstream test behind it; the manifest rule is advisory because it only
compares declared version ranges; the ten new rules are
advisory because none of them throws - they catch a discarded promise or an
option that is silently inert in v27, so a match is advice, not a proven
runtime failure. `I18NEXT-005` never existed.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| I18NEXT-001 | call argumentContract | blocking | `i18next.use()` requires a module object; an undefined module or a module without `type` throws (`You are passing an undefined module!` / `You are passing a wrong module!`). |
| I18NEXT-002 | call argumentContract | blocking | `addResource()` requires language, namespace and key as separate strings; the dotted `'en.translation.key'` form removed in v27 throws a `TypeError`. |
| I18NEXT-003 | call argumentContract | blocking | `addResourceBundle()` requires language and namespace as separate strings; a namespace that is missing or not a string throws a `TypeError`, as in `addResourceBundle('en.translation', {...})`. |
| I18NEXT-004 | call argumentContract | blocking | `addResources()` requires language and namespace as separate strings; a namespace that is missing or not a string throws a `TypeError`, as in `addResources('en.translation', {...})`. |
| I18NEXT-006 | manifest `engines.node` | advisory | Consumer Node.js engine range must overlap the published `engines.node` range `>=22`. |
| I18NEXT-007 | call requireAwait | advisory | `i18next.init()` returns a promise that settles when the resources are loaded; a bare call discards it. The callback form `init(options, callback)` is exempt. |
| I18NEXT-008 | call requireAwait | advisory | `i18next.changeLanguage()` returns a promise; a bare call discards it (the callback form is exempt). |
| I18NEXT-009 | call requireAwait | advisory | `i18next.loadNamespaces()` returns a promise; a bare call discards it (the callback form is exempt). |
| I18NEXT-010 | call requireAwait | advisory | `i18next.loadLanguages()` returns a promise; a bare call discards it (the callback form is exempt). |
| I18NEXT-011 | call requireAwait | advisory | `i18next.reloadResources()` returns a promise; a bare call discards it (the callback form is exempt). |
| I18NEXT-012 | call checks `expect: absent` | advisory | `compatibilityJSON`, `initImmediate` and `showSupportNotice` are removed in v27 (the last two in v26) and are silently ignored in the `init()` options object. |
| I18NEXT-013 | call checks `expect: absent` | advisory | `interpolation.prefixEscaped`, `suffixEscaped`, `nestingPrefixEscaped` and `nestingSuffixEscaped` were removed in v27 and are ignored; pass the literal delimiters as `prefix`/`suffix`/`nestingPrefix`/`nestingSuffix`. |
| I18NEXT-014 | call checks `expect: absent` | advisory | `init()` always installs the Formatter and overwrites `options.interpolation.format`, so a `format` function passed to `init()` never runs. |
| I18NEXT-015 | instance requireAwait | advisory | Instances from `createInstance()` have the same promise-returning `init`, `changeLanguage`, `loadNamespaces`, `loadLanguages` and `reloadResources`; chained `instance.use(mod)` is followed. |
| I18NEXT-016 | call argumentContract | advisory | `i18next.on(event, listener)` splits the event name with `events.split(' ')`, so a missing, empty or non-string event throws a `TypeError`. |

Rule sources:

- `I18NEXT-006` cites the published manifest block at the 27.2.12 commit,
  [package.json L59-L61](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61)
  (the same `engines.node: ">=22"` block is at
  [package.json L46-L48](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/package.json#L46-L48)
  in the archive commit).
- `I18NEXT-001` to `I18NEXT-004` cite the preserved guards at the 27.2.12
  commit ([i18next.js L369-L371](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371),
  [ResourceStore.js L13-L19](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L13-L19),
  [ResourceStore.js L105-L113](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113),
  [ResourceStore.js L95-L96](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L95-L96))
  and their paired upstream tests.
- The new selector rules cite the archive commit, for example
  [i18next.js L297-L304](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L297-L304)
  (`init()` returns its deferred),
  [i18next.js L520-L534](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L520-L534)
  (`changeLanguage()`),
  [i18next.js L666-L687](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L666-L687)
  (`loadNamespaces()`),
  [i18next.js L689-L722](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L689-L722)
  (`loadLanguages()`),
  [i18next.js L338-L367](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L338-L367)
  (`reloadResources()`),
  [CHANGELOG.md L156-L158](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/CHANGELOG.md#L156-L158)
  (the v27 "Removed" list),
  [i18next.js L194-L200](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L194-L200)
  (the Formatter owns `interpolation.format`),
  [i18next.js L810-L814](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L810-L814)
  (`createInstance()`) and
  [EventEmitter.js L17-L24](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/EventEmitter.js#L17-L24)
  (`on()`).
- The removed-option rule for `compatibilityJSON`, `initImmediate` and
  `showSupportNotice` cites the archived migration guide
  [migration-guide](https://www.i18next.com/misc/migration-guide.md), which
  lists them under "Removed" for v27 and for v26; the promise-returning rules
  cite the upstream promise test
  [i18next.promises.test.js L7-L10](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L7-L10)
  and its neighbours.

## Best practices

30 entries (`I18NEXT-BP-001` ... `I18NEXT-BP-030`), every one with the full
13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `initialization-and-resources` | 5 |
| `interpolation-and-plurals` | 8 |
| `namespaces-and-backends` | 5 |
| `typescript-and-v27` | 6 |
| **total** | **30** |

### How `core` renders

The 30 entries are split by `renderGuide(pack)` and `renderTopicGuides(pack)`:
with more than 12 entries across two or more non-`core` topics the pack is
rendered in topic-split mode. The 6 `core` entries render inline in the main
guide together with every deterministic rule ID (blocking and advisory) and an
index of the other topics. The four non-core topics render as separate topic
guides: `initialization-and-resources`, `interpolation-and-plurals`,
`namespaces-and-backends` and `typescript-and-v27`, each holding its entries with
guidance, avoid/prefer pairs, checklists, examples and citations. The main guide
keeps a one-line `ID: title` index per topic entry.

## Files in this pack

- `pack.json` - catalog entry: the preserved 27.2.12 evidence, manifest
  declaration and four selectors, the ten appended selectors, and the 30 best
  practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why only four rules are
  blocking, manual verification notes, engine gaps / deliberate omissions and
  best-practice coverage.
- `docs/sdk-contracts.md` - 45 numbered contracts (throws, API shapes, type
  constraints, behavioural surprises and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the 27.2.12 commit
`96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8` (the six preserved evidence entries
and the four preserved rules, grandfathered), a pinned GitHub blob at the
archive commit `a18852cce4b6426382bf38c3f72801b9d2b54566` with an in-range line
anchor, or an archived English `www.i18next.com` documentation page. The pinned
package metadata is also published at
https://registry.npmjs.org/i18next/27.2.12 and the release tag is
https://github.com/i18next/i18next/tree/v27.2.12.
