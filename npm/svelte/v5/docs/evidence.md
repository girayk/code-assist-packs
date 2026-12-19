# Release evidence for 5.61.1

The pinned repository checkout is `sveltejs/svelte` @
`9aa1a82c3c3264611b8fa366ebd593a0d113cb93` (npm `svelte@5.61.1`, resolved from
the lightweight tag `svelte@5.61.1`). All package paths below are relative to the
`packages/svelte` directory of that monorepo.

| Rule | Status | Evidence |
| --- | --- | --- |
| SVELTE-001 | Manifest | `packages/svelte/package.json` declares `engines.node: ">=18"`. The check compares the declared semver ranges of the consumer manifest against this floor. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10). |
| SVELTE-002 | Prohibit (blocking) | Svelte 5 removed the `walk` re-export from `svelte/compiler`; the surviving export is a `@deprecated` stub whose body unconditionally throws `'svelte/compiler' no longer exports a \`walk\` utility`. The v5 migration guide records the same removal ("walk no longer exported"). A call is always a runtime error, so the rule is a blocking `prohibit` on `svelte/compiler` `walk`. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/compiler/index.js#L227-L234) · [migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). |
| SVELTE-003 | Prohibit (advisory) | `createEventDispatcher` still exists in 5.61.1 but was deprecated in the 5.0 line ("feat: introduce `$host` rune, deprecate `createEventDispatcher`"), and the migration guide states the function is deprecated in Svelte 5 in favour of callback props. Because it is deprecated rather than removed, the rule is advisory. [Changelog](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/CHANGELOG.md#L5938-L5938) · [migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). |
| SVELTE-004 | Prohibit (advisory) | `beforeUpdate` and `afterUpdate` are exported from `src/index-client.js` and documented as "Deprecated: beforeUpdate / afterUpdate" in the lifecycle hooks page; they only keep their documented behaviour in legacy mode. Advisory. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/index-client.js#L200-L223) · [docs](https://svelte.dev/docs/svelte/lifecycle-hooks). |
| SVELTE-005 | Test (blocking) | `render(component, options)` calls `invalid_csp()` when `options.csp.hash` is truthy and `options.csp.nonce` is also set. The paired upstream rejection test configures exactly `csp: { hash: true, nonce: 'test-nonce' }` and expects `error: 'invalid_csp'`. `exclusiveKeys` over the dotted paths `csp.hash` and `csp.nonce` is gated by `when: { field: "csp.hash", truthy: true }`, so it fires only when both are definitely supplied and `hash` is truthy: hash-only, nonce-only, `{ hash: false, nonce: '...' }` and opaque `csp` objects all stay clean. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) · [upstream test](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/tests/server-side-rendering/samples/csp-config-error/_config.js#L1-L7). |
| SVELTE-006 | Document (advisory) | `mount(component, options)` forwards `options` to the internal mount, which destructures `{ target, anchor, props, ... }` and appends its anchor node to `target`; a missing target fails at the DOM call. `MountDOMOptions` declares `target: Document | Element | ShadowRoot` as required. No upstream rejection test asserts the missing-target shape, so the rule is advisory: `checks` on argument 1 with `fields: ["target"], expect: "present"`. [Types](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/types/index.d.ts#L351-L355) · [source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L70-L72) · [docs](https://svelte.dev/docs/svelte/imperative-component-api). |
| SVELTE-007 | Document (advisory) | `hydrate(component, options)` reads `options.target` on its first statement to locate the hydration anchor comment; without a target the lookup cannot start. Same `present` check on argument 1. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104). |
| SVELTE-008 | Document (advisory) | `unmount(component)` resolves the teardown through a `WeakMap` keyed by the component instance returned by `mount`/`hydrate`; an unknown or missing instance logs the `lifecycle_double_unmount` development warning and resolves without removing anything. `argumentContract` argument 0 with the `present` test flags only missing/nullish instances. [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307). |

### Scope and examples

Snippets use default, named and namespace imports from `svelte`, `svelte/server`
and `svelte/compiler`. Every new rule was smoke-tested against the engine with
three fixtures (violating, valid neighbour, unresolved): 8 rules × 3 cases, all
passing.

| Rule | Invalid input | Valid neighbour | Unresolved input |
| --- | --- | --- | --- |
| SVELTE-001 | `"engines": { "node": "16.x" }` | `"engines": { "node": ">=20" }` | `"engines": { "node": "team-runtime" }` |
| SVELTE-002 | `walk(null, {})` imported from `svelte/compiler` | `parse('<p></p>')` | `compiler['walk'](null, {})` through namespace access |
| SVELTE-003 | `createEventDispatcher()` | `onMount(() => {})` | `svelte['createEventDispatcher']()` |
| SVELTE-004 | `beforeUpdate(() => {})` | `onMount(() => {})` | `svelte.beforeUpdate ?? svelte.afterUpdate` |
| SVELTE-005 | `render(App, { csp: { hash: true, nonce: 'abc' } })` | `render(App, { csp: { hash: true } })`, `render(App, { csp: { nonce: 'abc' } })`, `render(App, { csp: { hash: false, nonce: 'abc' } })` | `render(App, { csp })` |
| SVELTE-006 | `mount(App, { props: {} })` | `mount(App, { target: document.body })` | `mount(App, options)` |
| SVELTE-007 | `hydrate(App, { props: {} })` | `hydrate(App, { target: document.body })` | `hydrate(App, options)` |
| SVELTE-008 | `unmount()` | `unmount(app)` | `unmount(cond ? app : undefined)` |

## Engine gaps (contracts verified but not expressible without false positives)

| Contract | Why the current engine cannot check it | Pinned source |
| --- | --- | --- |
| `new App({ target })` (`component_api_invalid_new`) | A `kind: "new"` selector matches the callee name, but the error is about a locally imported `.svelte` component, not a package export. Flagging every `new` would be unsound. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L29-L33) · [docs](https://svelte.dev/docs/svelte/v5-migration-guide). |
| `app.$set` / `app.$on` / `app.$destroy` removal (`component_api_changed`) | Component instances are values returned by `mount`, not package members; no receiver type information reaches the selector. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L23-L27). |
| Compile-time legacy/runes mixing | Requires parsing `.svelte` templates (`export let` + `$state` in one file); selectors only see JS/TS call sites. | [Docs](https://svelte.dev/docs/svelte/what-are-runes). |
| `setContext` after `await` (`set_context_after_init`) | Needs data-flow analysis of when the call executes relative to component initialisation; a same-file ordering heuristic would flag valid helper wrappers. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L83-L87). |
| `{@render}` of a nullish or non-snippet value (`invalid_snippet_nullish`, `invalid_snippet`) | Template-only constructs; not visible to the JS/TS selector engine. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/shared-errors/errors.md#L39-L49). |
| `$state` mutation inside `$derived`/template (`state_unsafe_mutation`) | Runes are compiler-rewritten macros, not identifiable calls at the AST level the engine indexes. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L212-L246). |
| `runes_outside_svelte` | Requires knowing the file extension and the bundler pipeline; the engine has no `.svelte`/`.svelte.ts` role for plain TS files. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/messages/client-errors/errors.md#L196-L199). |
| `csp.hash` + `csp.nonce` in a spread options object | `exclusiveKeys` returns uncertain when the option object comes from an identifier or spread, which is the documented behaviour rather than a gap; listed here so the unresolved shape is not mistaken for a missed check. | [Source](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76). |

