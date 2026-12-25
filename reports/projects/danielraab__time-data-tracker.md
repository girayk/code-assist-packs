# danielraab/time-data-tracker

The scan reported no problems. 20 of the 739 checks stayed open.

| | |
|---|---|
| Project | [danielraab/time-data-tracker](https://github.com/danielraab/time-data-tracker) |
| Commit | [`ce881d3`](https://github.com/danielraab/time-data-tracker/tree/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 103 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 739 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 216 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 503 | The rule does not concern this place or the installed version |
| **Total** | **739** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [danielraab__time-data-tracker.csv](danielraab__time-data-tracker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 8 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [lib/auth.ts:23](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/lib/auth.ts#L23) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-010` | [components/timeline/timeline.tsx:110](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/components/timeline/timeline.tsx#L110) | A condition decides whether date-fns#addDays runs |
| 3 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:12](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/auth/%5B...all%5D/route.ts#L12) | Unresolved result for GET |
| 4 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:16](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/auth/%5B...all%5D/route.ts#L16) | Unresolved result for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/doc/\[id\]/route.ts:18](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/doc/%5Bid%5D/route.ts#L18) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [app/api/maintenance/docs/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/maintenance/docs/route.ts#L21) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/notify-overrun/route.ts:29](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/notify-overrun/route.ts#L29) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/purge/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/purge/route.ts#L21) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/sync/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/sync/route.ts#L21) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/sync/route.ts:48](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/sync/route.ts#L48) | Unresolved result flow for POST |
| 11 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:11](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/auth/%5B...all%5D/route.ts#L11) | Unresolved invocation target |
| 12 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:15](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/auth/%5B...all%5D/route.ts#L15) | Unresolved invocation target |
| 13 | `NEXT-ISR-001` | [app/api/doc/\[id\]/route.ts:18](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/doc/%5Bid%5D/route.ts#L18) | Unresolved invocation target |
| 14 | `NEXT-ISR-001` | [app/api/maintenance/docs/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/maintenance/docs/route.ts#L21) | Unresolved invocation target |
| 15 | `NEXT-ISR-001` | [app/api/notify-overrun/route.ts:29](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/notify-overrun/route.ts#L29) | Unresolved invocation target |
| 16 | `NEXT-ISR-001` | [app/api/purge/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/purge/route.ts#L21) | Unresolved invocation target |
| 17 | `NEXT-ISR-001` | [app/api/sync/route.ts:21](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/sync/route.ts#L21) | Unresolved invocation target |
| 18 | `NEXT-ISR-001` | [app/api/sync/route.ts:48](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/app/api/sync/route.ts#L48) | Unresolved invocation target |
| 19 | `NODEMAILER-009` | [lib/auth.ts:10](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/lib/auth.ts#L10) | Cannot verify nodemailer#default.createTransport secure |
| 20 | `REACT-018` | [lib/db/hooks.ts:23](https://github.com/danielraab/time-data-tracker/blob/ce881d39ad364aa2a7f3f6b6040f90b73bfabf53/lib/db/hooks.ts#L23) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 76 | 16 | 498 |
| `react` | 19.3.1 | 0 | 85 | 1 | 0 |
| `vitest` | 5.1.2 | 0 | 45 | 0 | 0 |
| `nodemailer` | 10.6.7 | 0 | 4 | 1 | 4 |
| `date-fns` | 4.4.0 | 0 | 5 | 1 | 0 |
| `better-auth` | 1.7.30 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **216** | **20** | **503** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 5 | 0 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 222 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 13 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 222 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 12 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 13 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 17 | 0 | 6 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 14 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 41 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 37 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/better-sqlite3`, `@types/node`, `@types/nodemailer`, `@types/pouchdb`, `@types/pouchdb-browser`, `@types/pouchdb-find`, `@types/react`, `@types/react-dom`, `better-sqlite3`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `pouchdb`, `pouchdb-adapter-memory`, `pouchdb-browser`, `pouchdb-find`, `radix-ui`, `server-only`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/danielraab/time-data-tracker.git
cd time-data-tracker
git checkout ce881d39ad364aa2a7f3f6b6040f90b73bfabf53
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
