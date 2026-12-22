# tailwindcss v4 — SDK & configuration contract inventory (engine-independent)

Pinned: **tailwindcss 4.3.5**, upstream `tailwindlabs/tailwindcss` @
`9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19` (lightweight tag `v4.3.5`), package
directory `packages/tailwindcss`.

This is an engine-independent inventory of the contracts a Tailwind v4 project
meets at build time: the JavaScript compiler entry points and their options
object, the CSS-first configuration surface (`@import`, `@theme`, `@utility`,
`@variant`, `@custom-variant`, `@source`, `@apply`, `@reference`, `@config`,
`@plugin`), the removed v3 surface, and the documented migration footguns. The
JavaScript API rows cite pinned `blob/9b2c925c…` permalinks checked against the
upstream checkout; the CSS directive rows cite the official documentation,
because at-rules inside `.css` files are outside the engine's analysed surface.

Severity legend: **throw** = synchronous runtime exception or rejected promise;
**build** = build or style-generation failure; **type** = compile-time error;
**behavior** = silent behavior change; **warn** = console warning;
**removed** = directive, utility or option gone; **docs** = documented contract
with no runtime guard.

| # | Contract / Bug | Real code pattern | Why it fails / Severity | Pinned upstream source / docs |
| --- | --- | --- | --- | --- |
| 1 | `compile(css)` requires the CSS source | `compile()` | throw: `compile(css, opts)` parses its first argument immediately (`CSS.parse(css, …)`); a missing source is not a valid input — enforced by TAILWIND-001 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838 |
| 2 | `__unstable__loadDesignSystem(css)` requires the CSS source | `__unstable__loadDesignSystem()` | throw: same shape, the CSS text is parsed before the design system is built — enforced by TAILWIND-002 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869 |
| 3 | The package is not a PostCSS plugin | `plugins: [tailwindcss()]` | throw: the default export always throws, telling you to install `@tailwindcss/postcss` — enforced by TAILWIND-003 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875 · https://tailwindcss.com/docs/installation |
| 4 | `CompileOptions` is a closed key set | `compile(css, { optimize: true })` | behavior: the type declares only `base`, `from`, `polyfills`, `loadModule`, `loadStylesheet`; other keys are ignored — enforced by TAILWIND-004 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76 |
| 5 | `loadModule` must be callable | `compile(css, { loadModule: 'x' })` | throw: a `TypeError` when a `@plugin`/`@config` rule needs to load a module; `throwOnLoadModule` raises "No \`loadModule\` function provided to \`compile\`" only when the option is omitted — enforced by TAILWIND-005 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84 |
| 6 | `loadStylesheet` must be callable | `compile(css, { loadStylesheet: 42 })` | throw: a `TypeError` when an `@import` needs to be resolved; `throwOnLoadStylesheet` raises "No \`loadStylesheet\` function provided to \`compile\`" only when the option is omitted — enforced by TAILWIND-006 | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84 |
| 7 | `compileAst` shares the same options object | `compileAst(ast, {…})` | docs: `compileAst(ast, opts: CompileOptions = {})` uses the identical option type and the same loaders | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L149 |
| 8 | The `@tailwind` directives were removed | `@tailwind base; @tailwind components; @tailwind utilities;` | removed: v4 imports Tailwind with a plain CSS `@import "tailwindcss";` — the old directives generate nothing | https://tailwindcss.com/docs/upgrade-guide |
| 9 | The entry stylesheet defines the cascade layer order | custom `@layer` order before the import | behavior: `index.css` declares `@layer theme, base, components, utilities;` and imports theme/preflight/utilities into those layers; adding rules to a layer out of order changes precedence | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/index.css#L1-L5 |
| 10 | The default theme is itself a `@theme default` block | reading the scales in `theme.css` | docs: every default token is a CSS variable declared with `@theme default`; overriding a token is a CSS edit, not a JS one | https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/theme.css#L1-L20 |
| 11 | `@theme` variables must use a known namespace to generate utilities | `--brand-500: red` | behavior: `--color-*` generates color utilities, `--font-*` font utilities, `--breakpoint-*` variants, `--spacing-*` spacing; a variable in an unknown namespace is emitted once it is used but produces no utility | https://tailwindcss.com/docs/theme |
| 12 | Reset a namespace with `--color-*: initial` / everything with `--*: initial` | `@theme { --color-*: initial; }` | behavior: a blanket reset removes the default utilities of that namespace, so templates using them lose their styles | https://tailwindcss.com/docs/theme |
| 13 | `@theme inline` inlines aliased values | `@theme { --color-surface: var(--color-gray-100); }` | behavior: without `inline` the reference is resolved on `:root`, where it is defined; `inline` puts the value itself into every generated utility | https://tailwindcss.com/docs/theme |
| 14 | `@utility` replaces `@layer utilities` / `@layer components` | `@layer utilities { .tab-4 { tab-size: 4 } }` | removed/behavior: v4 no longer hijacks `@layer`, so those classes stop being utilities and stop accepting variants | https://tailwindcss.com/docs/upgrade-guide |
| 15 | Custom utilities are sorted by property count | `.btn` with several declarations | behavior: a multi-property `@utility` can be overridden by single-property utilities without `!important` | https://tailwindcss.com/docs/upgrade-guide |
| 16 | `@custom-variant` registers or overrides a variant | `@custom-variant dark (&:where(.dark, .dark *));` | docs: the documented way to add a project variant or replace a built-in one such as `dark` or `hover` | https://tailwindcss.com/docs/functions-and-directives |
| 17 | `@variant` applies a variant inside a plain CSS rule | `.x { @variant dark { … } }` | docs: nests a variant inside a rule without turning the rule into `@apply` | https://tailwindcss.com/docs/functions-and-directives |
| 18 | `@apply` in an isolated stylesheet needs `@reference` | `<style> h1 { @apply text-2xl } </style>` | build: a CSS module or a Vue/Svelte `<style>` block has no access to theme variables, custom utilities or custom variants defined elsewhere | https://tailwindcss.com/docs/functions-and-directives · https://tailwindcss.com/docs/upgrade-guide |
| 19 | `@reference` imports without duplicating CSS | `@reference "../../app.css";` | docs: makes theme values and custom utilities available without emitting them again; `@reference "tailwindcss"` suffices for the default theme | https://tailwindcss.com/docs/functions-and-directives |
| 20 | `@source` registers paths outside automatic detection | `@source "../node_modules/@acme/ui-lib";` | docs: automatic detection skips `.gitignore`d files, `node_modules`, binaries, CSS files and lock files | https://tailwindcss.com/docs/detecting-classes-in-source-files |
| 21 | `source(...)` on the import sets the scan base path | `@import "tailwindcss" source("../src");` | behavior: the CLI and the PostCSS plugin scan from the current working directory by default, which can be wrong in monorepos; the Vite plugin uses the Vite root | https://tailwindcss.com/docs/detecting-classes-in-source-files |
| 22 | `source(none)` disables automatic detection | `@import "tailwindcss" source(none);` | docs: requires every source to be registered with `@source`; the documented approach for multi-stylesheet projects | https://tailwindcss.com/docs/detecting-classes-in-source-files |
| 23 | `@source not` excludes a path | `@source not "../src/components/legacy";` | docs: excludes a directory from scanning without touching `.gitignore` | https://tailwindcss.com/docs/detecting-classes-in-source-files |
| 24 | `@source inline()` replaces the v3 `safelist` | `@source inline("{hover:,focus:,}underline");` | removed: the `safelist` option is not supported in v4.0 | https://tailwindcss.com/docs/detecting-classes-in-source-files · https://tailwindcss.com/docs/upgrade-guide |
| 25 | Dynamic class-name construction is invisible to the scanner | `` `bg-${color}-500` `` | behavior: the scanner matches complete class names as plain text; an interpolated token never appears | https://tailwindcss.com/docs/detecting-classes-in-source-files |
| 26 | `@config` loads a JavaScript config explicitly | `@config "../../tailwind.config.js";` | behavior: JavaScript config files are no longer detected automatically in v4 | https://tailwindcss.com/docs/upgrade-guide |
| 27 | `corePlugins`, `safelist` and `separator` are unsupported | `corePlugins: { preflight: false }` in a JS config | removed: the upgrade guide lists these three JavaScript-config options as unsupported in v4.0 | https://tailwindcss.com/docs/upgrade-guide |
| 28 | `resolveConfig` was removed | `import resolveConfig from 'tailwindcss/resolveConfig'` | removed: read the generated CSS variables with `getComputedStyle` instead | https://tailwindcss.com/docs/upgrade-guide |
| 29 | `theme()` still works but dot notation is deprecated for breakpoints | `@media (width >= theme(screens.xl))` | behavior: use the CSS variable name form `theme(--breakpoint-xl)` where `theme()` is still needed | https://tailwindcss.com/docs/upgrade-guide |
| 30 | Renamed utilities keep the old names with new meanings | `shadow-sm`, `rounded`, `blur`, `ring`, `outline-none` | behavior: `shadow-sm` is now the old `shadow-xs`, `rounded` the old `rounded-sm`, `ring` the old `ring-3`, `outline-none` is now `outline-hidden` | https://tailwindcss.com/docs/upgrade-guide |
| 31 | Removed `*-opacity-*` utilities | `bg-black bg-opacity-50` | removed: use the slash modifier (`bg-black/50`). The upgrade guide also lists `flex-shrink-*`/`flex-grow-*`, `overflow-ellipsis` and `decoration-slice`/`decoration-clone`, but v4 supports them again | https://tailwindcss.com/docs/upgrade-guide |
| 32 | Prefixes are configured on the import and used like variants | `prefix: 'tw'` in a config; `tw-flex` | removed/behavior: `@import "tailwindcss" prefix(tw);` and classes become `tw:flex` | https://tailwindcss.com/docs/upgrade-guide |
| 33 | The important modifier moved to the end | `!flex` | behavior: `flex!` is the v4 form; the leading `!` is deprecated but still accepted | https://tailwindcss.com/docs/upgrade-guide |
| 34 | Stacked variants apply left to right | `first:*:pt-0` | behavior: v3 applied them right to left; the v4 equivalent is `*:first:pt-0` | https://tailwindcss.com/docs/upgrade-guide |
| 35 | Default border/divide color is `currentColor` | a bare `border` class | behavior: v3 defaulted to `gray-200`; v4 inherits the text color, so specify a color or restore the base layer | https://tailwindcss.com/docs/upgrade-guide |
| 36 | `hover` is wrapped in `@media (hover: hover)` | hover-only interactions | behavior: hover no longer triggers on tap in touch browsers; override with `@custom-variant hover (&:hover);` if genuinely needed | https://tailwindcss.com/docs/upgrade-guide |
| 37 | The `container` options were removed | `theme.container = { center: true }` | no CSS-first counterpart: extend the utility with `@utility container { … }`; a config loaded with `@config` still applies them | https://tailwindcss.com/docs/upgrade-guide |
| 38 | `--alpha()` and `--spacing()` functions | `--alpha(var(--color-red-500) / 10%)`, `--spacing(4)` | docs: colour-mix opacity and spacing multiples expressed from theme variables | https://tailwindcss.com/docs/functions-and-directives |
| 39 | Browser floor: Safari 16.4, Chrome 111, Firefox 128 | shipping to older browsers | behavior: v4 relies on `@property` and `color-mix()` and will not work in older browsers; stay on v3.4 if the floor cannot move | https://tailwindcss.com/docs/upgrade-guide · https://tailwindcss.com/docs/compatibility |
| 40 | Subpath imports work in `@import`, `@reference`, `@plugin`, `@config` | `@reference "#app.css";` | docs: supported when using the CLI, Vite or PostCSS; resolves through `package.json` `imports` | https://tailwindcss.com/docs/functions-and-directives |

## Deferred (engine gap)

| Candidate | Remaining work |
| --- | --- |
| CSS at-rules (`@theme`, `@utility`, `@source`, `@apply`, `@variant`) | The engine's directive selector only reads JavaScript prologue directives (`'use client'` and friends). CSS files and at-rule arguments are outside the analysed surface, so every CSS-first rule stays a best practice. |
| Removed v3 `tailwind.config.js` keys | `corePlugins`, `safelist`, `separator`, `theme.container` are object fields in a JavaScript config; the engine cannot require or forbid option fields by version. |
| Renamed and removed utilities in templates | Matching class-name strings inside JSX/HTML is not a supported selector surface. |
| `loadModule` / `loadStylesheet` presence for `@plugin` / `@import` | Whether the loader is required depends on the CSS text being compiled, which the engine does not parse. |
| `@reference` in `<style>` blocks | The `<style>` block of a `.vue`/`.svelte` file is not part of the JS/TS index. |
