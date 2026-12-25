# ManuelR-T/paperplay

The scan reported no problems. 223 of the 5,058 checks stayed open.

| | |
|---|---|
| Project | [ManuelR-T/paperplay](https://github.com/ManuelR-T/paperplay), "Interactive research papers with source-linked figures and Meta AI" |
| Commit | [`1195c8d`](https://github.com/ManuelR-T/paperplay/tree/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 583 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,058 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,264 | The code follows the rule |
| Open | 223 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,571 | The rule does not concern this place or the installed version |
| **Total** | **5,058** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ManuelR-T__paperplay.csv.gz](ManuelR-T__paperplay.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 122 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 29 | Another function builds it. |
| The call cannot be followed | 29 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 2 | For example, a function builds the configuration. |
| **Total** | **223** | |

<details>
<summary>All 223 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [components/extraction-evidence.tsx:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/extraction-evidence.tsx#L20) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:125](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L125) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:132](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L132) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:152](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L152) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:165](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L165) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:184](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L184) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [components/widgets/concept-layout.ts:221](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L221) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [components/widgets/custom-scene.tsx:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/custom-scene.tsx#L7) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [components/widgets/graph-visual.tsx:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/graph-visual.tsx#L15) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [components/widgets/math-expression.tsx:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/math-expression.tsx#L5) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [components/widgets/math-expression.tsx:27](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/math-expression.tsx#L27) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [components/widgets/number-field.tsx:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/number-field.tsx#L6) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [components/widgets/widget-charts.tsx:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L10) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [components/widgets/widget-charts.tsx:26](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L26) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [components/widgets/widget-charts.tsx:64](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L64) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [components/widgets/widget-charts.tsx:73](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L73) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [components/widgets/widget-charts.tsx:77](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L77) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [components/widgets/widget-timeline.tsx:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-timeline.tsx#L7) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [components/widgets/widget-view.tsx:34](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-view.tsx#L34) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [lib/artifacts/generation-check.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/artifacts/generation-check.ts#L20) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [lib/discrete/solver.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/discrete/solver.ts#L5) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [lib/dynamics/solver.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/dynamics/solver.ts#L7) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L5) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:13](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L13) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:14](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L14) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L15) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:16](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L16) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L17) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L20) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:21](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L21) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [lib/extraction/corrections.ts:24](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L24) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [lib/extraction/pdf.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L4) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [lib/extraction/pdf.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L9) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [lib/extraction/pdf.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L11) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [lib/extraction/pdf.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L17) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [lib/extraction/storage.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/storage.ts#L4) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [lib/fields/solver.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/fields/solver.ts#L5) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [lib/import/arxiv-client.ts:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/arxiv-client.ts#L8) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [lib/import/arxiv-client.ts:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/arxiv-client.ts#L25) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [lib/import/pdf-core.ts:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/pdf-core.ts#L10) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [lib/import/pdf.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/pdf.ts#L6) | Conditional module reachability |
| 42 | `NEXT-ACTION-001` | [lib/import/reconstruct.ts:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/reconstruct.ts#L8) | Conditional module reachability |
| 43 | `NEXT-ACTION-001` | [lib/reading/study-pack.ts:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L10) | Conditional module reachability |
| 44 | `NEXT-ACTION-001` | [lib/reading/study-pack.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L11) | Conditional module reachability |
| 45 | `NEXT-ACTION-001` | [lib/reading/study-pack.ts:37](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L37) | Conditional module reachability |
| 46 | `NEXT-ACTION-001` | [lib/stochastic/pcg32.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L9) | Conditional module reachability |
| 47 | `NEXT-ACTION-001` | [lib/stochastic/pcg32.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L9) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [lib/stochastic/pcg32.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L11) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [lib/stochastic/pcg32.ts:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L15) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [lib/stochastic/pcg32.ts:22](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L22) | Conditional module reachability |
| 51 | `NEXT-ACTION-001` | [lib/stochastic/solver.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/solver.ts#L7) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [lib/widgets/custom-scene-bounds.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/custom-scene-bounds.ts#L5) | Conditional module reachability |
| 53 | `NEXT-ACTION-001` | [lib/widgets/custom-scene-bounds.ts:18](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/custom-scene-bounds.ts#L18) | Conditional module reachability |
| 54 | `NEXT-ACTION-001` | [lib/widgets/interaction.ts:3](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L3) | Conditional module reachability |
| 55 | `NEXT-ACTION-001` | [lib/widgets/interaction.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L17) | Conditional module reachability |
| 56 | `NEXT-ACTION-001` | [lib/widgets/interaction.ts:27](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L27) | Conditional module reachability |
| 57 | `NEXT-ACTION-001` | [lib/widgets/interaction.ts:38](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L38) | Conditional module reachability |
| 58 | `NEXT-ACTION-001` | [lib/widgets/latest-input.ts:2](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/latest-input.ts#L2) | Conditional module reachability |
| 59 | `NEXT-ACTION-001` | [lib/widgets/worker-client.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L4) | Conditional module reachability |
| 60 | `NEXT-ACTION-001` | [lib/widgets/worker-client.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L6) | Conditional module reachability |
| 61 | `NEXT-ACTION-001` | [lib/widgets/worker-client.ts:34](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L34) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [components/extraction-evidence.tsx:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/extraction-evidence.tsx#L20) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:125](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L125) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:132](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L132) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:152](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L152) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:165](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L165) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:184](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L184) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [components/widgets/concept-layout.ts:221](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/concept-layout.ts#L221) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [components/widgets/custom-scene.tsx:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/custom-scene.tsx#L7) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [components/widgets/graph-visual.tsx:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/graph-visual.tsx#L15) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [components/widgets/math-expression.tsx:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/math-expression.tsx#L5) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [components/widgets/math-expression.tsx:27](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/math-expression.tsx#L27) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [components/widgets/number-field.tsx:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/number-field.tsx#L6) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [components/widgets/widget-charts.tsx:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L10) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [components/widgets/widget-charts.tsx:26](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L26) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [components/widgets/widget-charts.tsx:64](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L64) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [components/widgets/widget-charts.tsx:73](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L73) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [components/widgets/widget-charts.tsx:77](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-charts.tsx#L77) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [components/widgets/widget-timeline.tsx:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-timeline.tsx#L7) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [components/widgets/widget-view.tsx:34](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/widgets/widget-view.tsx#L34) | Conditional module reachability |
| 81 | `NEXT-CACHE-001` | [lib/artifacts/generation-check.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/artifacts/generation-check.ts#L20) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [lib/discrete/solver.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/discrete/solver.ts#L5) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [lib/dynamics/solver.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/dynamics/solver.ts#L7) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L5) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:13](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L13) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:14](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L14) | Conditional module reachability |
| 87 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L15) | Conditional module reachability |
| 88 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:16](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L16) | Conditional module reachability |
| 89 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L17) | Conditional module reachability |
| 90 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L20) | Conditional module reachability |
| 91 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:21](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L21) | Conditional module reachability |
| 92 | `NEXT-CACHE-001` | [lib/extraction/corrections.ts:24](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/corrections.ts#L24) | Conditional module reachability |
| 93 | `NEXT-CACHE-001` | [lib/extraction/pdf.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L4) | Conditional module reachability |
| 94 | `NEXT-CACHE-001` | [lib/extraction/pdf.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L9) | Conditional module reachability |
| 95 | `NEXT-CACHE-001` | [lib/extraction/pdf.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L11) | Conditional module reachability |
| 96 | `NEXT-CACHE-001` | [lib/extraction/pdf.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/pdf.ts#L17) | Conditional module reachability |
| 97 | `NEXT-CACHE-001` | [lib/extraction/storage.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/extraction/storage.ts#L4) | Conditional module reachability |
| 98 | `NEXT-CACHE-001` | [lib/fields/solver.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/fields/solver.ts#L5) | Conditional module reachability |
| 99 | `NEXT-CACHE-001` | [lib/import/arxiv-client.ts:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/arxiv-client.ts#L8) | Conditional module reachability |
| 100 | `NEXT-CACHE-001` | [lib/import/arxiv-client.ts:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/arxiv-client.ts#L25) | Conditional module reachability |
| 101 | `NEXT-CACHE-001` | [lib/import/pdf-core.ts:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/pdf-core.ts#L10) | Conditional module reachability |
| 102 | `NEXT-CACHE-001` | [lib/import/pdf.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/pdf.ts#L6) | Conditional module reachability |
| 103 | `NEXT-CACHE-001` | [lib/import/reconstruct.ts:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/import/reconstruct.ts#L8) | Conditional module reachability |
| 104 | `NEXT-CACHE-001` | [lib/reading/study-pack.ts:10](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L10) | Conditional module reachability |
| 105 | `NEXT-CACHE-001` | [lib/reading/study-pack.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L11) | Conditional module reachability |
| 106 | `NEXT-CACHE-001` | [lib/reading/study-pack.ts:37](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/reading/study-pack.ts#L37) | Conditional module reachability |
| 107 | `NEXT-CACHE-001` | [lib/stochastic/pcg32.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L9) | Conditional module reachability |
| 108 | `NEXT-CACHE-001` | [lib/stochastic/pcg32.ts:9](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L9) | Conditional module reachability |
| 109 | `NEXT-CACHE-001` | [lib/stochastic/pcg32.ts:11](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L11) | Conditional module reachability |
| 110 | `NEXT-CACHE-001` | [lib/stochastic/pcg32.ts:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L15) | Conditional module reachability |
| 111 | `NEXT-CACHE-001` | [lib/stochastic/pcg32.ts:22](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/pcg32.ts#L22) | Conditional module reachability |
| 112 | `NEXT-CACHE-001` | [lib/stochastic/solver.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/stochastic/solver.ts#L7) | Conditional module reachability |
| 113 | `NEXT-CACHE-001` | [lib/widgets/custom-scene-bounds.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/custom-scene-bounds.ts#L5) | Conditional module reachability |
| 114 | `NEXT-CACHE-001` | [lib/widgets/custom-scene-bounds.ts:18](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/custom-scene-bounds.ts#L18) | Conditional module reachability |
| 115 | `NEXT-CACHE-001` | [lib/widgets/interaction.ts:3](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L3) | Conditional module reachability |
| 116 | `NEXT-CACHE-001` | [lib/widgets/interaction.ts:17](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L17) | Conditional module reachability |
| 117 | `NEXT-CACHE-001` | [lib/widgets/interaction.ts:27](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L27) | Conditional module reachability |
| 118 | `NEXT-CACHE-001` | [lib/widgets/interaction.ts:38](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/interaction.ts#L38) | Conditional module reachability |
| 119 | `NEXT-CACHE-001` | [lib/widgets/latest-input.ts:2](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/latest-input.ts#L2) | Conditional module reachability |
| 120 | `NEXT-CACHE-001` | [lib/widgets/worker-client.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L4) | Conditional module reachability |
| 121 | `NEXT-CACHE-001` | [lib/widgets/worker-client.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L6) | Conditional module reachability |
| 122 | `NEXT-CACHE-001` | [lib/widgets/worker-client.ts:34](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/widgets/worker-client.ts#L34) | Conditional module reachability |
| 123 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/next.config.ts#L1) | Unresolved configuration combination |
| 124 | `NEXT-HANDLER-001` | [app/api/adoption-policy/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/adoption-policy/route.ts#L4) | Unresolved result for GET |
| 125 | `NEXT-HANDLER-001` | [app/api/analysis/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/cancel/route.ts#L4) | Unresolved result for POST |
| 126 | `NEXT-HANDLER-001` | [app/api/analysis/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/start/route.ts#L4) | Unresolved result for POST |
| 127 | `NEXT-HANDLER-001` | [app/api/analysis/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/status/route.ts#L4) | Unresolved result for POST |
| 128 | `NEXT-HANDLER-001` | [app/api/artifact-generation/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/cancel/route.ts#L4) | Unresolved result for POST |
| 129 | `NEXT-HANDLER-001` | [app/api/artifact-generation/prepare/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/prepare/route.ts#L4) | Unresolved result for POST |
| 130 | `NEXT-HANDLER-001` | [app/api/artifact-generation/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/start/route.ts#L4) | Unresolved result for POST |
| 131 | `NEXT-HANDLER-001` | [app/api/artifact-generation/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/status/route.ts#L4) | Unresolved result for POST |
| 132 | `NEXT-HANDLER-001` | [app/api/arxiv/figures/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/arxiv/figures/route.ts#L4) | Unresolved result flow for GET |
| 133 | `NEXT-HANDLER-001` | [app/api/arxiv/route.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/arxiv/route.ts#L5) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [app/api/broker/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/cancel/route.ts#L4) | Unresolved result for POST |
| 135 | `NEXT-HANDLER-001` | [app/api/broker/collect/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/collect/route.ts#L4) | Unresolved result for POST |
| 136 | `NEXT-HANDLER-001` | [app/api/broker/list/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/list/route.ts#L4) | Unresolved result for POST |
| 137 | `NEXT-HANDLER-001` | [app/api/broker/prepare/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/prepare/route.ts#L4) | Unresolved result for POST |
| 138 | `NEXT-HANDLER-001` | [app/api/broker/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/start/route.ts#L4) | Unresolved result for POST |
| 139 | `NEXT-HANDLER-001` | [app/api/broker/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/status/route.ts#L4) | Unresolved result for POST |
| 140 | `NEXT-HANDLER-001` | [app/api/enrichment/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/cancel/route.ts#L4) | Unresolved result for POST |
| 141 | `NEXT-HANDLER-001` | [app/api/enrichment/session/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/session/route.ts#L4) | Unresolved result for POST |
| 142 | `NEXT-HANDLER-001` | [app/api/enrichment/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/start/route.ts#L4) | Unresolved result for POST |
| 143 | `NEXT-HANDLER-001` | [app/api/enrichment/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/status/route.ts#L4) | Unresolved result for POST |
| 144 | `NEXT-HANDLER-001` | [app/api/explore/route.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/explore/route.ts#L7) | Unresolved result flow for GET |
| 145 | `NEXT-HANDLER-001` | [app/api/health/route.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/health/route.ts#L6) | Unresolved result flow for GET |
| 146 | `NEXT-HANDLER-001` | [app/api/representation-capabilities/route.ts:2](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/representation-capabilities/route.ts#L2) | Unresolved result flow for GET |
| 147 | `NEXT-HANDLER-001` | [app/api/short-links/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/short-links/route.ts#L4) | Unresolved result flow for POST |
| 148 | `NEXT-HANDLER-001` | [app/api/short-links/route.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/short-links/route.ts#L5) | Unresolved result flow for DELETE |
| 149 | `NEXT-HANDLER-001` | [app/api/supplements/retrieve/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/supplements/retrieve/route.ts#L4) | Unresolved result for POST |
| 150 | `NEXT-HANDLER-001` | [app/api/widget-capabilities/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/widget-capabilities/route.ts#L4) | Unresolved result for GET |
| 151 | `NEXT-HANDLER-001` | [app/s/\[id\]/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/s/%5Bid%5D/route.ts#L4) | Unresolved result flow for GET |
| 152 | `NEXT-HANDLER-001` | [server/questions/service.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/server/questions/service.ts#L6) | Unresolved result flow for POST |
| 153 | `NEXT-ISR-001` | [app/api/adoption-policy/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/adoption-policy/route.ts#L4) | Unresolved invocation target |
| 154 | `NEXT-ISR-001` | [app/api/analysis/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/cancel/route.ts#L4) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [app/api/analysis/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/start/route.ts#L4) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [app/api/analysis/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/analysis/status/route.ts#L4) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [app/api/artifact-generation/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/cancel/route.ts#L4) | Unresolved invocation target |
| 158 | `NEXT-ISR-001` | [app/api/artifact-generation/prepare/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/prepare/route.ts#L4) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [app/api/artifact-generation/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/start/route.ts#L4) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [app/api/artifact-generation/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/artifact-generation/status/route.ts#L4) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [app/api/arxiv/figures/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/arxiv/figures/route.ts#L4) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [app/api/arxiv/route.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/arxiv/route.ts#L5) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [app/api/broker/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/cancel/route.ts#L4) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [app/api/broker/collect/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/collect/route.ts#L4) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [app/api/broker/list/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/list/route.ts#L4) | Unresolved invocation target |
| 166 | `NEXT-ISR-001` | [app/api/broker/prepare/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/prepare/route.ts#L4) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [app/api/broker/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/start/route.ts#L4) | Unresolved invocation target |
| 168 | `NEXT-ISR-001` | [app/api/broker/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/broker/status/route.ts#L4) | Unresolved invocation target |
| 169 | `NEXT-ISR-001` | [app/api/enrichment/cancel/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/cancel/route.ts#L4) | Unresolved invocation target |
| 170 | `NEXT-ISR-001` | [app/api/enrichment/session/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/session/route.ts#L4) | Unresolved invocation target |
| 171 | `NEXT-ISR-001` | [app/api/enrichment/start/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/start/route.ts#L4) | Unresolved invocation target |
| 172 | `NEXT-ISR-001` | [app/api/enrichment/status/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/enrichment/status/route.ts#L4) | Unresolved invocation target |
| 173 | `NEXT-ISR-001` | [app/api/explore/route.ts:7](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/explore/route.ts#L7) | Unresolved invocation target |
| 174 | `NEXT-ISR-001` | [app/api/health/route.ts:6](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/health/route.ts#L6) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [app/api/questions/route.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/questions/route.ts#L5) | Unsupported invocation path |
| 176 | `NEXT-ISR-001` | [app/api/representation-capabilities/route.ts:2](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/representation-capabilities/route.ts#L2) | Unsupported invocation path |
| 177 | `NEXT-ISR-001` | [app/api/short-links/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/short-links/route.ts#L4) | Unsupported invocation path |
| 178 | `NEXT-ISR-001` | [app/api/short-links/route.ts:5](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/short-links/route.ts#L5) | Unsupported invocation path |
| 179 | `NEXT-ISR-001` | [app/api/supplements/retrieve/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/supplements/retrieve/route.ts#L4) | Unresolved invocation target |
| 180 | `NEXT-ISR-001` | [app/api/widget-capabilities/route.ts:3](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/api/widget-capabilities/route.ts#L3) | Unresolved invocation target |
| 181 | `NEXT-ISR-001` | [app/s/\[id\]/route.ts:4](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/app/s/%5Bid%5D/route.ts#L4) | Unsupported invocation path |
| 182 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/next.config.ts#L1) | Unresolved configuration combination |
| 183 | `OPENAI-002` | [scripts/check-meta.ts:30](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L30) | A condition decides whether openai#default runs |
| 184 | `OPENAI-003` | [scripts/check-meta.ts:30](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L30) | A condition decides whether openai#default runs |
| 185 | `OPENAI-006` | [scripts/check-meta.ts:49](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L49) | A condition decides whether openai#default runs |
| 186 | `OPENAI-006` | [scripts/check-meta.ts:53](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L53) | A condition decides whether openai#default runs |
| 187 | `OPENAI-006` | [scripts/check-meta.ts:65](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L65) | A condition decides whether openai#default runs |
| 188 | `OPENAI-006` | [scripts/check-meta.ts:67](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L67) | A condition decides whether openai#default runs |
| 189 | `OPENAI-006` | [scripts/check-meta.ts:91](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L91) | A condition decides whether openai#default runs |
| 190 | `OPENAI-011` | [scripts/check-meta.ts:59](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L59) | A condition decides whether openai#default runs |
| 191 | `OPENAI-011` | [scripts/check-meta.ts:68](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/scripts/check-meta.ts#L68) | A condition decides whether openai#default runs |
| 192 | `REACT-013` | [components/dataset-study.tsx:31](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/dataset-study.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 193 | `REACT-013` | [components/discrete-view.tsx:18](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/discrete-view.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 194 | `REACT-013` | [components/execution-monitor.tsx:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/execution-monitor.tsx#L8) | Unresolved argument of react#useSyncExternalStore |
| 195 | `REACT-013` | [components/generated-figure.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/generated-figure.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 196 | `REACT-013` | [components/generated-figure.tsx:38](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/generated-figure.tsx#L38) | Unresolved argument of react#useSyncExternalStore |
| 197 | `REACT-013` | [components/physical-field-view.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/physical-field-view.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 198 | `REACT-013` | [components/physical-field-view.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/physical-field-view.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 199 | `REACT-013` | [components/use-representation-selections.ts:13](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/use-representation-selections.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 200 | `REACT-013` | [lib/use-import-controller.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/use-import-controller.ts#L20) | Unresolved argument of react#useSyncExternalStore |
| 201 | `REACT-014` | [components/dataset-study.tsx:31](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/dataset-study.tsx#L31) | Unresolved argument of react#useSyncExternalStore |
| 202 | `REACT-014` | [components/discrete-view.tsx:18](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/discrete-view.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 203 | `REACT-014` | [components/execution-monitor.tsx:8](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/execution-monitor.tsx#L8) | Unresolved argument of react#useSyncExternalStore |
| 204 | `REACT-014` | [components/generated-figure.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/generated-figure.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 205 | `REACT-014` | [components/generated-figure.tsx:38](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/generated-figure.tsx#L38) | Unresolved argument of react#useSyncExternalStore |
| 206 | `REACT-014` | [components/physical-field-view.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/physical-field-view.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 207 | `REACT-014` | [components/physical-field-view.tsx:25](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/physical-field-view.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 208 | `REACT-014` | [components/use-representation-selections.ts:13](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/use-representation-selections.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 209 | `REACT-014` | [lib/use-import-controller.ts:20](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/use-import-controller.ts#L20) | Unresolved argument of react#useSyncExternalStore |
| 210 | `REACT-DOM-003` | [components/automatic-paper-progress.tsx:49](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/automatic-paper-progress.tsx#L49) | A condition decides whether react-dom#createPortal runs |
| 211 | `REACT-DOM-003` | [components/automatic-paper-progress.tsx:50](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/automatic-paper-progress.tsx#L50) | A condition decides whether react-dom#createPortal runs |
| 212 | `REACT-DOM-003` | [components/automatic-paper.tsx:122](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/automatic-paper.tsx#L122) | A condition decides whether react-dom#createPortal runs |
| 213 | `REACT-DOM-003` | [components/inline-source-widget.tsx:15](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/inline-source-widget.tsx#L15) | A condition decides whether react-dom#createPortal runs |
| 214 | `ZOD-027` | [lib/automatic/legacy-pipeline.ts:64](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/legacy-pipeline.ts#L64) | A condition decides whether zod#z.object runs |
| 215 | `ZOD-027` | [lib/automatic/pipeline.ts:89](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/pipeline.ts#L89) | A condition decides whether zod#z.object runs |
| 216 | `ZOD-029` | [lib/automatic/legacy-pipeline.ts:64](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/legacy-pipeline.ts#L64) | A condition decides whether zod#z.enum runs |
| 217 | `ZOD-029` | [lib/automatic/pipeline.ts:89](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/pipeline.ts#L89) | A condition decides whether zod#z.enum runs |
| 218 | `ZOD-031` | [components/short-link-actions.tsx:12](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/components/short-link-actions.tsx#L12) | A condition decides whether zod#z.array runs |
| 219 | `ZOD-056` | [lib/artifacts/experiment-session.ts:118](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/artifacts/experiment-session.ts#L118) | A condition decides whether zod#z.string runs |
| 220 | `ZOD-056` | [lib/artifacts/experiment-session.ts:118](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/artifacts/experiment-session.ts#L118) | A condition decides whether zod#z.string runs |
| 221 | `ZOD-056` | [lib/artifacts/experiment-session.ts:118](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/artifacts/experiment-session.ts#L118) | A condition decides whether zod#z.string runs |
| 222 | `ZOD-056` | [lib/automatic/legacy-pipeline.ts:64](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/legacy-pipeline.ts#L64) | A condition decides whether zod#z.number runs |
| 223 | `ZOD-056` | [lib/automatic/pipeline.ts:89](https://github.com/ManuelR-T/paperplay/blob/1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05/lib/automatic/pipeline.ts#L89) | A condition decides whether zod#z.number runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 219 | 182 | 2,564 |
| `zod` | 4.6.7 | 0 | 1,580 | 10 | 0 |
| `react` | 19.2.0, 19.3.1 | 0 | 451 | 18 | 0 |
| `openai` | 7.45.0 | 0 | 12 | 9 | 7 |
| `react-dom` | 19.2.0, 19.3.1 | 0 | 2 | 4 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,264** | **223** | **2,571** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 61 | 1,241 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 32 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 61 | 1,241 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 29 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 4 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 29 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 159 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 29 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 33 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 4 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 4 | 1 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 5 | 7 |
| [`OPENAI-011`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/internal/query-request-options.ts#L49-L72) | 0 | 3 | 2 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 7 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 9 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 9 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 161 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 55 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 221 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 4 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 13 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 18 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 25 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 43 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 43 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 213 | 2 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 414 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 801 | 5 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@jitl/quickjs-singlefile-browser-release-sync`, `@next/env`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/transitions`, `@tailwindcss/postcss`, `@types/katex`, `@types/node`, `@types/react`, `@types/react-dom`, `acorn`, `axe-core`, `cheerio`, `class-variance-authority`, `clsx`, `cn`, `esbuild`, `fake-indexeddb`, `katex`, `lucide-react`, `pdfjs-dist`, `quickjs-emscripten-core`, `radix-ui`, `remotion`, `server-only`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ManuelR-T/paperplay.git
cd paperplay
git checkout 1195c8d6bd3c545ee1ac5ffd1262c74e984eaf05
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
