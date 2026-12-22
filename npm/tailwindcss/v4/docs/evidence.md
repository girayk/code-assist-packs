# Release evidence for 4.3.5

The [npm release metadata](https://registry.npmjs.org/tailwindcss/4.3.5) has no `gitHead`, but it marks the release with provenance and the repository directory `packages/tailwindcss`. The tag [`v4.3.5`](https://github.com/tailwindlabs/tailwindcss/tree/v4.3.5) resolves to commit `9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19`, whose package manifest declares version `4.3.5`.

| Rule | Status | Evidence |
| --- | --- | --- |
| TAILWIND-001 | Blocking | `compile()` parses its first argument as CSS before compiling. No upstream test asserts the missing-CSS error. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838). Reproduced with the published release. |
| TAILWIND-002 | Blocking | `__unstable__loadDesignSystem()` parses its first argument as CSS before loading the design system. No upstream test asserts the missing-CSS error. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869). Reproduced with the published release. |
| TAILWIND-003 | Paired | The package default export always throws because the PostCSS plugin moved to `@tailwindcss/postcss`. The upstream integration test runs PostCSS with `tailwindcss()` and asserts that message for ESM, CJS and string configuration. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) and [upstream test](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/integrations/postcss/core-as-postcss-plugin.test.ts#L32-L57). |
| TAILWIND-004 | Advisory | `CompileOptions` declares exactly `base`, `from`, `polyfills`, `loadModule` and `loadStylesheet`; the compiler destructures only those, so any other key is silently ignored. Advisory because an unknown key changes nothing at runtime. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76). |
| TAILWIND-005 | Advisory | `throwOnLoadModule()` raises `No \`loadModule\` function provided to \`compile\`` only when the option is omitted; a value that is not a function throws a `TypeError` when a `@plugin`/`@config` rule needs the loader. Advisory because the throw only happens when the compiled CSS actually references such a rule, and no upstream test asserts it. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84). |
| TAILWIND-006 | Advisory | `throwOnLoadStylesheet()` raises `No \`loadStylesheet\` function provided to \`compile\`` only when the option is omitted; a value that is not a function throws a `TypeError` when an `@import` needs resolving. Same advisory reasoning as TAILWIND-005. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84). |

### Scope and examples

The snippets import from `tailwindcss`. `condition` stands for an unknown boolean and `css` for a CSS string. `load` and `mod` stand for opaque application values.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| compile | `compile()` | `compile(css)` | `compile(condition ? css : undefined)` |
| loadDesignSystem | `__unstable__loadDesignSystem()` | `__unstable__loadDesignSystem(css)` | `__unstable__loadDesignSystem(condition ? css : undefined)` |
| postcss entry | `tailwindcss()` | `@tailwindcss/postcss()` from the separate package | not applicable |
| compile options | `compile(css, { from: 'a.css', optimize: true })` | `compile(css, { from: 'a.css', loadStylesheet: load })` | `compile(css, readOptions())` |
| loadModule | `compile(css, { loadModule: 'nope' })` | `compile(css, { loadModule: mod })` | `compile(css, { loadModule: condition ? mod : undefined })` |
| loadStylesheet | `compile(css, { loadStylesheet: 42 })` | `compile(css, { loadStylesheet: load })` | `compile(css, { loadStylesheet: condition ? load : undefined })` |

### Smoke fixtures

Every rule was exercised through the compiled engine (`analyze`) on a synthetic
consumer project depending on `tailwindcss@4.3.5`: 10 fixtures. The invalid
fixture produces exactly the expected rule id, the valid neighbours produce no
findings, and `compile(css)` with a single argument produces nothing —
`allowedKeys` treats a missing options argument as satisfied, and
`allowMissing` covers the loader keys. The call with an opaque `loadModule`
binding is reported as unresolved rather than as a finding, which is the
intended zero-false-positive behaviour.

## Deferred (engine gap)

| Candidate | Remaining work |
| --- | --- |
| CSS at-rules | `@tailwind base`, `@theme`, `@utility`, `@apply`, `@variant` and `@source` are CSS at-rules. The engine's directive selector only reads JavaScript prologue directives, so CSS files and at-rule arguments are outside the analysed surface. Those contracts are documented in [sdk-contracts.md](sdk-contracts.md) and as best practices. |
| Removed v3 `tailwind.config.js` keys | Configuration keys such as `content`, `theme.extend`, `corePlugins`, `safelist` and `separator` are object fields in a JavaScript config file; the engine cannot require or forbid option fields by version. |
| `compile()` options semantics | Options such as `loadStylesheet`, `loadModule` and `from` are object properties with function contracts; only argument presence, a closed key set and a fixed set of field types can be checked. Whether a loader is *required* depends on the CSS text. |
| `@tailwindcss/postcss` | The replacement package is a separate dependency with its own plugin contract and is not covered by this pack. |
| Utility rename detection | Matching class-name strings inside JSX/HTML templates is not a supported selector surface, so the v3-to-v4 renames stay in the best practices. |
