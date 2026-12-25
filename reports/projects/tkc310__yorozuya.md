# tkc310/yorozuya

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [tkc310/yorozuya](https://github.com/tkc310/yorozuya) |
| Commit | [`ff0abc8`](https://github.com/tkc310/yorozuya/tree/ff0abc81d65add16fa0c231d005c58fd7f6132ea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 189 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 365 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 179 | The code follows the rule |
| Open | 183 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **365** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tkc310__yorozuya.csv](tkc310__yorozuya.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [src/components/features/SkillSheet/Form/index.tsx:158](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/SkillSheet/Form/index.tsx#L158)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 171 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| **Total** | **183** | |

<details>
<summary>All 183 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-002` | [src/components/features/SkillSheet/index.stories.tsx:48](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/SkillSheet/index.stories.tsx#L48) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 2 | `TQ-QUERY-002` | [src/components/features/SkillSheet/index.stories.tsx:69](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/SkillSheet/index.stories.tsx#L69) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-QUERY-002` | [src/components/features/WorkReport/index.stories.tsx:75](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/WorkReport/index.stories.tsx#L75) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 4 | `TQ-QUERY-002` | [src/components/features/WorkReport/index.stories.tsx:109](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/WorkReport/index.stories.tsx#L109) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-002` | [src/components/features/WorkReport/index.stories.tsx:127](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/WorkReport/index.stories.tsx#L127) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TQ-QUERY-002` | [src/routes/\_\_root.tsx:37](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/routes/__root.tsx#L37) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 7 | `TQ-QUERY-006` | [src/components/features/SkillSheet/index.tsx:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/features/SkillSheet/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/routes/skill-sheet\_.print.tsx:38](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/routes/skill-sheet_.print.tsx#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-ROUTER-004` | [.storybook/withRouter.tsx:13](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/.storybook/withRouter.tsx#L13) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 10 | `TQ-ROUTER-004` | [src/components/layouts/AppLayout/index.test.tsx:32](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/layouts/AppLayout/index.test.tsx#L32) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 11 | `TQ-ROUTER-004` | [src/components/layouts/PageBreadcrumb/index.test.tsx:35](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/layouts/PageBreadcrumb/index.test.tsx#L35) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 12 | `TQ-ROUTER-004` | [src/router.tsx:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/router.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 13 | `TQ-ROUTER-005` | [.storybook/withRouter.tsx:18](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/.storybook/withRouter.tsx#L18) | Cannot verify @tanstack/react-router#RouterProvider router |
| 14 | `TQ-ROUTER-005` | [src/components/layouts/AppLayout/index.test.tsx:36](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/layouts/AppLayout/index.test.tsx#L36) | Cannot verify @tanstack/react-router#RouterProvider router |
| 15 | `TQ-ROUTER-005` | [src/components/layouts/PageBreadcrumb/index.test.tsx:39](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/components/layouts/PageBreadcrumb/index.test.tsx#L39) | Cannot verify @tanstack/react-router#RouterProvider router |
| 16 | `VALIBOT-006` | [src/routes/skill-sheet\_.print.tsx:25](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/routes/skill-sheet_.print.tsx#L25) | Cannot verify valibot#safeParse ~run |
| 17 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/add-career.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-career.ts#L12) | Cannot verify valibot#safeParse ~run |
| 18 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/add-skill.ts:18](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L18) | Cannot verify valibot#safeParse ~run |
| 19 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/import-json-sheet.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/import-json-sheet.ts#L21) | Cannot verify valibot#safeParse ~run |
| 20 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/remove-career.ts:15](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-career.ts#L15) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/remove-skill.ts:15](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-skill.ts#L15) | Cannot verify valibot#safeParse ~run |
| 22 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/update-career.ts:17](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-career.ts#L17) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/update-profile.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-profile.ts#L12) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/update-skill-experience.ts:18](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-experience.ts#L18) | Cannot verify valibot#safeParse ~run |
| 25 | `VALIBOT-006` | [src/server/features/skill-sheet/commands/update-skill-featured.ts:16](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-featured.ts#L16) | Cannot verify valibot#safeParse ~run |
| 26 | `VALIBOT-006` | [src/server/features/skill-sheet/import-json.schema.test.ts:19](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.test.ts#L19) | Cannot verify valibot#safeParse ~run |
| 27 | `VALIBOT-006` | [src/server/features/skill-sheet/import-json.schema.test.ts:29](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.test.ts#L29) | Cannot verify valibot#safeParse ~run |
| 28 | `VALIBOT-006` | [src/server/features/skill-sheet/import-json.schema.test.ts:58](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.test.ts#L58) | Cannot verify valibot#safeParse ~run |
| 29 | `VALIBOT-006` | [src/server/features/skill-sheet/import-json.schema.test.ts:84](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.test.ts#L84) | Cannot verify valibot#safeParse ~run |
| 30 | `VALIBOT-006` | [src/server/features/skill-sheet/import-json.schema.test.ts:96](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.test.ts#L96) | Cannot verify valibot#safeParse ~run |
| 31 | `VALIBOT-006` | [src/server/features/skill-sheet/import-prompt.test.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-prompt.test.ts#L22) | Cannot verify valibot#safeParse ~run |
| 32 | `VALIBOT-006` | [src/server/features/skill-sheet/queries/render-pdf.ts:13](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/queries/render-pdf.ts#L13) | Cannot verify valibot#safeParse ~run |
| 33 | `VALIBOT-006` | [src/server/features/work-report/commands/save-day.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/work-report/commands/save-day.ts#L12) | Cannot verify valibot#safeParse ~run |
| 34 | `VALIBOT-006` | [src/server/features/work-report/commands/save-range.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/work-report/commands/save-range.ts#L12) | Cannot verify valibot#safeParse ~run |
| 35 | `VALIBOT-006` | [src/server/features/work-report/commands/save-settings.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/work-report/commands/save-settings.ts#L12) | Cannot verify valibot#safeParse ~run |
| 36 | `VALIBOT-006` | [src/server/features/work-report/queries/get-month.ts:13](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/work-report/queries/get-month.ts#L13) | Cannot verify valibot#safeParse ~run |
| 37 | `VALIBOT-006` | [src/server/features/work-report/queries/get-year.ts:16](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/work-report/queries/get-year.ts#L16) | Cannot verify valibot#safeParse ~run |
| 38 | `VALIBOT-006` | [src/server/lib/holiday-feed.ts:23](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/lib/holiday-feed.ts#L23) | Cannot verify valibot#safeParse ~run |
| 39 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:6](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L6) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:7](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L7) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:16](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L16) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:27](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L27) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L28) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:36](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L36) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [src/server/features/skill-sheet/career.schema.ts:39](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L39) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/add-skill.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L10) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/add-skill.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L11) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/remove-career.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-career.ts#L9) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/remove-skill.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-skill.ts#L9) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/update-career.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-career.ts#L10) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/update-skill-experience.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-experience.ts#L10) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [src/server/features/skill-sheet/commands/update-skill-featured.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-featured.ts#L9) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [src/server/features/skill-sheet/experience.schema.ts:5](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/experience.schema.ts#L5) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [src/server/features/skill-sheet/experience.schema.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/experience.schema.ts#L11) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [src/server/features/skill-sheet/import-json.schema.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L12) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [src/server/features/skill-sheet/import-json.schema.ts:19](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L19) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [src/server/features/skill-sheet/import-json.schema.ts:30](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L30) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:8](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L8) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L11) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L12) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L21) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L22) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:31](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L31) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:49](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L49) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:57](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L57) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:81](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L81) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:82](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L82) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:86](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L86) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [src/server/features/skill-sheet/profile.schema.ts:88](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L88) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/shared/features/skill-sheet/print.schema.ts:8](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L8) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/shared/features/skill-sheet/print.schema.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L9) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/shared/features/skill-sheet/print.schema.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/shared/features/work-report/holiday.schema.ts:19](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L19) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/shared/features/work-report/holiday.schema.ts:20](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L20) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [src/shared/features/work-report/holiday.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L22) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:72](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L72) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:80](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L80) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:82](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L82) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:88](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L88) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:89](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L89) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:110](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L110) | Cannot verify valibot#pipe ~run |
| 83 | `VALIBOT-007` | [src/shared/features/work-report/report.schema.ts:125](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L125) | Cannot verify valibot#pipe ~run |
| 84 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:6](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L6) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:7](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L7) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:16](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L16) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:27](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L27) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L28) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:36](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L36) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [src/server/features/skill-sheet/career.schema.ts:39](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L39) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/add-skill.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L10) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/add-skill.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L11) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/remove-career.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-career.ts#L9) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/remove-skill.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/remove-skill.ts#L9) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/update-career.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-career.ts#L10) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/update-skill-experience.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-experience.ts#L10) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [src/server/features/skill-sheet/commands/update-skill-featured.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-featured.ts#L9) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [src/server/features/skill-sheet/experience.schema.ts:5](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/experience.schema.ts#L5) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [src/server/features/skill-sheet/experience.schema.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/experience.schema.ts#L11) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [src/server/features/skill-sheet/import-json.schema.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L12) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [src/server/features/skill-sheet/import-json.schema.ts:19](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L19) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [src/server/features/skill-sheet/import-json.schema.ts:30](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L30) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:8](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L8) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L10) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L11) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L12) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L21) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L22) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:31](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L31) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:49](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L49) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:57](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L57) | Unresolved argument of valibot#pipe |
| 112 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:81](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L81) | Unresolved argument of valibot#pipe |
| 113 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:82](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L82) | Unresolved argument of valibot#pipe |
| 114 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:86](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L86) | Unresolved argument of valibot#pipe |
| 115 | `VALIBOT-008` | [src/server/features/skill-sheet/profile.schema.ts:88](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L88) | Unresolved argument of valibot#pipe |
| 116 | `VALIBOT-008` | [src/shared/features/skill-sheet/print.schema.ts:8](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L8) | Unresolved argument of valibot#pipe |
| 117 | `VALIBOT-008` | [src/shared/features/skill-sheet/print.schema.ts:9](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L9) | Unresolved argument of valibot#pipe |
| 118 | `VALIBOT-008` | [src/shared/features/skill-sheet/print.schema.ts:10](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/skill-sheet/print.schema.ts#L10) | Unresolved argument of valibot#pipe |
| 119 | `VALIBOT-008` | [src/shared/features/work-report/holiday.schema.ts:19](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L19) | Unresolved argument of valibot#pipe |
| 120 | `VALIBOT-008` | [src/shared/features/work-report/holiday.schema.ts:20](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L20) | Unresolved argument of valibot#pipe |
| 121 | `VALIBOT-008` | [src/shared/features/work-report/holiday.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L22) | Unresolved argument of valibot#pipe |
| 122 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:72](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L72) | Unresolved argument of valibot#pipe |
| 123 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:80](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L80) | Unresolved argument of valibot#pipe |
| 124 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:82](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L82) | Unresolved argument of valibot#pipe |
| 125 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:88](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L88) | Unresolved argument of valibot#pipe |
| 126 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:89](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L89) | Unresolved argument of valibot#pipe |
| 127 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:110](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L110) | Unresolved argument of valibot#pipe |
| 128 | `VALIBOT-008` | [src/shared/features/work-report/report.schema.ts:125](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L125) | Unresolved argument of valibot#pipe |
| 129 | `VALIBOT-009` | [src/server/features/skill-sheet/profile.schema.ts:26](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L26) | Unresolved argument of valibot#regex |
| 130 | `VALIBOT-009` | [src/shared/features/work-report/holiday.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L22) | Unresolved argument of valibot#regex |
| 131 | `VALIBOT-009` | [src/shared/features/work-report/report.schema.ts:84](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L84) | Unresolved argument of valibot#regex |
| 132 | `VALIBOT-010` | [src/server/features/skill-sheet/profile.schema.ts:31](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L31) | Unresolved argument of valibot#maxLength |
| 133 | `VALIBOT-010` | [src/shared/features/work-report/report.schema.ts:80](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L80) | Unresolved argument of valibot#maxLength |
| 134 | `VALIBOT-011` | [src/server/features/skill-sheet/career.schema.ts:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L28) | Unresolved argument of valibot#picklist |
| 135 | `VALIBOT-015` | [src/server/features/skill-sheet/career.schema.ts:14](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L14) | Cannot verify valibot#nullable ~run |
| 136 | `VALIBOT-015` | [src/server/features/skill-sheet/career.schema.ts:23](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L23) | Cannot verify valibot#array ~run |
| 137 | `VALIBOT-015` | [src/server/features/skill-sheet/career.schema.ts:26](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L26) | Cannot verify valibot#array ~run |
| 138 | `VALIBOT-015` | [src/server/features/skill-sheet/career.schema.ts:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L28) | Cannot verify valibot#array ~run |
| 139 | `VALIBOT-015` | [src/server/features/skill-sheet/career.schema.ts:39](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/career.schema.ts#L39) | Cannot verify valibot#array ~run |
| 140 | `VALIBOT-015` | [src/server/features/skill-sheet/commands/add-skill.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L12) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [src/server/features/skill-sheet/commands/add-skill.ts:12](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/add-skill.ts#L12) | Cannot verify valibot#nullable ~run |
| 142 | `VALIBOT-015` | [src/server/features/skill-sheet/commands/update-skill-experience.ts:11](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/commands/update-skill-experience.ts#L11) | Cannot verify valibot#nullable ~run |
| 143 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:13](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L13) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:14](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L14) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:15](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L15) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:26](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L26) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:27](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L27) | Cannot verify valibot#optional ~run |
| 148 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:28](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L28) | Cannot verify valibot#array ~run |
| 149 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:31](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L31) | Cannot verify valibot#array ~run |
| 150 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:34](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L34) | Cannot verify valibot#array ~run |
| 151 | `VALIBOT-015` | [src/server/features/skill-sheet/import-json.schema.ts:34](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/import-json.schema.ts#L34) | Cannot verify valibot#optional ~run |
| 152 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:34](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L34) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:38](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L38) | Cannot verify valibot#nullable ~run |
| 154 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:43](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L43) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:48](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L48) | Cannot verify valibot#nullable ~run |
| 156 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:56](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L56) | Cannot verify valibot#nullable ~run |
| 157 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:69](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L69) | Cannot verify valibot#optional ~run |
| 158 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:71](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L71) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:72](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L72) | Cannot verify valibot#optional ~run |
| 160 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:75](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L75) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:87](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L87) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:89](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L89) | Cannot verify valibot#array ~run |
| 163 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:94](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L94) | Cannot verify valibot#array ~run |
| 164 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:94](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L94) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:96](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L96) | Cannot verify valibot#array ~run |
| 166 | `VALIBOT-015` | [src/server/features/skill-sheet/profile.schema.ts:96](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/server/features/skill-sheet/profile.schema.ts#L96) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/shared/features/work-report/holiday.schema.ts:22](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/holiday.schema.ts#L22) | Cannot verify valibot#record ~run |
| 168 | `VALIBOT-015` | [src/shared/features/work-report/report.schema.ts:113](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L113) | Cannot verify valibot#nullable ~run |
| 169 | `VALIBOT-015` | [src/shared/features/work-report/report.schema.ts:114](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L114) | Cannot verify valibot#nullable ~run |
| 170 | `VALIBOT-015` | [src/shared/features/work-report/report.schema.ts:128](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L128) | Cannot verify valibot#nullable ~run |
| 171 | `VALIBOT-015` | [src/shared/features/work-report/report.schema.ts:129](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/src/shared/features/work-report/report.schema.ts#L129) | Cannot verify valibot#nullable ~run |
| 172 | `VITE-REACT-002` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 173 | `VITE-REACT-002` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 174 | `VITE-REACT-003` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 175 | `VITE-REACT-003` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 176 | `VITE-REACT-004` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 177 | `VITE-REACT-004` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 178 | `VITE-REACT-005` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 179 | `VITE-REACT-005` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 180 | `VITE-REACT-006` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 181 | `VITE-REACT-006` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 182 | `VITE-REACT-007` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |
| 183 | `VITE-REACT-007` | [vite.config.ts:21](https://github.com/tkc310/yorozuya/blob/ff0abc81d65add16fa0c231d005c58fd7f6132ea/vite.config.ts#L21) | A condition decides whether @vitejs/plugin-react#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 56 | 156 | 0 |
| `@tanstack/react-query` | 5.104.3 | 0 | 37 | 8 | 0 |
| `@tanstack/react-router` | 1.170.45 | 0 | 31 | 7 | 0 |
| `react` | 19.3.1 | 0 | 23 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 15 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 11 | 0 | 2 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 0 | 12 | 0 |
| `@testing-library/user-event` | 14.6.14 | 0 | 4 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 1 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **179** | **183** | **2** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 15 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 2 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 4 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 4 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 23 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 45 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 45 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 18 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 4 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 7 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 37 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 27 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `zustand` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ark-ui/react`, `@pandacss/dev`, `@pandacss/preset-base`, `@playwright/test`, `@storybook/react-vite`, `@tanstack/react-start`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `@typescript/typescript6`, `drizzle-kit`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `happy-dom`, `lefthook`, `neverthrow`, `postcss`, `storybook`, `typescript`, `uqr`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tkc310/yorozuya.git
cd yorozuya
git checkout ff0abc81d65add16fa0c231d005c58fd7f6132ea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
