# CRAJKUMARSINGH/PREET_ENGLISH

The scan reported no problems. 48 of the 2,055 checks stayed open.

| | |
|---|---|
| Project | [CRAJKUMARSINGH/PREET_ENGLISH](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH), "🚀 ULTIMATE: Next-Gen AI-Powered English Learning Platform for Hindi Speakers - Merged Best Features (v2.1.0 HYBRID)" |
| Commit | [`c64e83e`](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/tree/c64e83e44333b40466fcf26b02e8e62377826da3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 899 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,055 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 796 | The code follows the rule |
| Open | 48 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,211 | The rule does not concern this place or the installed version |
| **Total** | **2,055** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CRAJKUMARSINGH__PREET_ENGLISH.csv](CRAJKUMARSINGH__PREET_ENGLISH.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 48 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **48** | |

<details>
<summary>All 48 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PASSPORT-004` | [server/auth.ts:243](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/server/auth.ts#L243) | Cannot verify passport#default.authenticate session, keepSessionInfo, failWithError, authInfo |
| 2 | `PASSPORT-005` | [server/auth.ts:243](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/server/auth.ts#L243) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |
| 3 | `RHF-001` | [client/src/components/ui/form.jsx:34](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/ui/form.jsx#L34) | Cannot verify react-hook-form#Controller render |
| 4 | `RHF-001` | [client/src/components/ui/form.tsx:39](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 5 | `RHF-010` | [client/src/components/ui/form.jsx:34](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/ui/form.jsx#L34) | Cannot verify react-hook-form#Controller name |
| 6 | `RHF-010` | [client/src/components/ui/form.tsx:39](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller name |
| 7 | `SUPABASE-002` | [client/src/lib/supabase.js:42](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/supabase.js#L42) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-002` | [client/src/lib/supabase.ts:8](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/supabase.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-003` | [client/src/lib/supabase.js:42](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/supabase.js#L42) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-003` | [client/src/lib/supabase.ts:8](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/supabase.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `TQ-QUERY-001` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Unresolved argument of @tanstack/react-query#useQuery |
| 12 | `TQ-QUERY-001` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Unresolved argument of @tanstack/react-query#useQuery |
| 13 | `TQ-QUERY-002` | [client/src/App.jsx:153](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/App.jsx#L153) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 14 | `TQ-QUERY-002` | [client/src/App.tsx:175](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/App.tsx#L175) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 15 | `TQ-QUERY-006` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-012` | [client/src/components/GlobalSearch.jsx:14](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/GlobalSearch.jsx#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [client/src/components/GlobalSearch.tsx:30](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/GlobalSearch.tsx#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [client/src/components/HindiConversation/DialoguePractice.jsx:29](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/HindiConversation/DialoguePractice.jsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [client/src/components/HindiConversation/DialoguePractice.tsx:24](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/components/HindiConversation/DialoguePractice.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [client/src/hooks/use-lessons.js:130](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/hooks/use-lessons.js#L130) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [client/src/hooks/use-lessons.ts:74](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/hooks/use-lessons.ts#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-012` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-014` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-014` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-014` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-015` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 34 | `TQ-QUERY-015` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 35 | `TQ-QUERY-015` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 36 | `TQ-QUERY-015` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 37 | `TQ-QUERY-016` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 38 | `TQ-QUERY-016` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 39 | `TQ-QUERY-016` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 40 | `TQ-QUERY-016` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 41 | `TQ-QUERY-017` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 42 | `TQ-QUERY-017` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 43 | `TQ-QUERY-017` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 44 | `TQ-QUERY-017` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 45 | `TQ-QUERY-019` | [client/src/lib/queryUtils.js:26](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L26) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 46 | `TQ-QUERY-019` | [client/src/lib/queryUtils.js:65](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.js#L65) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 47 | `TQ-QUERY-019` | [client/src/lib/queryUtils.ts:23](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L23) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 48 | `TQ-QUERY-019` | [client/src/lib/queryUtils.ts:83](https://github.com/CRAJKUMARSINGH/PREET_ENGLISH/blob/c64e83e44333b40466fcf26b02e8e62377826da3/client/src/lib/queryUtils.ts#L83) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 806 |
| `@tanstack/react-query` | 5.90.20 | 0 | 466 | 38 | 0 |
| `supertest` | 7.2.2 | 0 | 165 | 0 | 0 |
| `drizzle-orm` | 0.39.3 | 0 | 0 | 0 | 161 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 158 |
| `@testing-library/react` | 16.3.2 | 0 | 140 | 0 | 3 |
| `react-i18next` | 16.5.4 | 0 | 0 | 0 | 24 |
| `openai` | 6.17.0 | 0 | 0 | 0 | 21 |
| `express` | 4.22.1 | 0 | 0 | 0 | 20 |
| `react-hook-form` | 7.71.1 | 0 | 10 | 4 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `@testing-library/user-event` | 14.6.1 | 0 | 10 | 0 | 0 |
| `@supabase/supabase-js` | 2.93.3 | 0 | 2 | 4 | 0 |
| `passport` | 0.7.0 | 0 | 3 | 2 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 2 |
| `i18next` | 25.8.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `@sentry/node` | 10.38.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.18.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **796** | **48** | **1,211** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 46 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 46 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 54 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 5 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 9 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 6 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 7 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 7 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 7 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 1 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 0 | 1 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 0 | 1 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 19 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 68 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 280 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 172 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 15 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 251 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 24 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 2 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 2 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 34 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 71 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 34 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 26 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 42 | 0 | 3 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 45 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 45 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 2 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 2 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 2 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 82 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 6 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 48 | 4 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 42 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 48 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 80 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 48 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 48 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 48 | 4 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 36 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 8 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 24 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 90 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.38.0 (rules cover 11.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `drizzle-orm` 0.39.3 (rules cover 0.x), `express` 4.22.1 (rules cover 5.x), `i18next` 25.8.0 (rules cover 27.x), `openai` 6.17.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-i18next` 16.5.4 (rules cover 18.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.1 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 117 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/react`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@hookform/resolvers`, `@jridgewell/trace-mapping`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner`, `@replit/vite-plugin-runtime-error-modal`, `@sentry/react`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/query-persist-client-core`, `@tanstack/query-sync-storage-persister`, `@tanstack/react-query-devtools`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/better-sqlite3`, `@types/canvas-confetti`, `@types/connect-pg-simple`, `@types/express`, `@types/express-rate-limit`, `@types/express-session`, `@types/jest`, `@types/memoizee`, `@types/node`, `@types/passport`, `@types/passport-local`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/ws`, `autoprefixer`, `bcryptjs`, `better-sqlite3`, `canvas-confetti`, `class-variance-authority`, `clsx`, `cmdk`, `connect-pg-simple`, `cross-env`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `embla-carousel-react`, `esbuild`, `express-rate-limit`, `express-session`, `fast-check`, `framer-motion`, `html2canvas`, `i18next-browser-languagedetector`, `i18next-http-backend`, `input-otp`, `jest`, `jest-axe`, `jest-environment-jsdom`, `lucide-react`, `memoizee`, `memorystore`, `msw`, `next-themes`, `node-fetch`, `p-limit`, `p-retry`, `passport-local`, `postcss`, `postgres`, `posthog-js`, `react-day-picker`, `react-helmet-async`, `react-icons`, `react-markdown`, `react-resizable-panels`, `recharts`, `tailwind-merge`, `tailwindcss-animate`, `ts-jest`, `ts-node`, `tsconfig-paths`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `wavesurfer.js`, `web-vitals`, `winston`, `wouter`, `ws`, `zod-validation-error`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CRAJKUMARSINGH/PREET_ENGLISH.git
cd PREET_ENGLISH
git checkout c64e83e44333b40466fcf26b02e8e62377826da3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
