# i18next v27 - evidence ledger

Pinned package: `i18next@27.2.12`. The pack's preserved block (six evidence
URLs, the manifest declaration and the four selectors `I18NEXT-001` to
`I18NEXT-004`) cites the 27.2.12 commit
`96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8`, which the [npm release
metadata](https://registry.npmjs.org/i18next/27.2.12) records as `gitHead` and
the annotated tag `v27.2.12` resolves to. Everything added in this enrichment -
the ten new selector rules, the 30 best practices and every row of
`sdk-contracts.md` - was verified against the archive commit
`a18852cce4b6426382bf38c3f72801b9d2b54566`, the tree npm published as 27.2.15
(same v27 line; 27.2.13 to 27.2.15 are fixes only). The package root is the
repository root, so every line range below is a file in that tree, and each was
checked with the archive line printer against the pinned commit.

## 1. Deterministic rules

| Rule | Source (pinned blob) | Upstream test | Verified contract |
| --- | --- | --- | --- |
| `I18NEXT-001` (blocking) | [i18next.js L369-L371](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | [i18next.use.test.js L5-L10](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/i18next.use.test.js#L5-L10) | Preserved. `use()` throws for a missing module (`You are passing an undefined module!`) and for a module without `type` (`You are passing a wrong module!`). |
| `I18NEXT-002` (blocking) | [ResourceStore.js L13-L19](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L13-L19) | [resourceStore.test.js L79-L84](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L79-L84) | Preserved. `assertSeparateArguments()` throws a `TypeError` when any of language/namespace/key is not a string; the test asserts the removed dotted form throws. |
| `I18NEXT-003` (blocking) | [ResourceStore.js L105-L113](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | [resourceStore.test.js L85-L88](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L85-L88) | `addResourceBundle()` runs the same guard on language and namespace. The check requires argument 1 to be a string, so the removed dotted form `addResourceBundle('en.translation', {...})` that the test asserts is reported. |
| `I18NEXT-004` (blocking) | [ResourceStore.js L95-L96](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L95-L96) | [resourceStore.test.js L89-L89](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/test/runtime/resourceStore.test.js#L89-L89) | `addResources()` runs the guard on language and namespace. The check requires argument 1 to be a string, so the removed dotted form `addResources('en.translation', {...})` is reported. |
| `I18NEXT-006` (manifest, advisory) | [package.json L59-L61](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | n/a (published manifest; the same `engines.node: ">=22"` block is [package.json L46-L48](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/package.json#L46-L48) at the archive commit) | Preserved. The check compares declared semver ranges. |
| `I18NEXT-007` (advisory) | [i18next.js L297-L304](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L297-L304), signature [L119-L124](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L119-L124) | [i18next.promises.test.js L7-L10](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L7-L10) | `init()` builds a deferred with `defer()`, resolves it in `finish()` and ends with `return deferred`; the test asserts `init()` resolves to a function. The typed form is `init(options?, callback?): Promise<TFunction>` ([index.d.ts L329-L330](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/index.d.ts#L329-L330)). |
| `I18NEXT-008` (advisory) | [i18next.js L520-L534](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L520-L534) (deferred created at [L461](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L461)) | [i18next.promises.test.js L12-L17](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L12-L17) | `changeLanguage()` returns its deferred; the test asserts it resolves to a function. |
| `I18NEXT-009` (advisory) | [i18next.js L666-L687](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L666-L687) | [i18next.promises.test.js L26-L31](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L26-L31) | `loadNamespaces()` returns its deferred (or `Promise.resolve()` before `init()`). Note: the upstream `loadNamespaces()` block actually awaits `loadLanguages('common')` from the same expectation (an upstream typo); it asserts the promise contract either way. |
| `I18NEXT-010` (advisory) | [i18next.js L689-L722](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L689-L722) | [i18next.promises.test.js L19-L24](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L19-L24) | `loadLanguages()` returns its deferred, or `Promise.resolve()` when every code is already preloaded. |
| `I18NEXT-011` (advisory) | [i18next.js L338-L367](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L338-L367) | [i18next.promises.test.js L33-L38](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.promises.test.js#L33-L38), awaited instance use in [i18next.reloadResources.test.js L20-L25](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.reloadResources.test.js#L20-L25) | `reloadResources()` returns its deferred; `backendConnector.reload()` settles it. |
| `I18NEXT-012` (advisory) | [migration guide](https://www.i18next.com/misc/migration-guide.md) (v27 "Removed" table and the v26 breaking changes), [CHANGELOG.md L435-L437](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/CHANGELOG.md#L435-L437) and [L158](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/CHANGELOG.md#L158) | [surface.test.ts L33-L35](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/typescript/misc/surface.test.ts#L33-L35) (`@ts-expect-error compatibilityJSON`) | None of `compatibilityJSON`, `initImmediate`, `showSupportNotice` appears anywhere in `src/`, `index.d.ts`, `index.d.mts` or `typescript/` at the archive commit (grep: zero hits), so passing them to `init()` is inert. `initAsync` is the v27 option ([defaults.js L5](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/defaults.js#L5)). |
| `I18NEXT-013` (advisory) | [CHANGELOG.md L156-L158](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/CHANGELOG.md#L156-L158) | [interpolation.test.js L140-L144](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/interpolation.test.js#L140-L144) (and [L171-L176](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/interpolation.test.js#L171-L176) for the nesting pair) | The four `*Escaped` interpolation options were removed in v27; the upstream tests assert that `prefixEscaped`/`suffixEscaped`/`nestingPrefixEscaped`/`nestingSuffixEscaped` are ignored and the delimiters stay `{{`/`}}`/`$t(`/`)`. Grep: zero hits in `src/` and `typescript/`. |
| `I18NEXT-014` (advisory) | [i18next.js L194-L200](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L194-L200) | none asserts that an `interpolation.format` function is discarded; [CHANGELOG.md L436](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/CHANGELOG.md#L436) records the v26 removal | Inside `init()`, a Formatter always exists (`module.formatter` or the built-in `Formatter`) and `this.options.interpolation.format = s.formatter.format.bind(s.formatter)` overwrites whatever the user passed; the `Interpolator` is then constructed from that same options object, so the user function never runs. `InterpolationOptions` has no `format` member in v27 ([options.d.ts L357-L437](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/options.d.ts#L357-L437)). |
| `I18NEXT-015` (advisory) | [i18next.js L810-L814](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L810-L814) | [i18next.reloadResources.test.js L20-L25](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/test/runtime/i18next.reloadResources.test.js#L20-L25) | `createInstance()` returns an `I18n` instance with the same promise-returning methods (the instance inherits the class prototype; `use()` returns `this`, which the selector models with `fluent: ["use"]`). |
| `I18NEXT-016` (advisory) | [EventEmitter.js L17-L24](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/EventEmitter.js#L17-L24) | none covers a non-string event (no upstream rejection test) | `on(events, listener)` calls `events.split(' ')`, so a missing, empty or non-string event throws a `TypeError`. `off()` accepts anything (`[events]` when not a string), which is why only `on` is checked. |

### Why only four blocking rules

The blocking bar allows a rule without `"advisory": true` only when it is (a)
an official removed symbol `prohibit`, or (b) a runtime throw with a paired
upstream rejection test permalink.

* `I18NEXT-006` only compares declared version ranges, so it is advisory.
* `I18NEXT-001`, `I18NEXT-002`, `I18NEXT-003`, `I18NEXT-004` are preserved
  blocking rules: each is a synchronous `throw` in `src/` with a paired
  upstream rejection test. `I18NEXT-003` and `I18NEXT-004` check the type of the
  namespace argument, not only its presence.
* Every new rule is advisory on purpose:
  * `I18NEXT-007` to `I18NEXT-011` and `I18NEXT-015` (`requireAwait`) have no
    upstream test that asserts the consequence of discarding the promise - the
    promise tests only prove the return value.
  * `I18NEXT-012`, `I18NEXT-013`, `I18NEXT-014` describe options that are
    *ignored* in v27, not options that throw. Only `I18NEXT-012` and
    `I18NEXT-013` have type-level or runtime tests proving the option is inert;
    inert code is still working code, so it cannot block.
  * `I18NEXT-016` is a real `TypeError`, but the pinned tree has no upstream
    rejection test for it (the next major of the check would need one), so it
    does not meet bar (b).

## 2. Manual verification notes

* **`init()` / `changeLanguage()` / `loadNamespaces()` / `loadLanguages()` /
  `reloadResources()` return promises** - read `repo/src/i18next.js` in full
  (892 lines). Each method creates `const deferred = defer()` (`utils.js`
  L4-L17 returns a native promise with `.resolve`/`.reject` attached) and ends
  with `return deferred` at L303, L533, L686, L721 and L366. Also read
  `repo/test/runtime/i18next.promises.test.js` (40 lines) for the five
  `resolves` assertions, and `repo/index.d.ts` L329-L475 for the typed
  signatures (`init(...): Promise<TFunction>`, `loadNamespaces(...):
  Promise<void>`, `reloadResources(...): Promise<void>`).
* **`loadResources()` is the exception** - `repo/src/i18next.js` L306-L336
  returns `usedCallback(e)` (the default `noop` returns `undefined`), and
  `repo/index.d.ts` L332 types it `: void`. No `requireAwait` rule for it.
* **`requireAwaitUnlessCallback` behaviour** - probed with the real engine
  (`node $T/probe.mjs`). `i18next.init({ lng: 'en' })` and `i18next.init()` fire;
  `i18next.init({ lng: 'en' }, (err, t) => {})`, `i18next.init((err, t) => {})`,
  `i18next.init(opts)` where `opts` is a local `const` object literal fire/skip
  as expected; `i18next.init(options)` with a function parameter does not fire.
  The exemption treats any last argument that is not statically known to be a
  non-function as a possible callback, so `i18next.changeLanguage(lng)` with a
  `lng` variable is also exempt (documented in section 3).
* **Removed options** - grepped
  `compatibilityJSON|initImmediate|showSupportNotice|prefixEscaped|suffixEscaped|nestingPrefixEscaped|nestingSuffixEscaped`
  in `repo/src`, `repo/index.d.ts`, `repo/index.d.mts` and `repo/typescript`:
  zero hits. Cross-checked `repo/CHANGELOG.md` L153-L161 (v27 "Removed"),
  L433-L439 (v26 breaking changes) and the archived
  [migration guide](https://www.i18next.com/misc/migration-guide.md) "Removed"
  table. `cleanCode` is *not* removed - it is still typed
  ([options.d.ts L540](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/options.d.ts#L540)) -
  so it is not part of `I18NEXT-012`.
* **`interpolation.format`** - read `repo/src/i18next.js` L160-L200: the
  formatter is always non-null (`this.modules.formatter` or `Formatter`), its
  `init()` runs and `this.options.interpolation.format` is reassigned before
  `new Interpolator(this.options, logger)`. Confirmed against
  `repo/test/runtime/interpolation.test.js` (no test passes
  `interpolation.format`) and the removal note in `CHANGELOG.md` L436.
* **`on()` event split** - read `repo/src/EventEmitter.js` (77 lines);
  `on()` at L17-L24 splits on spaces, `off()` at L26-L42 does not require a
  string, `once()` at L44-L53 wraps the listener and `off()` unwraps it (27.1.5).
* **`createInstance()` instance tracking** - probed `i18next.createInstance()`,
  `i18next.createInstance({...})` and `i18next.createInstance().use(mod).init(...)`:
  the `instance` selector with `fluent: ["use"]` fires for all three bare forms
  and stays silent when awaited or given a callback.
* **Rules deliberately kept unchanged** - the metadata,
  `requires`, `evidence`, `manifest` and the selectors `I18NEXT-001` and
  `I18NEXT-002` in `pack.json` keep their original content.
  `I18NEXT-005` does not exist and was not created.
* **Scope** - the archive's sibling docs (`docs/cli/**`, `docs/next/**`,
  `docs/react/**`, `docs/astro/**`) were not cited and not used as best-practice
  sources; only core pages (`overview/`, `principles/`, `translation-function/`,
  `how-to/`, `misc/`, `typescript/`) and pinned repo blobs are cited.

## 3. Engine gaps / deliberate omissions

Contracts verified in the pinned tree but deliberately **not** encoded as
deterministic rules:

1. **`requireAwait` cannot see a callback that arrives as a variable.** With
   `requireAwaitUnlessCallback: true`, `i18next.changeLanguage(lng)` (a variable
   in the callback position) is exempted by the engine, because the last
   argument could be a callback. Shipping the rules *without* the exemption
   would flag the documented `init(options, callback)` form, which is working
   code, so the exemption was kept: `I18NEXT-007` to `I18NEXT-011` and
   `I18NEXT-015` fire on literal/zero-argument forms and on local `const`
   object literals, and stay silent on a variable last argument. Covered as
   advice in `I18NEXT-BP-002`, `-005`, `-011`, `-022` and contract rows 4, 10,
   12.
2. **`i18next.use(mod).init(...)` on the default instance.** `use()` returns
   `this`, but `kind: "call"` cannot follow a return value, so only the plain
   `i18next.init(...)` form is matched. `instance` selectors do follow the
   chain (`fluent: ["use"]`, `I18NEXT-015`).
3. **`loadResources()` returns `void`** (`src/i18next.js` L306-L336,
   `index.d.ts` L332). A `requireAwait` rule would be wrong; the callback is
   the only completion signal.
4. **`getResource('en.translation.key')`** - the read method has no
   separate-argument guard (`ResourceStore.js` L53-L80), so the removed dotted
   form is not rejected; it just returns `undefined`. A `nonEmptyString` rule on
   argument 0 would fire on valid two-string calls. Documented as contract row
   and `I18NEXT-BP-009`.
5. **`init(null)`** and `init(optionsWithNonObjectShape)` - a `null` options
   value slips past the `{}` default; the `plainObject` contract cannot separate
   `null` from an omitted argument, and `init(callback)` is a valid overload, so
   no rule.
6. **Format strings.** The engine has no string-literal content matcher, so the
   traps that live in the *text* cannot be rules: `{{- var}}` inside `$t()`
   options, `{{name}}` left unpassed, plural/ordinal/context suffixes, the JSON
   shape of nesting options, `defaultValue_<form>` names, and the `/` escape
   change of v27. They are covered by `I18NEXT-BP-012`, `-013`, `-016`, `-017`,
   `-018`, `-019` and the contract rows.
7. **Runtime string checks.** `isSafeLanguageCode()` validation of `lng` /
   `changeLanguage()` input (`i18next.js` L49-L57, `utils.js` L27-L31) depends on
   the runtime value of a string, not on the call shape.
8. **Backend plugin contracts** (`callbackApi` guessing,
   `maxParallelReads`/`maxRetries`/`retryTimeout`, the 1000-entry failure
   memory) live in `BackendConnector.js` behind `use(Backend)`; the engine
   cannot see a plugin object's members through `kind: "call"` without a
   dedicated selector per plugin, and the option defaults are not call shapes.
   Documented as contract rows and `I18NEXT-BP-021`, `-024`.
9. **`i18next.init()` returning a promise is not a "must await" in every
   case** - with bundled `resources` the deferred resolves synchronously inside
   `init()`, so a discarded promise is harmless there. The rule stays advisory
   for exactly this reason.
10. **`hydrate()`, `toJSON()`, `cloneInstance()` semantics, `dir()`,
    `hasLoadedNamespace()`** - verified and documented in `sdk-contracts.md`
    (rows 10, 11 and the `getFixedT`/`setDefaultNamespace` notes in the best
    practices) but they are value/state contracts, not argument shapes.
11. **The `saveMissing` write path** (`Translator.js` L314-L378) depends on
    `saveMissing`, a backend with `create()` and the loaded state of the
    namespace; a rule on `t()` calls would be noise on every call.
12. **`keySeparator: false` vs. nested keys in one namespace** and the
    100-segment `deepFind` limit (`utils.js` L220-L248) are resource-shape
    problems the AST engine cannot see.

## 4. Best-practices coverage

30 entries, `I18NEXT-BP-001` .. `I18NEXT-BP-030`, all 13 required fields
populated, five topics.

| Topic | Entries | Primary sources used |
| --- | --- | --- |
| `core` | 6 | [i18next.js L810-L814](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L810-L814), [i18next.js L297-L304](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L297-L304), [i18next.js L603-L609](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L603-L609), [defaults.js L5-L15](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/defaults.js#L5-L15), [utils.js L27-L31](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/utils.js#L27-L31), [api](https://www.i18next.com/overview/api.md), [configuration-options](https://www.i18next.com/overview/configuration-options.md), [migration-guide](https://www.i18next.com/misc/migration-guide.md) |
| `initialization-and-resources` | 5 | [ResourceStore.js L82-L133](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/ResourceStore.js#L82-L133), [i18next.js L338-L367](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L338-L367), [i18next.js L265-L276](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L265-L276), [add-or-load-translations](https://www.i18next.com/how-to/add-or-load-translations.md), [api](https://www.i18next.com/overview/api.md), [configuration-options](https://www.i18next.com/overview/configuration-options.md) |
| `interpolation-and-plurals` | 8 | [defaults.js L62-L77](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/defaults.js#L62-L77), [utils.js L152-L166](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/utils.js#L152-L166), [Interpolator.js L170-L185](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/Interpolator.js#L170-L185), [Translator.js L534-L622](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/Translator.js#L534-L622), [Formatter.js L104-L125](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/Formatter.js#L104-L125), [security-notes](https://www.i18next.com/misc/security-notes.md), [interpolation](https://www.i18next.com/translation-function/interpolation.md), [formatting](https://www.i18next.com/translation-function/formatting.md), [plurals](https://www.i18next.com/translation-function/plurals.md), [context](https://www.i18next.com/translation-function/context.md), [nesting](https://www.i18next.com/translation-function/nesting.md), [objects-and-arrays](https://www.i18next.com/translation-function/objects-and-arrays.md), [essentials](https://www.i18next.com/translation-function/essentials.md) |
| `namespaces-and-backends` | 5 | [BackendConnector.js L28-L34](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/BackendConnector.js#L28-L34), [BackendConnector.js L110-L126](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/BackendConnector.js#L110-L126), [BackendConnector.js L174-L208](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/BackendConnector.js#L174-L208), [i18next.js L621-L722](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/i18next.js#L621-L722), [Translator.js L289-L378](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/Translator.js#L289-L378), [namespaces](https://www.i18next.com/principles/namespaces.md), [plugins-and-utils](https://www.i18next.com/overview/plugins-and-utils.md), [cache-and-fallback](https://www.i18next.com/how-to/cache-and-fallback.md), [configuration-options](https://www.i18next.com/overview/configuration-options.md), [api](https://www.i18next.com/overview/api.md) |
| `typescript-and-v27` | 6 | [options.d.ts L31-L57](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/options.d.ts#L31-L57), [options.d.ts L165-L180](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/options.d.ts#L165-L180), [options.d.ts L233-L266](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/options.d.ts#L233-L266), [t.d.ts L1029-L1035](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/typescript/t.d.ts#L1029-L1035), [defaults.js L22-L29](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/src/defaults.js#L22-L29), [package.json L16-L51](https://github.com/i18next/i18next/blob/a18852cce4b6426382bf38c3f72801b9d2b54566/package.json#L16-L51), [typescript](https://www.i18next.com/overview/typescript.md), [selector-api](https://www.i18next.com/typescript/selector-api.md), [migration-guide](https://www.i18next.com/misc/migration-guide.md) |

Examples are TypeScript for the pinned v27 core surface (default instance +
`createInstance()`, promise-based `init()`, `services.formatter`, separate-argument
resource-store calls, `CustomTypeOptions`/`ResourceNamespaceMap`). No best
practice duplicates a deterministic rule's wiring advice: the rules carry the
exact call shapes (`requireAwait`, removed option keys, `on()` event string) and
the best practices carry architecture, lifecycle, security boundaries and
cross-cutting decisions.
