# resend/react-email

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [resend/react-email](https://github.com/resend/react-email) |
| Commit | [`dbb4093`](https://github.com/resend/react-email/tree/dbb4093a3693f80acd9335c500f2948eb09643af) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,203 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,426 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 694 | The code follows the rule |
| Open | 101 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,630 | The rule does not concern this place or the installed version |
| **Total** | **3,426** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [resend__react-email.csv.gz](resend__react-email.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `REACT-001`, 1 place

| | |
|---|---|
| Rule | `REACT-001` ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `react` 19.2.4 |
| Review | Confirmed by reading the code |

**Problem.** createElement requires a supplied element type.

**Fix.** Pass a host element name or a React component as the first argument.

<details>
<summary>The place</summary>

- [packages/render/src/browser/render-web.spec.tsx:187](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/render/src/browser/render-web.spec.tsx#L187)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 49 | It comes from other components or from a condition. |
| The code may not run | 14 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 12 | Another function builds it. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **101** | |

<details>
<summary>All 101 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [apps/web/src/hooks/useCollageTexture.ts:24](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/hooks/useCollageTexture.ts#L24) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [apps/web/src/illustrations/editor-examples/illustration-placeholder.tsx:17](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/illustrations/editor-examples/illustration-placeholder.tsx#L17) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [apps/web/src/webgl/Billboard.tsx:44](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/Billboard.tsx#L44) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [apps/web/src/webgl/View.tsx:13](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/View.tsx#L13) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [apps/web/src/webgl/getCanvasTexture.js:104](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/getCanvasTexture.js#L104) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [apps/web/src/webgl/materials/MeshImageMaterial.ts:5](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/materials/MeshImageMaterial.ts#L5) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [apps/web/src/webgl/tower.tsx:126](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/tower.tsx#L126) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [packages/ui/src/actions/export-single-template.ts:9](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/actions/export-single-template.ts#L9) | Unresolved use server contract |
| 9 | `NEXT-ACTION-001` | [packages/ui/src/actions/get-email-path-from-slug.ts:13](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/actions/get-email-path-from-slug.ts#L13) | Unresolved use server contract |
| 10 | `NEXT-CACHE-001` | [apps/web/src/hooks/useCollageTexture.ts:24](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/hooks/useCollageTexture.ts#L24) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [apps/web/src/illustrations/editor-examples/illustration-placeholder.tsx:17](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/illustrations/editor-examples/illustration-placeholder.tsx#L17) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [apps/web/src/webgl/Billboard.tsx:44](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/Billboard.tsx#L44) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [apps/web/src/webgl/View.tsx:13](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/View.tsx#L13) | Conditional module reachability |
| 14 | `NEXT-CACHE-001` | [apps/web/src/webgl/getCanvasTexture.js:104](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/getCanvasTexture.js#L104) | Conditional module reachability |
| 15 | `NEXT-CACHE-001` | [apps/web/src/webgl/materials/MeshImageMaterial.ts:5](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/materials/MeshImageMaterial.ts#L5) | Conditional module reachability |
| 16 | `NEXT-CACHE-001` | [apps/web/src/webgl/tower.tsx:126](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/webgl/tower.tsx#L126) | Conditional module reachability |
| 17 | `NEXT-FETCH-001` | [apps/web/src/app/components/\[slug\]/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/components/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [apps/web/src/app/components/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/components/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [apps/web/src/app/editor/basic-editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/basic-editor/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [apps/web/src/app/editor/bubble-menu/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/bubble-menu/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [apps/web/src/app/editor/buttons/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/buttons/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [apps/web/src/app/editor/column-layouts/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/column-layouts/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [apps/web/src/app/editor/custom-bubble-menu/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-bubble-menu/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [apps/web/src/app/editor/custom-extensions/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-extensions/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [apps/web/src/app/editor/custom-theme/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-theme/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [apps/web/src/app/editor/email-export/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/email-export/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [apps/web/src/app/editor/email-theming/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/email-theming/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [apps/web/src/app/editor/full-email-builder/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/full-email-builder/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [apps/web/src/app/editor/image-upload/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/image-upload/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-FETCH-001` | [apps/web/src/app/editor/inspector-composed/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-composed/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [apps/web/src/app/editor/inspector-custom/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-custom/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [apps/web/src/app/editor/inspector-defaults/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-defaults/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [apps/web/src/app/editor/link-editing/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/link-editing/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-FETCH-001` | [apps/web/src/app/editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [apps/web/src/app/editor/slash-commands/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/slash-commands/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [apps/web/src/app/editor/standalone-editor-full/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor-full/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [apps/web/src/app/editor/standalone-editor-inspector/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor-inspector/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [apps/web/src/app/editor/standalone-editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [apps/web/src/app/layout.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [packages/ui/src/app/preview/\[...slug\]/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/app/preview/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-HANDLER-001` | [apps/web/src/app/api/check-spam/route.ts:6](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/check-spam/route.ts#L6) | Unresolved result for OPTIONS |
| 42 | `NEXT-HANDLER-001` | [apps/web/src/app/api/check-spam/route.ts:14](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/check-spam/route.ts#L14) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [apps/web/src/app/api/markdown/components/\[slug\]/route.ts:12](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/components/%5Bslug%5D/route.ts#L12) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [apps/web/src/app/api/markdown/components/route.ts:8](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/components/route.ts#L8) | Unresolved result for GET |
| 45 | `NEXT-HANDLER-001` | [apps/web/src/app/api/markdown/templates/route.ts:12](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/templates/route.ts#L12) | Unresolved result for GET |
| 46 | `NEXT-HANDLER-001` | [apps/web/src/app/api/send/test/route.ts:14](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L14) | Unresolved result for OPTIONS |
| 47 | `NEXT-HANDLER-001` | [apps/web/src/app/api/send/test/route.ts:23](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L23) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [apps/web/src/app/llms-full.txt/route.ts:5](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/llms-full.txt/route.ts#L5) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [apps/web/src/app/llms.txt/route.ts:43](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/llms.txt/route.ts#L43) | Unresolved result for GET |
| 50 | `NEXT-HANDLER-001` | [apps/web/src/app/robots.txt/route.ts:26](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/robots.txt/route.ts#L26) | Unresolved result for GET |
| 51 | `NEXT-IMAGE-001` | [apps/web/src/components/template.tsx:52](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/components/template.tsx#L52) | Cannot verify next/image#default width, height |
| 52 | `NEXT-IMAGE-001` | [apps/web/src/components/template.tsx:94](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/components/template.tsx#L94) | Cannot verify next/image#default width, height |
| 53 | `NEXT-IMAGE-001` | [packages/ui/src/app/page.tsx:14](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/app/page.tsx#L14) | Cannot verify next/image#default width, height |
| 54 | `NEXT-ISR-001` | [apps/web/src/app/api/check-spam/route.ts:5](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/check-spam/route.ts#L5) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [apps/web/src/app/api/check-spam/route.ts:14](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/check-spam/route.ts#L14) | Unsupported invocation path |
| 56 | `NEXT-ISR-001` | [apps/web/src/app/api/markdown/components/\[slug\]/route.ts:12](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/components/%5Bslug%5D/route.ts#L12) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [apps/web/src/app/api/markdown/components/route.ts:7](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/components/route.ts#L7) | Unsupported invocation expression |
| 58 | `NEXT-ISR-001` | [apps/web/src/app/api/markdown/templates/route.ts:11](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/markdown/templates/route.ts#L11) | Unsupported invocation expression |
| 59 | `NEXT-ISR-001` | [apps/web/src/app/api/send/test/route.ts:13](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L13) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [apps/web/src/app/api/send/test/route.ts:23](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L23) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [apps/web/src/app/llms-full.txt/route.ts:5](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/llms-full.txt/route.ts#L5) | Unsupported invocation path |
| 62 | `NEXT-LINK-001` | [apps/web/src/app/editor/example-page-shell.tsx:48](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/example-page-shell.tsx#L48) | Cannot verify next/link#default href, as |
| 63 | `NEXT-LINK-001` | [apps/web/src/components/sections/integration.tsx:34](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/components/sections/integration.tsx#L34) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [apps/web/src/components/smart-link.tsx:31](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/components/smart-link.tsx#L31) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [apps/web/src/components/template.tsx:105](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/components/template.tsx#L105) | Cannot verify next/link#default href, as |
| 66 | `NEXT-RSC-001` | [apps/web/src/app/components/\[slug\]/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/components/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [apps/web/src/app/components/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/components/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [apps/web/src/app/editor/basic-editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/basic-editor/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [apps/web/src/app/editor/bubble-menu/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/bubble-menu/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [apps/web/src/app/editor/buttons/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/buttons/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [apps/web/src/app/editor/column-layouts/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/column-layouts/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [apps/web/src/app/editor/custom-bubble-menu/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-bubble-menu/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [apps/web/src/app/editor/custom-extensions/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-extensions/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [apps/web/src/app/editor/custom-theme/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/custom-theme/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [apps/web/src/app/editor/email-export/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/email-export/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [apps/web/src/app/editor/email-theming/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/email-theming/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [apps/web/src/app/editor/full-email-builder/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/full-email-builder/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [apps/web/src/app/editor/image-upload/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/image-upload/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [apps/web/src/app/editor/inspector-composed/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-composed/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [apps/web/src/app/editor/inspector-custom/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-custom/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [apps/web/src/app/editor/inspector-defaults/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/inspector-defaults/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [apps/web/src/app/editor/link-editing/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/link-editing/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-RSC-001` | [apps/web/src/app/editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [apps/web/src/app/editor/slash-commands/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/slash-commands/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [apps/web/src/app/editor/standalone-editor-full/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor-full/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [apps/web/src/app/editor/standalone-editor-inspector/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor-inspector/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [apps/web/src/app/editor/standalone-editor/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/standalone-editor/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [apps/web/src/app/layout.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [packages/ui/src/app/preview/\[...slug\]/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/app/preview/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-SCRIPT-001` | [packages/ui/src/app/preview/\[...slug\]/page.tsx:1](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/app/preview/%5B...slug%5D/page.tsx#L1) | Unsupported view flow |
| 91 | `REACT-001` | [apps/web/src/app/editor/page.tsx:102](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/page.tsx#L102) | Unresolved argument of react#createElement |
| 92 | `REACT-001` | [apps/web/src/app/editor/page.tsx:116](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/editor/page.tsx#L116) | A condition decides whether react#createElement runs |
| 93 | `REACT-002` | [packages/react-email/src/components/tailwind/tailwind.tsx:186](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/react-email/src/components/tailwind/tailwind.tsx#L186) | A condition decides whether react#cloneElement runs |
| 94 | `REACT-002` | [packages/react-email/src/components/tailwind/utils/react/map-react-tree.ts:29](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/react-email/src/components/tailwind/utils/react/map-react-tree.ts#L29) | A condition decides whether react#default.cloneElement runs |
| 95 | `REACT-002` | [packages/react-email/src/components/tailwind/utils/tailwindcss/clone-element-with-inlined-styles.ts:17](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/react-email/src/components/tailwind/utils/tailwindcss/clone-element-with-inlined-styles.ts#L17) | A condition decides whether react#default.cloneElement runs |
| 96 | `REACT-016` | [packages/ui/src/components/toolbar.tsx:135](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/components/toolbar.tsx#L135) | A condition decides whether react#useEffect runs |
| 97 | `REACT-018` | [packages/ui/src/components/toolbar.tsx:135](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/components/toolbar.tsx#L135) | A condition decides whether react#useEffect runs |
| 98 | `REACT-020` | [packages/ui/src/components/toolbar/linter.tsx:268](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/ui/src/components/toolbar/linter.tsx#L268) | Unresolved argument of react#Children.map |
| 99 | `SOCKETIO-004` | [packages/react-email/src/cli/utils/preview/hot-reloading/setup-hot-reloading.ts:13](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/packages/react-email/src/cli/utils/preview/hot-reloading/setup-hot-reloading.ts#L13) | Unresolved argument of socket.io#Server |
| 100 | `SUPABASE-002` | [apps/web/src/app/api/send/test/route.ts:67](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L67) | Unresolved argument of @supabase/supabase-js#createClient |
| 101 | `SUPABASE-003` | [apps/web/src/app/api/send/test/route.ts:67](https://github.com/resend/react-email/blob/dbb4093a3693f80acd9335c500f2948eb09643af/apps/web/src/app/api/send/test/route.ts#L67) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.0 | 0 | 244 | 90 | 2,554 |
| `@testing-library/react` | 16.3.2 | 0 | 196 | 0 | 63 |
| `react` | 19.2.4 | 1 | 218 | 8 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 7 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 6 |
| `playwright` | 1.59.1 | 0 | 4 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 4 | 0 | 0 |
| `@supabase/supabase-js` | 2.103.3 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.2.4 | 0 | 2 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 1 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **694** | **101** | **2,630** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 6 | 9 | 1,193 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 34 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 7 | 1,201 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 60 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 24 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 3 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 24 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 12 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 16 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 30 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 2 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 3 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 108 | 24 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 38 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 27 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 1 | 1 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 3 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 8 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 56 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 40 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 75 | 1 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 44 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 20 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 44 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 20 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 44 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 19 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 44 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 20 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-049`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x), `vite` 7.3.8 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `next`, `nodemailer`, `react`, `react-dom`, `resend`, `tailwindcss`, `vite`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 162 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/core`, `@actions/exec`, `@actions/github`, `@actions/http-client`, `@aws-sdk/client-ses`, `@azure/communication-email`, `@babel/core`, `@babel/parser`, `@babel/preset-typescript`, `@babel/traverse`, `@biomejs/biome`, `@changesets/cli`, `@changesets/pre`, `@edge-runtime/vm`, `@eslint/js`, `@eusend_dev/sdk`, `@floating-ui/dom`, `@floating-ui/react-dom`, `@getbrevo/brevo`, `@lottiefiles/dotlottie-react`, `@mailchimp/mailchimp_transactional`, `@manypkg/get-packages`, `@next/env`, `@octokit/core`, `@plunk/node`, `@radix-ui/colors`, `@radix-ui/react-collapsible`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-three/drei`, `@react-three/fiber`, `@responsive-email/react-email`, `@scaleway/sdk`, `@sendgrid/mail`, `@sendora/sdk`, `@tailwindcss/postcss`, `@tiptap/core`, `@tiptap/extension-blockquote`, `@tiptap/extension-bold`, `@tiptap/extension-code`, `@tiptap/extension-code-block`, `@tiptap/extension-hard-break`, `@tiptap/extension-heading`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-italic`, `@tiptap/extension-link`, `@tiptap/extension-list`, `@tiptap/extension-mention`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/extension-strike`, `@tiptap/extension-superscript`, `@tiptap/extension-text`, `@tiptap/extension-underline`, `@tiptap/extensions`, `@tiptap/html`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@tsdown/css`, `@types/babel__core`, `@types/babel__traverse`, `@types/css-tree`, `@types/fs-extra`, `@types/html-to-text`, `@types/mailchimp__mailchimp_transactional`, `@types/mime-types`, `@types/node`, `@types/nodemailer`, `@types/prismjs`, `@types/prompts`, `@types/react`, `@types/react-dom`, `@types/shelljs`, `@types/three`, `@types/webpack`, `@vercel/analytics`, `@vercel/firewall`, `@vercel/functions`, `@vitest/browser-playwright`, `chokidar`, `classnames`, `clsx`, `colorjs.io`, `commander`, `conf`, `cross-env`, `css-tree`, `entities`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `flamebearer`, `form-data`, `framer-motion`, `globals`, `happy-dom`, `html-to-ast`, `html-to-text`, `html5parser`, `jiti`, `jsdom`, `lettermint`, `log-symbols`, `lucide-react`, `mailersend`, `mailgun.js`, `mailtrap`, `marked`, `mdast-util-to-string`, `mime-types`, `module-punycode`, `motion-dom`, `motion-utils`, `next-safe-action`, `node-html-parser`, `nypm`, `picospinner`, `pkg-pr-new`, `postcss`, `postcss-import`, `postmark`, `prettier`, `pretty-bytes`, `prism-react-renderer`, `prismjs`, `prompts`, `rasket`, `rate-limiter-flexible`, `remark`, `rimraf`, `rollup`, `sharp`, `shelljs`, `shlex`, `socket.io-client`, `sonner`, `source-map-js`, `stacktrace-parser`, `tailwind-merge`, `three`, `tinybench`, `tsconfig-paths`, `tsdown`, `tsx`, `turbo`, `typescript`, `typescript-eslint`, `use-debounce`, `vaul`, `vitest-browser-react`, `webpack`, `yalc`, `zeptomail`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/resend/react-email.git
cd react-email
git checkout dbb4093a3693f80acd9335c500f2948eb09643af
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
