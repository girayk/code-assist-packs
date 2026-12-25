# Arize-ai/phoenix

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) |
| Commit | [`5e150a6`](https://github.com/Arize-ai/phoenix/tree/5e150a675f01d6d7b394a3128dac25ff43ad7145) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5,077 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,275 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 6,098 | The code follows the rule |
| Open | 137 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 39 | The rule does not concern this place or the installed version |
| **Total** | **6,275** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Arize-ai__phoenix.csv.gz](Arize-ai__phoenix.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `AI-SDK-006`, 1 place

| | |
|---|---|
| Rule | `AI-SDK-006` ([source](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267)) |
| Severity | Warning |
| Library | `ai` 7.0.152 |
| Review | Confirmed by reading the code |

**Problem.** Every core ai entry point is an async function returning a Promise (generateText: generate-text.ts lines 258-267 returns Promise&lt;GenerateTextResult>; convertToModelMessages and validateUIMessages are async too, and generateObject/generateImage/generateSpeech/transcribe/embed/embedMany/rerank follow the same shape). An un-awaited call yields a Promise instead of results and moves provider errors outside try/catch.

**Fix.** await the call (or return/chain the Promise) and read result.text / result.output / result.embeddings after the await; keep the await inside the try/catch that handles the failure.

<details>
<summary>The place</summary>

- [js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts:312](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts#L312)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 104 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 1 | Another function builds it. |
| **Total** | **137** | |

<details>
<summary>All 137 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [js/app/src/pages/chat/useDirectChat.ts:147](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/chat/useDirectChat.ts#L147) | Cannot verify ai#streamText prompt, messages |
| 2 | `AI-SDK-009` | [js/packages/phoenix-client/examples/apply\_prompt\_vercel.ts:72](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/examples/apply_prompt_vercel.ts#L72) | Cannot verify ai#generateText prompt, messages |
| 3 | `AI-SDK-009` | [js/packages/phoenix-client/examples/apply\_prompt\_vercel.ts:83](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/examples/apply_prompt_vercel.ts#L83) | A condition decides whether ai#generateObject runs |
| 4 | `AI-SDK-009` | [js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts:307](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts#L307) | Cannot verify ai#streamText prompt, messages |
| 5 | `AI-SDK-009` | [js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts:312](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/test/prompts/sdks/toAI.test.ts#L312) | Cannot verify ai#generateText prompt, messages |
| 6 | `AI-SDK-009` | [js/packages/phoenix-evals/src/llm/generateClassification.ts:52](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-evals/src/llm/generateClassification.ts#L52) | Cannot verify ai#generateObject prompt, messages |
| 7 | `AI-SDK-009` | [js/packages/phoenix-evals/src/llm/generateClassifications.ts:90](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-evals/src/llm/generateClassifications.ts#L90) | Cannot verify ai#generateObject prompt, messages |
| 8 | `DATEFNS-010` | [js/app/src/pages/settings/usage/usageTimeRange.ts:72](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/usage/usageTimeRange.ts#L72) | Unresolved argument of date-fns#addDays |
| 9 | `DATEFNS-010` | [js/app/src/pages/settings/usage/usageTimeRange.ts:75](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/usage/usageTimeRange.ts#L75) | Unresolved argument of date-fns#addDays |
| 10 | `DATEFNS-015` | [js/app/src/pages/project/evaluators/projectEvaluatorFormat.ts:50](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/evaluators/projectEvaluatorFormat.ts#L50) | A condition decides whether date-fns#formatDistanceToNow runs |
| 11 | `OPENAI-002` | [js/packages/phoenix-client/examples/vitest/sql.eval.ts:31](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/examples/vitest/sql.eval.ts#L31) | Unresolved argument of openai#default |
| 12 | `OPENAI-003` | [js/packages/phoenix-client/examples/vitest/sql.eval.ts:31](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/examples/vitest/sql.eval.ts#L31) | Cannot verify openai#default httpAgent |
| 13 | `OPENAPI-FETCH-005` | [js/packages/phoenix-client/src/client.ts:121](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/client.ts#L121) | Cannot verify openapi-fetch#default fetch |
| 14 | `OPENAPI-FETCH-006` | [js/packages/phoenix-client/src/client.ts:121](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/client.ts#L121) | Cannot verify openapi-fetch#default bodySerializer |
| 15 | `OPENAPI-FETCH-007` | [js/packages/phoenix-client/src/client.ts:121](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/client.ts#L121) | Cannot verify openapi-fetch#default querySerializer |
| 16 | `OPENAPI-FETCH-008` | [js/packages/phoenix-client/src/client.ts:121](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/client.ts#L121) | Unresolved argument of openapi-fetch#default |
| 17 | `REACT-001` | [js/app/src/components/chart/InteractiveLegend.tsx:369](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/chart/InteractiveLegend.tsx#L369) | A condition decides whether react#createElement runs |
| 18 | `REACT-002` | [js/app/src/components/chart/InteractiveLegend.tsx:292](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/chart/InteractiveLegend.tsx#L292) | A condition decides whether react#cloneElement runs |
| 19 | `REACT-002` | [js/app/src/components/chart/InteractiveLegend.tsx:367](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/chart/InteractiveLegend.tsx#L367) | A condition decides whether react#cloneElement runs |
| 20 | `REACT-005` | [js/app/src/components/ai/attachment/AttachmentsContext.tsx:15](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/ai/attachment/AttachmentsContext.tsx#L15) | Unresolved argument of react#useContext |
| 21 | `REACT-005` | [js/app/src/contexts/QueryRetentionContext.tsx:44](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/contexts/QueryRetentionContext.tsx#L44) | Unresolved argument of react#useContext |
| 22 | `REACT-005` | [js/app/src/pages/trace/SpanDetails.tsx:325](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/trace/SpanDetails.tsx#L325) | Unresolved argument of react#useContext |
| 23 | `REACT-005` | [js/app/stories/utils/HeldOpenMenu.tsx:142](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/stories/utils/HeldOpenMenu.tsx#L142) | Unresolved argument of react#useContext |
| 24 | `REACT-006` | [js/app/src/components/nav/NavBreadcrumb.tsx:71](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/nav/NavBreadcrumb.tsx#L71) | A condition decides whether react#use runs |
| 25 | `REACT-006` | [js/app/src/components/nav/NavTitle.tsx:33](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/nav/NavTitle.tsx#L33) | A condition decides whether react#use runs |
| 26 | `REACT-006` | [js/app/src/pages/project/\_\_tests\_\_/SpansTableAsideTotals.test.tsx:152](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/__tests__/SpansTableAsideTotals.test.tsx#L152) | A condition decides whether react#use runs |
| 27 | `REACT-009` | [js/app/src/components/filter/DSLFilterConditionField.tsx:824](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/filter/DSLFilterConditionField.tsx#L824) | A condition decides whether react#startTransition runs |
| 28 | `REACT-009` | [js/app/src/components/filter/DSLFilterConditionField.tsx:863](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/filter/DSLFilterConditionField.tsx#L863) | A condition decides whether react#startTransition runs |
| 29 | `REACT-009` | [js/app/src/components/trace/AnnotationConfigList.tsx:279](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/AnnotationConfigList.tsx#L279) | A condition decides whether react#startTransition runs |
| 30 | `REACT-009` | [js/app/src/components/trace/SessionAnnotationsEditor.tsx:236](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SessionAnnotationsEditor.tsx#L236) | A condition decides whether react#startTransition runs |
| 31 | `REACT-009` | [js/app/src/components/trace/SessionAnnotationsEditor.tsx:554](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SessionAnnotationsEditor.tsx#L554) | A condition decides whether react#startTransition runs |
| 32 | `REACT-009` | [js/app/src/components/trace/SpanAnnotationsEditor.tsx:271](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SpanAnnotationsEditor.tsx#L271) | A condition decides whether react#startTransition runs |
| 33 | `REACT-009` | [js/app/src/components/trace/SpanAnnotationsEditor.tsx:621](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SpanAnnotationsEditor.tsx#L621) | A condition decides whether react#startTransition runs |
| 34 | `REACT-009` | [js/app/src/pages/experiment/ExampleDetailsPaginator.tsx:45](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/experiment/ExampleDetailsPaginator.tsx#L45) | A condition decides whether react#startTransition runs |
| 35 | `REACT-009` | [js/app/src/pages/experiment/ExampleDetailsPaginator.tsx:52](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/experiment/ExampleDetailsPaginator.tsx#L52) | A condition decides whether react#startTransition runs |
| 36 | `REACT-009` | [js/app/src/pages/profile/AuthorizedApplicationsCard.tsx:385](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/profile/AuthorizedApplicationsCard.tsx#L385) | A condition decides whether react#startTransition runs |
| 37 | `REACT-013` | [js/app/src/components/evaluators/testBench/useEvaluatorPreviewRuns.ts:271](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/testBench/useEvaluatorPreviewRuns.ts#L271) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-022` | [js/app/src/components/evaluators/DatasetEvaluatorTestBench.tsx:470](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/DatasetEvaluatorTestBench.tsx#L470) | Unresolved argument of react#useEffectEvent |
| 39 | `REACT-022` | [js/app/src/hooks/useOnTimestampAdvance.ts:36](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/hooks/useOnTimestampAdvance.ts#L36) | Unresolved argument of react#useEffectEvent |
| 40 | `REACT-022` | [js/app/src/pages/trace/SessionTurnPreviewTooltip.tsx:334](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/trace/SessionTurnPreviewTooltip.tsx#L334) | Unresolved argument of react#useEffectEvent |
| 41 | `REACT-DOM-003` | [js/app/.storybook/preview.tsx:458](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/.storybook/preview.tsx#L458) | Unresolved argument of react-dom#createPortal |
| 42 | `REACT-DOM-003` | [js/app/src/components/agent/SkillPromptInput.tsx:339](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/agent/SkillPromptInput.tsx#L339) | A condition decides whether react-dom#createPortal runs |
| 43 | `REACT-DOM-003` | [js/app/src/components/core/overlay/Drawer.tsx:483](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/core/overlay/Drawer.tsx#L483) | A condition decides whether react-dom#createPortal runs |
| 44 | `REACT-DOM-003` | [js/app/src/components/nav/TopNavActions.tsx:77](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/nav/TopNavActions.tsx#L77) | A condition decides whether react-dom#createPortal runs |
| 45 | `REACT-DOM-003` | [js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx:356](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx#L356) | A condition decides whether react-dom#createPortal runs |
| 46 | `REACT-DOM-003` | [js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx:359](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx#L359) | A condition decides whether react-dom#createPortal runs |
| 47 | `REACT-DOM-003` | [js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx:370](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/workspace/PlaygroundWorkspace.tsx#L370) | A condition decides whether react-dom#createPortal runs |
| 48 | `REACT-DOM-003` | [js/app/src/pages/playground/workspace/\_\_tests\_\_/PlaygroundWorkspace.test.tsx:265](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/workspace/__tests__/PlaygroundWorkspace.test.tsx#L265) | Unresolved argument of react-dom#createPortal |
| 49 | `REACT-ROUTER-005` | [js/app/src/Routes.tsx:1781](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/Routes.tsx#L1781) | Unresolved argument of react-router#createBrowserRouter |
| 50 | `REACT-ROUTER-008` | [js/app/src/pages/playground/playgroundPageLoader.ts:247](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/playgroundPageLoader.ts#L247) | A condition decides whether react-router#redirect runs |
| 51 | `REACT-ROUTER-008` | [js/app/src/pages/project/evaluators/projectEvaluatorsLoader.ts:159](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/evaluators/projectEvaluatorsLoader.ts#L159) | A condition decides whether react-router#replace runs |
| 52 | `REACT-ROUTER-008` | [js/app/src/pages/prompt/promptVersionsLoader.tsx:52](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/prompt/promptVersionsLoader.tsx#L52) | Unresolved argument of react-router#redirect |
| 53 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/datasetVersionsRedirectLoader.ts:14](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/datasetVersionsRedirectLoader.ts#L14) | Unresolved argument of react-router#redirect |
| 54 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/exampleRedirectLoader.ts:38](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/exampleRedirectLoader.ts#L38) | A condition decides whether react-router#redirect runs |
| 55 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/projectRedirectLoader.ts:32](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/projectRedirectLoader.ts#L32) | A condition decides whether react-router#redirect runs |
| 56 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/promptTagRedirectLoader.ts:65](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/promptTagRedirectLoader.ts#L65) | Unresolved argument of react-router#redirect |
| 57 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/sessionRedirectLoader.ts:36](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/sessionRedirectLoader.ts#L36) | A condition decides whether react-router#redirect runs |
| 58 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/spanRedirectLoader.ts:42](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/spanRedirectLoader.ts#L42) | A condition decides whether react-router#redirect runs |
| 59 | `REACT-ROUTER-008` | [js/app/src/pages/redirects/traceRedirectLoader.ts:38](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/redirects/traceRedirectLoader.ts#L38) | A condition decides whether react-router#redirect runs |
| 60 | `REACT-ROUTER-010` | [js/app/src/Routes.tsx:1809](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/Routes.tsx#L1809) | Cannot verify react-router/dom#RouterProvider router |
| 61 | `REACT-ROUTER-010` | [js/app/src/hooks/\_\_tests\_\_/useFilterSearchParam.test.tsx:49](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/hooks/__tests__/useFilterSearchParam.test.tsx#L49) | Cannot verify react-router#RouterProvider router |
| 62 | `REACT-ROUTER-010` | [js/app/src/pages/datasets/\_\_tests\_\_/CreateDatasetButton.test.tsx:63](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/datasets/__tests__/CreateDatasetButton.test.tsx#L63) | Cannot verify react-router#RouterProvider router |
| 63 | `REACT-ROUTER-010` | [js/app/src/pages/profile/\_\_tests\_\_/ProfilePage.test.tsx:90](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/profile/__tests__/ProfilePage.test.tsx#L90) | Cannot verify react-router/dom#RouterProvider router |
| 64 | `REACT-ROUTER-014` | [js/app/src/pages/prompt/usePromptIdLoader.tsx:25](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/prompt/usePromptIdLoader.tsx#L25) | Unresolved argument of react-router#useRouteLoaderData |
| 65 | `RHF-009` | [js/app/src/pages/decisions/CloneDecisionDialog.tsx:56](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/decisions/CloneDecisionDialog.tsx#L56) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 66 | `RHF-009` | [js/app/src/pages/prompt/ClonePromptDialog.tsx:62](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/prompt/ClonePromptDialog.tsx#L62) | Cannot verify react-hook-form#useForm disabled, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive |
| 67 | `RHF-010` | [js/app/src/components/annotation/AnnotationConfigDialog.tsx:366](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/annotation/AnnotationConfigDialog.tsx#L366) | Cannot verify react-hook-form#Controller name |
| 68 | `RHF-010` | [js/app/src/components/annotation/AnnotationConfigDialog.tsx:408](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/annotation/AnnotationConfigDialog.tsx#L408) | Cannot verify react-hook-form#Controller name |
| 69 | `RHF-010` | [js/app/src/components/evaluators/BuiltInEvaluatorSettingSwitch.tsx:26](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/BuiltInEvaluatorSettingSwitch.tsx#L26) | Cannot verify react-hook-form#Controller name |
| 70 | `RHF-010` | [js/app/src/components/evaluators/EvaluatorCategoricalChoiceConfig.tsx:163](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/EvaluatorCategoricalChoiceConfig.tsx#L163) | Cannot verify react-hook-form#Controller name |
| 71 | `RHF-010` | [js/app/src/components/evaluators/EvaluatorCategoricalChoiceConfig.tsx:187](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/EvaluatorCategoricalChoiceConfig.tsx#L187) | Cannot verify react-hook-form#Controller name |
| 72 | `RHF-010` | [js/app/src/components/evaluators/SwitchableEvaluatorInput.tsx:268](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/SwitchableEvaluatorInput.tsx#L268) | Cannot verify react-hook-form#Controller name |
| 73 | `RHF-010` | [js/app/src/components/evaluators/SwitchableEvaluatorInput.tsx:398](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/SwitchableEvaluatorInput.tsx#L398) | Cannot verify react-hook-form#Controller name |
| 74 | `RHF-010` | [js/app/src/components/generative/ProviderBrowserCredentialsPanel.tsx:141](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/generative/ProviderBrowserCredentialsPanel.tsx#L141) | Cannot verify react-hook-form#Controller name |
| 75 | `RHF-010` | [js/app/src/components/generative/ProviderServerCredentialsPanel.tsx:272](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/generative/ProviderServerCredentialsPanel.tsx#L272) | Cannot verify react-hook-form#Controller name |
| 76 | `RHF-010` | [js/app/src/components/playground/model/InvocationParametersFormFields.tsx:117](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/playground/model/InvocationParametersFormFields.tsx#L117) | Cannot verify react-hook-form#Controller name |
| 77 | `RHF-010` | [js/app/src/components/playground/model/InvocationParametersFormFields.tsx:164](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/playground/model/InvocationParametersFormFields.tsx#L164) | Cannot verify react-hook-form#Controller name |
| 78 | `RHF-010` | [js/app/src/components/playground/model/InvocationParametersFormFields.tsx:200](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/playground/model/InvocationParametersFormFields.tsx#L200) | Cannot verify react-hook-form#Controller name |
| 79 | `RHF-010` | [js/app/src/components/trace/SpanAnnotationInput.tsx:41](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SpanAnnotationInput.tsx#L41) | Cannot verify react-hook-form#Controller name |
| 80 | `RHF-010` | [js/app/src/components/trace/SpanAnnotationInput.tsx:91](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SpanAnnotationInput.tsx#L91) | Cannot verify react-hook-form#Controller name |
| 81 | `RHF-010` | [js/app/src/components/trace/SpanAnnotationInput.tsx:122](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/trace/SpanAnnotationInput.tsx#L122) | Cannot verify react-hook-form#Controller name |
| 82 | `RHF-010` | [js/app/src/pages/settings/ModelTokenCostControlTable.tsx:135](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ModelTokenCostControlTable.tsx#L135) | Cannot verify react-hook-form#Controller name |
| 83 | `RHF-010` | [js/app/src/pages/settings/ModelTokenCostControlTable.tsx:172](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ModelTokenCostControlTable.tsx#L172) | Cannot verify react-hook-form#Controller name |
| 84 | `RHF-010` | [js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx:794](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx#L794) | Cannot verify react-hook-form#Controller name |
| 85 | `RHF-010` | [js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx:876](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx#L876) | Cannot verify react-hook-form#Controller name |
| 86 | `RHF-010` | [js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx:925](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/sandboxes/SandboxConfigDialog.tsx#L925) | Cannot verify react-hook-form#Controller name |
| 87 | `RHF-010` | [js/app/src/pages/settings/sandboxes/SandboxProviderCredentialsDialog.tsx:343](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/sandboxes/SandboxProviderCredentialsDialog.tsx#L343) | Cannot verify react-hook-form#Controller name |
| 88 | `RHF-011` | [js/app/src/pages/settings/ProviderHeadersField.tsx:65](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ProviderHeadersField.tsx#L65) | Cannot verify react-hook-form#useFieldArray name |
| 89 | `RHF-012` | [js/app/src/pages/settings/ProviderHeadersField.tsx:127](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ProviderHeadersField.tsx#L127) | Cannot verify react-hook-form#useController name |
| 90 | `RHF-012` | [js/app/src/pages/settings/ProviderHeadersField.tsx:131](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ProviderHeadersField.tsx#L131) | Cannot verify react-hook-form#useController name |
| 91 | `TQ-TABLE-002` | [js/app/src/components/code/jsonView/JSONTable.tsx:71](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/code/jsonView/JSONTable.tsx#L71) | Cannot verify @tanstack/react-table#useTable features |
| 92 | `TQ-TABLE-002` | [js/app/src/components/evaluators/testBench/EvaluatorRecordTable.tsx:108](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/evaluators/testBench/EvaluatorRecordTable.tsx#L108) | Cannot verify @tanstack/react-table#useTable features |
| 93 | `TQ-TABLE-002` | [js/app/src/components/table/ResizableTable.tsx:67](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/table/ResizableTable.tsx#L67) | Cannot verify @tanstack/react-table#useTable features |
| 94 | `TQ-TABLE-002` | [js/app/src/components/table/Table.tsx:35](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/table/Table.tsx#L35) | Cannot verify @tanstack/react-table#useTable features |
| 95 | `TQ-TABLE-002` | [js/app/src/components/versions/VersionTagsConfigCard.tsx:64](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/components/versions/VersionTagsConfigCard.tsx#L64) | Cannot verify @tanstack/react-table#useTable features |
| 96 | `TQ-TABLE-002` | [js/app/src/pages/datasets/DatasetPreview/DatasetPreviewTable.tsx:387](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/datasets/DatasetPreview/DatasetPreviewTable.tsx#L387) | Cannot verify @tanstack/react-table#useTable features |
| 97 | `TQ-TABLE-002` | [js/app/src/pages/datasets/DatasetsTable.tsx:444](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/datasets/DatasetsTable.tsx#L444) | Cannot verify @tanstack/react-table#useTable features |
| 98 | `TQ-TABLE-002` | [js/app/src/pages/datasets/RowPreview/RowPreviewTable.tsx:82](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/datasets/RowPreview/RowPreviewTable.tsx#L82) | Cannot verify @tanstack/react-table#useTable features |
| 99 | `TQ-TABLE-002` | [js/app/src/pages/decisions/DecisionsTable.tsx:445](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/decisions/DecisionsTable.tsx#L445) | Cannot verify @tanstack/react-table#useTable features |
| 100 | `TQ-TABLE-002` | [js/app/src/pages/evaluators/DatasetEvaluatorsTable.tsx:618](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/evaluators/DatasetEvaluatorsTable.tsx#L618) | Cannot verify @tanstack/react-table#useTable features |
| 101 | `TQ-TABLE-002` | [js/app/src/pages/evaluators/all/AllEvaluatorsTable.tsx:320](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/evaluators/all/AllEvaluatorsTable.tsx#L320) | Cannot verify @tanstack/react-table#useTable features |
| 102 | `TQ-TABLE-002` | [js/app/src/pages/evaluators/project-evaluators/ProjectEvaluatorsTabTable.tsx:688](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/evaluators/project-evaluators/ProjectEvaluatorsTabTable.tsx#L688) | Cannot verify @tanstack/react-table#useTable features |
| 103 | `TQ-TABLE-002` | [js/app/src/pages/example/ExampleExperimentRunsTable.tsx:231](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/example/ExampleExperimentRunsTable.tsx#L231) | Cannot verify @tanstack/react-table#useTable features |
| 104 | `TQ-TABLE-002` | [js/app/src/pages/examples/ExamplesTable.tsx:634](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/examples/ExamplesTable.tsx#L634) | Cannot verify @tanstack/react-table#useTable features |
| 105 | `TQ-TABLE-002` | [js/app/src/pages/experiment/ExperimentCompareListPage.tsx:1226](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/experiment/ExperimentCompareListPage.tsx#L1226) | Cannot verify @tanstack/react-table#useTable features |
| 106 | `TQ-TABLE-002` | [js/app/src/pages/experiment/ExperimentCompareTable.tsx:614](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/experiment/ExperimentCompareTable.tsx#L614) | Cannot verify @tanstack/react-table#useTable features |
| 107 | `TQ-TABLE-002` | [js/app/src/pages/experiments/ExperimentsTable.tsx:1008](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/experiments/ExperimentsTable.tsx#L1008) | Cannot verify @tanstack/react-table#useTable features |
| 108 | `TQ-TABLE-002` | [js/app/src/pages/playground/PlaygroundDatasetExamplesTable.tsx:1970](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/playground/PlaygroundDatasetExamplesTable.tsx#L1970) | Cannot verify @tanstack/react-table#useTable features |
| 109 | `TQ-TABLE-002` | [js/app/src/pages/project/ProjectAnnotationConfigCard.tsx:354](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/ProjectAnnotationConfigCard.tsx#L354) | Cannot verify @tanstack/react-table#useTable features |
| 110 | `TQ-TABLE-002` | [js/app/src/pages/project/SessionsTable.tsx:559](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/SessionsTable.tsx#L559) | Cannot verify @tanstack/react-table#useTable features |
| 111 | `TQ-TABLE-002` | [js/app/src/pages/project/SpansTable.tsx:967](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/SpansTable.tsx#L967) | Cannot verify @tanstack/react-table#useTable features |
| 112 | `TQ-TABLE-002` | [js/app/src/pages/project/TracesTable.tsx:1124](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/TracesTable.tsx#L1124) | Cannot verify @tanstack/react-table#useTable features |
| 113 | `TQ-TABLE-002` | [js/app/src/pages/project/evaluators/ProjectEvaluatorEvaluations.tsx:219](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/evaluators/ProjectEvaluatorEvaluations.tsx#L219) | Cannot verify @tanstack/react-table#useTable features |
| 114 | `TQ-TABLE-002` | [js/app/src/pages/project/evaluators/ProjectEvaluatorsTable.tsx:905](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/project/evaluators/ProjectEvaluatorsTable.tsx#L905) | Cannot verify @tanstack/react-table#useTable features |
| 115 | `TQ-TABLE-002` | [js/app/src/pages/projects/ProjectsPage.tsx:954](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/projects/ProjectsPage.tsx#L954) | Cannot verify @tanstack/react-table#useTable features |
| 116 | `TQ-TABLE-002` | [js/app/src/pages/prompts/PromptsTable.tsx:429](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/prompts/PromptsTable.tsx#L429) | Cannot verify @tanstack/react-table#useTable features |
| 117 | `TQ-TABLE-002` | [js/app/src/pages/settings/AnnotationConfigTable.tsx:236](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/AnnotationConfigTable.tsx#L236) | Cannot verify @tanstack/react-table#useTable features |
| 118 | `TQ-TABLE-002` | [js/app/src/pages/settings/CustomProvidersCard.tsx:190](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/CustomProvidersCard.tsx#L190) | Cannot verify @tanstack/react-table#useTable features |
| 119 | `TQ-TABLE-002` | [js/app/src/pages/settings/GenerativeProvidersCard.tsx:131](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/GenerativeProvidersCard.tsx#L131) | Cannot verify @tanstack/react-table#useTable features |
| 120 | `TQ-TABLE-002` | [js/app/src/pages/settings/ModelsTable.tsx:486](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/ModelsTable.tsx#L486) | Cannot verify @tanstack/react-table#useTable features |
| 121 | `TQ-TABLE-002` | [js/app/src/pages/settings/RetentionPoliciesTable.tsx:195](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/RetentionPoliciesTable.tsx#L195) | Cannot verify @tanstack/react-table#useTable features |
| 122 | `TQ-TABLE-002` | [js/app/src/pages/settings/SystemAPIKeysTable.tsx:159](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/SystemAPIKeysTable.tsx#L159) | Cannot verify @tanstack/react-table#useTable features |
| 123 | `TQ-TABLE-002` | [js/app/src/pages/settings/UsersTable.tsx:281](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/UsersTable.tsx#L281) | Cannot verify @tanstack/react-table#useTable features |
| 124 | `TQ-TABLE-002` | [js/app/src/pages/settings/datasets/DatasetLabelsTable.tsx:45](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/datasets/DatasetLabelsTable.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 125 | `TQ-TABLE-002` | [js/app/src/pages/settings/decisions/DecisionLabelsTable.tsx:45](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/decisions/DecisionLabelsTable.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 126 | `TQ-TABLE-002` | [js/app/src/pages/settings/prompts/PromptLabelsTable.tsx:45](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/prompts/PromptLabelsTable.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 127 | `TQ-TABLE-002` | [js/app/src/pages/settings/secrets/SecretsTable.tsx:126](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/settings/secrets/SecretsTable.tsx#L126) | Cannot verify @tanstack/react-table#useTable features |
| 128 | `TQ-TABLE-002` | [js/app/src/pages/trace/SessionAnnotationsTable.tsx:157](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/pages/trace/SessionAnnotationsTable.tsx#L157) | Cannot verify @tanstack/react-table#useTable features |
| 129 | `TQ-TABLE-002` | [js/app/stories/design-system/tables/ColumnOrdering.stories.tsx:141](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/stories/design-system/tables/ColumnOrdering.stories.tsx#L141) | Cannot verify @tanstack/react-table#useTable features |
| 130 | `TQ-TABLE-002` | [js/app/stories/design-system/tables/Table.stories.tsx:249](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/stories/design-system/tables/Table.stories.tsx#L249) | Cannot verify @tanstack/react-table#useTable features |
| 131 | `VITE-001` | [js/app/.storybook/main.ts:30](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/.storybook/main.ts#L30) | Unresolved argument of vite#mergeConfig |
| 132 | `ZOD-001` | [js/packages/phoenix-client/src/schemas/jsonSchema.ts:13](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/schemas/jsonSchema.ts#L13) | Unresolved argument of zod#default.record |
| 133 | `ZOD-015` | [js/packages/phoenix-evals/src/llm/buildLabelSchema.ts:34](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-evals/src/llm/buildLabelSchema.ts#L34) | A condition decides whether zod#z.union runs |
| 134 | `ZOD-027` | [js/packages/phoenix-evals/src/llm/generateClassifications.ts:80](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-evals/src/llm/generateClassifications.ts#L80) | Unresolved argument of zod#z.object |
| 135 | `ZOD-029` | [js/packages/phoenix-evals/src/llm/buildLabelSchema.ts:21](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-evals/src/llm/buildLabelSchema.ts#L21) | A condition decides whether zod#z.enum runs |
| 136 | `ZOD-056` | [js/packages/phoenix-client/src/schemas/jsonSchema.ts:13](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/packages/phoenix-client/src/schemas/jsonSchema.ts#L13) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |
| 137 | `ZUSTAND-004` | [js/app/src/store/playground/playgroundStore.tsx:2157](https://github.com/Arize-ai/phoenix/blob/5e150a675f01d6d7b394a3128dac25ff43ad7145/js/app/src/store/playground/playgroundStore.tsx#L2157) | Unresolved argument of zustand#create |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 2,108 | 24 | 0 |
| `zod` | 4.6.7 | 0 | 1,700 | 5 | 0 |
| `vitest` | 5.1.0 | 0 | 1,164 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 588 | 26 | 0 |
| `react-dom` | 19.3.0 | 0 | 196 | 8 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 163 | 40 | 0 |
| `zustand` | 5.1.0 | 0 | 79 | 1 | 0 |
| `ai` | 6.0.330, 7.0.152, 7.1.15 | 1 | 23 | 7 | 17 |
| `openai` | 7.77.0 | 0 | 23 | 2 | 11 |
| `react-router` | 8.5.1 | 0 | 16 | 16 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 13 | 4 | 2 |
| `@anthropic-ai/sdk` | 0.111.0, 1.20.0, 1.23.0 | 0 | 8 | 0 | 8 |
| `date-fns` | 4.4.0 | 0 | 4 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `playwright` | 1.65.0 | 0 | 4 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 3 | 1 | 0 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **6,098** | **137** | **39** |

<details>
<summary>Results by rule (104 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 6 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 1 | 9 | 0 | 9 |
| [`AI-SDK-007`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218) | 0 | 1 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 1 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 6 | 7 | 7 |
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 3 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 3 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 1 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 1 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 1 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 1 | 0 | 1 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 4 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 11 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 11 | 1 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 11 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 9 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 1 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 29 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 3 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 14 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 101 | 4 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 3 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 85 | 10 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 276 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 458 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,105 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 21 | 3 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 195 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 8 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 3 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 1 | 10 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 4 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 2 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 171 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 2 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 6 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 51 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 51 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 51 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 51 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 49 | 2 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 150 | 21 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 5 | 1 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 40 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 40 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 40 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 40 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 40 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 248 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 669 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 44 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 165 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 8 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 30 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 82 | 1 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 63 | 1 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 27 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 27 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 31 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 31 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 353 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 61 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 158 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 862 | 1 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 14 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 13 | 1 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 35 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 16 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.111.0 (rules cover 1.x), `ai` 6.0.330 (rules cover 7.x).
- **No matching code.** The rules for `hono` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@vitejs/plugin-react`, `drizzle-orm`, `express`, `fastify`, `hono`, `jose`, `openai`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 226 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/amazon-bedrock`, `@ai-sdk/anthropic`, `@ai-sdk/azure`, `@ai-sdk/google`, `@ai-sdk/google-vertex`, `@ai-sdk/mcp`, `@ai-sdk/mistral`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/otel`, `@ai-sdk/react`, `@ai-sdk/typesafe-ai`, `@anthropic-ai/claude-agent-sdk`, `@apollo/client`, `@arizeai/openinference-core`, `@arizeai/openinference-instrumentation-anthropic`, `@arizeai/openinference-instrumentation-bedrock`, `@arizeai/openinference-instrumentation-bedrock-agent-runtime`, `@arizeai/openinference-instrumentation-beeai`, `@arizeai/openinference-instrumentation-claude-agent-sdk`, `@arizeai/openinference-instrumentation-langchain`, `@arizeai/openinference-instrumentation-mcp`, `@arizeai/openinference-instrumentation-openai`, `@arizeai/openinference-instrumentation-openai-agents`, `@arizeai/openinference-instrumentation-typesafe`, `@arizeai/openinference-semantic-conventions`, `@arizeai/openinference-tanstack-ai`, `@arizeai/openinference-vercel`, `@aws-sdk/client-bedrock-agent-runtime`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/credential-providers`, `@browser-ai/core`, `@changesets/cli`, `@chat-adapter/github`, `@chat-adapter/linear`, `@chat-adapter/slack`, `@chat-adapter/state-memory`, `@clack/prompts`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-python`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/lint`, `@codemirror/state`, `@codemirror/view`, `@dnd-kit/abstract`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@electric-sql/pglite`, `@emotion/react`, `@eslint/js`, `@faker-js/faker`, `@fastify/cors`, `@fastify/formbody`, `@fastify/static`, `@figma/code-connect`, `@google/genai`, `@hono/node-server`, `@hookform/resolvers`, `@internationalized/date`, `@json-render/core`, `@json-render/react`, `@langchain/anthropic`, `@langchain/core`, `@langchain/openai`, `@lezer/generator`, `@lezer/highlight`, `@lezer/lr`, `@mastra/arize`, `@mastra/client-js`, `@mastra/core`, `@mastra/evals`, `@mastra/libsql`, `@mastra/loggers`, `@mastra/memory`, `@mastra/observability`, `@modelcontextprotocol/sdk`, `@mswjs/source`, `@openai/agents`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/instrumentation`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace`, `@paper-design/shaders`, `@paper-design/shaders-react`, `@pierre/diffs`, `@pierre/theme`, `@playwright/test`, `@react-aria/utils`, `@scalekit-sdk/node`, `@storybook/addon-designs`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react`, `@storybook/react-vite`, `@streamdown/code`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/ai`, `@tanstack/ai-openai`, `@tanstack/react-virtual`, `@ts-safeql/eslint-plugin`, `@types/async`, `@types/better-sqlite3`, `@types/bun`, `@types/cross-spawn`, `@types/d3-format`, `@types/d3-scale-chromatic`, `@types/d3-time-format`, `@types/express`, `@types/json-schema`, `@types/lodash`, `@types/mailparser`, `@types/mustache`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-relay`, `@types/relay-runtime`, `@types/relay-test-utils`, `@types/smtp-server`, `@types/ws`, `@typesafe-ai/sdk`, `@uiw/codemirror-themes`, `@uiw/react-codemirror`, `@vercel/otel`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `async`, `autoevals`, `autoprefixer`, `babel-plugin-relay`, `beeai-framework`, `better-sqlite3`, `chat`, `clsx`, `codemirror-json-schema`, `commander`, `copy-to-clipboard`, `cpy-cli`, `cron-parser`, `cronstrue`, `cross-spawn`, `d3-format`, `d3-scale-chromatic`, `dbmate`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-react-hooks`, `eve`, `globals`, `ignore`, `ink`, `ink-testing-library`, `jest`, `jsdom`, `json-schema-faker`, `jsonpath-plus`, `langchain`, `lodash`, `lucide-react`, `mailparser`, `marked`, `marked-terminal`, `mastra`, `motion`, `msw`, `mustache`, `nock`, `normalize.css`, `only-allow`, `openapi-msw`, `openapi-typescript`, `oxc-transform-react`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `pino-pretty`, `pkg-pr-new`, `polished`, `postcss`, `react-aria`, `react-aria-components`, `react-devtools-cdt-mcp`, `react-error-boundary`, `react-hotkeys-hook`, `react-relay`, `react-resizable`, `react-resizable-panels`, `react-stately`, `recharts`, `relay-compiler`, `relay-runtime`, `relay-test-utils`, `rimraf`, `rollup-plugin-visualizer`, `shade`, `sharp`, `smtp-server`, `storybook`, `streamdown`, `tiny-invariant`, `ts-node`, `ts-plugin-sort-import-suggestions`, `tsc-alias`, `tsx`, `typedoc`, `typescript`, `typescript-eslint`, `use-deep-compare-effect`, `use-stick-to-bottom`, `use-zustand`, `vite-plugin-react-fallback-throttle`, `vite-plugin-relay`, `vitest-canvas-mock`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Arize-ai/phoenix.git
cd phoenix
git checkout 5e150a675f01d6d7b394a3128dac25ff43ad7145
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
