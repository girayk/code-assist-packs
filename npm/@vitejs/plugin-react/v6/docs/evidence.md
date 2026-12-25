# @vitejs/plugin-react v6 - evidence ledger

Pinned package: `@vitejs/plugin-react@6.3.1`. The preserved block (one evidence
URL, the manifest declaration `VITE-REACT-001`, zero selectors) cites the
6.3.1 commit `03aa88262b1f54e180b08880221e61fd2c8b2a82`, which the npm release
metadata records as `gitHead` and the release tag `plugin-react@6.3.1` resolves
to. Everything added in this enrichment - the six new selectors, the ten best
practices and every row of `sdk-contracts.md` - was verified against the same
commit in the pinned checkout of the offline archive. The package lives in the
monorepo directory `packages/plugin-react` (`repository.directory`), so every
line range below is a file under that path and was checked against the archive
copy with `grep -n` / `sed -n`. Sibling packages (`packages/plugin-react-swc`,
`packages/plugin-rsc`) were not read and are not cited.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `VITE-REACT-001` (manifest, advisory) | [package.json L77-L79](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | n/a (published manifest) | Preserved. `engines.node` is `^20.19.0 \|\| >=22.12.0`; the check compares declared semver ranges. |
| `VITE-REACT-002` (advisory) | [CHANGELOG.md L117-L140](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L140), corroborated by [src/index.ts L33-L83](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L33-L83) | none (no test asserts that `babel` is unsupported) | 6.0.0-beta.0 "Remove Babel Related Features": babel is no longer a dependency and the related features are removed. The 6.x `Options` interface lists only `include`, `exclude`, `refreshInclude`, `refreshExclude`, `jsxImportSource`, `jsxRuntime`, `reactRefreshHost`, `compiler`. Grep for `babel` in `src/`, `types/`, `tests/`, `package.json` hits only the plugin name `vite:react-babel` ([src/index.ts L116](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L116)) and the `@rolldown/plugin-babel` / `babel-plugin-react-compiler` peer types ([types/optionalTypes.d.ts L3-L16](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/types/optionalTypes.d.ts#L3-L16)). Passing `babel` is inert. |
| `VITE-REACT-003` (advisory) | [CHANGELOG.md L500-L501](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | none | 4.0.0 removed `fastRefresh` ("should be correctly activated by plugin without configuration") and `jsxPure` (an esbuild.jsxSideEffects passthrough). Grep for `fastRefresh` and `jsxPure` across `src/`, `types/`, `README.md`, `package.json`, `tests/`: zero hits. |
| `VITE-REACT-004` (advisory) | [CHANGELOG.md L233-L234](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | none | 5.0.0-beta.0 replaced the `@vitejs/plugin-react-oxc` recommendation with the built-in Oxc refresh transform and removed the `disableOxcRecommendation` option. Grep across `src/`, `types/`, `README.md`, `package.json`, `tests/`: zero hits. |
| `VITE-REACT-005` (advisory) | [CHANGELOG.md L43-L45](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | none (the closest test only exercises `reportDiagnostics`: [tests/reactCompiler.test.ts L143-L165](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/tests/reactCompiler.test.ts#L143-L165)) | 6.1.2: "`compiler.logDiagnostics` option is now deprecated and should be swapped for the builtin `compiler.reportDiagnostics`." The type still carries `@deprecated` ([src/index.ts L23-L31](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L23-L31)); `createReactCompilerPlugin` destructures `logDiagnostics` out of the compiler options and only re-introduces it as `reportDiagnostics: true` ([src/index.ts L325-L325](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L325-L325), [L416-L418](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L416-L418)). `since` is 6.1.2: that release adds `reportDiagnostics`. |
| `VITE-REACT-006` (advisory) | [src/index.ts L353-L361](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | none (no upstream test runs without the optional peer installed) | `loadCompiler()` dynamic-imports `oxc-transform-react` and calls `onError` with "React Compiler requires the optional `oxc-transform-react` package. Install it in your project before enabling `react({ compiler: true })`." The `config` and `transform` hooks pass `(message) => this.error(message)` ([L368](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L368), [L405](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L405)). The peer is declared optional in [package.json L63-L75](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L63-L75). The selector is gated with `when.missingDependencies` so it only fires when the consumer's manifest declares no `oxc-transform-react`. |
| `VITE-REACT-007` (advisory) | [src/index.ts L118-L146](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | none | In the `config` hook, the `jsxRuntime === 'classic'` branch returns `{ oxc: { jsx: { runtime: 'classic', refresh }, jsxRefreshInclude, jsxRefreshExclude } }`; only the `else` branch adds `importSource: opts.jsxImportSource`, so `jsxImportSource` is not forwarded for the classic runtime. Documented type default for `jsxRuntime` is `"automatic"` ([src/index.ts L63-L67](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L63-L67)). |

### Why no rule is blocking

The blocking bar allows a rule without `"advisory": true` only when it is (a)
an official removed-symbol `prohibit` verified absent or a throwing stub, or
(b) a runtime throw with a paired upstream rejection test cited in the rule's `test` permalink.

* `VITE-REACT-001` is the preserved manifest rule. It only compares declared
  version ranges, so it is advisory.
  `VITE-REACT-002` to `VITE-REACT-007` are all new and all advisory.
* (a) does not apply: `src/index.ts` still exports the default factory (with
  `preambleCode` attached), the named `reactCompilerPreset` and the
  `ReactCompilerOptions` type ([src/index.ts L444-L450](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L444-L450)),
  and keeps the `module.exports` shim ([L452-L460](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L452-L460)).
  No exported symbol of this package was removed in 6.x, so no `prohibit` rule
  was written.
* (b) does not apply: the two throwing paths - the lazy `oxc-transform-react`
  import (`VITE-REACT-006`) and a `null` options argument (`react(null)` throws
  `TypeError: Cannot read properties of null (reading 'include')` at
  [src/index.ts L89-L90](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L89-L90)) -
  have no upstream rejection test. `tests/reactCompiler.test.ts` and
  `tests/rolldown.test.ts` assert transform output, not errors.
* `VITE-REACT-002` to `VITE-REACT-005` and `VITE-REACT-007` describe options
  that are *ignored* or *deprecated* in 6.3.1. Inert code still runs, so those
  rules cannot block.

## 2. Manual verification notes

* **Files read in full**: `packages/plugin-react/src/index.ts` (460 lines),
  `src/reactCompilerPreset.ts` (30), `src/reactCompilerBabelPreset.ts` (18),
  `src/reactCompilerPreset.test.ts` (180), `tests/reactCompiler.test.ts` (247),
  `tests/rolldown.test.ts` (55), `README.md` (204), `package.json` (92),
  `types/optionalTypes.d.ts` (16), `types/preamble.d.ts` (1),
  `tsdown.config.ts` (16), and the v4 to 6.3.1 range of `CHANGELOG.md` (817
  lines, read with `sed -n` and `grep -n`).
* **Removed options**: `grep -rn` for
  `babel:?|opt.babel|opts.babel|fastRefresh|jsxPure|disableOxcRecommendation|runtimeModule|parserPlugins|jsxInject|autoImportReact|isCustomElement`
  over `src/`, `types/`, `README.md`, `package.json`, `tests/`: zero hits for
  every option name. The only `babel` occurrences are the plugin name
  `vite:react-babel` and the optional-peer type imports, which is why the
  VITE-REACT-002 requirement says the key is never read rather than that the
  word is absent.
* **Option surface**: the `Options` interface
  ([src/index.ts L33-L83](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L33-L83))
  has exactly 8 optional members, all documented with `@default` or `@example`
  JSDoc; `viteReact(opts: Options = {})` defaults the argument to `{}`
  ([L88](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L88)).
* **Byte-identity**: `pack.json` was produced only with `splice.py`. Output:
  `ok: ... selectors 0->6, bestPractices 0->10, preserved selector blocks
  verbatim=0`. The pack had no selectors and no best practices at HEAD, and the
  preserved keys (`format`, `type`, `name`, `dependency`, `version`, `requires`,
  `evidence`, `manifest`) are byte-identical to HEAD per `gates.mjs`.
* **Engine probes** (real engine, `work-plugin-react/smoke.mjs`): 53 rows, 0
  failures. Highlights:
  * `react()` and `react({ include: /\.mdx$/ })` produce no finding for any of
    the six rules (checked both per rule and in one combined analysis).
  * `react({ babel: undefined })`, `react({ ...opts })`, `react({ compiler:
    { ...compilerOptions } })` and `react({ jsxRuntime: 'classic', ...opts })`
    stay clean: an own key that resolves to `undefined` counts as absent, and a
    spread makes the object opaque (`unknown`, never a finding).
  * One call carrying all six bad keys yields exactly the six rule ids
    (`VITE-REACT-002` to `VITE-REACT-007`) at line 7 - no cross-talk, no double
    reporting.
  * `VITE-REACT-006` fires with a consumer manifest that declares
    `@vitejs/plugin-react` but not `oxc-transform-react`, and stays silent when
    the same source is analysed against a consumer that declares
    `oxc-transform-react: ^0.156.0` (the `when.missingDependencies` gate).
  * Every `(d)` case (`react(opts)`, `react({ babel: opts.babel })`,
    `react({ compiler: opts.compiler })`, `react({ jsxRuntime: 'classic',
    jsxImportSource: importSource })`) reports `outcome: "unknown"` with zero
    findings.
* **Docs scope**: no `vite.dev` page is cited. The archive's `docs/` tree stores
  its `vite.dev` pages with `#fragment` canonical URLs and the citation gate
  compares the fragment-stripped URL against the raw frontmatter value, so only
  `https://vite.dev/plugins/` (fragment-free) would verify and it does not
  describe this plugin. All sources are pinned blobs under
  `packages/plugin-react/`.
* **Repository root note**: `repositoryDirectory` is `packages/plugin-react`
  inside `vitejs/vite-plugin-react`; the checkout also contains
  `packages/plugin-react-swc`, `packages/plugin-rsc`, `packages/common`,
  `playground/` and `scripts/`. Only `packages/plugin-react/**` was used as
  evidence.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **`react(null)` throws.** `viteReact(opts = {})` reads `opts.include`, so a
   literal `null` throws `TypeError` while `react()` and `react(undefined)` are
   valid. An `argumentContract` with `{ kind: "plainObject", allowMissing: true }`
   would also flag `react(7)` and `react([])`, which do not throw (property
   reads on primitives and arrays are `undefined`, so the defaults apply), and
   `{ kind: "present" }` cannot express "not null but possibly absent". Zero-FP
   wins: documented in `sdk-contracts.md` row 4 only.
2. **Type-level option arity.** `include`/`exclude`/`refreshInclude`/
   `refreshExclude` are `string | RegExp | Array<string | RegExp>` and
   `jsxRuntime` is `'classic' | 'automatic'`; the engine has no "must be one of
   these TS types" check for `RegExp` literals, and a wrong `jsxRuntime` value
   falls through to the automatic branch at runtime instead of throwing. Not a
   rule; covered by contract rows 6, 7 and 18.
3. **Regex content.** `exclude` must keep `/\/node_modules\//` and `include`
   must cover the extensions you want; the engine sees a RegExp literal but
   cannot inspect its source. Covered by `VITE-REACT-BP-003`.
4. **Plugin ordering and `enforce`.** The factory returns an array of six
   plugins (seven with `compiler`) with fixed names and `enforce` levels; the engine models neither
   returned composite values nor array order in `plugins: [...]`. Covered by
   `VITE-REACT-BP-008` and contract rows 19-22.
5. **`transformIndexHtml` / preamble injection.** Whether the preamble script is
   injected depends on `skipFastRefresh` and `isBundledDev`, which are resolved
   at config time - not a call shape. Covered by `VITE-REACT-BP-006` and `-009`.
6. **`@vitejs/plugin-react-oxc` import.** The package is not part of the
   monorepo (`packages/` holds `common`, `plugin-react`, `plugin-react-swc`,
   `plugin-rsc`) and the changelog calls it "deprecated", not "removed". A
   `prohibit` rule needs an officially removed exported symbol, so none was
   written; the migration is carried by `VITE-REACT-004` and best practice 1.
7. **`reactRefreshHost` correctness.** The option is a plain string origin; the
   trailing `base` and "remote only" rules are value-level advice
   (`VITE-REACT-BP-007`), not a static check.
8. **React Compiler option passthrough.** `compiler` is typed
   `ReactCompilerOptions` re-exported from `oxc-transform-react`
   ([types/optionalTypes.d.ts L16](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/types/optionalTypes.d.ts#L16)),
   an optional peer that is not in the pinned checkout, so the individual
   `compilationMode`/`target`/`reportDiagnostics` value domains cannot be proven
   from this tree and are not encoded as `oneOf` checks.
9. **`#optionalTypes` and `#babelPreset` subpath imports.** Package-internal
   `imports` maps ([package.json L32-L35](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L32-L35))
   are a manifest contract with no consumer-side call shape.
10. **`virtualPreamblePlugin` and `reactRefreshWrapperPlugin` internals.** The
    preamble helper lives in `@vitejs/react-common` and the refresh wrapper in
    `vite/internal`; both are outside `packages/plugin-react`, so only their
    call sites ([src/index.ts L8-L16](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L8-L16),
    [L179-L195](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L179-L195),
    [L303-L306](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L303-L306))
    are cited as contracts.

## 4. Best-practices coverage

10 entries, `VITE-REACT-BP-001` .. `VITE-REACT-BP-010`, all with the 13 required
fields, one topic.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 10 | [README.md L9-L17](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/README.md#L9-L17), [CHANGELOG.md L117-L140](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L140), [package.json L80-L91](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L80-L91), [src/index.ts L85-L96](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L85-L96), [src/index.ts L23-L31](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L23-L31), [src/reactCompilerPreset.ts L10-L30](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/reactCompilerPreset.ts#L10-L30), [README.md L166-L196](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/README.md#L166-L196), [README.md L70-L78](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/README.md#L70-L78), [src/index.ts L154-L165](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L154-L165), [src/index.ts L107-L119](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L107-L119), [README.md L198-L204](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/README.md#L198-L204) |

Examples are TypeScript/JavaScript config snippets for the pinned 6.x surface
(`defineConfig` + `react()`, `@rolldown/plugin-babel`, `reactCompilerPreset()`,
`import '@vitejs/plugin-react/preamble'`, `reactRefreshHost`) plus one JSON
`package.json` fragment and one JSX module. No best practice repeats a
deterministic rule verbatim: the rules carry the six inert/deprecated option
keys and the missing optional peer, while the best practices carry architecture,
toolchain, filtering, compiler routing, SSR preamble, plugin ordering, serve vs
build behaviour and export discipline.

## 5. Probe scripts

Both scripts live in the scratch work directory (`work-plugin-react/`), not in
the pack:

* `selectors.json` / `best-practices.json` - the new entries spliced into
  `pack.json` with `splice.py`.
* `smoke.mjs` - loads `.build/pack.js` and `.build/engine.js`, parses the real
  `pack.json`, builds lockfileVersion 3 in-memory consumers for `vite.config.ts`
  and prints the 53-row table described in section 2; exits non-zero on any
  failing row.
