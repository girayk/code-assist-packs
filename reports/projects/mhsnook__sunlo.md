# mhsnook/sunlo

The scan reported no problems. 120 of the 1,263 checks stayed open.

| | |
|---|---|
| Project | [mhsnook/sunlo](https://github.com/mhsnook/sunlo) |
| Commit | [`5b8204b`](https://github.com/mhsnook/sunlo/tree/5b8204bc5172ab9d436adfac3f6e080a52ce56e6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 553 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,263 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,116 | The code follows the rule |
| Open | 120 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **1,263** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mhsnook__sunlo.csv](mhsnook__sunlo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 112 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **120** | |

<details>
<summary>All 120 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-011` | [packages/state-atlas/lib/hammer.ts:111](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/packages/state-atlas/lib/hammer.ts#L111) | Cannot verify pg#default.Client sslnegotiation |
| 2 | `PG-011` | [packages/state-atlas/lib/hammer.ts:252](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/packages/state-atlas/lib/hammer.ts#L252) | A condition decides whether pg#default.Client runs |
| 3 | `PG-014` | [packages/state-atlas/lib/hammer.ts:111](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/packages/state-atlas/lib/hammer.ts#L111) | Cannot verify pg#default.Client ssl |
| 4 | `PG-014` | [packages/state-atlas/lib/hammer.ts:252](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/packages/state-atlas/lib/hammer.ts#L252) | A condition decides whether pg#default.Client runs |
| 5 | `REACT-002` | [src/lib/slot.tsx:18](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/lib/slot.tsx#L18) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-007` | [src/routes/\_\_root.tsx:26](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes/__root.tsx#L26) | A condition decides whether react#lazy runs |
| 7 | `REACT-DOM-003` | [src/features/coach/components/deck-stack.tsx:219](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/components/deck-stack.tsx#L219) | Unresolved argument of react-dom#createPortal |
| 8 | `SUPABASE-002` | [scenetest/config.ts:56](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/config.ts#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-002` | [scenetest/scenes/admin-mutations.spec.ts:6](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/admin-mutations.spec.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-002` | [scenetest/scenes/cards.spec.ts:21](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/cards.spec.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `SUPABASE-002` | [scenetest/scenes/feed.spec.ts:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/feed.spec.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-002` | [scenetest/scenes/password-reset.spec.ts:18](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/password-reset.spec.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-002` | [scenetest/scenes/password-reset.spec.ts:64](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/password-reset.spec.ts#L64) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-002` | [scenetest/scenes/playlist-mutations.spec.ts:6](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/playlist-mutations.spec.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [scenetest/scenes/review-stats-consistency.spec.ts:20](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/review-stats-consistency.spec.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [scenetest/support/db.ts:9](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/support/db.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-002` | [scenetest/support/session.ts:18](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/support/session.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [scripts/backfill-search-corpus.ts:63](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/backfill-search-corpus.ts#L63) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-002` | [scripts/dump-new-seeds.ts:826](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/dump-new-seeds.ts#L826) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-002` | [scripts/reclassify-phase1-duplicates.ts:201](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/reclassify-phase1-duplicates.ts#L201) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-002` | [scripts/recompute-reviews.ts:376](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/recompute-reviews.ts#L376) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-002` | [src/lib/supabase-client.ts:13](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/lib/supabase-client.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPABASE-002` | [supabase/functions/embed-corpus-row/index.ts:79](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/supabase/functions/embed-corpus-row/index.ts#L79) | Unresolved argument of @supabase/supabase-js#createClient |
| 24 | `SUPABASE-002` | [worker/supabase.ts:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/worker/supabase.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 25 | `SUPABASE-003` | [scenetest/config.ts:56](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/config.ts#L56) | Unresolved argument of @supabase/supabase-js#createClient |
| 26 | `SUPABASE-003` | [scenetest/scenes/admin-mutations.spec.ts:6](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/admin-mutations.spec.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 27 | `SUPABASE-003` | [scenetest/scenes/cards.spec.ts:21](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/cards.spec.ts#L21) | Unresolved argument of @supabase/supabase-js#createClient |
| 28 | `SUPABASE-003` | [scenetest/scenes/feed.spec.ts:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/feed.spec.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 29 | `SUPABASE-003` | [scenetest/scenes/password-reset.spec.ts:18](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/password-reset.spec.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 30 | `SUPABASE-003` | [scenetest/scenes/password-reset.spec.ts:64](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/password-reset.spec.ts#L64) | Unresolved argument of @supabase/supabase-js#createClient |
| 31 | `SUPABASE-003` | [scenetest/scenes/playlist-mutations.spec.ts:6](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/playlist-mutations.spec.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 32 | `SUPABASE-003` | [scenetest/scenes/review-stats-consistency.spec.ts:20](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/scenes/review-stats-consistency.spec.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 33 | `SUPABASE-003` | [scenetest/support/db.ts:9](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/support/db.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |
| 34 | `SUPABASE-003` | [scenetest/support/session.ts:18](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scenetest/support/session.ts#L18) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `SUPABASE-003` | [scripts/backfill-search-corpus.ts:63](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/backfill-search-corpus.ts#L63) | Unresolved argument of @supabase/supabase-js#createClient |
| 36 | `SUPABASE-003` | [scripts/dump-new-seeds.ts:826](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/dump-new-seeds.ts#L826) | Unresolved argument of @supabase/supabase-js#createClient |
| 37 | `SUPABASE-003` | [scripts/reclassify-phase1-duplicates.ts:201](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/reclassify-phase1-duplicates.ts#L201) | Unresolved argument of @supabase/supabase-js#createClient |
| 38 | `SUPABASE-003` | [scripts/recompute-reviews.ts:376](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/scripts/recompute-reviews.ts#L376) | Unresolved argument of @supabase/supabase-js#createClient |
| 39 | `SUPABASE-003` | [src/lib/supabase-client.ts:13](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/lib/supabase-client.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 40 | `SUPABASE-003` | [supabase/functions/embed-corpus-row/index.ts:79](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/supabase/functions/embed-corpus-row/index.ts#L79) | Unresolved argument of @supabase/supabase-js#createClient |
| 41 | `SUPABASE-003` | [worker/supabase.ts:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/worker/supabase.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 42 | `SUPABASE-006` | [worker/supabase.ts:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/worker/supabase.ts#L7) | Cannot verify @supabase/supabase-js#createClient schema |
| 43 | `TQ-FORM-006` | [src/components/form/form-hook.ts:12](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/form/form-hook.ts#L12) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 44 | `TQ-QUERY-006` | [src/hooks/use-semantic-search.ts:84](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/hooks/use-semantic-search.ts#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-012` | [src/features/feed/hooks.ts:50](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/feed/hooks.ts#L50) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 46 | `TQ-QUERY-012` | [src/features/feed/hooks.ts:95](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/feed/hooks.ts#L95) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 47 | `TQ-QUERY-012` | [src/features/feed/hooks.ts:137](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/feed/hooks.ts#L137) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 48 | `TQ-QUERY-012` | [src/features/feed/hooks.ts:211](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/feed/hooks.ts#L211) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 49 | `TQ-QUERY-012` | [src/features/feed/hooks.ts:261](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/feed/hooks.ts#L261) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/hooks/use-semantic-search.ts:84](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/hooks/use-semantic-search.ts#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/hooks/use-trigram-search.ts:36](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/hooks/use-trigram-search.ts#L36) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 52 | `TQ-ROUTER-004` | [src/main.tsx:26](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/main.tsx#L26) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 53 | `TQ-ROUTER-005` | [src/routes.tsx:15](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes.tsx#L15) | Cannot verify @tanstack/react-router#RouterProvider router |
| 54 | `TQ-ROUTER-009` | [src/routes/\_user/browse.$lang.tsx:76](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes/_user/browse.%24lang.tsx#L76) | A condition decides whether @tanstack/react-router#notFound runs |
| 55 | `TQ-ROUTER-009` | [src/routes/\_user/learn/$lang.tsx:60](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes/_user/learn/%24lang.tsx#L60) | A condition decides whether @tanstack/react-router#notFound runs |
| 56 | `TQ-ROUTER-009` | [src/routes/coach.$lang.tsx:7](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes/coach.%24lang.tsx#L7) | A condition decides whether @tanstack/react-router#notFound runs |
| 57 | `TQ-ROUTER-017` | [src/components/navs/app-nav.tsx:69](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/navs/app-nav.tsx#L69) | Cannot verify @tanstack/react-router#Link preload |
| 58 | `TQ-ROUTER-017` | [src/components/navs/app-nav.tsx:119](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/navs/app-nav.tsx#L119) | Cannot verify @tanstack/react-router#Link preload |
| 59 | `TQ-ROUTER-017` | [src/components/navs/one-sidebar-menu.tsx:39](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/navs/one-sidebar-menu.tsx#L39) | Cannot verify @tanstack/react-router#Link preload |
| 60 | `TQ-ROUTER-017` | [src/components/navs/right-sidebar.tsx:31](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/navs/right-sidebar.tsx#L31) | Cannot verify @tanstack/react-router#Link preload |
| 61 | `TQ-ROUTER-017` | [src/components/permalink-button.tsx:23](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/components/permalink-button.tsx#L23) | Cannot verify @tanstack/react-router#Link preload |
| 62 | `VALIBOT-006` | [src/features/coach/conversation.ts:69](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/conversation.ts#L69) | Cannot verify valibot#safeParse ~run |
| 63 | `VALIBOT-006` | [src/features/coach/conversation.ts:196](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/conversation.ts#L196) | Cannot verify valibot#safeParse ~run |
| 64 | `VALIBOT-006` | [src/features/coach/protocol.ts:41](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L41) | Cannot verify valibot#safeParse ~run |
| 65 | `VALIBOT-007` | [src/features/coach/protocol.ts:23](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L23) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [src/features/coach/protocol.ts:24](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L24) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [src/features/coach/protocol.ts:25](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L25) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [src/features/coach/protocol.ts:51](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L51) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [src/features/coach/protocol.ts:53](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L53) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [src/features/coach/protocol.ts:59](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L59) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/features/coach/protocol.ts:66](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L66) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/features/coach/protocol.ts:74](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L74) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/features/coach/protocol.ts:79](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L79) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/features/coach/protocol.ts:80](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L80) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/features/coach/protocol.ts:86](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L86) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [src/features/coach/protocol.ts:89](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L89) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [src/features/coach/protocol.ts:90](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L90) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [src/features/coach/protocol.ts:96](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L96) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [src/features/coach/protocol.ts:106](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L106) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [src/features/coach/protocol.ts:127](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L127) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-008` | [src/features/coach/protocol.ts:23](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L23) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [src/features/coach/protocol.ts:24](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L24) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [src/features/coach/protocol.ts:25](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L25) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/features/coach/protocol.ts:51](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L51) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/features/coach/protocol.ts:53](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L53) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/features/coach/protocol.ts:59](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L59) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/features/coach/protocol.ts:66](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L66) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [src/features/coach/protocol.ts:74](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L74) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [src/features/coach/protocol.ts:79](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L79) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [src/features/coach/protocol.ts:80](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L80) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [src/features/coach/protocol.ts:86](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L86) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [src/features/coach/protocol.ts:89](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L89) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [src/features/coach/protocol.ts:90](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L90) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [src/features/coach/protocol.ts:96](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L96) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [src/features/coach/protocol.ts:106](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L106) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [src/features/coach/protocol.ts:127](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L127) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-009` | [src/features/coach/protocol.ts:23](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L23) | Unresolved argument of valibot#regex |
| 98 | `VALIBOT-009` | [src/features/coach/protocol.ts:24](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L24) | Unresolved argument of valibot#regex |
| 99 | `VALIBOT-010` | [src/features/coach/protocol.ts:51](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L51) | Unresolved argument of valibot#maxLength |
| 100 | `VALIBOT-015` | [src/features/coach/protocol.ts:25](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L25) | Cannot verify valibot#nullable ~run |
| 101 | `VALIBOT-015` | [src/features/coach/protocol.ts:27](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L27) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [src/features/coach/protocol.ts:51](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L51) | Cannot verify valibot#array ~run |
| 103 | `VALIBOT-015` | [src/features/coach/protocol.ts:52](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L52) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [src/features/coach/protocol.ts:58](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L58) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/features/coach/protocol.ts:65](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L65) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [src/features/coach/protocol.ts:74](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L74) | Cannot verify valibot#array ~run |
| 107 | `VALIBOT-015` | [src/features/coach/protocol.ts:80](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L80) | Cannot verify valibot#optional ~run |
| 108 | `VALIBOT-015` | [src/features/coach/protocol.ts:82](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L82) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/features/coach/protocol.ts:83](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L83) | Cannot verify valibot#optional ~run |
| 110 | `VALIBOT-015` | [src/features/coach/protocol.ts:86](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L86) | Cannot verify valibot#array ~run |
| 111 | `VALIBOT-015` | [src/features/coach/protocol.ts:90](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L90) | Cannot verify valibot#array ~run |
| 112 | `VALIBOT-015` | [src/features/coach/protocol.ts:126](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L126) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [src/features/coach/protocol.ts:166](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L166) | Cannot verify valibot#nullable ~run |
| 114 | `VALIBOT-015` | [src/features/coach/protocol.ts:167](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L167) | Cannot verify valibot#array ~run |
| 115 | `VALIBOT-015` | [src/features/coach/protocol.ts:168](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L168) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [src/features/coach/protocol.ts:169](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L169) | Cannot verify valibot#array ~run |
| 117 | `VALIBOT-015` | [src/features/coach/protocol.ts:173](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L173) | Cannot verify valibot#array ~run |
| 118 | `VALIBOT-015` | [src/features/coach/protocol.ts:177](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/features/coach/protocol.ts#L177) | Cannot verify valibot#array ~run |
| 119 | `VITE-007` | [vite.config.ts:92](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/vite.config.ts#L92) | Unresolved argument of vite#loadEnv |
| 120 | `ZOD-056` | [src/routes/\_user/learn/$lang.requests.$id.tsx:67](https://github.com/mhsnook/sunlo/blob/5b8204bc5172ab9d436adfac3f6e080a52ce56e6/src/routes/_user/learn/%24lang.requests.%24id.tsx#L67) | A condition decides whether zod#string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 377 | 1 | 0 |
| `react` | 19.2.3 | 0 | 305 | 2 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 218 | 10 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 106 | 8 | 0 |
| `valibot` | 1.5.0 | 0 | 35 | 57 | 0 |
| `@supabase/supabase-js` | 2.106.0 | 0 | 17 | 35 | 0 |
| `pg` | 8.23.1 | 0 | 39 | 4 | 6 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 18 |
| `zustand` | 5.0.9 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 5 | 0 | 2 |
| `@tanstack/react-form` | 1.29.1 | 0 | 2 | 1 | 0 |
| `vite` | 8.4.2 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 1 | 0 |
| `hono` | 4.13.23 | 0 | 0 | 0 | 1 |
| `playwright` | 1.58.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,116** | **120** | **27** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 6 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 53 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 80 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 152 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 17 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 17 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 16 | 1 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 9 | 1 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 197 | 5 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 10 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 16 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 16 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 17 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 19 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 17 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 72 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 24 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 11 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 257 | 1 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.23 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@base-ui/react`, `@capacitor/android`, `@capacitor/app`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/ios`, `@capacitor/keyboard`, `@capacitor/share`, `@capacitor/splash-screen`, `@capacitor/status-bar`, `@cloudflare/vite-plugin`, `@earendil-works/pi-ai`, `@eslint/js`, `@flue/react`, `@flue/runtime`, `@flue/sdk`, `@flue/vite`, `@fontsource-variable/atkinson-hyperlegible-next`, `@fontsource/opendyslexic`, `@informalsystems/quint`, `@modelcontextprotocol/sdk`, `@prettier/plugin-oxc`, `@rolldown/plugin-babel`, `@scenetest/checks`, `@scenetest/scenes`, `@scenetest/vite-plugin`, `@tailwindcss/container-queries`, `@tailwindcss/line-clamp`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/db`, `@tanstack/intent`, `@tanstack/query-core`, `@tanstack/query-db-collection`, `@tanstack/react-db`, `@tanstack/react-query-devtools`, `@tanstack/router-devtools`, `@tanstack/router-plugin`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `agents`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `dayjs`, `dotenv`, `eslint`, `eslint-plugin-oxlint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `husky`, `lint-staged`, `lucide-react`, `oxfmt`, `oxlint`, `prettier`, `prettier-plugin-sql`, `qrcode.react`, `react-markdown`, `recharts`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `ts-fsrs`, `tsrs`, `typescript`, `typescript-eslint`, `vaul`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mhsnook/sunlo.git
cd sunlo
git checkout 5b8204bc5172ab9d436adfac3f6e080a52ce56e6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
