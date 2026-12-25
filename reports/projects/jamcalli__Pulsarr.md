# jamcalli/Pulsarr

The scan reported 67 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [jamcalli/Pulsarr](https://github.com/jamcalli/Pulsarr), "Plex watchlist tracker and notification center that integrates with the Arr stack" |
| Commit | [`e8b307f`](https://github.com/jamcalli/Pulsarr/tree/e8b307feb18fa4dfc95852af8cea1f1eee0e885a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,011 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9,280 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 67 | Code Assist found that the code breaks the rule |
| Passed | 8,660 | The code follows the rule |
| Open | 140 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 413 | The rule does not concern this place or the installed version |
| **Total** | **9,280** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jamcalli__Pulsarr.csv.gz](jamcalli__Pulsarr.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 67 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.6 |
| Review | Confirmed by a script: 66, Confirmed by reading the code: 1 |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The first 50 of 67 places</summary>

- [src/client/components/arr/instance-fields.tsx:92](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/arr/instance-fields.tsx#L92)
- [src/client/components/plex/server-card.tsx:77](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/plex/server-card.tsx#L77)
- [src/client/components/plex/server-card.tsx:78](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/plex/server-card.tsx#L78)
- [src/client/components/quota/quota-fields.tsx:16](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/quota/quota-fields.tsx#L16)
- [src/client/components/quota/quota-fields.tsx:17](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/quota/quota-fields.tsx#L17)
- [src/client/components/quota/quota-fields.tsx:18](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/quota/quota-fields.tsx#L18)
- [src/client/components/settings/webhook-address-form.tsx:30](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/settings/webhook-address-form.tsx#L30)
- [src/client/components/settings/webhook-address-form.tsx:31](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/settings/webhook-address-form.tsx#L31)
- [src/client/components/settings/webhook-address-form.tsx:32](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/settings/webhook-address-form.tsx#L32)
- [src/client/features/account/index.tsx:34](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/account/index.tsx#L34)
- [src/client/features/account/index.tsx:35](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/account/index.tsx#L35)
- [src/client/features/library/components/content-router/condition-builder.tsx:31](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/content-router/condition-builder.tsx#L31)
- [src/client/features/library/components/content-router/route-editor-panel.tsx:47](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/content-router/route-editor-panel.tsx#L47)
- [src/client/features/library/components/content-router/route-editor.tsx:33](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/content-router/route-editor.tsx#L33)
- [src/client/features/library/components/content-router/route-editor.tsx:34](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/content-router/route-editor.tsx#L34)
- [src/client/features/library/components/exclusions/bulk-exclusion-confirm.tsx:28](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/exclusions/bulk-exclusion-confirm.tsx#L28)
- [src/client/features/library/components/exclusions/maintainerr-section.tsx:35](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/exclusions/maintainerr-section.tsx#L35)
- [src/client/features/library/components/instances/instance-editor-panel.tsx:59](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/instances/instance-editor-panel.tsx#L59)
- [src/client/features/library/components/session-monitoring/enrollment-credenza.tsx:174](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/session-monitoring/enrollment-credenza.tsx#L174)
- [src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx:26](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx#L26)
- [src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx:27](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx#L27)
- [src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx:31](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/components/session-monitoring/session-monitoring-settings.tsx#L31)
- [src/client/features/library/hooks/content-router/useRouteEditorForm.ts:106](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/hooks/content-router/useRouteEditorForm.ts#L106)
- [src/client/features/library/hooks/content-router/useRouteEditorForm.ts:108](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/hooks/content-router/useRouteEditorForm.ts#L108)
- [src/client/features/library/pages/delete-sync.tsx:99](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/pages/delete-sync.tsx#L99)
- [src/client/features/library/pages/delete-sync.tsx:100](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/pages/delete-sync.tsx#L100)
- [src/client/features/library/pages/delete-sync.tsx:101](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/pages/delete-sync.tsx#L101)
- [src/client/features/library/pages/exclusions.tsx:71](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/pages/exclusions.tsx#L71)
- [src/client/features/library/pages/session-monitoring.tsx:41](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/library/pages/session-monitoring.tsx#L41)
- [src/client/features/notifications/components/webhooks/endpoint-credenza.tsx:72](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/components/webhooks/endpoint-credenza.tsx#L72)
- [src/client/features/notifications/components/webhooks/endpoint-credenza.tsx:75](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/components/webhooks/endpoint-credenza.tsx#L75)
- [src/client/features/notifications/components/webhooks/endpoint-credenza.tsx:76](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/components/webhooks/endpoint-credenza.tsx#L76)
- [src/client/features/notifications/components/webhooks/endpoint-credenza.tsx:80](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/components/webhooks/endpoint-credenza.tsx#L80)
- [src/client/features/notifications/components/webhooks/event-checklist.tsx:25](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/components/webhooks/event-checklist.tsx#L25)
- [src/client/features/notifications/pages/apprise.tsx:39](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/apprise.tsx#L39)
- [src/client/features/notifications/pages/delivery.tsx:39](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/delivery.tsx#L39)
- [src/client/features/notifications/pages/delivery.tsx:43](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/delivery.tsx#L43)
- [src/client/features/notifications/pages/delivery.tsx:47](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/delivery.tsx#L47)
- [src/client/features/notifications/pages/discord.tsx:41](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/discord.tsx#L41)
- [src/client/features/notifications/pages/discord.tsx:44](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/discord.tsx#L44)
- [src/client/features/notifications/pages/public-content.tsx:55](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/public-content.tsx#L55)
- [src/client/features/notifications/pages/public-content.tsx:72](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/notifications/pages/public-content.tsx#L72)
- [src/client/features/requests/pages/approval-settings.tsx:65](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/requests/pages/approval-settings.tsx#L65)
- [src/client/features/requests/pages/approval-settings.tsx:69](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/requests/pages/approval-settings.tsx#L69)
- [src/client/features/requests/pages/quota-settings.tsx:72](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/requests/pages/quota-settings.tsx#L72)
- [src/client/features/requests/pages/quota-settings.tsx:76](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/requests/pages/quota-settings.tsx#L76)
- [src/client/features/setup/components/steps/server-step.tsx:15](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/setup/components/steps/server-step.tsx#L15)
- [src/client/features/system/pages/plex-connection.tsx:37](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/system/pages/plex-connection.tsx#L37)
- [src/client/features/users/components/naming-format-section.tsx:44](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/users/components/naming-format-section.tsx#L44)
- [src/client/features/users/components/plex-users/bulk-quota-credenza.tsx:43](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/features/users/components/plex-users/bulk-quota-credenza.tsx#L43)

The list of checks contains all of them.

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 74 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 35 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| An export or result cannot be read | 5 | Another function builds it. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **140** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1))

<details>
<summary>All 140 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-005` | [test/helpers/app.ts:29](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/helpers/app.ts#L29) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-006` | [test/helpers/app.ts:29](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/helpers/app.ts#L29) | A condition decides whether fastify#default runs |
| 3 | `NEXT-APP-001` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [docs/app/api/search/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/api/search/route.ts#L1) | - |
| 5 | `NEXT-APP-001` | [docs/app/docs/\[...slug\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [docs/app/llms-full.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms-full.txt/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [docs/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [docs/app/llms.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.txt/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [docs/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 10 | `NEXT-CONFIG-001` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 11 | `NEXT-CONFIG-002` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration field distDir |
| 12 | `NEXT-CONFIG-003` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration field basePath |
| 13 | `NEXT-EXPORT-001` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration combination |
| 14 | `NEXT-FETCH-001` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [docs/app/(docs)/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/layout.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [docs/app/docs/\[...slug\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L1) | - |
| 17 | `NEXT-FETCH-001` | [docs/app/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/layout.tsx#L1) | - |
| 18 | `NEXT-HANDLER-001` | [docs/app/api/search/route.ts:6](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/api/search/route.ts#L6) | Unresolved entry GET |
| 19 | `NEXT-HANDLER-001` | [docs/app/llms-full.txt/route.ts:6](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms-full.txt/route.ts#L6) | - |
| 20 | `NEXT-HANDLER-001` | [docs/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:7](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L7) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [docs/app/llms.txt/route.ts:6](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.txt/route.ts#L6) | - |
| 22 | `NEXT-HANDLER-001` | [docs/app/og/docs/\[...slug\]/route.tsx:19](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/og/docs/%5B...slug%5D/route.tsx#L19) | Unresolved result flow for GET |
| 23 | `NEXT-IMAGE-001` | [docs/lib/layout.shared.tsx:11](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/layout.shared.tsx#L11) | Cannot verify next/image#default width, height |
| 24 | `NEXT-ISR-001` | [docs/app/api/search/route.ts:6](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/api/search/route.ts#L6) | Unresolved entry GET |
| 25 | `NEXT-ISR-001` | [docs/app/llms-full.txt/route.ts:5](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms-full.txt/route.ts#L5) | Unsupported invocation expression |
| 26 | `NEXT-ISR-001` | [docs/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:7](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L7) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [docs/app/llms.txt/route.ts:5](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.txt/route.ts#L5) | Unsupported invocation expression |
| 28 | `NEXT-ISR-001` | [docs/app/og/docs/\[...slug\]/route.tsx:19](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/og/docs/%5B...slug%5D/route.tsx#L19) | Unresolved invocation target |
| 29 | `NEXT-LAYOUT-001` | [docs/app/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/layout.tsx#L1) | - |
| 30 | `NEXT-LOCALE-001` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration combination |
| 31 | `NEXT-META-001` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 32 | `NEXT-META-001` | [docs/app/(docs)/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/layout.tsx#L1) | - |
| 33 | `NEXT-META-001` | [docs/app/docs/\[...slug\]/page.tsx:15](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L15) | - |
| 34 | `NEXT-META-001` | [docs/app/layout.tsx:7](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/layout.tsx#L7) | - |
| 35 | `NEXT-RENDER-001` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:65](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L65) | Unresolved return for generateStaticParams |
| 36 | `NEXT-RENDER-001` | [docs/app/docs/\[...slug\]/page.tsx:11](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L11) | - |
| 37 | `NEXT-RSC-001` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-RSC-001` | [docs/app/(docs)/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/layout.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-RSC-001` | [docs/app/api/search/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/api/search/route.ts#L1) | - |
| 40 | `NEXT-RSC-001` | [docs/app/docs/\[...slug\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L1) | - |
| 41 | `NEXT-RSC-001` | [docs/app/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/layout.tsx#L1) | - |
| 42 | `NEXT-RSC-001` | [docs/app/llms-full.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms-full.txt/route.ts#L1) | - |
| 43 | `NEXT-RSC-001` | [docs/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 44 | `NEXT-RSC-001` | [docs/app/llms.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.txt/route.ts#L1) | - |
| 45 | `NEXT-RSC-001` | [docs/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 46 | `NEXT-RSC-001` | [docs/app/sitemap.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/sitemap.ts#L1) | - |
| 47 | `NEXT-RSC-001` | [docs/components/callout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/components/callout.tsx#L1) | - |
| 48 | `NEXT-RSC-001` | [docs/components/mdx.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/components/mdx.tsx#L1) | - |
| 49 | `NEXT-RSC-001` | [docs/components/ui/alert.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/components/ui/alert.tsx#L1) | - |
| 50 | `NEXT-RSC-001` | [docs/lib/callout.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/callout.ts#L1) | - |
| 51 | `NEXT-RSC-001` | [docs/lib/layout.shared.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/layout.shared.tsx#L1) | - |
| 52 | `NEXT-RSC-001` | [docs/lib/legacy-redirects.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/legacy-redirects.ts#L1) | - |
| 53 | `NEXT-RSC-001` | [docs/lib/og-card.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/og-card.tsx#L1) | - |
| 54 | `NEXT-RSC-001` | [docs/lib/openapi.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/openapi.ts#L1) | - |
| 55 | `NEXT-RSC-001` | [docs/lib/shared.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/shared.ts#L1) | - |
| 56 | `NEXT-RSC-001` | [docs/lib/source.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/lib/source.ts#L1) | - |
| 57 | `NEXT-RUNTIME-002` | [docs/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 58 | `NEXT-RUNTIME-002` | [docs/app/(docs)/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/%28docs%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 59 | `NEXT-RUNTIME-002` | [docs/app/api/search/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/api/search/route.ts#L1) | Unresolved configuration field cacheComponents |
| 60 | `NEXT-RUNTIME-002` | [docs/app/docs/\[...slug\]/page.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/docs/%5B...slug%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 61 | `NEXT-RUNTIME-002` | [docs/app/layout.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 62 | `NEXT-RUNTIME-002` | [docs/app/llms-full.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms-full.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 63 | `NEXT-RUNTIME-002` | [docs/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 64 | `NEXT-RUNTIME-002` | [docs/app/llms.txt/route.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/llms.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 65 | `NEXT-RUNTIME-002` | [docs/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/app/og/docs/%5B...slug%5D/route.tsx#L1) | Unresolved configuration field cacheComponents |
| 66 | `NEXT-TARGET-001` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration field target |
| 67 | `NEXT-WORKSPACE-001` | [docs/next.config.ts:1](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/docs/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 68 | `OPENAPI-FETCH-009` | [src/client/hooks/useSessionExpiryRedirect.ts:28](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useSessionExpiryRedirect.ts#L28) | Cannot verify openapi-fetch#default onRequest, onResponse, onError |
| 69 | `REACT-005` | [src/client/components/credenza.tsx:55](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/credenza.tsx#L55) | Unresolved argument of react#useContext |
| 70 | `REACT-005` | [src/client/components/credenza.tsx:62](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/credenza.tsx#L62) | Unresolved argument of react#useContext |
| 71 | `REACT-005` | [src/client/components/credenza.tsx:113](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/credenza.tsx#L113) | Unresolved argument of react#useContext |
| 72 | `REACT-005` | [src/client/components/credenza.tsx:118](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/credenza.tsx#L118) | Unresolved argument of react#useContext |
| 73 | `REACT-020` | [src/client/components/poster-row-carousel.tsx:32](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/components/poster-row-carousel.tsx#L32) | Unresolved argument of react#Children.map |
| 74 | `TQ-FORM-006` | [src/client/lib/form.ts:21](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/lib/form.ts#L21) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 75 | `TQ-QUERY-002` | [src/client/main.tsx:25](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/main.tsx#L25) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 76 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:92](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L92) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 77 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:105](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L105) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 78 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:256](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L256) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 79 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:329](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L329) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 80 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:402](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L402) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 81 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:451](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L451) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 82 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:500](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L500) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 83 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-review-credenza.test.tsx:533](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-review-credenza.test.tsx#L533) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 84 | `TQ-QUERY-002` | [test/client/components/approval-review/approval-routing-form.test.tsx:51](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/approval-review/approval-routing-form.test.tsx#L51) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 85 | `TQ-QUERY-002` | [test/client/components/config-page-gate.test.tsx:27](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/config-page-gate.test.tsx#L27) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 86 | `TQ-QUERY-002` | [test/client/components/media-detail/media-detail.test.tsx:151](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/media-detail/media-detail.test.tsx#L151) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 87 | `TQ-QUERY-002` | [test/client/components/request-list/request-browser.test.tsx:38](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/request-list/request-browser.test.tsx#L38) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 88 | `TQ-QUERY-002` | [test/client/components/sidebar/app-sidebar.test.tsx:123](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/sidebar/app-sidebar.test.tsx#L123) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 89 | `TQ-QUERY-002` | [test/client/features/account/account.test.tsx:70](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/account/account.test.tsx#L70) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 90 | `TQ-QUERY-002` | [test/client/features/home/components/approvals-card.test.tsx:47](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/components/approvals-card.test.tsx#L47) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 91 | `TQ-QUERY-002` | [test/client/features/home/components/most-active-card.test.tsx:19](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/components/most-active-card.test.tsx#L19) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 92 | `TQ-QUERY-002` | [test/client/features/home/components/notifications-card.test.tsx:56](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/components/notifications-card.test.tsx#L56) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 93 | `TQ-QUERY-002` | [test/client/features/home/components/popularity-rankings.test.tsx:32](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/components/popularity-rankings.test.tsx#L32) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 94 | `TQ-QUERY-002` | [test/client/features/home/components/recent-requests.test.tsx:27](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/components/recent-requests.test.tsx#L27) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 95 | `TQ-QUERY-002` | [test/client/features/home/home-page.test.tsx:15](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/home/home-page.test.tsx#L15) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 96 | `TQ-QUERY-002` | [test/client/features/library/pages/arr-instances.test.tsx:243](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/library/pages/arr-instances.test.tsx#L243) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 97 | `TQ-QUERY-002` | [test/client/features/library/pages/content-router.test.tsx:196](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/library/pages/content-router.test.tsx#L196) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 98 | `TQ-QUERY-002` | [test/client/features/library/pages/delete-sync.test.tsx:261](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/library/pages/delete-sync.test.tsx#L261) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 99 | `TQ-QUERY-002` | [test/client/features/library/pages/exclusions.test.tsx:251](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/library/pages/exclusions.test.tsx#L251) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 100 | `TQ-QUERY-002` | [test/client/features/library/pages/session-monitoring.test.tsx:332](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/library/pages/session-monitoring.test.tsx#L332) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 101 | `TQ-QUERY-002` | [test/client/features/notifications/pages/apprise.test.tsx:38](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/apprise.test.tsx#L38) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 102 | `TQ-QUERY-002` | [test/client/features/notifications/pages/delivery.test.tsx:39](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/delivery.test.tsx#L39) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 103 | `TQ-QUERY-002` | [test/client/features/notifications/pages/discord.test.tsx:81](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/discord.test.tsx#L81) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 104 | `TQ-QUERY-002` | [test/client/features/notifications/pages/plex-mobile.test.tsx:67](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/plex-mobile.test.tsx#L67) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 105 | `TQ-QUERY-002` | [test/client/features/notifications/pages/public-content.test.tsx:55](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/public-content.test.tsx#L55) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 106 | `TQ-QUERY-002` | [test/client/features/notifications/pages/webhooks.test.tsx:147](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/notifications/pages/webhooks.test.tsx#L147) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 107 | `TQ-QUERY-002` | [test/client/features/requests/pages/approval-queue.test.tsx:180](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/requests/pages/approval-queue.test.tsx#L180) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 108 | `TQ-QUERY-002` | [test/client/features/requests/pages/approval-settings.test.tsx:92](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/requests/pages/approval-settings.test.tsx#L92) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 109 | `TQ-QUERY-002` | [test/client/features/requests/pages/quota-settings.test.tsx:87](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/requests/pages/quota-settings.test.tsx#L87) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 110 | `TQ-QUERY-002` | [test/client/features/setup/setup-dialog.test.tsx:293](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/setup/setup-dialog.test.tsx#L293) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 111 | `TQ-QUERY-002` | [test/client/features/system/pages/api-keys.test.tsx:68](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/system/pages/api-keys.test.tsx#L68) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 112 | `TQ-QUERY-002` | [test/client/features/system/pages/logs.test.tsx:111](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/system/pages/logs.test.tsx#L111) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 113 | `TQ-QUERY-002` | [test/client/features/system/pages/plex-connection.test.tsx:379](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/system/pages/plex-connection.test.tsx#L379) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 114 | `TQ-QUERY-002` | [test/client/features/users/pages/new-user-defaults.test.tsx:51](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/users/pages/new-user-defaults.test.tsx#L51) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 115 | `TQ-QUERY-002` | [test/client/features/users/pages/plex-labels.test.tsx:137](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/users/pages/plex-labels.test.tsx#L137) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 116 | `TQ-QUERY-002` | [test/client/features/users/pages/plex-users.test.tsx:222](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/users/pages/plex-users.test.tsx#L222) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 117 | `TQ-QUERY-002` | [test/client/features/users/pages/user-tags.test.tsx:50](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/users/pages/user-tags.test.tsx#L50) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 118 | `TQ-QUERY-002` | [test/client/features/users/pages/user.test.tsx:258](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/users/pages/user.test.tsx#L258) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 119 | `TQ-QUERY-002` | [test/client/hooks/useApprovalReview.test.tsx:57](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useApprovalReview.test.tsx#L57) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 120 | `TQ-QUERY-002` | [test/client/hooks/useArrInstanceOptions.test.tsx:24](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useArrInstanceOptions.test.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 121 | `TQ-QUERY-002` | [test/client/hooks/useOperation.test.tsx:11](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useOperation.test.tsx#L11) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 122 | `TQ-QUERY-002` | [test/client/hooks/usePrefetchMediaDetail.test.tsx:53](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/usePrefetchMediaDetail.test.tsx#L53) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 123 | `TQ-QUERY-002` | [test/client/hooks/useSaveForm.test.tsx:9](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useSaveForm.test.tsx#L9) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 124 | `TQ-QUERY-002` | [test/client/hooks/useSendTest.test.tsx:8](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useSendTest.test.tsx#L8) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 125 | `TQ-QUERY-002` | [test/client/hooks/useUserDirectory.test.tsx:31](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/hooks/useUserDirectory.test.tsx#L31) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 126 | `TQ-QUERY-006` | [src/client/hooks/plex/useWatchlistSync.ts:69](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/plex/useWatchlistSync.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 127 | `TQ-QUERY-006` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 128 | `TQ-QUERY-007` | [src/client/hooks/arr/useInstanceHealth.ts:21](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/arr/useInstanceHealth.ts#L21) | Cannot verify @tanstack/react-query#useQueries queries |
| 129 | `TQ-QUERY-007` | [src/client/hooks/useQualityProfileNames.ts:16](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useQualityProfileNames.ts#L16) | Cannot verify @tanstack/react-query#useQueries queries |
| 130 | `TQ-QUERY-012` | [src/client/hooks/arr/useRoutingOptions.ts:31](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/arr/useRoutingOptions.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 131 | `TQ-QUERY-012` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 132 | `TQ-QUERY-013` | [test/client/components/form/url-list-field.test.tsx:55](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/form/url-list-field.test.tsx#L55) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 133 | `TQ-QUERY-013` | [test/client/features/auth/components/login-form.test.tsx:17](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/auth/components/login-form.test.tsx#L17) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 134 | `TQ-QUERY-013` | [test/client/features/auth/pages/create-user.test.tsx:22](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/features/auth/pages/create-user.test.tsx#L22) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 135 | `TQ-QUERY-014` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 136 | `TQ-QUERY-015` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 137 | `TQ-QUERY-016` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 138 | `TQ-QUERY-017` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 139 | `TQ-QUERY-019` | [src/client/hooks/useMediaDetail.ts:20](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/src/client/hooks/useMediaDetail.ts#L20) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 140 | `ZOD-056` | [test/client/components/form/tags-field.test.tsx:218](https://github.com/jamcalli/Pulsarr/blob/e8b307feb18fa4dfc95852af8cea1f1eee0e885a/test/client/components/form/tags-field.test.tsx#L218) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.13 | 0 | 3,570 | 0 | 1 |
| `@testing-library/react` | 16.3.3 | 0 | 1,733 | 0 | 228 |
| `zod` | 4.6.7 | 0 | 1,797 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 864 | 0 | 1 |
| `react` | 19.3.1 | 0 | 287 | 5 | 0 |
| `next` | 16.4.6 | 0 | 1 | 65 | 172 |
| `@tanstack/react-query` | 5.108.4 | 0 | 159 | 65 | 0 |
| `openapi-react-query` | 0.5.4 | 0 | 141 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 88 | 1 | 3 |
| `@tanstack/react-form` | 1.33.6 | 67 | 2 | 1 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 2 |
| `fastify` | 5.12.8 | 0 | 5 | 2 | 0 |
| `zustand` | 5.1.0 | 0 | 6 | 0 | 1 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 1 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **67** | **8,660** | **140** | **413** |

<details>
<summary>Results by rule (124 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 1 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 78 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 7 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 78 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 4 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 4 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 20 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 9 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 87 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 0 | 1 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-002`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224) | 0 | 56 | 0 | 0 |
| [`OPENAPI-RQ-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260) | 0 | 3 | 0 | 0 |
| [`OPENAPI-RQ-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 39 | 0 | 0 |
| [`OPENAPI-RQ-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 39 | 0 | 0 |
| [`OPENAPI-RQ-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 17 | 4 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 32 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 59 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 41 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 135 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 209 | 0 | 2 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 54 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 211 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 54 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 2 | 0 | 209 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 38 | 0 | 16 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 204 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 596 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 100 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 211 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 54 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 5 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 0 | 0 | 1 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 5 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 916 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 720 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 121 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 20 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 48 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 121 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 372 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 372 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 121 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 740 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 7 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 67 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 41 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 51 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 9 | 3 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 40 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 54 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 173 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 533 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 74 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 80 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 24 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 402 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 62 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 166 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,129 | 1 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `pino`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@base-ui/utils`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@fastify/auth`, `@fastify/autoload`, `@fastify/compress`, `@fastify/cookie`, `@fastify/cors`, `@fastify/env`, `@fastify/formbody`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/sensible`, `@fastify/session`, `@fastify/swagger`, `@fastify/vite`, `@fumadocs/base-ui`, `@fumadocs/cli`, `@scalar/fastify-api-reference`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/jest-dom`, `@types/jsdom`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/semver`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `bun-types`, `class-variance-authority`, `close-with-grace`, `cn`, `croner`, `discord.js`, `dompurify`, `embla-carousel-react`, `eventsource`, `fast-xml-parser`, `fastify-sse-v2`, `fastify-zod-openapi`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-openapi`, `fumadocs-ui`, `happy-dom`, `husky`, `ipaddr.js`, `jsdom`, `knex`, `lru-cache`, `lucide-react`, `msw`, `openapi-types`, `openapi-typescript`, `p-limit`, `pino-pretty`, `postcss`, `react-router-dom`, `remark-directive`, `rimraf`, `rotating-file-stream`, `safe-regex2`, `semver`, `shadcn`, `spin-delay`, `toad-scheduler`, `tsc-alias`, `tw-animate-css`, `typescript`, `vite-plugin-compression2`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jamcalli/Pulsarr.git
cd Pulsarr
git checkout e8b307feb18fa4dfc95852af8cea1f1eee0e885a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
