# MyCI8/natural-nurture-network

The scan reported no problems. 46 of the 1,744 checks stayed open.

| | |
|---|---|
| Project | [MyCI8/natural-nurture-network](https://github.com/MyCI8/natural-nurture-network) |
| Commit | [`538832b`](https://github.com/MyCI8/natural-nurture-network/tree/538832b6f8296a49de5db75cca7280c0f3a32608) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 441 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,744 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 871 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 827 | The rule does not concern this place or the installed version |
| **Total** | **1,744** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MyCI8__natural-nurture-network.csv](MyCI8__natural-nurture-network.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 46 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RHF-001` | [src/components/ui/form.tsx:37](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 2 | `RHF-010` | [src/components/ui/form.tsx:37](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller name |
| 3 | `TQ-QUERY-006` | [src/features/video/hooks/useOptimizedVideoFeed.ts:108](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/features/video/hooks/useOptimizedVideoFeed.ts#L108) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 4 | `TQ-QUERY-006` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-012` | [src/components/Navbar.tsx:14](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/Navbar.tsx#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 6 | `TQ-QUERY-012` | [src/components/guards/AuthGuard.tsx:57](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/guards/AuthGuard.tsx#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 7 | `TQ-QUERY-012` | [src/components/layout/MainSidebar.tsx:52](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/MainSidebar.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 8 | `TQ-QUERY-012` | [src/components/layout/MainSidebar.tsx:78](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/MainSidebar.tsx#L78) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-012` | [src/components/layout/RightSection.tsx:48](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/RightSection.tsx#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 10 | `TQ-QUERY-012` | [src/components/layout/RightSection.tsx:74](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/RightSection.tsx#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 11 | `TQ-QUERY-012` | [src/components/layout/TopHeader.tsx:26](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/TopHeader.tsx#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/components/layout/TopHeader.tsx:42](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/layout/TopHeader.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/components/profile/AllLikedContent.tsx:34](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllLikedContent.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/components/profile/AllLikedContent.tsx:58](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllLikedContent.tsx#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/components/profile/AllMyContent.tsx:35](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllMyContent.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [src/components/profile/AllMyContent.tsx:56](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllMyContent.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [src/components/profile/AllSavedContent.tsx:33](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllSavedContent.tsx#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [src/components/profile/AllSavedContent.tsx:56](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/AllSavedContent.tsx#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [src/components/profile/SavedRemedies.tsx:21](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/profile/SavedRemedies.tsx#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [src/components/remedies/RelatedExperts.tsx:15](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/remedies/RelatedExperts.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [src/components/remedies/create/RemedyExpertsSection.tsx:19](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/remedies/create/RemedyExpertsSection.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/components/remedies/create/RemedyExpertsSection.tsx:38](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/remedies/create/RemedyExpertsSection.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/components/remedies/create/RemedyIngredientsSection.tsx:18](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/remedies/create/RemedyIngredientsSection.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/components/settings/SettingsModal.tsx:44](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/settings/SettingsModal.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [src/components/settings/SettingsModal.tsx:61](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/settings/SettingsModal.tsx#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [src/components/video/Comments.tsx:42](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/components/video/Comments.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [src/hooks/useExpertForm.ts:64](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useExpertForm.ts#L64) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [src/hooks/useOptimizedRemedies.ts:56](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedRemedies.ts#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [src/hooks/useOptimizedRemedies.ts:85](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedRemedies.ts#L85) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [src/hooks/useUrlPreview.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useUrlPreview.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [src/hooks/useVideoPlayer.ts:14](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useVideoPlayer.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [src/hooks/useVideoPlayer.ts:37](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useVideoPlayer.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [src/pages/EditHealthConcern.tsx:35](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/EditHealthConcern.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [src/pages/EditNews.tsx:32](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/EditNews.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [src/pages/EditUser.tsx:15](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/EditUser.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/pages/ExploreDetail.tsx:136](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/ExploreDetail.tsx#L136) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/pages/IngredientDetail.tsx:15](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/IngredientDetail.tsx#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [src/pages/IngredientDetail.tsx:32](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/IngredientDetail.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [src/pages/ManageIngredients.tsx:61](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/ManageIngredients.tsx#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [src/pages/RemedyDetail.tsx:22](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/pages/RemedyDetail.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-014` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-015` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-016` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 45 | `TQ-QUERY-017` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 46 | `TQ-QUERY-019` | [src/hooks/useOptimizedQuery.ts:16](https://github.com/MyCI8/natural-nurture-network/blob/538832b6f8296a49de5db75cca7280c0f3a32608/src/hooks/useOptimizedQuery.ts#L16) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.59.16 | 0 | 848 | 44 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 682 |
| `zod` | 3.25.73 | 0 | 0 | 0 | 117 |
| `react-hook-form` | 7.53.1 | 0 | 20 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 21 |
| `@tanstack/react-table` | 8.21.2 | 0 | 0 | 0 | 5 |
| `@supabase/supabase-js` | 2.50.0 | 0 | 3 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **871** | **46** | **827** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 20 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 10 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 10 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 61 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 163 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 3 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 122 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 27 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 284 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 1 | 0 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 1 | 0 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 128 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 103 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 68 | 37 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 104 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 127 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 104 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 104 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 104 | 1 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 15 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 6 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 13 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 83 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.2 (rules cover 9.x), `date-fns` 3.6.0 (rules cover 4.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 5.4.19 (rules cover 8.x), `zod` 3.25.73 (rules cover 4.x).
- **No rule pack.** 84 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@capacitor/android`, `@capacitor/cli`, `@capacitor/core`, `@eslint/js`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@tiptap/extension-font-family`, `@tiptap/extension-image`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-window`, `@types/react-window-infinite-loader`, `@vitejs/plugin-react-swc`, `autoprefixer`, `chart.js`, `class-variance-authority`, `clsx`, `cmdk`, `dompurify`, `embla-carousel-react`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `input-otp`, `lovable-tagger`, `lucide-react`, `next-themes`, `postcss`, `react-chartjs-2`, `react-day-picker`, `react-hot-toast`, `react-image-crop`, `react-intersection-observer`, `react-resizable-panels`, `react-router-dom`, `react-virtualized-auto-sizer`, `react-window`, `react-window-infinite-loader`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`, `vaul`, `vite-bundle-visualizer`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MyCI8/natural-nurture-network.git
cd natural-nurture-network
git checkout 538832b6f8296a49de5db75cca7280c0f3a32608
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
