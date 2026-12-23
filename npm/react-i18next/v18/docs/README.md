# react-i18next v18 code-assist pack

Pinned package: **react-i18next@18.0.3** (npm, the React bindings for i18next).
The pack pins the 18.0.3 release metadata (`gitHead`
`def28df2de356b218131e7618d7b30b0fbae389f`, the commit the annotated tag
`v18.0.3` resolves to) and preserves the evidence URLs recorded with that
release. Everything added in this enrichment was verified against the same
commit - the offline archive's pinned checkout *is* the release commit, so every
citation below is a pinned GitHub blob at
`def28df2de356b218131e7618d7b30b0fbae389f`. `repositoryDirectory` is null: the
package root is the repository root, so citations point at `src/`, `test/**`,
`index.d.ts`, `TransWithoutContext.d.ts`, `augment-react.d.ts`,
`package.json`, `README.md` and `CHANGELOG.md`. There is no `typescript/`
directory in this repository; the type surface lives in the root declaration
files. Node.js is `>=22`, the peers are `i18next >= 27.0.1` and
`react >= 18.0.0`, and the only runtime dependency is `html-parse-stringify`.

This pack teaches an assistant to write correct code against react-i18next 18:
one module-level i18next instance registered once with `initReactI18next` (or
passed per tree through `I18nextProvider`), the promise-based `init()` before the
first render, the `useTranslation(ns, options)` tuple `[t, i18n, ready]` and its
`ready` flag, the hook's namespace list and `keyPrefix` / `nsMode`, `<Trans>` for
sentences with embedded markup (`i18nKey`, `children`, `components`, `values`,
`defaults`, `parent`, `tOptions`), the v18 removal of `shouldUnescape` and of
the `react-i18next/icu.macro` Babel entry point, the entity-decoding change that
comes with it, `bindI18n` / `bindI18nStore` subscriptions, Suspense and the
`react: { useSuspense }` option that now stays on its instance, the SSR helpers
(`useSSR`, `withSSR`, `getInitialProps`, `i18n.hydrate()`), the `react-server`
entry for Server Components, and the TypeScript surface (`CustomTypeOptions`,
`ReactOptions`, `I18nContext`, `react-i18next/augment-react`).

It ships 7 deterministic AST rules for the contracts that are provable in the
pinned source, plus 18 best-practice entries organised into 3 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory (32 numbered rows).

## Deterministic rules

7 rules: **1 blocking** (the `REACT-I18NEXT-003` removed-subpath prohibit) and
**6 advisory** (`REACT-I18NEXT-001`, the `REACT-I18NEXT-002` manifest rule,
`REACT-I18NEXT-004` to `REACT-I18NEXT-007`). `REACT-I18NEXT-001` (the preserved
selector) and the manifest rule are byte-identical to git HEAD.
`REACT-I18NEXT-003` is blocking because `react-i18next/icu.macro` is an official
removal: 18.0.0 deleted the macro and its placeholder exports, the published
`files` whitelist and `exports` map contain no entry for it, and no macro file
exists in the tree, so the specifier cannot resolve. The five advisory selector rules
catch options and props that are ignored or silently misinterpreted rather than
throws, so a match is advice, not a proven runtime failure.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| REACT-I18NEXT-001 | jsx `checks` (`i18n` present) | advisory | Preserved. `I18nextProvider` is meant to receive the `i18n` instance it provides through context; without it the context value is `{ i18n: undefined }` and consumers warn `NO_I18NEXT_INSTANCE` instead of throwing. |
| REACT-I18NEXT-002 | manifest `engines.node` | advisory | Preserved. Consumer Node.js engine range must overlap the published `engines.node` range `>=22`. |
| REACT-I18NEXT-003 | import `prohibit` | blocking | `react-i18next/icu.macro` was removed in 18.0.0 together with the placeholder exports `date`, `time`, `number`, `select`, `plural` and `selectOrdinal`; there is no `exports` entry and no file at that path, so the import cannot resolve (`ERR_PACKAGE_PATH_NOT_EXPORTED`). |
| REACT-I18NEXT-004 | jsx `checks` `expect: absent` | advisory | `<Trans>` and `<TransWithoutContext>` ignore `shouldUnescape` since 18.0.0 (entities are always decoded) and log `DEPRECATED_OPTION` once per instance in development with `debug: true`. |
| REACT-I18NEXT-005 | call `checks` `expect: absent` (nested field) | advisory | `react.transDefaultProps.shouldUnescape` in `i18next.init()` options is the global form of the same removed switch: read on every `Trans` render, no effect, logged only in development with `debug: true`. |
| REACT-I18NEXT-006 | call `checks` `expect: allowedKeys` | advisory | `withTranslation(ns, options)` reads only `keyPrefix` and `withRef`; `useSuspense`, `i18n` and `lng` belong on the wrapped component's props (`WithTranslationProps`), not in the HOC options. |
| REACT-I18NEXT-007 | call `checks` `expect: oneOf` | advisory | The `nsMode` option is compared with the literal `'fallback'` only; any other value silently behaves like `'default'`, so only `'fallback'` and `'default'` are accepted. |

