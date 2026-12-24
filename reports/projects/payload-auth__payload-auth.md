# payload-auth/payload-auth

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [payload-auth/payload-auth](https://github.com/payload-auth/payload-auth), "Monorepo for the most powerful authentication solution for Payload CMS" |
| Commit | [`cd8439b`](https://github.com/payload-auth/payload-auth/tree/cd8439b4bd7ec672879685fc281c7b2bb441abe0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 312 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,705 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 135 | The code follows the rule |
| Open | 164 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,403 | The rule does not concern this place or the installed version |
| **Total** | **1,705** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [payload-auth__payload-auth.csv](payload-auth__payload-auth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `BETTER-AUTH-001`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-001` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L471-L473)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.6.25 |
| Review | Not reviewed |

**Problem.** The in-core oidcProvider plugin was removed from better-auth/plugins in 1.7 (absent from src/plugins/index.ts); it must be replaced with oauthProvider from @better-auth/oauth-provider.

**Fix.** Remove the better-auth/plugins oidcProvider import and configure oauthProvider() from @better-auth/oauth-provider instead.

<details>
<summary>The place</summary>

- [packages/payload-auth/src/better-auth/scripts/generate-types.ts:63](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/scripts/generate-types.ts#L63)

</details>

### 2. Warning: `BETTER-AUTH-002`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-002` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L481)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.6.25 |
| Review | Not reviewed |

**Problem.** The in-core mcp plugin moved from better-auth to @better-auth/mcp in 1.7 (absent from src/plugins/index.ts).

**Fix.** Install @better-auth/mcp and import the MCP helpers from @better-auth/mcp alongside @better-auth/oauth-provider.

<details>
<summary>The place</summary>

- [packages/payload-auth/src/better-auth/scripts/generate-types.ts:88](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/scripts/generate-types.ts#L88)

</details>

### 3. Warning: `TQ-FORM-014`, 1 place

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.27.7 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>The place</summary>

- [packages/payload-auth/src/shared/form/fields/text-field.tsx:21](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/shared/form/fields/text-field.tsx#L21)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 96 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 28 | Another function builds it. |
| A configuration value cannot be read | 13 | For example, a function builds the configuration. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **164** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1))
- Cannot resolve configuration ([docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1))

<details>
<summary>All 164 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [packages/payload-auth/src/better-auth/plugin/lib/init-better-auth.ts:19](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/plugin/lib/init-better-auth.ts#L19) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-005` | [packages/payload-auth/src/better-auth/plugin/lib/init-better-auth.ts:19](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/plugin/lib/init-better-auth.ts#L19) | Cannot verify better-auth#betterAuth secrets |
| 3 | `NEXT-ACTION-001` | [demo/src/components/admin-bar/actions.ts:7](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/admin-bar/actions.ts#L7) | - |
| 4 | `NEXT-APP-001` | [demo/src/app/(frontend)/auth/\[path\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/auth/%5Bpath%5D/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [demo/src/app/(frontend)/dashboard/admin/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/admin/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [demo/src/app/(frontend)/dashboard/organization/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/organization/page.tsx#L1) | - |
| 7 | `NEXT-APP-001` | [demo/src/app/(frontend)/dashboard/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 8 | `NEXT-APP-001` | [demo/src/app/(frontend)/dashboard/settings/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/settings/page.tsx#L1) | - |
| 9 | `NEXT-APP-001` | [demo/src/app/(frontend)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [demo/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [demo/src/app/(payload)/api/graphql-playground/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql-playground/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [demo/src/app/(payload)/api/graphql/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [demo/src/app/api/auth/\[...all\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [docs/src/app/api/search/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/api/search/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [docs/src/app/llms-full.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms-full.txt/route.ts#L1) | - |
| 19 | `NEXT-APP-001` | [docs/src/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 20 | `NEXT-APP-001` | [docs/src/app/llms.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.txt/route.ts#L1) | - |
| 21 | `NEXT-APP-001` | [docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 22 | `NEXT-CLIENT-001` | [demo/src/app/(frontend)/dashboard/admin/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/admin/page.tsx#L1) | - |
| 23 | `NEXT-CLIENT-001` | [demo/src/app/(frontend)/dashboard/admin/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/admin/page.tsx#L1) | - |
| 24 | `NEXT-CLIENT-001` | [demo/src/app/(frontend)/dashboard/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 25 | `NEXT-CLIENT-001` | [demo/src/app/(frontend)/dashboard/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 26 | `NEXT-CONFIG-001` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 27 | `NEXT-CONFIG-001` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 28 | `NEXT-CONFIG-002` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration field distDir |
| 29 | `NEXT-CONFIG-002` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration field distDir |
| 30 | `NEXT-CONFIG-003` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration field basePath |
| 31 | `NEXT-CONFIG-003` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration field basePath |
| 32 | `NEXT-EXPORT-001` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 33 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/auth/\[path\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/auth/%5Bpath%5D/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/dashboard/organization/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/organization/page.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/dashboard/settings/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/settings/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/layout.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [demo/src/app/(frontend)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [demo/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 40 | `NEXT-FETCH-001` | [demo/src/app/(payload)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/layout.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [docs/src/app/(home)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [docs/src/app/docs/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [docs/src/app/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/layout.tsx#L1) | - |
| 46 | `NEXT-GROUP-001` | [demo/src/app/(frontend)/dashboard/admin/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/admin/page.tsx#L1) | - |
| 47 | `NEXT-GROUP-001` | [demo/src/app/(frontend)/dashboard/organization/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/organization/page.tsx#L1) | - |
| 48 | `NEXT-GROUP-001` | [demo/src/app/(frontend)/dashboard/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 49 | `NEXT-GROUP-001` | [demo/src/app/(frontend)/dashboard/settings/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/settings/page.tsx#L1) | - |
| 50 | `NEXT-GROUP-001` | [demo/src/app/(frontend)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/page.tsx#L1) | - |
| 51 | `NEXT-GROUP-001` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | - |
| 52 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:7](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L7) | Unresolved entry GET |
| 53 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:8](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L8) | Unresolved entry POST |
| 54 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:9](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L9) | Unresolved entry DELETE |
| 55 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:10](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L10) | Unresolved entry PATCH |
| 56 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:11](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L11) | Unresolved entry PUT |
| 57 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:12](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L12) | Unresolved entry OPTIONS |
| 58 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/graphql-playground/route.ts:7](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql-playground/route.ts#L7) | Unresolved entry GET |
| 59 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/graphql/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql/route.ts#L6) | Unresolved entry POST |
| 60 | `NEXT-HANDLER-001` | [demo/src/app/(payload)/api/graphql/route.ts:8](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql/route.ts#L8) | Unresolved entry OPTIONS |
| 61 | `NEXT-HANDLER-001` | [demo/src/app/api/auth/\[...all\]/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/api/auth/%5B...all%5D/route.ts#L6) | Unresolved entry GET |
| 62 | `NEXT-HANDLER-001` | [demo/src/app/api/auth/\[...all\]/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/api/auth/%5B...all%5D/route.ts#L6) | Unresolved entry POST |
| 63 | `NEXT-HANDLER-001` | [docs/src/app/api/search/route.ts:4](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/api/search/route.ts#L4) | Unresolved entry GET |
| 64 | `NEXT-HANDLER-001` | [docs/src/app/llms-full.txt/route.ts:5](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms-full.txt/route.ts#L5) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [docs/src/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L6) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [docs/src/app/llms.txt/route.ts:7](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.txt/route.ts#L7) | - |
| 67 | `NEXT-HANDLER-001` | [docs/src/app/og/docs/\[...slug\]/route.tsx:9](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/og/docs/%5B...slug%5D/route.tsx#L9) | Unresolved result flow for GET |
| 68 | `NEXT-IMAGE-001` | [demo/src/components/organization-card.tsx:319](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/organization-card.tsx#L319) | Cannot verify next/image#default width, height |
| 69 | `NEXT-ISR-001` | [docs/src/app/api/search/route.ts:4](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/api/search/route.ts#L4) | Unresolved entry GET |
| 70 | `NEXT-ISR-001` | [docs/src/app/llms-full.txt/route.ts:5](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms-full.txt/route.ts#L5) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [docs/src/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L6) | Unsupported invocation expression |
| 72 | `NEXT-ISR-001` | [docs/src/app/llms.txt/route.ts:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.txt/route.ts#L6) | Unsupported invocation expression |
| 73 | `NEXT-ISR-001` | [docs/src/app/og/docs/\[...slug\]/route.tsx:9](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/og/docs/%5B...slug%5D/route.tsx#L9) | Unresolved invocation target |
| 74 | `NEXT-LAYOUT-001` | [demo/src/app/(frontend)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/layout.tsx#L1) | - |
| 75 | `NEXT-LAYOUT-001` | [demo/src/app/(payload)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/layout.tsx#L1) | Opaque document markup |
| 76 | `NEXT-LAYOUT-001` | [docs/src/app/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/layout.tsx#L1) | - |
| 77 | `NEXT-LINK-001` | [demo/src/components/nav-main.tsx:39](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/nav-main.tsx#L39) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [packages/payload-auth/src/better-auth/plugin/payload/views/forgot-password/index.tsx:45](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/plugin/payload/views/forgot-password/index.tsx#L45) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [packages/payload-auth/src/better-auth/plugin/payload/views/forgot-password/index.tsx:78](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/plugin/payload/views/forgot-password/index.tsx#L78) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LOCALE-001` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration combination |
| 81 | `NEXT-LOCALE-001` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 82 | `NEXT-META-001` | [demo/src/app/(frontend)/auth/\[path\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/auth/%5Bpath%5D/page.tsx#L1) | - |
| 83 | `NEXT-META-001` | [demo/src/app/(frontend)/dashboard/admin/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/admin/page.tsx#L1) | - |
| 84 | `NEXT-META-001` | [demo/src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/layout.tsx#L1) | - |
| 85 | `NEXT-META-001` | [demo/src/app/(frontend)/dashboard/organization/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/organization/page.tsx#L1) | - |
| 86 | `NEXT-META-001` | [demo/src/app/(frontend)/dashboard/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/page.tsx#L1) | - |
| 87 | `NEXT-META-001` | [demo/src/app/(frontend)/dashboard/settings/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/settings/page.tsx#L1) | - |
| 88 | `NEXT-META-001` | [demo/src/app/(frontend)/layout.tsx:26](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/layout.tsx#L26) | - |
| 89 | `NEXT-META-001` | [demo/src/app/(frontend)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/page.tsx#L1) | - |
| 90 | `NEXT-META-001` | [demo/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 91 | `NEXT-META-001` | [demo/src/app/(payload)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/layout.tsx#L1) | - |
| 92 | `NEXT-META-001` | [docs/src/app/(home)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/layout.tsx#L1) | - |
| 93 | `NEXT-META-001` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | - |
| 94 | `NEXT-META-001` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 95 | `NEXT-META-001` | [docs/src/app/docs/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/layout.tsx#L1) | - |
| 96 | `NEXT-META-001` | [docs/src/app/layout.tsx:11](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/layout.tsx#L11) | - |
| 97 | `NEXT-PROXY-001` | [docs/src/proxy.ts:14](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/proxy.ts#L14) | - |
| 98 | `NEXT-PROXY-002` | [docs/src/proxy.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/proxy.ts#L1) | - |
| 99 | `NEXT-RENDER-001` | [demo/src/app/(frontend)/auth/\[path\]/page.tsx:6](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/auth/%5Bpath%5D/page.tsx#L6) | Unresolved return for generateStaticParams |
| 100 | `NEXT-RENDER-001` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:47](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L47) | Unresolved return for generateStaticParams |
| 101 | `NEXT-RSC-001` | [demo/src/access/userHasRole.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/access/userHasRole.ts#L1) | - |
| 102 | `NEXT-RSC-001` | [demo/src/app/(frontend)/auth/\[path\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/auth/%5Bpath%5D/page.tsx#L1) | - |
| 103 | `NEXT-RSC-001` | [demo/src/app/(frontend)/dashboard/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [demo/src/app/(frontend)/dashboard/organization/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/organization/page.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [demo/src/app/(frontend)/dashboard/settings/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/dashboard/settings/page.tsx#L1) | - |
| 106 | `NEXT-RSC-001` | [demo/src/app/(frontend)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/layout.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [demo/src/app/(frontend)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28frontend%29/page.tsx#L1) | - |
| 108 | `NEXT-RSC-001` | [demo/src/app/(payload)/admin/\[\[...segments\]\]/not-found.tsx:3](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/not-found.tsx#L3) | - |
| 109 | `NEXT-RSC-001` | [demo/src/app/(payload)/admin/\[\[...segments\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L1) | - |
| 110 | `NEXT-RSC-001` | [demo/src/app/(payload)/admin/importMap.js:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/admin/importMap.js#L1) | - |
| 111 | `NEXT-RSC-001` | [demo/src/app/(payload)/api/\[...slug\]/route.ts:3](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/%5B...slug%5D/route.ts#L3) | - |
| 112 | `NEXT-RSC-001` | [demo/src/app/(payload)/api/graphql-playground/route.ts:3](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql-playground/route.ts#L3) | - |
| 113 | `NEXT-RSC-001` | [demo/src/app/(payload)/api/graphql/route.ts:3](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/api/graphql/route.ts#L3) | - |
| 114 | `NEXT-RSC-001` | [demo/src/app/(payload)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/%28payload%29/layout.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [demo/src/app/api/auth/\[...all\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/app/api/auth/%5B...all%5D/route.ts#L1) | - |
| 116 | `NEXT-RSC-001` | [demo/src/components/admin-bar/index.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/admin-bar/index.tsx#L1) | - |
| 117 | `NEXT-RSC-001` | [demo/src/components/footer.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/footer.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [demo/src/components/header.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/header.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [demo/src/components/logo.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/logo.tsx#L1) | - |
| 120 | `NEXT-RSC-001` | [demo/src/components/main.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/main.tsx#L1) | - |
| 121 | `NEXT-RSC-001` | [demo/src/components/sign-in-btn.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/sign-in-btn.tsx#L1) | - |
| 122 | `NEXT-RSC-001` | [demo/src/components/ui/button.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/ui/button.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [demo/src/lib/auth/context/get-context-props.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/lib/auth/context/get-context-props.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [demo/src/lib/auth/options.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/lib/auth/options.ts#L1) | - |
| 125 | `NEXT-RSC-001` | [demo/src/lib/payload.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/lib/payload.ts#L1) | - |
| 126 | `NEXT-RSC-001` | [demo/src/lib/utils.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/lib/utils.ts#L1) | - |
| 127 | `NEXT-RSC-001` | [demo/src/payload.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/payload.config.ts#L1) | - |
| 128 | `NEXT-RSC-001` | [demo/src/payload/collections/index.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/payload/collections/index.ts#L1) | - |
| 129 | `NEXT-RSC-001` | [demo/src/payload/collections/projects.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/payload/collections/projects.ts#L1) | - |
| 130 | `NEXT-RSC-001` | [demo/src/payload/plugins/auth.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/payload/plugins/auth.ts#L1) | - |
| 131 | `NEXT-RSC-001` | [demo/src/payload/plugins/index.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/payload/plugins/index.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [docs/src/app/(home)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 133 | `NEXT-RSC-001` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 134 | `NEXT-RSC-001` | [docs/src/app/api/search/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/api/search/route.ts#L1) | - |
| 135 | `NEXT-RSC-001` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 136 | `NEXT-RSC-001` | [docs/src/app/docs/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 137 | `NEXT-RSC-001` | [docs/src/app/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/layout.tsx#L1) | - |
| 138 | `NEXT-RSC-001` | [docs/src/app/llms-full.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms-full.txt/route.ts#L1) | - |
| 139 | `NEXT-RSC-001` | [docs/src/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 140 | `NEXT-RSC-001` | [docs/src/app/llms.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.txt/route.ts#L1) | - |
| 141 | `NEXT-RSC-001` | [docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 142 | `NEXT-RSC-001` | [docs/src/components/mdx.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/components/mdx.tsx#L1) | - |
| 143 | `NEXT-RSC-001` | [docs/src/lib/layout.shared.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/lib/layout.shared.tsx#L1) | - |
| 144 | `NEXT-RSC-001` | [docs/src/lib/shared.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/lib/shared.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [docs/src/lib/source.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/lib/source.ts#L1) | - |
| 146 | `NEXT-RSC-001` | [docs/src/proxy.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/proxy.ts#L1) | - |
| 147 | `NEXT-RUNTIME-002` | [docs/src/app/(home)/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/layout.tsx#L1) | Unresolved file contract |
| 148 | `NEXT-RUNTIME-002` | [docs/src/app/(home)/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/%28home%29/page.tsx#L1) | Unresolved file contract |
| 149 | `NEXT-RUNTIME-002` | [docs/src/app/api/search/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/api/search/route.ts#L1) | Unresolved file contract |
| 150 | `NEXT-RUNTIME-002` | [docs/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved file contract |
| 151 | `NEXT-RUNTIME-002` | [docs/src/app/docs/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/docs/layout.tsx#L1) | Unresolved file contract |
| 152 | `NEXT-RUNTIME-002` | [docs/src/app/layout.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/layout.tsx#L1) | Unresolved file contract |
| 153 | `NEXT-RUNTIME-002` | [docs/src/app/llms-full.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms-full.txt/route.ts#L1) | Unresolved file contract |
| 154 | `NEXT-RUNTIME-002` | [docs/src/app/llms.mdx/docs/\[\[...slug\]\]/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.mdx/docs/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved file contract |
| 155 | `NEXT-RUNTIME-002` | [docs/src/app/llms.txt/route.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/llms.txt/route.ts#L1) | Unresolved file contract |
| 156 | `NEXT-RUNTIME-002` | [docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | Unresolved file contract |
| 157 | `NEXT-TARGET-001` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration field target |
| 158 | `NEXT-TARGET-001` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration field target |
| 159 | `NEXT-WORKSPACE-001` | [demo/next.config.ts:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 160 | `NEXT-WORKSPACE-001` | [docs/next.config.mjs:1](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/docs/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 161 | `RHF-001` | [demo/src/components/ui/form.tsx:35](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/ui/form.tsx#L35) | Cannot verify react-hook-form#Controller render |
| 162 | `RHF-010` | [demo/src/components/ui/form.tsx:35](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/demo/src/components/ui/form.tsx#L35) | Cannot verify react-hook-form#Controller name |
| 163 | `TQ-FORM-006` | [packages/payload-auth/src/shared/form/index.ts:8](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/shared/form/index.ts#L8) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 164 | `ZOD-056` | [packages/payload-auth/src/better-auth/plugin/lib/sanitize-better-auth-options/utils/require-admin-invite-for-sign-up-middleware.ts:39](https://github.com/payload-auth/payload-auth/blob/cd8439b4bd7ec672879685fc281c7b2bb441abe0/packages/payload-auth/src/better-auth/plugin/lib/sanitize-better-auth-options/utils/require-admin-invite-for-sign-up-middleware.ts#L39) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.12, 16.3.0 | 0 | 13 | 158 | 1,351 |
| `react` | 19.2.4 | 0 | 77 | 0 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 50 |
| `zod` | 4.3.6 | 0 | 26 | 1 | 0 |
| `@tanstack/react-query` | 5.90.21 | 0 | 11 | 0 | 0 |
| `better-auth` | 1.5.3, 1.6.25 | 2 | 3 | 2 | 1 |
| `@tanstack/react-form` | 1.27.7 | 1 | 2 | 1 | 0 |
| `react-hook-form` | 7.55.0 | 0 | 1 | 2 | 0 |
| `jose` | 6.1.3 | 0 | 2 | 0 | 0 |
| `graphql` | 16.13.1 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.3, 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **135** | **164** | **1,403** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-001`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L471-L473) | 1 | 0 | 0 | 0 |
| [`BETTER-AUTH-002`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L481) | 1 | 0 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 631 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 18 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 632 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 4 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 6 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 16 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 11 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 3 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 12 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 15 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 46 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 10 | 14 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 12 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 12 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 31 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 1 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 42 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 5 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.13.1 (rules cover 17.x), `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 102 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/api-key`, `@better-auth/core`, `@better-auth/passkey`, `@better-auth/scim`, `@better-auth/sso`, `@better-auth/stripe`, `@better-auth/utils`, `@biomejs/biome`, `@daveyplate/better-auth-ui`, `@payloadcms/db-mongodb`, `@payloadcms/db-postgres`, `@payloadcms/db-vercel-postgres`, `@payloadcms/next`, `@payloadcms/richtext-lexical`, `@payloadcms/ui`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menu`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-portal`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-three/fiber`, `@semantic-release/commit-analyzer`, `@semantic-release/exec`, `@semantic-release/github`, `@semantic-release/release-notes-generator`, `@swc/cli`, `@swc/core`, `@tailwindcss/postcss`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `better-auth-harmony`, `class-variance-authority`, `clsx`, `cmdk`, `cnfast`, `copyfiles`, `cross-env`, `dotenv`, `eslint`, `eslint-config-next`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `http-status`, `input-otp`, `lucide-react`, `motion`, `next-themes`, `open`, `payload`, `postcss`, `prettier`, `prettier-plugin-classnames`, `prettier-plugin-merge`, `prettier-plugin-tailwindcss`, `qrcode.react`, `qs-esm`, `react-day-picker`, `react-qr-code`, `react-resizable-panels`, `recharts`, `semantic-release`, `server-only`, `sharp`, `sonner`, `sort-package-json`, `tailwind-merge`, `tailwindcss-animate`, `three`, `tsc-alias`, `tsx`, `turbo`, `typescript`, `ua-parser-js`, `vaul`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/payload-auth/payload-auth.git
cd payload-auth
git checkout cd8439b4bd7ec672879685fc281c7b2bb441abe0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
