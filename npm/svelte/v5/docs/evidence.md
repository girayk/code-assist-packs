# Release evidence for 5.61.1

The pinned repository checkout is `sveltejs/svelte` @
`9aa1a82c3c3264611b8fa366ebd593a0d113cb93` (npm `svelte@5.61.1`, resolved from
the lightweight tag `svelte@5.61.1`). All package paths below are relative to the
`packages/svelte` directory of that monorepo.

| Rule | Status | Evidence |
| --- | --- | --- |
| SVELTE-001 | Manifest | `packages/svelte/package.json` declares `engines.node: ">=18"`. The check compares the declared semver ranges of the consumer manifest against this floor. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10). |
| SVELTE-002 | Reproduced (blocking) | Svelte 5 removed the `walk` re-export from `svelte/compiler`; the surviving export is a `@deprecated` stub whose body unconditionally throws `'svelte/compiler' no longer exports a \`walk\` utility`. The v5 migration guide records the same removal ("walk no longer exported"). Named, renamed, namespace and `require` calls were run with 5.61.1 and all throw this error, so the rule is a blocking `prohibit` on `svelte/compiler` `walk`. `estree-walker` is not a dependency of `svelte` in this release, so it must be installed before `walk` can be imported from it. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234) · [migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). |
| SVELTE-003 | Prohibit (advisory) | `createEventDispatcher` still exists in 5.61.1 but was deprecated in the 5.0 line ("feat: introduce `$host` rune, deprecate `createEventDispatcher`"), and the migration guide states the function is deprecated in Svelte 5 in favour of callback props. It still delivers events in 5.61.1, also in a component that uses runes, so the rule is advisory. [Changelog](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/CHANGELOG.md#L5938-L5938) · [migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). |
| SVELTE-004 | Prohibit (advisory) | `beforeUpdate` and `afterUpdate` are exported from `src/index-client.js` and documented as "Deprecated: beforeUpdate / afterUpdate" in the lifecycle hooks page; they work in a legacy-mode component. In a runes-mode component the import by name is the compile error `runes_mode_invalid_import`, and a call through a namespace import or a helper module throws `lifecycle_legacy_only`. The rule cannot see the mode of the calling component, so it is advisory. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/index-client.js#L196-L233) · [docs](https://svelte.dev/docs/svelte/lifecycle-hooks). |
| SVELTE-005 | Reproduced (blocking) | `render(component, options)` calls `invalid_csp()` when `options.csp.hash` and `options.csp.nonce` are both truthy; this was run with 5.61.1. The paired upstream rejection test configures exactly `csp: { hash: true, nonce: 'test-nonce' }` and expects `error: 'invalid_csp'`. `expect: "falsy"` on `csp.nonce` is gated by `when: { field: "csp.hash", truthy: true }`, so it fires only when both values are certainly truthy: hash-only, nonce-only, `{ hash: false, nonce: '...' }` and `{ hash: true, nonce: '' }` work and stay clean. A nonce that comes from a call, a parameter or a template with values is unresolved. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) · [upstream test](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/tests/server-side-rendering/samples/csp-config-error/_config.js#L1-L7). |
| SVELTE-006 | Document (advisory) | `mount(component, options)` forwards `options` to the internal mount, which destructures `{ target, anchor, props, ... }` and appends its anchor node to `target`; without a target it throws a `TypeError` at that call. Two forms work without a target: `anchor` when no component delegates an event such as `onclick`, and `renderer` with a custom renderer that accepts a missing parent. `MountDOMOptions` declares `target: Document | Element | ShadowRoot` as required. The rule reports only options without all three: `checks` on argument 1 with `fields: ["target", "anchor", "renderer"], expect: "atLeastOnePresent"`. It stays advisory, because a nested `mount(Child, { props })` during the setup of a component that such an experimental custom renderer draws works. [Types](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/types/index.d.ts#L351-L355) · [source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) · [docs](https://svelte.dev/docs/svelte/imperative-component-api). |
| SVELTE-007 | Document (advisory) | `hydrate(component, options)` reads `options.target` on its first statement to locate the hydration anchor comment; without a target it throws a `TypeError`, also with the default `recover: true`. `present` check on argument 1. It stays advisory because of the same experimental custom renderer case as SVELTE-006. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104). |
| SVELTE-008 | Document (advisory) | `unmount(component)` resolves the teardown through a `WeakMap` keyed by the component instance returned by `mount`/`hydrate`; an unknown or missing instance resolves without removing anything and logs the `lifecycle_double_unmount` warning, in development only. `argumentContract` argument 0 with the `present` test flags only missing/nullish instances. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307). |

### Scope and examples