Rule sources:

- `REACT-I18NEXT-002` cites the published manifest block at the 18.0.3 commit,
  [package.json L169-L171](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171).
- `REACT-I18NEXT-001` cites the preserved guard at
  [I18nextProvider.js L4-L6](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6)
  and its paired upstream test
  [I18nextProvider.spec.jsx L43-L52](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/I18nextProvider.spec.jsx#L43-L52).
- `REACT-I18NEXT-003` cites the 18.0.0 removal note
  [CHANGELOG.md L26-L26](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/CHANGELOG.md#L26-L26),
  the published `files` whitelist
  [package.json L9-L18](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L9-L18)
  and the `exports` map
  [package.json L30-L84](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L30-L84);
  a grep for `macro` over the tree at the pinned commit returns only CHANGELOG
  and `example/` references, no macro module. `example/react-icu` still imports
  the removed path - the example directory is not published (it is outside the
  `files` whitelist) and is not covered by this rule.
- `REACT-I18NEXT-004` and `REACT-I18NEXT-005` cite the warning site
  [TransWithoutContext.js L524-L534](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534)
  and the two paired upstream tests
  [trans.render.spec.jsx L2024-L2036](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/trans.render.spec.jsx#L2024-L2036)
  (the prop is ignored and warns once per instance) and
  [trans.render.spec.jsx L2038-L2049](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/trans.render.spec.jsx#L2038-L2049)
  (`react.transDefaultProps.shouldUnescape` warns).
- `REACT-I18NEXT-006` cites
  [withTranslation.js L5-L9](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L5-L9)
  (`useTranslation(ns, { ...rest, keyPrefix: options.keyPrefix })`, read for
  `options.keyPrefix` only) with
  [withTranslation.js L16-L20](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/withTranslation.js#L16-L20)
  for `withRef`, the declared option type
  [index.d.ts L366-L374](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L366-L374)
  and the upstream test
  [withTranslation.keyPrefix.spec.jsx L25-L35](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/withTranslation.keyPrefix.spec.jsx#L25-L35).
- `REACT-I18NEXT-007` cites
  [useTranslation.js L180-L185](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185)
  (`i18nOptions.nsMode === 'fallback' ? namespaces : namespaces[0]`), the option
  type
  [index.d.ts L281-L281](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/index.d.ts#L281-L281)
  and the upstream `nsMode: 'fallback'` test
  [useTranslation.spec.jsx L251-L266](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/test/useTranslation.spec.jsx#L251-L266).

## Best practices

18 entries (`REACT-I18NEXT-BP-001` ... `REACT-I18NEXT-BP-018`), every one with
the full 13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `hooks-and-trans-component` | 6 |
| `suspense-ssr-and-typescript` | 6 |
| **total** | **18** |

### How `core` renders

The 18 entries are split by `renderGuide(pack)` and `renderTopicGuides(pack)`:
with more than 12 entries across two or more non-`core` topics the pack renders
in topic-split mode. The 6 `core` entries render inline in the main guide
together with every deterministic rule ID (blocking and advisory) and an index
of the other topics. The two non-core topics render as separate topic guides -
`hooks-and-trans-component` and `suspense-ssr-and-typescript` - each holding its
entries with guidance, avoid/prefer pairs, checklists, examples and citations.
The main guide keeps a one-line `ID: title` index per topic entry.

## Files in this pack

- `pack.json` - catalog entry: the preserved 18.0.3 evidence, manifest
  declaration and one selector (`REACT-I18NEXT-001`), the five appended
  selectors (`REACT-I18NEXT-003` to `REACT-I18NEXT-007`), and the 18 best
  practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why only one rule is
  blocking, manual verification notes, engine gaps / deliberate omissions,
  best-practice coverage and the archived-documentation dedup finding.
- `docs/sdk-contracts.md` - 32 numbered contracts (throws, API shapes, type
  constraints, behavioural surprises and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the 18.0.3 commit
`def28df2de356b218131e7618d7b30b0fbae389f` with an in-range line anchor, or a
release-identity URL. The pinned package metadata is also published at
https://registry.npmjs.org/react-i18next/18.0.3 and the release tag is
https://github.com/i18next/react-i18next/tree/v18.0.3. No best practice or rule
cites an archived web documentation page: the archive's 29 react.i18next.com
pages (44 saved pages in total) all carry the same rendered "Introduction"
shell instead of the page text, so every claim in this pack is instead anchored
to a file in the pinned tree. See `evidence.md` for the dedup table.
