# hhyqhh/inno-agent

The scan reported no problems. 10 of the 1,641 checks stayed open.

| | |
|---|---|
| Project | [hhyqhh/inno-agent](https://github.com/hhyqhh/inno-agent), "Personal learning agent built on PI SDK with three-layer memory system" |
| Commit | [`582b07c`](https://github.com/hhyqhh/inno-agent/tree/582b07cebf2615d6aca6a6ef27d34ee226bb1f49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 801 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,641 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,626 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **1,641** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hhyqhh__inno-agent.csv](hhyqhh__inno-agent.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-007` | [apps/inno-agent/web/src/react/markdown/special-renderers.tsx:14](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/markdown/special-renderers.tsx#L14) | Unresolved argument of react#lazy |
| 2 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/WorkspacePanel.tsx:692](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/WorkspacePanel.tsx#L692) | A condition decides whether react-dom#createPortal runs |
| 3 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/WorkspacePreviewTabs.tsx:392](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/WorkspacePreviewTabs.tsx#L392) | A condition decides whether react-dom#createPortal runs |
| 4 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/chat/ChatConversation.tsx:729](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/chat/ChatConversation.tsx#L729) | A condition decides whether react-dom#createPortal runs |
| 5 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/chat/ContextUsage.tsx:169](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/chat/ContextUsage.tsx#L169) | A condition decides whether react-dom#createPortal runs |
| 6 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/notebook/GraphView.tsx:891](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/notebook/GraphView.tsx#L891) | A condition decides whether react-dom#createPortal runs |
| 7 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/notebook/PageView.tsx:202](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/notebook/PageView.tsx#L202) | A condition decides whether react-dom#createPortal runs |
| 8 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/notebook/PageView.tsx:249](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/notebook/PageView.tsx#L249) | A condition decides whether react-dom#createPortal runs |
| 9 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/ui/ContextMenu.tsx:60](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/ui/ContextMenu.tsx#L60) | A condition decides whether react-dom#createPortal runs |
| 10 | `REACT-DOM-003` | [apps/inno-agent/web/src/react/ui/Dialog.tsx:101](https://github.com/hhyqhh/inno-agent/blob/582b07cebf2615d6aca6a6ef27d34ee226bb1f49/apps/inno-agent/web/src/react/ui/Dialog.tsx#L101) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 1,382 | 1 | 0 |
| `react-i18next` | 18.0.3 | 0 | 194 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 25 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 7 | 9 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 10 | 0 | 2 |
| `pino` | 10.4.0 | 0 | 4 | 0 | 3 |
| `i18next` | 27.2.10 | 0 | 2 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,626** | **10** | **5** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 41 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 21 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 40 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 301 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 182 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 774 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 5 | 9 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 194 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 7 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 105 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@codemirror/lang-cpp`, `@codemirror/lang-css`, `@codemirror/lang-go`, `@codemirror/lang-html`, `@codemirror/lang-java`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-sql`, `@codemirror/lang-xml`, `@codemirror/lang-yaml`, `@dnd-kit/dom`, `@dnd-kit/react`, `@docx-editor.dev/core`, `@docx-editor.dev/fonts`, `@docx-editor.dev/fonts-cjk`, `@docx-editor.dev/i18n`, `@docx-editor.dev/react`, `@earendil-works/pi-ai`, `@earendil-works/pi-coding-agent`, `@earendil-works/pi-web-ui`, `@gotgenes/pi-permission-system`, `@hyzyla/pdfium`, `@injaneity/pi-computer-use`, `@ironcalc/wasm`, `@ironcalc/wasm-xlsx`, `@ironcalc/workbook`, `@juicesharp/rpiv-ask-user-question`, `@juicesharp/rpiv-todo`, `@larksuiteoapi/node-sdk`, `@llamaindex/liteparse`, `@mariozechner/mini-lit`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-tooltip`, `@silurus/ooxml`, `@streamdown/cjk`, `@streamdown/code`, `@streamdown/math`, `@streamdown/mermaid`, `@tailwindcss/vite`, `@tavily/core`, `@testing-library/dom`, `@types/cytoscape`, `@types/node`, `@types/plantuml-encoder`, `@types/react`, `@types/react-dom`, `@types/ws`, `@uiw/react-codemirror`, `@uiw/react-md-editor`, `@viz-js/viz`, `@xterm/addon-fit`, `@xterm/addon-web-links`, `@xterm/xterm`, `concurrently`, `cron-parser`, `cross-env`, `cytoscape`, `docx-preview`, `echarts`, `electron`, `electron-builder`, `electron-updater`, `fflate`, `graphology`, `graphology-communities-louvain`, `highlight.js`, `jiti`, `jsdom`, `ldrs`, `lit`, `lucide-react`, `motion`, `node-pty`, `pdfjs-dist`, `pi-literature-review`, `pi-mcp-adapter`, `pi-sandbox`, `pi-smart-compact`, `pi-subagents`, `pi-web-access`, `pino-caller`, `plantuml-encoder`, `qrcode.react`, `react-arborist`, `react-dnd`, `react-dnd-html5-backend`, `react-dnd-touch-backend`, `remark-github-blockquote-alert`, `sharp`, `shx`, `source-map-support`, `streamdown`, `tsx`, `typebox`, `typescript`, `undici`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hhyqhh/inno-agent.git
cd inno-agent
git checkout 582b07cebf2615d6aca6a6ef27d34ee226bb1f49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
