# react-i18next v18 - evidence ledger

Pinned package: `react-i18next@18.0.3`. The [npm release
metadata](https://registry.npmjs.org/react-i18next/18.0.3) records `gitHead`
`def28df2de356b218131e7618d7b30b0fbae389f`, and the annotated tag
[`v18.0.3`](https://github.com/i18next/react-i18next/tree/v18.0.3) resolves to
the same commit - the [pinned
commit](https://github.com/i18next/react-i18next/commit/def28df2de356b218131e7618d7b30b0fbae389f).
The offline archive's checkout is that commit, so the preserved block and every
rule, best practice and contract row added in this enrichment cite the same SHA.
`repositoryDirectory` is null (package root = repository root), so line ranges
below are files at the root of the pinned tree. There is no `typescript/`
directory: the declaration surface is `index.d.ts` (417 lines),
`TransWithoutContext.d.ts` (156 lines), `IcuTransWithoutContext.d.ts`,
`initReactI18next.d.ts`, `augment-react.d.ts`, `helpers.d.ts`, plus the matching
`.d.mts` re-exports.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `REACT-I18NEXT-001` (advisory) | [I18nextProvider.js L4-L6](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | [I18nextProvider.spec.jsx L43-L52](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/I18nextProvider.spec.jsx#L43-L52) | Preserved. The provider destructures `{ i18n, defaultNS, children }` and forwards them into `I18nContext`; without `i18n` the context value is `{ i18n: undefined }`. Consumers warn `NO_I18NEXT_INSTANCE` instead of throwing, which is why the rule is advisory. |
| `REACT-I18NEXT-002` (manifest, advisory) | [package.json L169-L171](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | n/a (published manifest) | Preserved. `engines.node` is `>=22`; the check compares declared semver ranges. |
| `REACT-I18NEXT-003` (blocking) | [CHANGELOG.md L26-L26](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/CHANGELOG.md#L26-L26), [package.json L30-L84](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L30-L84), [package.json L9-L18](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L9-L18) | n/a (no upstream test asserts the removal the rule encodes) | `react-i18next/icu.macro` and its placeholder exports `date`, `time`, `number`, `select`, `plural`, `selectOrdinal` were removed in 18.0.0. Grep evidence: `find . -name '*macro*'` over the tree returns 0 files, the `exports` map lists only `.`, `./package.json`, `./TransWithoutContext`, `./IcuTransWithoutContext`, `./initReactI18next`, `./augment-react`, and the `files` whitelist contains no macro. Node therefore fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`. |
| `REACT-I18NEXT-004` (advisory) | [TransWithoutContext.js L524-L534](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | [trans.render.spec.jsx L2024-L2036](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/trans.render.spec.jsx#L2024-L2036) | `shouldUnescape` on `<Trans>` / `<TransWithoutContext>` is ignored and warns: `(shouldUnescape !== undefined \|\| transDefaultProps?.shouldUnescape !== undefined) && inDevelopment()` logs `DEPRECATED_OPTION` once per instance (visible only when i18next runs with `debug: true`), and `shouldUnescape` never reaches the render path. The upstream test renders both `shouldUnescape={false}` and bare `shouldUnescape`, asserts identical output and exactly one warning per instance. |
| `REACT-I18NEXT-005` (advisory) | [TransWithoutContext.js L524-L534](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534), [index.d.ts L236-L242](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L236-L242) | [trans.render.spec.jsx L2038-L2049](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/trans.render.spec.jsx#L2038-L2049) | `react.transDefaultProps.shouldUnescape` is read from `{ ...getDefaults(), ...i18n.options?.react }` on every `Trans` render, logs `DEPRECATED_OPTION` (with `debug: true` only) and changes nothing in the output; the type marks it `@deprecated ignored`. The upstream test initialises an instance with `react: { transDefaultProps: { shouldUnescape: true } }` and asserts one warning. |
| `REACT-I18NEXT-006` (advisory) | [withTranslation.js L5-L9](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L5-L9), [withTranslation.js L16-L20](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L16-L20) | [withTranslation.keyPrefix.spec.jsx L25-L35](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/withTranslation.keyPrefix.spec.jsx#L25-L35) | The HOC calls `useTranslation(ns, { ...rest, keyPrefix: options.keyPrefix })` and reads `options.withRef`; every other key of the second argument is never read, while the props of the wrapped component become the hook options. [index.d.ts L366-L374](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L366-L374) declares the second argument as `{ withRef?: boolean; keyPrefix?: KPrefix }` only. |
| `REACT-I18NEXT-007` (advisory) | [useTranslation.js L180-L185](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | [useTranslation.spec.jsx L251-L266](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/useTranslation.spec.jsx#L251-L266) | `getFixedT(lng, i18nOptions.nsMode === 'fallback' ? namespaces : namespaces[0], keyPrefix, { scopeNs: namespaces })`: the option is compared with the literal `'fallback'` only, so any other value behaves like `'default'`. [index.d.ts L281-L281](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L281-L281) types it `'fallback' \| 'default'`; the upstream test drives `nsMode: 'fallback'` through a growing namespace list. |

### Why only one blocking rule

The blocking bar allows a rule without `"advisory": true` only when it is (a)
an official removed-symbol `prohibit`, or (b) a runtime throw with a paired
upstream rejection test permalink.

* `REACT-I18NEXT-002` only compares declared version ranges, so it is advisory.
  No second manifest rule was added: `manifest` is byte-identical to git HEAD.
* `REACT-I18NEXT-003` qualifies under (a): the macro entry point is officially
  removed in the 18.0.0 breaking-changes list, absent from the tree, absent
  from the published `files` whitelist and absent from the `exports` map, so
  the import cannot resolve at all. It follows the same pattern as the removed
  subpath prohibits in other packs of this catalog.
* `REACT-I18NEXT-001` is preserved and advisory.
* Every other new rule is advisory on purpose:
  * `REACT-I18NEXT-004`, `-005`: the consequence is a development warning
    (`DEPRECATED_OPTION`) plus an ignored prop, not a throw. Working code keeps
    working, so the rule must not block.
  * `REACT-I18NEXT-006`: an unknown key in the HOC options object is silently
    dropped - no throw, no warning.
  * `REACT-I18NEXT-007`: a misspelled `nsMode` silently behaves like
    `'default'`; there is no throw and no warning, and TypeScript already
    rejects the literal.

## 2. Manual verification notes

* **Preservation** - splice output: `selectors 1->6, bestPractices 0->18,
  preserved selector blocks verbatim=1`; `gates.mjs` confirms
  `format/type/name/dependency/version/requires/evidence/manifest` and
  `selectors[0]` (`providerInstance`) are identical to HEAD.
* **Source reading** - read `src/` in full: 18 `.js` files plus the 5 files of
  `src/IcuTransUtils/`; `index.d.ts` (417 lines), `TransWithoutContext.d.ts`
  (156 lines), `augment-react.d.ts` (28 lines); `package.json` (180 lines);
  `README.md` (202 lines); the 18.0.0 to 18.0.3 sections of `CHANGELOG.md`
  (L1-L42) plus the 17.1.x sections that describe current behaviour
  (L43-L110). Test reading: `test/` holds 35 entries, 27 of them `*.spec.*`;
  read `I18nextProvider.spec.jsx`, `initReactI18next.spec.js`,
  `index.react-server.spec.js`, `useSSR.spec.js`, `useTranslation.spec.jsx`
  (targeted), `useTranslation.ready.spec.jsx`, `withTranslation.spec.jsx`,
  `withTranslation.keyPrefix.spec.jsx`, `trans.render.spec.jsx` (targeted
  ranges), `test/i18n.js`.
* **`shouldUnescape`** - `grep -rn shouldUnescape src` returns 6 hits in 3 files
  (`Trans.js` x2 - destructure and forward, `TransWithoutContext.js` x3 -
  destructure, the warning condition, the message, `defaults.js` x1 -
  `transDefaultProps` example comment); the declaration files hold 3 hits
  (`index.d.ts` L239-L240 `@deprecated`, `TransWithoutContext.d.ts` L49-L50 and
  L86-L87). Grep of `test/` confirms the two upstream tests cited above
  (L2024 and L2038) and that no other test expects `shouldUnescape` to change
  output after 18.0.0.
* **`icu.macro`** - `find . -path ./.git -prune -o -name '*macro*'` returns 0
  files; `grep -rl macro` returns `CHANGELOG.md`, `example/react-icu/**` and
  four `package-lock.json` files under `example/`. The published `files`
  whitelist (`package.json` L9-L18) excludes `example/`, so the example code
  that still imports `react-i18next/icu.macro` cannot be installed and does not
  weaken the removal claim.
* **`withTranslation` options** - `src/withTranslation.js` is 34 lines;
  `options` is read at L8 (`options.keyPrefix`) and L16/L18/L33 (`withRef`),
  never spread into the options object, while `...rest` (the props of the
  wrapped component, minus `forwardedRef`) is.
* **`nsMode`** - `useTranslation.js` L182 is the only comparison in `src/`;
  grep confirms `nsMode` has no other implementation site.
* **v18 `useSuspense` semantics** - not renamed. `defaults.js` L12 still
  defines `useSuspense: true`; what changed in 18.0.0 is where the option is
  read: `reactI18nextOptions = { ...getDefaults(), ...i18n.options?.react }` in
  `TransWithoutContext.js` L517 and `{ ...getDefaults(), ...i18n?.options?.react,
  ...props }` in `useTranslation.js` L122-L125, with `initReactI18next.init()`
  no longer copying the instance's react options into the module defaults
  (`initReactI18next.spec.js` L11-L27).
* **`useSSR` / `withSSR` / `withTranslation` status** - none of them is marked
  deprecated in 18.0.3: all three are re-exported from `src/index.js` (L6, L9,
  L10), are still part of the public surface, and the 18.0.0 notes only
  change `useSSR`/`withSSR` to call `i18n.hydrate()`. No `prohibit` rule was
  written for them.
* **Engine probes** - `work-react-i18next/smoke.mjs` (real engine, real
  `pack.json`) proves all five new rules; `work-react-i18next/probe.mjs` adds
  16 edge probes. Results:
  * `REACT-I18NEXT-003` fires on `import { Trans as T, Plural, Select } from
    'react-i18next/icu.macro'`; silent for imports of the surviving entry
    points.
  * `REACT-I18NEXT-004` fires on `<Trans shouldUnescape />`, `<Trans
    shouldUnescape={false} />`, `<TransWithoutContext shouldUnescape />`, an
    aliased `import { Trans as T }` and a `{...props}` spread that statically
    carries `shouldUnescape`; silent for a spread of unknown props (`unknown`
    evaluation), for `<Trans>Hello <strong>{{ name }}</strong></Trans>` and for
    a `<Trans>` with `values`/`count`/`ns`/`components`/`tOptions`.
  * `REACT-I18NEXT-005` fires on `i18next.init({ react: { transDefaultProps: {
    shouldUnescape: true } } })`, on the same object behind a local `const`, and
    stays silent for `init({ react: { useSuspense: false } })`, for
    `init()` without arguments, and for `transDefaultProps` with `tOptions` /
    `values` / `components`. `createInstance().init(...)` is not covered
    (selector kind `call`, see omission 1).
  * `REACT-I18NEXT-006` fires on `withTranslation('translation', { keyPrefix:
    'deep', useSuspense: false })`; silent for `withTranslation()`,
    `withTranslation('translation')`, `{ keyPrefix }`, `{ withRef, keyPrefix }`,
    `{}` and `<Hoc useSuspense={false} />` (props on the wrapped component);
    `unknown` for a variable options object.
  * `REACT-I18NEXT-007` fires on `useTranslation(['nsA','nsB'], { nsMode:
    'fallback-mode' })`; silent for `useTranslation()`, `useTranslation('ns')`,
    `useTranslation(['nsA','nsB'], { keyPrefix: 'deep' })`,
    `{ nsMode: 'fallback' }`, `{ nsMode: 'default' }`, `useTranslation(undefined,
    { nsMode: 'fallback' })` and `{}`; `unknown` for a variable options object
    and for `{ ...options }`.
* **Byte-identity / determinism** - `pack.json` was produced once by
  `splice.py` on a reset checkout; `git status --porcelain` lists only
  `npm/react-i18next/v18/pack.json` and `npm/react-i18next/v18/docs/*` from this
  pack.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **`createInstance().init({ react: { transDefaultProps: { shouldUnescape } }
   })`** - the same deprecation as `REACT-I18NEXT-005`, on an instance instead
   of the default export. A rule id may be used once per pack and one selector
   cannot name both `i18next#init` and an `instance` receiver, so only the
   default-instance `init()` path is checked. Documented in contract row 22 and
   `REACT-I18NEXT-BP-009` / `-014`.
2. **`setDefaults({ transDefaultProps: { shouldUnescape: true } })`** - the
   third entry point for the same removed option. Encoding it would need a
   second rule id for the same advice; `REACT-I18NEXT-005`'s fix names it
   instead.
3. **`useTranslation(42)` (non-string, non-array namespace)** - a real
   `TypeError` in `reportNamespaces.addUsedNamespaces()` (contract row 11), but
   the pinned tree has no guard and no upstream rejection test, so bar (b)
   fails. A `nonEmptyString | array` argument contract would also have to carve
   out the valid `useTranslation()` and `useTranslation(undefined, options)`
   forms through `allowMissing`, and would still flag the legitimate
   `useTranslation(someStringVariable)` shapes the engine cannot resolve;
   skipped rather than risk false positives.
4. **`<Trans components>` shape** - `generateComponents` accepts an array or an
   object and warns `TRANS_INVALID_COMPONENTS` otherwise (contract row 17).
   Only a statically non-object, non-array literal would ever fire, which no
   real call site produces, so no rule. The more common mistake -
   `components={<b />}` with a single element - is not warned about upstream
   either (it is an object, so it is treated as a name map and produces
   garbage), so it is documented as a contract instead.
5. **`<Trans>` children shape** - `TRANS_INVALID_VAR`, `TRANS_INVALID_OBJ` and
   `TRANS_NULL_VALUE` are warnings about JSX *children*, and the engine reads
   JSX attributes only (`attributes()` in the engine's field checker collects
   `node.attributes.properties`, not `children`). Contract row 19 and
   `REACT-I18NEXT-BP-011`.
6. **`<Translation>` render prop** - `children(t, { i18n, lng }, ready)` throws
   for a non-function child (contract row 26). Same reason: the child value is
   not an engine-readable field.
7. **`<Trans>` `ns` handling and the `t` prop** - `ns || (t?.ns ? undefined :
   defaultNSFromContext || i18n?.options?.defaultNS)` (contract row 13) depends
   on whether a given `t` carries a namespace, which is a runtime property of
   the value, not of the argument shape.
8. **`parent` / `defaultTransParent`** - extra props are silently dropped when
   no parent element is created (contract row 21). A rule on `className` /
   `style` / `id` on `<Trans>` would need to exempt a truthy `parent` *and* a
   process-wide `react.defaultTransParent`, which the engine cannot see, so it
   would fire on working configurations.
9. **Precedence rules** (`defaults` > `tOptions.defaultValue` > children >
   `transEmptyNodeValue` > key; `count` from `tOptions`/children/`values`;
   `transDefaultProps` merging) - value-shape contracts, not argument shapes
   (contract rows 19-21, `REACT-I18NEXT-BP-011`).
10. **Suspense behaviour** - whether a hook suspends depends on the instance
    state (backend, fallback language, loaded namespaces), not on the call
    (contract row 7, `REACT-I18NEXT-BP-013`).
11. **Instance resolution** (props > context > global) and the
    `NO_I18NEXT_INSTANCE` / `I18N_NOT_INITIALIZED` warnings depend on provider
    context and on module-level state, which is invisible at the call site
    (contract rows 2-3, `REACT-I18NEXT-BP-001` / `-006`).
12. **Server Components** - the `react-server` export condition decides which
    module a consumer resolves, and the `GLOBAL_INSTANCE_ON_SERVER` warning is a
    development-only, per-instance side effect (contract rows 29-30). A rule
    cannot tell a Server Component file from a client one.
13. **TypeScript contracts** - `CustomTypeOptions`, `ReactOptions`,
    `I18nContext` being `| undefined`, `augment-react` and `ErrorCode` are
    compile-time only (contract row 31, `REACT-I18NEXT-BP-017` / `-018`).
14. **Build-level removals** - `dist/amd`, the UMD bundle no longer bundling
    i18next, and the dropped `use-sync-external-store` dependency (contract row
    32) are packaging facts with no call site.
15. **`react.bindI18nStore`** events - the hook and `Trans` subscribe to the
    store's emitter; whether a store exists and exposes `on`/`off` is instance
    state, not a call shape (contract row 14, `REACT-I18NEXT-BP-012`).

## 4. Archived documentation: dedup finding

The offline archive holds **44 documentation pages** (`docs/`, `_index.md`
excluded from the count in its own table): 29 React documentation pages from
`react.i18next.com` and 15 pinned-repo Markdown files (13 example READMEs,
`README.md`, `CHANGELOG.md`). Hashing every page body (everything after the
frontmatter) gives **15 unique bodies for 44 files - 29 duplicate bodies**:

| Duplicate group | Files | Unique bodies |
| --- | --- | --- |
| `react.i18next.com` pages (Introduction, trans component, provider, hook, SSR, v17-to-v18 migration, testing, React Native, ICU, withTranslation, Translation render prop, astro/cli/next/with-your-agent pages, ...) | 29 | 1 |
| `example/ReactNativeProject/README.md` and `example/ReactNativeLocizeProject/README.md` | 2 | 1 |
| remaining pinned-repo Markdown (11 example READMEs, `README.md`, `CHANGELOG.md`) | 13 | 13 |
| **total** | **44** | **15** |

All 29 web pages carry the same rendered "Introduction" shell (setup prompt,
"what your code looks like", "what there is") whatever their canonical `url:`
frontmatter says - the real page text (including the
`react/latest/migrating-v17-to-v18`, `react/latest/usetranslation-hook`,
`react/latest/trans-component`, `react/latest/ssr` and `react/misc/testing`
pages, and the newer docs pages the archive mirrors under those canonical
paths) was not captured. Consequences for this pack:

* **No rule, best practice or contract row cites a web documentation page.**
  Every claim is anchored to a file in the pinned tree instead.
* The canonical `url:` values are still valid citation targets for other packs
  (the citation checker accepts them), so they are listed here once, dedupe by
  canonical URL, purely as an inventory: `https://react.i18next.com` (root),
  `/react`, `/react/getting-started`, `/react/guides/multiple-translation-files`,
  `/react/latest/i18next-instance`, `/react/latest/i18nextprovider`,
  `/react/latest/icu-trans-component`, `/react/latest/migrating-v17-to-v18`,
  `/react/latest/ssr`, `/react/latest/trans-component`,
  `/react/latest/translation-render-prop`, `/react/latest/usetranslation-hook`,
  `/react/latest/withtranslation-hoc`, `/react/misc/testing`,
  `/react/misc/using-with-icu-format`, `/react/react-native`,
  `/introduction`, `/astro`, `/cli`, `/next`, `/overview/supported-frameworks`,
  `/how-to/ai-coding-agents`, `/translation-function/plurals`,
  `/with-your-agent`, `/with-your-agent/add-a-second-language`,
  `/with-your-agent/build-multilingual-site`,
  `/with-your-agent/client-changes-texts`, `/with-your-agent/findable-languages`,
  `/with-your-agent/keep-languages-current` (29 pages, 1 body). The 15
  pinned-repo Markdown pages carry GitHub blob URLs at the pinned commit as
  their `url:`, which is why `CHANGELOG.md` (L1-L110) and `README.md` could be
  quoted directly.
* Because the web pages are shells, the "official docs" advice for this release
  was taken from the pinned sources: `CHANGELOG.md` (the 18.0.0 breaking-change
  list L18-L31), `README.md` L55-L77 (the `t()` / `<Trans>` split), the test
  suite and the type declarations.

## 5. Best-practice coverage

18 entries, `REACT-I18NEXT-BP-001` .. `REACT-I18NEXT-BP-018`, all 13 required
fields populated, three topics.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [initReactI18next.js L3-L11](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/initReactI18next.js#L3-L11), [i18nInstance.js L1-L7](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/i18nInstance.js#L1-L7), [useSSR.js L23-L30](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useSSR.js#L23-L30), [useTranslation.js L244-L254](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L244-L254), [useTranslation.js L1-L9](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L1-L9), [README.md L55-L77](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/README.md#L55-L77), [I18nextProvider.js L4-L6](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6), [index.d.ts L286-L294](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L286-L294), [test/i18n.js L1-L8](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/i18n.js#L1-L8), [useTranslation.ready.spec.jsx L116-L137](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/useTranslation.ready.spec.jsx#L116-L137), [I18nextProvider.spec.jsx L47-L76](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/I18nextProvider.spec.jsx#L47-L76) |
| `hooks-and-trans-component` | 6 | [useTranslation.js L180-L185](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185), [useTranslation.js L129-L134](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L129-L134), [TransWithoutContext.js L524-L534](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534), [TransWithoutContext.d.ts L35-L35](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/TransWithoutContext.d.ts#L35-L35), [TransWithoutContext.js L544-L556](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L544-L556), [useTranslation.js L54-L62](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L54-L62), [defaults.js L3-L15](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/defaults.js#L3-L15), [CHANGELOG.md L21-L22](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/CHANGELOG.md#L21-L22), [trans.render.spec.jsx L2024-L2036](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/trans.render.spec.jsx#L2024-L2036) |
| `suspense-ssr-and-typescript` | 6 | [useTranslation.js L263-L272](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L263-L272), [CHANGELOG.md L23-L25](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/CHANGELOG.md#L23-L25), [useSSR.js L32-L35](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useSSR.js#L32-L35), [context.js L26-L60](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/context.js#L26-L60), [index.react-server.js L19-L32](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/index.react-server.js#L19-L32), [index.d.ts L265-L303](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L265-L303), [augment-react.d.ts L1-L27](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/augment-react.d.ts#L1-L27), [initReactI18next.spec.js L11-L27](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/initReactI18next.spec.js#L11-L27), [index.react-server.spec.js L85-L102](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/index.react-server.spec.js#L85-L102), [useSSR.spec.js L25-L54](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/useSSR.spec.js#L25-L54) |

No two entries repeat the same advice: the deterministic rules carry the exact
call shapes (`shouldUnescape` prop and option keys, `withTranslation` option
keys, `nsMode` values, the removed macro path) while the best practices carry
architecture, lifecycle, security boundaries and cross-cutting decisions. The
topic boundaries are: `core` = instance ownership, init/ready lifecycle, hook
rules, `t()` vs `<Trans>`, explicit instance passing; `hooks-and-trans-component`
= the hook's options and `<Trans>` props and event wiring;
`suspense-ssr-and-typescript` = Suspense, per-instance react options, the SSR
helpers, the react-server entry and the TypeScript surface.

## 6. Probe scripts

Both scripts live in the scratch work directory of this task, not in the pack.

* `work-react-i18next/smoke.mjs` - loads `.build/pack.js` and `.build/engine.js`,
  parses the real `pack.json` with `parsePack`, and analyses an in-memory
  consumer (`package.json` with `engines.node >=22` and
  `react-i18next@18.0.3` + `i18next@27.2.12` + `react@19.3.1`,
  `package-lock.json` lockfileVersion 3 with
  `packages["node_modules/react-i18next"]`, and one `app.tsx`). For each of the
  five new rules it asserts (a) one finding for the violating source, (b) no
  finding for the valid neighbour, (c) no finding for the documented edge cases,
  and (d) an `unknown` evaluation with no finding for an unresolved input. For
  `REACT-I18NEXT-003` case (d) is asserted differently on purpose: the engine
  only creates import sites for static string-literal specifiers, so a dynamic
  specifier produces no evaluation at all and the assertion is "no finding, no
  evaluation" (zero false positives by construction). It also re-checks that the
  preserved `REACT-I18NEXT-001` still fires for a provider without `i18n`.
  Output: all five rows `ok`, `ALL NEW RULES PROVEN`.
* `work-react-i18next/probe.mjs` - 16 additional edge probes with the same
  harness (aliased imports, spreads of unknown and of known props, attribute
  values, `const` options objects, `createInstance().init`, `{}` options, the
  preserved provider rule). Used for the engine probe results listed in section
  2 and for the omissions in section 3.