Snippets use default, named and namespace imports from `svelte`, `svelte/server`
and `svelte/compiler`. The inputs below were run through the engine and, except
SVELTE-001, with the real package.

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| SVELTE-001 | `"engines": { "node": "16.x" }` | `"engines": { "node": ">=20" }` | `"engines": { "node": "team-runtime" }` |
| SVELTE-002 | `walk(null, {})` imported from `svelte/compiler` | `parse('<p></p>')` | `if ('walk' in compiler) compiler.walk(null, {})`; `compiler['walk'](null, {})` gives no result |
| SVELTE-003 | `createEventDispatcher()` | `onMount(() => {})` | `if ('createEventDispatcher' in svelte) svelte.createEventDispatcher()` |
| SVELTE-004 | `beforeUpdate(() => {})` | `onMount(() => {})` | `if ('beforeUpdate' in svelte) svelte.beforeUpdate(() => {})` |
| SVELTE-005 | `render(App, { csp: { hash: true, nonce: 'abc' } })` | `render(App, { csp: { hash: true } })`, `render(App, { csp: { nonce: 'abc' } })`, `render(App, { csp: { hash: false, nonce: 'abc' } })`, `render(App, { csp: { hash: true, nonce: '' } })` | `render(App, { csp })` |
| SVELTE-006 | `mount(App, { props: {} })` | `mount(App, { target: document.body })` | `mount(App, options)` |
| SVELTE-007 | `hydrate(App, { props: {} })` | `hydrate(App, { target: document.body })` | `hydrate(App, options)` |
| SVELTE-008 | `unmount()` | `unmount(app)` | `unmount(cond ? app : undefined)` |

The engine does not know the value of a DOM lookup such as `document.body`. Those
valid calls stay unresolved and are not reported.

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `new App({ target })` (`component_api_invalid_new`) | A `kind: "new"` selector matches the callee name, but the error is about a locally imported `.svelte` component, not a package export. Flagging every `new` would be unsound. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L29-L33) · [docs](https://svelte.dev/docs/svelte/v5-migration-guide). |
| `app.$set` / `app.$on` / `app.$destroy` removal (`component_api_changed`) | Component instances are values returned by `mount`, not package members; no receiver type information reaches the selector. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L23-L27). |
| Compile-time legacy/runes mixing | Requires parsing `.svelte` templates (`export let` + `$state` in one file); selectors only see JS/TS call sites. | [Docs](https://svelte.dev/docs/svelte/what-are-runes). |
| `setContext` after `await` (`set_context_after_init`) | Needs data-flow analysis of when the call executes relative to component initialisation; a same-file ordering heuristic would flag valid helper wrappers. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L83-L87). |
| `{@render}` of a nullish or non-snippet value (`invalid_snippet_nullish`, `invalid_snippet`) | Template-only constructs; not visible to the JS/TS selector engine. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L39-L49). |
| `$state` mutation inside `$derived`/template (`state_unsafe_mutation`) | Runes are compiler-rewritten macros, not identifiable calls at the AST level the engine indexes. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L212-L246). |
| `rune_outside_svelte` | Requires knowing the file extension and the bundler pipeline; the engine has no `.svelte`/`.svelte.ts` role for plain TS files. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L196-L199). |
| `csp.hash` + `csp.nonce` in a spread options object | The check is unresolved when the option object comes from an identifier or a later spread, which is the documented behaviour rather than a gap; listed here so the unresolved shape is not mistaken for a missed check. A template such as `` `n-${nonce}` `` is unresolved too, although it is never empty. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76). |
| `walk` through `await import('svelte/compiler')`, `compiler['walk']` or as a callback (`list.map(walk)`) | The `prohibit` check sees calls of static imports only. The call throws, but it is not reported. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234). |
| `walk` behind a check of `VERSION` from `svelte/compiler` | The engine does not read the comparison, so `VERSION.startsWith('4') ? walk(ast, {}) : ast` is blocked. The branch never runs with 5.61.1. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234). |

## Skipped (runtime-only / silent / false-positive risk)

- `lifecycle_function_unavailable` (`mount`/`hydrate`/`unmount` imported on the
  server build throw): the trigger is the server export condition, not the call
  site, so a static check would flag isomorphic modules that branch on the
  environment.
- Legacy `$:` statements and `$$props` (compile errors), `on:` directives and
  `<slot>` (compiler warnings) in runes-mode files: see the engine-gap table.
- `component_api_changed` (`$set`/`$on`) and `new Component()`: documented in
  [sdk-contracts.md](sdk-contracts.md) rows 44-46.
- Removed compiler options: `legacy`, `tag`, `format`, `sveltePath`, `errorMode`,
  `varsReport` and `css: true`, `false` or `'none'` stop the compiler with an
  error; `hydratable`, `enableSourcemap` and `loopGuardTimeout` log a warning and
  are ignored. They normally stand in the config of a bundler plugin, not in a
  call of `svelte/compiler`. Catalogued as rows 40-43.
- `svelte/legacy` shims (`asClassComponent`, `createClassComponent`,
  `createBubbler`, `run`, event-modifier shims): officially deprecated but they
  work as documented, so a deterministic rule would be an opinion rather than a
  contract. Captured as best practice `SVELTE-BP-035`.
- `beforeUpdate`/`afterUpdate` still exported: covered by advisory `SVELTE-004`.
- Server-only `html` render result deprecation (`html_deprecated`): result-shape
  deprecation, no call-site pattern; row 36 of the inventory.
