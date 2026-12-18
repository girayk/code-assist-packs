# Release evidence for 4.3.5

The [npm release metadata](https://registry.npmjs.org/tailwindcss/4.3.5) has no `gitHead`, but it marks the release with provenance and the repository directory `packages/tailwindcss`. The tag [`v4.3.5`](https://github.com/tailwindlabs/tailwindcss/tree/v4.3.5) resolves to commit `9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19`, whose package manifest declares version `4.3.5`.

| Rule | Status | Evidence |
| --- | --- | --- |
| TAILWIND-001 | Advisory | `compile()` parses its first argument as CSS before compiling. No upstream test asserts the missing-CSS error. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838). |
| TAILWIND-002 | Advisory | `__unstable__loadDesignSystem()` parses its first argument as CSS before loading the design system. No upstream test asserts the missing-CSS error. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869). |
| TAILWIND-003 | Paired | The package default export always throws because the PostCSS plugin moved to `@tailwindcss/postcss`. The upstream integration test runs PostCSS with `tailwindcss()` and asserts that message for ESM, CJS and string configuration. [Source](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) and [upstream test](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/integrations/postcss/core-as-postcss-plugin.test.ts#L32-L57). |

### Scope and examples

The snippets import from `tailwindcss`. `condition` stands for an unknown boolean and `css` for a CSS string.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| compile | `compile()` | `compile(css)` | `compile(condition ? css : undefined)` |
| loadDesignSystem | `__unstable__loadDesignSystem()` | `__unstable__loadDesignSystem(css)` | `__unstable__loadDesignSystem(condition ? css : undefined)` |
| postcss entry | `tailwindcss()` | `@tailwindcss/postcss()` from the separate package | not applicable |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| CSS directives | `@tailwind base`, `@theme`, `@utility`, `@apply` and `@source` are CSS at-rules. The engine's directive selector only reads JavaScript prologue directives, so CSS files and at-rule arguments are outside the analysed surface. |
| Removed v3 `tailwind.config.js` keys | Configuration keys such as `content`, `theme.extend` and `plugins` are object fields in a JavaScript config file; the engine cannot require or forbid option fields by version. |
| `compile()` options | Options such as `loadStylesheet`, `loadModule` and `from` are object properties with function contracts; only argument presence and a fixed set of field types can be checked. |
| `@tailwindcss/postcss` | The replacement package is a separate dependency with its own plugin contract and is not covered by this pack. |
