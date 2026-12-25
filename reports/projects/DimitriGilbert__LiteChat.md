# DimitriGilbert/LiteChat

The scan reported no problems. 62 of the 1,663 checks stayed open.

| | |
|---|---|
| Project | [DimitriGilbert/LiteChat](https://github.com/DimitriGilbert/LiteChat) |
| Commit | [`bd3e2ee`](https://github.com/DimitriGilbert/LiteChat/tree/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 484 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,663 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,213 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 388 | The rule does not concern this place or the installed version |
| **Total** | **1,663** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DimitriGilbert__LiteChat.csv](DimitriGilbert__LiteChat.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 38 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/fields/date-field.tsx:63](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/fields/date-field.tsx#L63) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/components/formedible/fields/date-field.tsx:70](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/formedible/fields/date-field.tsx#L70) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [src/controls/components/marketplace-settings/InstalledItemsList.tsx:83](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/marketplace-settings/InstalledItemsList.tsx#L83) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/controls/components/marketplace-settings/MarketplaceItemCard.tsx:158](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/marketplace-settings/MarketplaceItemCard.tsx#L158) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/controls/components/provider-settings/ApiKeys.tsx:210](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/provider-settings/ApiKeys.tsx#L210) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/services/import-export.service.ts:50](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/services/import-export.service.ts#L50) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/services/import-export.service.ts:52](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/services/import-export.service.ts#L52) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-009` | [src/components/fields/date-field.tsx:30](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/fields/date-field.tsx#L30) | A condition decides whether date-fns#parseISO runs |
| 9 | `DATEFNS-009` | [src/components/formedible/fields/date-field.tsx:35](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/formedible/fields/date-field.tsx#L35) | A condition decides whether date-fns#parseISO runs |
| 10 | `DATEFNS-015` | [src/components/LiteChat/canvas/InteractionCard.tsx:65](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/canvas/InteractionCard.tsx#L65) | A condition decides whether date-fns#formatDistanceToNow runs |
| 11 | `DATEFNS-015` | [src/components/LiteChat/canvas/UserPromptDisplay.tsx:220](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/canvas/UserPromptDisplay.tsx#L220) | A condition decides whether date-fns#formatDistanceToNow runs |
| 12 | `DATEFNS-015` | [src/controls/components/marketplace-settings/MarketplaceSourcesList.tsx:92](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/marketplace-settings/MarketplaceSourcesList.tsx#L92) | A condition decides whether date-fns#formatDistanceToNow runs |
| 13 | `REACT-001` | [src/components/LiteChat/common/BeatBlockRenderer.tsx:353](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/common/BeatBlockRenderer.tsx#L353) | A condition decides whether react#default.createElement runs |
| 14 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:142](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L142) | A condition decides whether react#default.createElement runs |
| 15 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:152](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L152) | A condition decides whether react#default.createElement runs |
| 16 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:155](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L155) | A condition decides whether react#default.createElement runs |
| 17 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:160](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L160) | A condition decides whether react#default.createElement runs |
| 18 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:163](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L163) | A condition decides whether react#default.createElement runs |
| 19 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:171](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L171) | A condition decides whether react#default.createElement runs |
| 20 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:179](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L179) | A condition decides whether react#default.createElement runs |
| 21 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:308](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L308) | A condition decides whether react#default.createElement runs |
| 22 | `REACT-001` | [src/controls/modules/PWAControlModule.ts:314](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/PWAControlModule.ts#L314) | A condition decides whether react#default.createElement runs |
| 23 | `REACT-001` | [src/controls/modules/canvas/TableOfContentsControlModule.ts:224](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/canvas/TableOfContentsControlModule.ts#L224) | A condition decides whether react#default.createElement runs |
| 24 | `REACT-001` | [src/controls/modules/canvas/TableOfContentsControlModule.ts:231](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/canvas/TableOfContentsControlModule.ts#L231) | A condition decides whether react#default.createElement runs |
| 25 | `REACT-001` | [src/controls/modules/canvas/TableOfContentsControlModule.ts:234](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/canvas/TableOfContentsControlModule.ts#L234) | A condition decides whether react#default.createElement runs |
| 26 | `REACT-001` | [src/controls/modules/canvas/TableOfContentsControlModule.ts:239](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/canvas/TableOfContentsControlModule.ts#L239) | A condition decides whether react#default.createElement runs |
| 27 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:98](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L98) | A condition decides whether react#default.createElement runs |
| 28 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:103](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L103) | A condition decides whether react#default.createElement runs |
| 29 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:126](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L126) | A condition decides whether react#default.createElement runs |
| 30 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:130](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L130) | A condition decides whether react#default.createElement runs |
| 31 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:135](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L135) | A condition decides whether react#default.createElement runs |
| 32 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:138](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L138) | A condition decides whether react#default.createElement runs |
| 33 | `REACT-001` | [src/controls/modules/example/ExampleBlockRendererModule.ts:143](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/modules/example/ExampleBlockRendererModule.ts#L143) | A condition decides whether react#default.createElement runs |
| 34 | `REACT-002` | [src/components/LiteChat/common/ActionTooltipButton.tsx:52](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/common/ActionTooltipButton.tsx#L52) | A condition decides whether react#default.cloneElement runs |
| 35 | `RHF-001` | [src/components/ui/form.tsx:38](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 36 | `RHF-010` | [src/components/ui/form.tsx:38](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 37 | `TQ-FORM-009` | [src/hooks/use-formedible.tsx:235](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/hooks/use-formedible.tsx#L235) | Cannot verify @tanstack/react-form#useForm defaultValues, onSubmitMeta, formId, defaultState, asyncAlways, asyncDebounceMs, canSubmitWhenInvalid, validators, va |
| 38 | `TQ-FORM-016` | [src/components/LiteChat/common/ApiKeysForm.tsx:113](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/common/ApiKeysForm.tsx#L113) | A condition decides whether @tanstack/react-form#useForm runs |
| 39 | `TQ-FORM-016` | [src/controls/components/provider-settings/ProviderConfigForm.tsx:205](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/provider-settings/ProviderConfigForm.tsx#L205) | A condition decides whether @tanstack/react-form#useForm runs |
| 40 | `TQ-FORM-016` | [src/controls/components/provider-settings/ProviderConfigForm.tsx:206](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/provider-settings/ProviderConfigForm.tsx#L206) | A condition decides whether @tanstack/react-form#useForm runs |
| 41 | `TQ-FORM-016` | [src/controls/components/provider-settings/ProviderConfigForm.tsx:207](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/provider-settings/ProviderConfigForm.tsx#L207) | A condition decides whether @tanstack/react-form#useForm runs |
| 42 | `TQ-FORM-016` | [src/controls/components/provider-settings/ProviderConfigForm.tsx:222](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/provider-settings/ProviderConfigForm.tsx#L222) | A condition decides whether @tanstack/react-form#useForm runs |
| 43 | `TQ-FORM-016` | [src/controls/components/theme-settings/SettingsTheme.tsx:490](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/theme-settings/SettingsTheme.tsx#L490) | A condition decides whether @tanstack/react-form#useForm runs |
| 44 | `TQ-FORM-016` | [src/controls/components/workflow/WorkflowBuilder.tsx:332](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/controls/components/workflow/WorkflowBuilder.tsx#L332) | A condition decides whether @tanstack/react-form#useForm runs |
| 45 | `ZUSTAND-004` | [src/store/control.store.ts:29](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/control.store.ts#L29) | Unresolved argument of zustand#create |
| 46 | `ZUSTAND-004` | [src/store/conversation.store.ts:115](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/conversation.store.ts#L115) | Unresolved argument of zustand#create |
| 47 | `ZUSTAND-004` | [src/store/input.store.ts:43](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/input.store.ts#L43) | Unresolved argument of zustand#create |
| 48 | `ZUSTAND-004` | [src/store/interaction.store.ts:51](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/interaction.store.ts#L51) | Unresolved argument of zustand#create |
| 49 | `ZUSTAND-004` | [src/store/marketplace.store.ts:88](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/marketplace.store.ts#L88) | Unresolved argument of zustand#create |
| 50 | `ZUSTAND-004` | [src/store/mcp.store.ts:100](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/mcp.store.ts#L100) | Unresolved argument of zustand#create |
| 51 | `ZUSTAND-004` | [src/store/mod.store.ts:20](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/mod.store.ts#L20) | Unresolved argument of zustand#create |
| 52 | `ZUSTAND-004` | [src/store/project.store.ts:59](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/project.store.ts#L59) | Unresolved argument of zustand#create |
| 53 | `ZUSTAND-004` | [src/store/prompt-template.store.ts:32](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/prompt-template.store.ts#L32) | Unresolved argument of zustand#create |
| 54 | `ZUSTAND-004` | [src/store/prompt.store.ts:59](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/prompt.store.ts#L59) | Unresolved argument of zustand#create |
| 55 | `ZUSTAND-004` | [src/store/provider.store.ts:94](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/provider.store.ts#L94) | Unresolved argument of zustand#create |
| 56 | `ZUSTAND-004` | [src/store/rules.store.ts:55](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/rules.store.ts#L55) | Unresolved argument of zustand#create |
| 57 | `ZUSTAND-004` | [src/store/settings.store.ts:359](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/settings.store.ts#L359) | Unresolved argument of zustand#create |
| 58 | `ZUSTAND-004` | [src/store/ui.store.ts:36](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/ui.store.ts#L36) | Unresolved argument of zustand#create |
| 59 | `ZUSTAND-004` | [src/store/vfs.store.ts:74](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/vfs.store.ts#L74) | Unresolved argument of zustand#create |
| 60 | `ZUSTAND-004` | [src/store/workflow.store.ts:28](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/store/workflow.store.ts#L28) | Unresolved argument of zustand#create |
| 61 | `ZUSTAND-006` | [src/components/LiteChat/canvas/ChatCanvas.tsx:96](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/canvas/ChatCanvas.tsx#L96) | Unresolved argument of zustand/react/shallow#useShallow |
| 62 | `ZUSTAND-006` | [src/components/LiteChat/canvas/ChatCanvas.tsx:99](https://github.com/DimitriGilbert/LiteChat/blob/bd3e2ee442e9ddce31a26e97214eac1a8d332b9f/src/components/LiteChat/canvas/ChatCanvas.tsx#L99) | Unresolved argument of zustand/react/shallow#useShallow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.1 | 0 | 1,013 | 22 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 254 |
| `zustand` | 5.0.3 | 0 | 116 | 18 | 0 |
| `react-i18next` | 15.6.1 | 0 | 0 | 0 | 121 |
| `@tanstack/react-form` | 1.18.0 | 0 | 75 | 8 | 0 |
| `date-fns` | 4.1.0 | 0 | 8 | 12 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `ai` | 5.0.0 | 0 | 0 | 0 | 5 |
| `i18next` | 25.3.2 | 0 | 0 | 0 | 2 |
| `react-hook-form` | 7.62.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.1.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| `vite` | 7.0.6 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,213** | **62** | **388** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-002`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L172-L198) | 0 | 0 | 0 | 2 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 8 | 7 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 3 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 109 | 21 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 31 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 181 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 118 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 555 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 121 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 27 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 26 | 1 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 22 | 7 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 51 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 7 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 12 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 183 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 17 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 16 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 98 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `ai` 5.0.0 (rules cover 7.x), `i18next` 25.3.2 (rules cover 27.x), `react-i18next` 15.6.1 (rules cover 18.x), `vite` 7.0.6 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 88 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/deepinfra`, `@ai-sdk/fal`, `@ai-sdk/fireworks`, `@ai-sdk/google`, `@ai-sdk/luma`, `@ai-sdk/mistral`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/replicate`, `@ai-sdk/xai`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@openrouter/ai-sdk-provider`, `@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@types/cheerio`, `@types/jszip`, `@types/markdown-it`, `@types/node`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/ui`, `@xyflow/react`, `@zenfs/core`, `@zenfs/dom`, `add`, `cheerio`, `class-variance-authority`, `clsx`, `cmdk`, `d3-hierarchy`, `dexie`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `gh-pages`, `globals`, `html-to-image`, `immer`, `isomorphic-git`, `jsdom`, `jszip`, `lucide-react`, `markdown-it`, `mermaid-isomorphic`, `mitt`, `motion`, `nanoid`, `next-themes`, `ollama-ai-provider`, `prismjs`, `react-day-picker`, `react-simple-code-editor`, `recharts`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vite-bundle-analyzer`, `vite-plugin-node-polyfills`, `vite-plugin-pwa`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DimitriGilbert/LiteChat.git
cd LiteChat
git checkout bd3e2ee442e9ddce31a26e97214eac1a8d332b9f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
