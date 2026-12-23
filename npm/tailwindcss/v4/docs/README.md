# tailwindcss

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/tailwindcss/4.3.5) at [the upstream tag `v4.3.5`](https://github.com/tailwindlabs/tailwindcss/tree/v4.3.5).

This pack checks the required CSS argument of the JavaScript compiler entry points, the closed option set of `compile()`, the two loader callbacks that throw when they are not callable, and the removed PostCSS plugin entry point. The CSS-first configuration surface (`@theme`, `@utility`, `@source`, `@apply`, `@variant`) is not analysed — it is documented as best practices and in the contract inventory instead.

See the [release evidence and synthetic examples](evidence.md) and the
[engine-independent contract inventory](sdk-contracts.md).

## Deterministic rules (6: 3 blocking, 3 advisory)

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| TAILWIND-001 | call `compile` from `tailwindcss` argument 0 | yes | `compile(css, opts)` parses its first argument as CSS; the source must be present. |
| TAILWIND-002 | call `__unstable__loadDesignSystem` argument 0 | yes | Same contract for the design-system entry point. |
| TAILWIND-003 | call the package default export | yes | Tailwind CSS 4 is not a PostCSS plugin: calling it throws and points at `@tailwindcss/postcss`. Paired with the upstream integration test. |
| TAILWIND-004 | call `compile` argument 1 keys | no | `CompileOptions` is a closed set: `base`, `from`, `polyfills`, `loadModule`, `loadStylesheet`. Other keys are ignored. |
| TAILWIND-005 | call `compile` option `loadModule` | no | Must be a function; another value throws a `TypeError` when a `@plugin`/`@config` rule needs it. When the option is omitted, `throwOnLoadModule` raises "No `loadModule` function provided to `compile`". |
| TAILWIND-006 | call `compile` option `loadStylesheet` | no | Must be a function; another value throws a `TypeError` when an `@import` needs it. When the option is omitted, `throwOnLoadStylesheet` raises "No `loadStylesheet` function provided to `compile`". |

TAILWIND-003 blocks: the default export throws unconditionally and an upstream
integration test asserts that message for ESM, CJS and string configurations.
TAILWIND-001 and TAILWIND-002 block: without the first argument the call rejects
every time with the published release. `compile({ css })` does not reject, so it is
not reported. TAILWIND-004, 005 and 006 are advisory because
the failure depends on the CSS text being compiled (a missing `loadModule` only
throws when the stylesheet actually contains a `@plugin` or `@config` rule).

## Best practices (35 across 7 topics)

`core` renders inline in `guides/tailwindcss.md`; the other topics render as
`guides/tailwindcss/<topic>.md` with a compact index in the main guide
(topic-split mode).

| Topic | Count | Focus |
| --- | --- | --- |
| core | 5 | `@import "tailwindcss"` instead of the removed `@tailwind` directives, never calling the package as a PostCSS plugin, first-party integrations, CSS variables instead of `theme()`, reading tokens in JS. |
| css-first-setup | 5 | `@theme` as the configuration model, `@reference` for `@apply` in isolated style blocks, `prefix()` on the import, `@config` as a bridge only, `source()` base paths in monorepos. |
| theme-and-tokens | 5 | Namespace prefixes, extending vs resetting (`--color-*: initial`), `@theme inline`, `--alpha()`/`--spacing()`, sharing a theme across packages. |
| custom-utilities-and-variants | 5 | `@utility` replacing `@layer utilities`/`@layer components`, `@custom-variant`, `@variant` inside CSS, left-to-right stacked variants. |
| content-detection-and-source | 5 | Automatic detection, no dynamic class-name concatenation, `@source not`, `source(none)`, `@source inline()` instead of `safelist`. |
| dark-mode-and-responsive | 5 | Overriding the `dark` variant, `--breakpoint-*`, `hover` only on hover-capable devices, `@utility container`, the `currentColor` border default. |
| v4-migration | 5 | Renamed utilities, removed `*-opacity-*`, the trailing `!` modifier, the browser floor, the upgrade tool workflow. |