## Skipped (runtime-only / silent / false-positive risk)

- `lifecycle_function_unavailable` (`mount`/`hydrate`/`unmount` imported on the
  server build throw): the trigger is the server export condition, not the call
  site, so a static check would flag isomorphic modules that branch on the
  environment.
- Legacy `$:` statements, `on:` directives, `<slot>` and `$$props` in runes-mode
  files: template/compile diagnostics, see the engine-gap table.
- `component_api_changed` (`$set`/`$on`) and `new Component()`: documented in
  [sdk-contracts.md](sdk-contracts.md) rows 3-5.
- Removed compiler options (`legacy`, `hydratable`, `enableSourcemap`, `tag`,
  `loopGuardTimeout`, `format`, `sveltePath`, `errorMode`, `varsReport`): they
  are silently ignored or rejected by the compiler, with no runtime throw and no
  rejection test at the call site. Catalogued as rows 55-58.
- `svelte/legacy` shims (`asClassComponent`, `createClassComponent`,
  `createBubbler`, `run`, event-modifier shims): officially deprecated but they
  work as documented, so a deterministic rule would be an opinion rather than a
  contract. Captured as best practice `SVELTE-BP-035`.
- `beforeUpdate`/`afterUpdate` still exported: covered by advisory `SVELTE-004`.
- Server-only `html` render result deprecation (`html_deprecated`): result-shape
  deprecation, no call-site pattern; row 19 of the inventory.
