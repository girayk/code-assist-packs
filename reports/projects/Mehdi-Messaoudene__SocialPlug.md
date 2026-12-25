# Mehdi-Messaoudene/SocialPlug

The scan reported no problems. 38 of the 458 checks stayed open.

| | |
|---|---|
| Project | [Mehdi-Messaoudene/SocialPlug](https://github.com/Mehdi-Messaoudene/SocialPlug) |
| Commit | [`251311c`](https://github.com/Mehdi-Messaoudene/SocialPlug/tree/251311c397277b7261d8f48571730b267e2129c6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 127 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 458 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 103 | The code follows the rule |
| Open | 38 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 317 | The rule does not concern this place or the installed version |
| **Total** | **458** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mehdi-Messaoudene__SocialPlug.csv](Mehdi-Messaoudene__SocialPlug.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| An export or result cannot be read | 8 | Another function builds it. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **38** | |

<details>
<summary>All 38 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [apps/web/src/app/(dash)/\[section\]/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/%5Bsection%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [apps/web/src/app/(dash)/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [apps/web/src/app/(dash)/review/\[id\]/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/review/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [apps/web/src/app/(dash)/settings/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [apps/web/src/app/layout.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [apps/web/src/app/login/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [apps/web/src/app/api/health/route.ts:4](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/health/route.ts#L4) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [apps/web/src/app/api/integrations/route.ts:11](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/integrations/route.ts#L11) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [apps/web/src/app/api/integrations/route.ts:19](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/integrations/route.ts#L19) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [apps/web/src/app/api/mcp/route.ts:6](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/mcp/route.ts#L6) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [apps/web/src/app/api/media/\[id\]/route.ts:4](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/media/%5Bid%5D/route.ts#L4) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [apps/web/src/app/api/media/route.ts:4](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/media/route.ts#L4) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [apps/web/src/app/api/operations/route.ts:5](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/api/operations/route.ts#L5) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [apps/web/src/app/oauth/callback/\[platform\]/route.ts:3](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/oauth/callback/%5Bplatform%5D/route.ts#L3) | Unresolved result flow for GET |
| 15 | `NEXT-RSC-001` | [apps/web/src/app/(dash)/\[section\]/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/%5Bsection%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-RSC-001` | [apps/web/src/app/(dash)/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [apps/web/src/app/(dash)/review/\[id\]/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/review/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [apps/web/src/app/(dash)/settings/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/%28dash%29/settings/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [apps/web/src/app/layout.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-RSC-001` | [apps/web/src/app/login/page.tsx:1](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/apps/web/src/app/login/page.tsx#L1) | Unresolved nested view calls |
| 21 | `PG-001` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | Unresolved argument of pg#default.Client |
| 22 | `PG-001` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | A condition decides whether pg#default.Client runs |
| 23 | `PG-001` | [scripts/verify-backup.mjs:12](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L12) | Unresolved argument of pg#default.Client |
| 24 | `PG-004` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | Unresolved argument of pg#default.Client |
| 25 | `PG-004` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | A condition decides whether pg#default.Client runs |
| 26 | `PG-004` | [scripts/verify-backup.mjs:12](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L12) | Unresolved argument of pg#default.Client |
| 27 | `PG-006` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | Unresolved argument of pg#default.Client |
| 28 | `PG-006` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | A condition decides whether pg#default.Client runs |
| 29 | `PG-006` | [scripts/verify-backup.mjs:12](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L12) | Unresolved argument of pg#default.Client |
| 30 | `PG-008` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | Cannot verify pg#default.Client text |
| 31 | `PG-008` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | A condition decides whether pg#default.Client runs |
| 32 | `PG-008` | [scripts/verify-backup.mjs:12](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L12) | Cannot verify pg#default.Client text |
| 33 | `PG-010` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | Unresolved argument of pg#default.Client |
| 34 | `PG-010` | [scripts/prepare-tests.mjs:9](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L9) | A condition decides whether pg#default.Client runs |
| 35 | `PG-010` | [scripts/verify-backup.mjs:12](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L12) | Unresolved argument of pg#default.Client |
| 36 | `PG-011` | [scripts/prepare-tests.mjs:6](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/prepare-tests.mjs#L6) | Cannot verify pg#default.Client sslnegotiation |
| 37 | `PG-011` | [scripts/verify-backup.mjs:11](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L11) | Cannot verify pg#default.Client sslnegotiation |
| 38 | `PG-011` | [scripts/verify-backup.mjs:15](https://github.com/Mehdi-Messaoudene/SocialPlug/blob/251311c397277b7261d8f48571730b267e2129c6/scripts/verify-backup.mjs#L15) | Cannot verify pg#default.Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 0 | 61 | 20 | 279 |
| `pg` | 8.23.1 | 0 | 25 | 18 | 5 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 33 |
| `react` | 19.3.0 | 0 | 13 | 0 | 0 |
| `pg-boss` | 12.38.0 | 0 | 2 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 1 | 0 | 0 |
| `@supabase/supabase-js` | 2.99.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **103** | **38** | **317** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 5 | 0 | 108 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 113 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 6 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 8 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 12 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 18 | 6 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 3 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 3 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 3 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 5 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 30 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@playwright/test`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/node`, `@types/node-notifier`, `@types/pg`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `clsx`, `cn`, `dotenv`, `esbuild`, `lucide-react`, `node-notifier`, `pm2`, `prettier`, `prisma`, `radix-ui`, `server-only`, `sharp`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mehdi-Messaoudene/SocialPlug.git
cd SocialPlug
git checkout 251311c397277b7261d8f48571730b267e2129c6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
