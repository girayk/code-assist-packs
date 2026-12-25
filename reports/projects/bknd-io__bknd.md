# bknd-io/bknd

The scan reported no problems. 56 of the 537 checks stayed open.

| | |
|---|---|
| Project | [bknd-io/bknd](https://github.com/bknd-io/bknd) |
| Commit | [`083b696`](https://github.com/bknd-io/bknd/tree/083b696df7f78bfde7eb88b6c089338054d16907) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 865 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 537 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 313 | The code follows the rule |
| Open | 56 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 168 | The rule does not concern this place or the installed version |
| **Total** | **537** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bknd-io__bknd.csv](bknd-io__bknd.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 26 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **56** | |

The scan also recorded these project-wide gaps:

- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)
- No verified release binding for tailwindcss (missing lock evidence for tailwindcss)
- No verified release binding for vite (missing lock evidence for vite)
- No verified release binding for @vitejs/plugin-react (missing lock evidence for @vitejs/plugin-react)
- No verified release binding for hono (missing lock evidence for hono)
- Cannot resolve configuration ([docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1))
- No verified release binding for astro (missing lock evidence for astro)
- No verified release binding for next (missing lock evidence for next)
- No verified release binding for nuxt (missing lock evidence for nuxt)
- and 9 more

<details>
<summary>All 56 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-002` | [app/src/data/connection/postgres/PgPostgresConnection.ts:15](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/data/connection/postgres/PgPostgresConnection.ts#L15) | Cannot verify kysely#Kysely dialect |
| 2 | `KYSELY-002` | [app/src/data/connection/postgres/PostgresJsConnection.ts:11](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/data/connection/postgres/PostgresJsConnection.ts#L11) | Cannot verify kysely#Kysely dialect |
| 3 | `KYSELY-002` | [app/src/data/connection/postgres/custom.ts:35](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/data/connection/postgres/custom.ts#L35) | Cannot verify kysely#Kysely dialect |
| 4 | `KYSELY-002` | [app/src/data/connection/sqlite/SqliteConnection.ts:41](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/data/connection/sqlite/SqliteConnection.ts#L41) | A condition decides whether kysely#Kysely runs |
| 5 | `KYSELY-003` | [app/src/data/connection/sqlite/SqliteIntrospector.ts:64](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/data/connection/sqlite/SqliteIntrospector.ts#L64) | Unresolved argument of kysely#sql.raw |
| 6 | `NEXT-APP-001` | [docs/app/\[\[...slug\]\]/page.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [docs/app/api/search/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/api/search/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [docs/app/llms-full.txt/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms-full.txt/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [docs/app/llms.mdx/\[\[...slug\]\]/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms.mdx/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 10 | `NEXT-CONFIG-001` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 11 | `NEXT-CONFIG-002` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration field distDir |
| 12 | `NEXT-CONFIG-003` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration field basePath |
| 13 | `NEXT-FETCH-001` | [docs/app/\[\[...slug\]\]/page.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [docs/app/layout.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/layout.tsx#L1) | - |
| 15 | `NEXT-HANDLER-001` | [docs/app/api/search/route.ts:5](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/api/search/route.ts#L5) | Unresolved entry GET |
| 16 | `NEXT-HANDLER-001` | [docs/app/llms-full.txt/route.ts:7](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms-full.txt/route.ts#L7) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [docs/app/llms.mdx/\[\[...slug\]\]/route.ts:8](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms.mdx/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result flow for GET |
| 18 | `NEXT-LAYOUT-001` | [docs/app/layout.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/layout.tsx#L1) | - |
| 19 | `NEXT-LOCALE-001` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 20 | `NEXT-META-001` | [docs/app/\[\[...slug\]\]/page.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 21 | `NEXT-META-001` | [docs/app/layout.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/layout.tsx#L1) | - |
| 22 | `NEXT-RENDER-001` | [docs/app/\[\[...slug\]\]/page.tsx:48](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/%5B%5B...slug%5D%5D/page.tsx#L48) | Unresolved return for generateStaticParams |
| 23 | `NEXT-RSC-001` | [docs/app/\[\[...slug\]\]/page.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [docs/app/\_components/Callout/CalloutCaution.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Callout/CalloutCaution.tsx#L1) | - |
| 25 | `NEXT-RSC-001` | [docs/app/\_components/Callout/CalloutDanger.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Callout/CalloutDanger.tsx#L1) | - |
| 26 | `NEXT-RSC-001` | [docs/app/\_components/Callout/CalloutInfo.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Callout/CalloutInfo.tsx#L1) | - |
| 27 | `NEXT-RSC-001` | [docs/app/\_components/Callout/CalloutPositive.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Callout/CalloutPositive.tsx#L1) | - |
| 28 | `NEXT-RSC-001` | [docs/app/\_components/Callout/index.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Callout/index.ts#L1) | - |
| 29 | `NEXT-RSC-001` | [docs/app/\_components/FooterIcons.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/FooterIcons.tsx#L1) | - |
| 30 | `NEXT-RSC-001` | [docs/app/\_components/Logo.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/_components/Logo.tsx#L1) | - |
| 31 | `NEXT-RSC-001` | [docs/app/api/search/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/api/search/route.ts#L1) | - |
| 32 | `NEXT-RSC-001` | [docs/app/layout.config.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/layout.config.tsx#L1) | - |
| 33 | `NEXT-RSC-001` | [docs/app/layout.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/layout.tsx#L1) | - |
| 34 | `NEXT-RSC-001` | [docs/app/llms-full.txt/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms-full.txt/route.ts#L1) | - |
| 35 | `NEXT-RSC-001` | [docs/app/llms.mdx/\[\[...slug\]\]/route.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/app/llms.mdx/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 36 | `NEXT-RSC-001` | [docs/components/misc/Wrapper.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/components/misc/Wrapper.tsx#L1) | - |
| 37 | `NEXT-RSC-001` | [docs/lib/cn.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/lib/cn.ts#L1) | - |
| 38 | `NEXT-RSC-001` | [docs/lib/get-llm-text.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/lib/get-llm-text.ts#L1) | - |
| 39 | `NEXT-RSC-001` | [docs/lib/icons.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/lib/icons.tsx#L1) | - |
| 40 | `NEXT-RSC-001` | [docs/lib/source.ts:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/lib/source.ts#L1) | - |
| 41 | `NEXT-RSC-001` | [docs/mdx-components.tsx:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/mdx-components.tsx#L1) | - |
| 42 | `NEXT-TARGET-001` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration field target |
| 43 | `NEXT-WORKSPACE-001` | [docs/next.config.mjs:1](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 44 | `REACT-001` | [docs/lib/source.ts:33](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/docs/lib/source.ts#L33) | A condition decides whether react#createElement runs |
| 45 | `REACT-002` | [app/src/ui/components/form/json-schema-form/FieldWrapper.tsx:93](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/json-schema-form/FieldWrapper.tsx#L93) | A condition decides whether react#cloneElement runs |
| 46 | `REACT-002` | [app/src/ui/components/overlay/Dropdown.tsx:165](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/overlay/Dropdown.tsx#L165) | Unresolved argument of react#cloneElement |
| 47 | `REACT-002` | [app/src/ui/components/overlay/Popover.tsx:45](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/overlay/Popover.tsx#L45) | Unresolved argument of react#cloneElement |
| 48 | `REACT-007` | [app/src/ui/routes/index.tsx:22](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/routes/index.tsx#L22) | A condition decides whether react#lazy runs |
| 49 | `REACT-016` | [app/src/ui/layouts/AppShell/AppShell.tsx:131](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/layouts/AppShell/AppShell.tsx#L131) | Unresolved argument of react#useEffect |
| 50 | `REACT-018` | [app/src/ui/components/form/json-schema-form/Form.tsx:302](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/json-schema-form/Form.tsx#L302) | Unresolved argument of react#useCallback |
| 51 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineNumberInput.tsx:22](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineNumberInput.tsx#L22) | Cannot verify react-hook-form#useController name |
| 52 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineRadio.tsx:23](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineRadio.tsx#L23) | Cannot verify react-hook-form#useController name |
| 53 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineRadio.tsx:59](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineRadio.tsx#L59) | Cannot verify react-hook-form#useController name |
| 54 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineSegmentedControl.tsx:30](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineSegmentedControl.tsx#L30) | Cannot verify react-hook-form#useController name |
| 55 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineSelect.tsx:20](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineSelect.tsx#L20) | Cannot verify react-hook-form#useController name |
| 56 | `RHF-012` | [app/src/ui/components/form/hook-form-mantine/MantineSwitch.tsx:19](https://github.com/bknd-io/bknd/blob/083b696df7f78bfde7eb88b6c089338054d16907/app/src/ui/components/form/hook-form-mantine/MantineSwitch.tsx#L19) | Cannot verify react-hook-form#useController name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8, 19.3.1 | 0 | 236 | 7 | 0 |
| `next` | 15.5.31 | 0 | 0 | 38 | 114 |
| `react-hook-form` | 7.84.0 | 0 | 61 | 6 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 25 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 17 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 10 |
| `kysely` | 0.29.9 | 0 | 4 | 5 | 0 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 5 | 0 | 2 |
| `@tanstack/react-form` | 1.33.3 | 0 | 2 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1104.0 | 0 | 1 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 1 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8, 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3, 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **313** | **56** | **168** |

<details>
<summary>Results by rule (74 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-002`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L114-L116) | 0 | 0 | 0 | 1 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 0 | 0 | 5 |
| [`HONO-014`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L128-L130) | 0 | 0 | 0 | 1 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 2 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 3 | 4 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 47 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 4 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 47 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 19 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 3 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 22 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 56 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 107 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 7 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 6 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 5 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 5 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 0 | 0 | 14 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.27 (rules cover 5.x), `vitest` 4.1.12 (rules cover 5.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `@tanstack/react-router`, `@testing-library/react`, `@vitejs/plugin-react`, `astro`, `hono`, `kysely`, `next`, `nuxt`, `pg`, `react`, `react-dom`, `react-router`, `svelte`, `tailwindcss`, `vite`, `vitest`, `vue`, so their rules did not run.
- **No rule pack.** 139 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/react`, `@biomejs/biome`, `@bluwy/giget-core`, `@cfworker/json-schema`, `@clack/prompts`, `@cloudflare/vite-plugin`, `@cloudflare/vitest-plugin`, `@cloudflare/workers-types`, `@codemirror/lang-html`, `@codemirror/lang-json`, `@dagrejs/dagre`, `@hello-pangea/dnd`, `@hono/node-server`, `@hono/swagger-ui`, `@hono/vite-dev-server`, `@hookform/resolvers`, `@iconify/react`, `@libsql/client`, `@mantine/core`, `@mantine/hooks`, `@mantine/modals`, `@mantine/notifications`, `@nuxtjs/tailwindcss`, `@orama/orama`, `@plasmicapp/loader-react`, `@playwright/test`, `@react-router/dev`, `@react-router/fs-routes`, `@react-router/node`, `@react-router/serve`, `@rjsf/core`, `@rjsf/utils`, `@solidjs/meta`, `@solidjs/router`, `@solidjs/start`, `@standard-schema/spec`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@tabler/icons-react`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tsconfig/strictest`, `@tsdown/css`, `@types/bun`, `@types/lodash-es`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@uiw/react-codemirror`, `@vitest/coverage-v8`, `@xata.io/client`, `@xata.io/kysely`, `@xyflow/react`, `autoprefixer`, `aws4fetch`, `babel-plugin-react-compiler`, `bcryptjs`, `class-variance-authority`, `clsx`, `commander`, `dayjs`, `dotenv`, `esbuild`, `eslint`, `eslint-config-next`, `fast-xml-parser`, `fumadocs-core`, `fumadocs-docgen`, `fumadocs-mdx`, `fumadocs-openapi`, `fumadocs-twoslash`, `fumadocs-typescript`, `fumadocs-ui`, `globals`, `isbot`, `jotai`, `jsdom`, `json-schema-library`, `json-schema-to-ts`, `jsonv-ts`, `kysely-generic-sqlite`, `kysely-neon`, `kysely-postgres-js`, `libsql`, `libsql-stateless-easy`, `lodash-es`, `lucide-react`, `miniflare`, `mitata`, `motion`, `nitro`, `oauth4webapi`, `object-path-immutable`, `open`, `openapi-types`, `picocolors`, `postcss`, `postcss-import`, `postcss-preset-mantine`, `postcss-simple-vars`, `posthog-js-lite`, `radix-ui`, `react-icons`, `react-json-view-lite`, `react-router-devtools`, `react-server-dom-webpack`, `rimraf`, `solid-js`, `sql-formatter`, `sqlocal`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `tsdown`, `tsx`, `twoslash`, `typescript`, `typescript-eslint`, `use-sync-external-store`, `uuid`, `verdaccio`, `vite-plugin-circular-dependency`, `vite-tsconfig-paths`, `vue-router`, `web-vitals`, `wouter`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bknd-io/bknd.git
cd bknd
git checkout 083b696df7f78bfde7eb88b6c089338054d16907
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
