# ysbjlzlx/toolbox

The scan reported no problems. 11 of the 247 checks stayed open.

| | |
|---|---|
| Project | [ysbjlzlx/toolbox](https://github.com/ysbjlzlx/toolbox) |
| Commit | [`196dcd6`](https://github.com/ysbjlzlx/toolbox/tree/196dcd6d55b0b6cd5697d8958e3dcaea980cec89) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 175 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 247 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 235 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **247** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ysbjlzlx__toolbox.csv](ysbjlzlx__toolbox.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [src/pages/timestamp/page.tsx:59](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/pages/timestamp/page.tsx#L59) | A condition decides whether date-fns#parseISO runs |
| 2 | `DATEFNS-011` | [src/pages/timestamp/page.tsx:55](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/pages/timestamp/page.tsx#L55) | A condition decides whether date-fns#parse runs |
| 3 | `DATEFNS-011` | [src/pages/timestamp/page.tsx:57](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/pages/timestamp/page.tsx#L57) | A condition decides whether date-fns#parse runs |
| 4 | `DATEFNS-016` | [src/utils/validator.ts:20](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/utils/validator.ts#L20) | Unresolved argument of date-fns#isMatch |
| 5 | `REACT-002` | [packages/rich-text-editor/src/components/editor/controls/control.tsx:38](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/packages/rich-text-editor/src/components/editor/controls/control.tsx#L38) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-005` | [packages/rich-text-editor/src/components/editor/controls/control.tsx:36](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/packages/rich-text-editor/src/components/editor/controls/control.tsx#L36) | Unresolved argument of react#useContext |
| 7 | `REACT-005` | [packages/rich-text-editor/src/components/editor/toolbar/controls-group.tsx:17](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/packages/rich-text-editor/src/components/editor/toolbar/controls-group.tsx#L17) | Unresolved argument of react#useContext |
| 8 | `REACT-013` | [packages/rich-text-editor/src/components/editor/bubble-menu/utils.ts:72](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/packages/rich-text-editor/src/components/editor/bubble-menu/utils.ts#L72) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-014` | [packages/rich-text-editor/src/components/editor/bubble-menu/utils.ts:72](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/packages/rich-text-editor/src/components/editor/bubble-menu/utils.ts#L72) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-ROUTER-010` | [src/main.tsx:30](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/main.tsx#L30) | Cannot verify react-router/dom#RouterProvider router |
| 11 | `TQ-TABLE-002` | [src/pages/code/conversion/DataPreviewTable.tsx:29](https://github.com/ysbjlzlx/toolbox/blob/196dcd6d55b0b6cd5697d8958e3dcaea980cec89/src/pages/code/conversion/DataPreviewTable.tsx#L29) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 197 | 5 | 0 |
| `zustand` | 5.1.0 | 0 | 12 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 11 | 0 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 5 | 1 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 4 | 0 |
| `react-router` | 8.5.4 | 0 | 3 | 1 | 0 |
| `i18next` | 27.2.12 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 0 | 0 | 0 |
| `react-i18next` | 18.0.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **235** | **11** | **1** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 2 | 0 |
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 0 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 12 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 34 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 39 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 105 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 6 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `react-hook-form`, `react-i18next`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 85 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@mdxeditor/editor`, `@milkdown/crepe`, `@milkdown/kit`, `@monaco-editor/react`, `@noble/hashes`, `@paralleldrive/cuid2`, `@scure/base`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-character-count`, `@tiptap/extension-code-block-lowlight`, `@tiptap/extension-color`, `@tiptap/extension-highlight`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/culori`, `@types/file-saver`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `ahooks`, `base-x`, `class-variance-authority`, `clsx`, `cn`, `copy-to-clipboard`, `culori`, `es-toolkit`, `fast-xml-builder`, `fast-xml-parser`, `file-saver`, `groovy-beautify`, `handlebars`, `highlight.js`, `i18next-browser-languagedetector`, `i18next-chained-backend`, `i18next-resources-to-backend`, `jsdom`, `json5`, `knip`, `lefthook`, `lossless-json`, `lowlight`, `lucide-react`, `monaco-editor`, `nanoid`, `nanoid-dictionary`, `otpauth`, `oxfmt`, `oxlint`, `postcss`, `prettier`, `prosemirror-model`, `qrcode.react`, `shadcn`, `tailwind-merge`, `tw-animate-css`, `typescript`, `usehooks-ts`, `uuid`, `vanilla-jsoneditor`, `vite-plugin-pwa`, `vitest-browser-react`, `workbox-build`, `workbox-window`, `wrangler`, `xml-formatter`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ysbjlzlx/toolbox.git
cd toolbox
git checkout 196dcd6d55b0b6cd5697d8958e3dcaea980cec89
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
