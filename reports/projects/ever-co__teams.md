# ever-co/teams

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [ever-co/teams](https://github.com/ever-co/teams), "Ever Teams - Open Work and Project Management Platform" |
| Commit | [`63b1889`](https://github.com/ever-co/teams/tree/63b1889a4c62484c9ea575f6c39ce822ec04fbd1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 7,911 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 59,218 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 22,086 | The code follows the rule |
| Open | 5,786 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 31,343 | The rule does not concern this place or the installed version |
| **Total** | **59,218** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ever-co__teams.csv.gz](ever-co__teams.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-IMAGE-001`, 3 places

| | |
|---|---|
| Rule | `NEXT-IMAGE-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118)) |
| Severity | Warning |
| Library | `next` 16.5.3 |
| Review | Not reviewed |

**Problem.** next/image#default requires width and height.

**Fix.** Supply the intrinsic width and height or use fill with an appropriate parent.

<details>
<summary>All 3 places</summary>

- [packages/toolkit/builder/app/craft/components/active-border.tsx:122](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/packages/toolkit/builder/app/craft/components/active-border.tsx#L122)
- [packages/toolkit/builder/app/craft/components/drag-components/index.tsx:102](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/packages/toolkit/builder/app/craft/components/drag-components/index.tsx#L102)
- [packages/toolkit/builder/app/craft/components/resize-component.tsx:55](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/packages/toolkit/builder/app/craft/components/resize-component.tsx#L55)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 1,743 | Usually a project-wide gap, listed below, keeps these checks open. |
| The code may not run | 1,450 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 1,130 | Another function builds it. |
| A value cannot be read with certainty | 814 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 544 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 75 | It comes from other components or from a condition. |
| A configuration value cannot be read | 27 | For example, a function builds the configuration. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **5,786** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/web/next.config.js:1](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/apps/web/next.config.js#L1))
- No verified release binding for rxjs (missing lock evidence for rxjs)
- Cannot resolve configuration ([packages/toolkit/examples/next-boilerplate-ixartz/next.config.ts:1](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/packages/toolkit/examples/next-boilerplate-ixartz/next.config.ts#L1))
- Cannot resolve configuration ([packages/toolkit/examples/saas-starter/next.config.ts:1](https://github.com/ever-co/teams/blob/63b1889a4c62484c9ea575f6c39ce822ec04fbd1/packages/toolkit/examples/saas-starter/next.config.ts#L1))

To see all 5,786 open checks, filter [ever-co__teams.csv.gz](ever-co__teams.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 3 | 447 | 5,056 | 29,341 |
| `@testing-library/react` | 16.3.2 | 0 | 8,048 | 0 | 1,796 |
| `react` | 19.2.3 | 0 | 9,003 | 40 | 0 |
| `@tanstack/react-query` | 5.96.2 | 0 | 2,398 | 571 | 0 |
| `zod` | 4.6.6 | 0 | 1,968 | 1 | 0 |
| `date-fns` | 3.6.0, 4.1.0 | 0 | 50 | 102 | 4 |
| `react-hook-form` | 7.72.1 | 0 | 106 | 4 | 0 |
| `react-i18next` | 14.1.3, 15.7.4 | 0 | 0 | 0 | 89 |
| `axios` | 1.20.0 | 0 | 22 | 0 | 8 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 20 |
| `@vitejs/plugin-react` | 4.7.0, 5.2.0 | 0 | 0 | 0 | 18 |
| `jsonwebtoken` | 9.0.3 | 0 | 13 | 2 | 2 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 15 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `drizzle-orm` | 0.39.3, 0.40.1 | 0 | 0 | 0 | 12 |
| `jose` | 6.2.2 | 0 | 8 | 4 | 0 |
| `react-dom` | 19.2.3 | 0 | 8 | 3 | 0 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 10 |
| `ai` | 7.0.159 | 0 | 8 | 1 | 0 |
| `next-auth` | 5.0.0-beta.32 | 0 | 0 | 0 | 7 |
| `i18next` | 24.2.3, 27.2.9 | 0 | 2 | 0 | 4 |
| `@clerk/nextjs` | 6.39.8 | 0 | 0 | 0 | 3 |
| `express` | 5.2.1 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 2 | 0 |
| `playwright` | 1.57.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21, 6.4.5, 7.3.7 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **22,086** | **5,786** | **31,343** |

<details>
<summary>Results by rule (191 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 4 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 3 | 1 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 0 | 0 | 0 | 2 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 17 | 51 | 4 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 29 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 30 | 17 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 1 | 5 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 1 | 0 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 2 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 3 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 6 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 741 | 14,089 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 43 | 538 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 6 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 725 | 14,105 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 80 | 110 | 164 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 3 | 5 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 3 | 5 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 3 | 5 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 6 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 77 | 95 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 6 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 41 | 10 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 550 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 3 | 0 | 37 | 33 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 550 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 4 | 3 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 208 | 47 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 35 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 6 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 48 | 129 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 7 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 3 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 3 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 10 | 859 | 95 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 12 | 538 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 557 | 49 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 37 | 133 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 3 | 5 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 3 | 4 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-007`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 0 | 0 | 3 |
| [`NEXTAUTH-008`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 0 | 0 | 3 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 16 | 4 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 7 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 202 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 58 | 2 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 297 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 13 | 5 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 7 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 37 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 39 | 3 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1,088 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1,865 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5,352 | 3 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 2 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 20 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 2 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 85 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 2 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 21 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 21 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 21 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 21 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 21 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 2 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,458 | 0 | 7 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 757 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,465 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 757 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 7 | 0 | 1,458 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 426 | 0 | 331 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 766 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 167 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 21 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,465 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 757 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 425 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 176 | 30 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 23 | 218 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 34 | 207 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 237 | 6 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 221 | 20 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 401 | 24 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 221 | 20 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 221 | 20 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 206 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 221 | 20 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 15 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 10 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 46 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 305 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 26 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 158 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,404 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@clerk/nextjs` 6.39.8 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 4.7.0, 5.2.0 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `drizzle-orm` 0.39.3, 0.40.1 (rules cover 0.x), `helmet` 8.1.0 (rules cover 9.x), `i18next` 24.2.3 (rules cover 27.x), `next-auth` 5.0.0-beta.32 (rules cover 4.x), `pino` 9.14.0 (rules cover 10.x), `react-i18next` 14.1.3, 15.7.4 (rules cover 18.x), `stripe` 17.7.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21, 6.4.5, 7.3.7 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `rxjs`, so their rules did not run.
- **No rule pack.** 585 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/deepgram`, `@ai-sdk/groq`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/provider`, `@ai-sdk/react`, `@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/platform-browser`, `@antfu/eslint-config`, `@arcjet/next`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-auto-scroll`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@auth/core`, `@babel/core`, `@babel/preset-env`, `@babel/runtime`, `@base-ui/react`, `@blueprintjs/core`, `@blueprintjs/popover2`, `@builder.io/dev-tools`, `@builder.io/react`, `@builder.io/sdk`, `@changesets/cli`, `@chromatic-com/storybook`, `@clerk/localizations`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/config-lerna-scopes`, `@commitlint/cz-commitlint`, `@commitlint/travis-cli`, `@compodoc/compodoc`, `@craftjs/core`, `@craftjs/layers`, `@cucumber/cucumber`, `@cucumber/cucumber-expressions`, `@cucumber/gherkin`, `@cypress/browserify-preprocessor`, `@electric-sql/pglite`, `@electron/notarize`, `@electron/rebuild`, `@emoji-mart/data`, `@emoji-mart/react`, `@emotion/cache`, `@emotion/react`, `@eslint-react/eslint-plugin`, `@eslint/eslintrc`, `@eslint/js`, `@ever-co/connect-contracts`, `@ever-co/connect-sdk`, `@ever-co/connect-tools`, `@excalidraw/excalidraw`, `@expo-google-fonts/space-grotesk`, `@expo/metro-runtime`, `@expo/vector-icons`, `@faker-js/faker`, `@floating-ui/dom`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@fullcalendar/list`, `@fullcalendar/react`, `@fullcalendar/timegrid`, `@google-recaptcha/react`, `@gorhom/bottom-sheet`, `@hapi/shot`, `@hcaptcha/react-hcaptcha`, `@headlessui/react`, `@hello-pangea/dnd`, `@heroicons/react`, `@hookform/resolvers`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@hugeicons/react-native`, `@jitsi/react-sdk`, `@jitsu/jitsu-react`, `@lerna/legacy-package-management`, `@lexical/react`, `@livekit/components-react`, `@livekit/components-styles`, `@livekit/krisp-noise-filter`, `@logtail/pino`, `@modelcontextprotocol/sdk`, `@next/bundle-analyzer`, `@next/eslint-plugin-next`, `@nivo/calendar`, `@nivo/core`, `@nx/cypress`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/nest`, `@nx/next`, `@nx/node`, `@nx/react`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@paperbits/common`, `@paperbits/core`, `@paperbits/react`, `@paperbits/styles`, `@percy/cli`, `@percy/playwright`, `@plasmicapp/loader`, `@plasmicapp/loader-nextjs`, `@plasmohq/prettier-plugin-sort-imports`, `@playwright/test`, `@pmmmwh/react-refresh-webpack-plugin`, `@popperjs/core`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, `@react-native/jest-preset`, `@react-navigation/bottom-tabs`, `@react-navigation/drawer`, `@react-navigation/native`, `@react-navigation/native-stack`, `@react-pdf/renderer`, `@remix-run/dev`, `@remix-run/eslint-config`, `@remix-run/node`, `@remix-run/react`, `@remix-run/serve`, `@remix-run/server-runtime`, `@rollup/plugin-alias`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@sentry/nextjs`, `@sentry/react-native`, `@shopify/flash-list`, `@spotlightjs/spotlight`, `@storybook/addon-docs`, `@storybook/addon-essentials`, `@storybook/addon-interactions`, `@storybook/addon-links`, `@storybook/addon-onboarding`, `@storybook/blocks`, `@storybook/nextjs`, `@storybook/nextjs-vite`, `@storybook/react`, `@storybook/test`, `@storybook/test-runner`, `@stripe/stripe-js`, `@svgr/webpack`, `@t3-oss/env-nextjs`, `@tailwindcss/cli`, `@tailwindcss/forms`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/query-sync-storage-persister`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@tanstack/react-virtual`, `@teamsupercell/typings-for-css-modules-loader`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/react-native`, `@tiptap/core`, `@tiptap/extension-collaboration`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-mention`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extensions`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@tiptap/y-tiptap`, `@types/chrome`, `@types/cookie`, `@types/cors`, `@types/country-flag-icons`, `@types/crypto-js`, `@types/electron`, `@types/express`, `@types/hapi__shot`, `@types/http-proxy`, `@types/jest`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/lodash`, `@types/node`, `@types/pako`, `@types/pg`, `@types/prismjs`, `@types/qrcode`, `@types/qs`, `@types/react`, `@types/react-color`, `@types/react-dom`, `@types/react-google-recaptcha`, `@types/react-syntax-highlighter`, `@types/styled-components`, `@types/terser-webpack-plugin`, `@types/webpack-bundle-analyzer`, `@types/yargs`, `@types/zxcvbn`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@uidotdev/usehooks`, `@vercel/analytics`, `@vercel/remix`, `@visx/event`, `@visx/grid`, `@visx/group`, `@visx/responsive`, `@visx/scale`, `@visx/shape`, `@vitest/coverage-v8`, `@vitest/expect`, `add`, `apisauce`, `assert`, `autoprefixer`, `babel-jest`, `bcryptjs`, `browserify-zlib`, `browserslist-config-erb`, `chalk`, `checkly`, `clarity-decode`, `clarity-js`, `clarity-visualize`, `class-validator`, `class-variance-authority`, `classnames`, `cloc`, `clsx`, `cmdk`, `commitizen`, `concurrently`, `conventional-changelog`, `conventional-changelog-cli`, `cookie`, `cookies-next`, `copy-to-clipboard`, `core-js`, `country-flag-icons`, `cross-env`, `crypto-js`, `cspell`, `css-loader`, `css-minimizer-webpack-plugin`, `custom-electron-titlebar`, `cypress`, `cypress-file-upload`, `cz-conventional-changelog`, `date-fns-tz`, `debounce`, `del-cli`, `detect-port`, `domhandler`, `dompurify`, `dotenv`, `dotenv-cli`, `drizzle-kit`, `electron`, `electron-builder`, `electron-debug`, `electron-devtools-installer`, `electron-log`, `electron-store`, `electron-updater`, `electronmon`, `embla-carousel-react`, `emoji-mart`, `emoji-picker-react`, `envalid`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-erb`, `eslint-config-expo`, `eslint-config-next`, `eslint-config-prettier`, `eslint-config-turbo`, `eslint-import-resolver-typescript`, `eslint-import-resolver-webpack`, `eslint-plugin-compat`, `eslint-plugin-cypress`, `eslint-plugin-format`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jest-dom`, `eslint-plugin-jsx-a11y`, `eslint-plugin-playwright`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-native`, `eslint-plugin-react-refresh`, `eslint-plugin-reactotron`, `eslint-plugin-storybook`, `eslint-plugin-tailwindcss`, `eslint-plugin-testing-library`, `eslint-plugin-unused-imports`, `expo`, `expo-application`, `expo-blur`, `expo-build-properties`, `expo-clipboard`, `expo-constants`, `expo-crypto`, `expo-dev-client`, `expo-device`, `expo-file-system`, `expo-font`, `expo-image-picker`, `expo-linear-gradient`, `expo-linking`, `expo-localization`, `expo-media-library`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-updates`, `fast-glob`, `file-loader`, `firebase`, `framer-motion`, `fuse.js`, `geist`, `globals`, `grapesjs`, `grapesjs-blocks-basic`, `grapesjs-blocks-flexbox`, `grapesjs-mjml`, `grapesjs-plugin-ckeditor`, `grapesjs-plugin-forms`, `grapesjs-preset-webpage`, `grapesjs-tailwind`, `grapesjs-tailwind-typeahead`, `hotkeys-js`, `html-webpack-plugin`, `http-proxy`, `http-server`, `https-browserify`, `husky`, `i18n-js`, `i18next-browser-languagedetector`, `i18next-electron-fs-backend`, `i18next-fs-backend`, `i18next-resources-to-backend`, `identity-obj-proxy`, `input-otp`, `install`, `intl-pluralrules`, `isbot`, `isomorphic-dompurify`, `jest`, `jest-environment-jsdom`, `jest-expo`, `jimp`, `jotai`, `js-cookie`, `jsdom`, `jwt-decode`, `knip`, `lerna`, `lerna-changelog`, `lexical`, `lint-staged`, `livekit-client`, `livekit-server-sdk`, `lodash`, `lucide-react`, `lzutf8`, `marked`, `mime`, `mini-css-extract-plugin`, `mobx`, `mobx-react-lite`, `mobx-state-tree`, `moment`, `moment-timezone`, `motion`, `nanoid`, `next-intl`, `next-themes`, `ni18n`, `novel`, `npm-run-all`, `nx`, `nx-cloud`, `pako`, `patch-package`, `path-browserify`, `pino-pretty`, `plasmo`, `png-to-ico`, `polished`, `postcss`, `postcss-load-config`, `postcss-loader`, `postgres`, `posthog-js`, `postinstall-prepare`, `prettier`, `prettier-eslint-cli`, `pretty-quick`, `prism-react-renderer`, `prismjs`, `prop-types`, `qrcode`, `qs`, `re-resizable`, `react-color`, `react-colorful`, `react-contenteditable`, `react-country-flag`, `react-day-picker`, `react-error-boundary`, `react-google-recaptcha`, `react-icons`, `react-loading-skeleton`, `react-markdown`, `react-native`, `react-native-animatable`, `react-native-bootsplash`, `react-native-calendars`, `react-native-circular-progress`, `react-native-click-outside`, `react-native-cn-quill`, `react-native-confirmation-code-field`, `react-native-crypto`, `react-native-dotenv`, `react-native-drawer-layout`, `react-native-dropdown-picker`, `react-native-extended-stylesheet`, `react-native-flash-message`, `react-native-gesture-handler`, `react-native-keyboard-controller`, `react-native-mmkv`, `react-native-pager-view`, `react-native-paper`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-skeletons`, `react-native-svg`, `react-native-svg-transformer`, `react-native-tab-view`, `react-native-vector-icons`, `react-native-web`, `react-native-webview`, `react-native-worklets`, `react-paginate`, `react-phone-number-input`, `react-popper`, `react-popper-tooltip`, `react-refresh`, `react-resizable-panels`, `react-router-dom`, `react-test-renderer`, `react-timer-hook`, `react-turnstile`, `reactotron-core-client`, `reactotron-mst`, `reactotron-react-js`, `reactotron-react-native`, `reactotron-react-native-mmkv`, `readable-stream`, `reanimated-color-picker`, `recharts`, `recoil`, `reka`, `remark-breaks`, `remark-gfm`, `rimraf`, `rollup`, `rollup-plugin-dts`, `rollup-plugin-peer-deps-external`, `rollup-plugin-postcss`, `sass`, `sass-loader`, `semantic-release`, `server-only`, `sharp`, `shiki`, `simple-git`, `slate`, `slate-history`, `slate-hyperscript`, `slate-react`, `slate-serializers`, `slugify`, `sonner`, `start-server-and-test`, `storybook`, `stream-browserify`, `stream-http`, `string-to-color`, `style-loader`, `styled-components`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `tailwindcss-react-aria-components`, `terser-webpack-plugin`, `test-renderer`, `theme-ui`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths-webpack-plugin`, `tslib`, `tslint`, `tsup`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `typescript-eslint`, `url-loader`, `use-font-face-observer`, `use-intl`, `use-stick-to-bottom`, `validator`, `vaul`, `vite-tsconfig-paths`, `vitest-fail-on-console`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpack-dev-server`, `webpack-merge`, `whatwg-url`, `write-excel-file`, `y-protocols`, `yaml`, `yargs`, `yjs`, `zxcvbn`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ever-co/teams.git
cd teams
git checkout 63b1889a4c62484c9ea575f6c39ce822ec04fbd1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
